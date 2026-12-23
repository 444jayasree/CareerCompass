package com.careercompass.service;

import com.careercompass.dto.MatcherRequest;
import com.careercompass.model.Career;
import com.careercompass.repository.CareerRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Service
public class CareerService {
    private final CareerRepository repository;

    public CareerService(CareerRepository repository) {
        this.repository = repository;
    }

    public List<Career> getAllCareers() {
        return repository.findAll();
    }

    public List<Map<String, Object>> matchCareers(MatcherRequest request) {
        return repository.findAll().stream().map(career -> {
            List<String> matches = career.getSkills().stream()
                    .filter(skill -> request.getSkills().stream()
                            .anyMatch(selected -> selected.equalsIgnoreCase(skill)))
                    .toList();

            boolean interestMatch = request.getInterest().equalsIgnoreCase(career.getCategory())
                    || (request.getInterest().equalsIgnoreCase("Technology")
                    && career.getCategory().equalsIgnoreCase("Artificial Intelligence"));
            int interestScore = interestMatch ? 40 : 0;
            int skillScore = career.getSkills().isEmpty() ? 0
                    : (int) Math.round((matches.size() * 60.0) / career.getSkills().size());
            int score = Math.min(100, interestScore + skillScore);

            return Map.<String, Object>of(
                    "id", career.getCareerKey(),
                    "title", career.getTitle(),
                    "icon", career.getIcon() == null ? "" : career.getIcon(),
                    "category", career.getCategory(),
                    "description", career.getDescription() == null ? "" : career.getDescription(),
                    "skills", career.getSkills(),
                    "roadmap", career.getRoadmap(),
                    "matchingSkills", matches,
                    "score", score
            );
        }).filter(item -> (Integer) item.get("score") > 0)
          .sorted(Comparator.comparingInt((Map<String, Object> item) -> (Integer) item.get("score")).reversed())
          .limit(3)
          .toList();
    }
}

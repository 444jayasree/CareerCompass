package com.careercompass.controller;

import com.careercompass.dto.MatcherRequest;
import com.careercompass.model.Career;
import com.careercompass.service.CareerService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CareerController {
    private final CareerService careerService;

    public CareerController(CareerService careerService) {
        this.careerService = careerService;
    }

    @GetMapping("/careers")
    public List<Career> getCareers() {
        return careerService.getAllCareers();
    }

    @PostMapping("/career-matcher/recommendations")
    public List<Map<String, Object>> getRecommendations(@Valid @RequestBody MatcherRequest request) {
        return careerService.matchCareers(request);
    }
}

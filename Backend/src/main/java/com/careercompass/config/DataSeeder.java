package com.careercompass.config;

import com.careercompass.model.Career;
import com.careercompass.repository.CareerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedCareers(CareerRepository repository) {
        return args -> {
            if (repository.count() > 0) return;

            repository.saveAll(List.of(
                new Career("software", "Software Developer", "💻", "Technology",
                    "Build applications, websites and software solutions.",
                    List.of("Java", "Python", "JavaScript", "Problem Solving"),
                    List.of("Learn one programming language", "Practice data structures", "Build 2–3 projects", "Learn Git and APIs")),
                new Career("ai", "AI / ML Engineer", "🤖", "Artificial Intelligence",
                    "Create intelligent systems using data and machine learning.",
                    List.of("Python", "Machine Learning", "Mathematics", "Problem Solving"),
                    List.of("Strengthen Python", "Learn statistics and linear algebra", "Study machine learning", "Build prediction and chatbot projects")),
                new Career("data", "Data Analyst", "📊", "Data Science",
                    "Turn raw data into useful insights for decision-making.",
                    List.of("SQL", "Excel", "Python", "Problem Solving"),
                    List.of("Learn Excel", "Practice SQL queries", "Learn Python and pandas", "Create data dashboards")),
                new Career("design", "UI/UX Designer", "🎨", "Design",
                    "Design accessible and easy-to-use digital experiences.",
                    List.of("Figma", "Creativity", "HTML", "CSS"),
                    List.of("Study design principles", "Practice Figma", "Create wireframes", "Build a design portfolio")),
                new Career("frontend", "Frontend Developer", "🌐", "Technology",
                    "Create responsive and interactive websites and interfaces.",
                    List.of("HTML", "CSS", "JavaScript", "Problem Solving"),
                    List.of("Master HTML and CSS", "Learn JavaScript", "Build projects with React", "Learn APIs and deployment")),
                new Career("database", "Database Developer", "🗄️", "Technology",
                    "Design, manage and optimize data storage systems.",
                    List.of("SQL", "Java", "Problem Solving", "Python"),
                    List.of("Learn relational database concepts", "Practice SQL", "Study database design", "Build a database-backed application"))
            ));
        };
    }
}

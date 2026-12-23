package com.careercompass.service;

import org.springframework.stereotype.Service;
import java.util.Locale;

@Service
public class ChatService {
    public String reply(String question) {
        String text = question.toLowerCase(Locale.ROOT);

        if (text.contains("ai") || text.contains("machine learning")) {
            return "To explore an AI/ML career, start with Python, basic mathematics, statistics and data handling. Then learn machine learning concepts and build small prediction or chatbot projects.";
        }
        if (text.contains("frontend") || text.contains("web")) {
            return "For frontend development, learn HTML, CSS and JavaScript first. Then practise React, responsive design, Git and working with APIs. Build and publish projects to demonstrate your skills.";
        }
        if (text.contains("data")) {
            return "For data analytics, begin with Excel and SQL, then learn Python, pandas and data visualization. Practise with datasets and explain the insights you discover.";
        }
        if (text.contains("skill")) {
            return "Build communication, problem-solving and teamwork alongside role-specific technical skills. Practise regularly and demonstrate your learning through projects.";
        }
        if (text.contains("roadmap")) {
            return "Choose one target role, identify its core skills, learn one topic at a time, build small projects, publish your work on GitHub and prepare to explain your decisions in interviews.";
        }
        if (text.contains("career") || text.contains("suitable")) {
            return "A suitable career depends on your education, interests, current skills and preferred work. Use Career Matcher to explore example matches; treat them as starting points, not a final decision.";
        }
        return "I can help with career paths, technical skills and learning roadmaps. Tell me your education, interests and current skills for more relevant guidance.";
    }
}

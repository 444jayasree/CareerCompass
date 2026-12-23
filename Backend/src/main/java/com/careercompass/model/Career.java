package com.careercompass.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "careers")
public class Career {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String careerKey;

    @Column(nullable = false)
    private String title;

    private String icon;
    private String category;

    @Column(length = 1200)
    private String description;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "career_skills", joinColumns = @JoinColumn(name = "career_id"))
    @Column(name = "skill")
    private List<String> skills = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "career_roadmap_steps", joinColumns = @JoinColumn(name = "career_id"))
    @OrderColumn(name = "step_order")
    @Column(name = "step")
    private List<String> roadmap = new ArrayList<>();

    public Career() {}

    public Career(String careerKey, String title, String icon, String category,
                  String description, List<String> skills, List<String> roadmap) {
        this.careerKey = careerKey;
        this.title = title;
        this.icon = icon;
        this.category = category;
        this.description = description;
        this.skills = skills;
        this.roadmap = roadmap;
    }

    public Long getId() { return id; }
    public String getCareerKey() { return careerKey; }
    public String getTitle() { return title; }
    public String getIcon() { return icon; }
    public String getCategory() { return category; }
    public String getDescription() { return description; }
    public List<String> getSkills() { return skills; }
    public List<String> getRoadmap() { return roadmap; }

    public void setId(Long id) { this.id = id; }
    public void setCareerKey(String careerKey) { this.careerKey = careerKey; }
    public void setTitle(String title) { this.title = title; }
    public void setIcon(String icon) { this.icon = icon; }
    public void setCategory(String category) { this.category = category; }
    public void setDescription(String description) { this.description = description; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    public void setRoadmap(List<String> roadmap) { this.roadmap = roadmap; }
}

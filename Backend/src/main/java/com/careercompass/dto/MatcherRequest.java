package com.careercompass.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class MatcherRequest {
    @NotBlank
    private String education;
    @NotBlank
    private String interest;
    @NotEmpty
    private List<String> skills;

    public String getEducation() { return education; }
    public String getInterest() { return interest; }
    public List<String> getSkills() { return skills; }
    public void setEducation(String education) { this.education = education; }
    public void setInterest(String interest) { this.interest = interest; }
    public void setSkills(List<String> skills) { this.skills = skills; }
}

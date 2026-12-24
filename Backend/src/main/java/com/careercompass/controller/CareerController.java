package com.careercompass.controller;

import com.careercompass.model.Career;
import com.careercompass.repository.CareerRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class CareerController {
    private final CareerRepository repository;
    public CareerController(CareerRepository repository) { this.repository = repository; }

    @GetMapping("/health")
    public Map<String,String> health() {
        return Map.of("application","CareerCompass Backend","status","ok");
    }

    @GetMapping("/careers")
    public List<Career> careers() { return repository.findAll(); }

    @PostMapping("/career-matcher/recommendations")
    public List<Map<String,Object>> recommendations(@RequestBody Map<String,Object> body) {
        List<String> skills = stringList(body.get("skills"));
        String interest = value(body.get("interest"));
        return repository.findAll().stream().map(c -> {
            List<String> matching = c.getSkills().stream().filter(s -> containsIgnoreCase(skills,s)).toList();
            List<String> missing = c.getSkills().stream().filter(s -> !containsIgnoreCase(skills,s)).toList();
            int score = c.getSkills().isEmpty() ? 0 : (int)Math.round(matching.size() * 100.0 / c.getSkills().size());
            if (!interest.isBlank() && (c.getCategory().equalsIgnoreCase(interest) ||
                (interest.equalsIgnoreCase("Technology") && c.getCategory().equalsIgnoreCase("Technology")))) score = Math.min(100,score+10);
            Map<String,Object> result = new LinkedHashMap<>();
            result.put("id",c.getId()); result.put("careerKey",c.getCareerKey()); result.put("title",c.getTitle());
            result.put("category",c.getCategory()); result.put("description",c.getDescription()); result.put("icon",c.getIcon());
            result.put("skills",c.getSkills()); result.put("roadmap",c.getRoadmap()); result.put("matchingSkills",matching);
            result.put("missingSkills",missing); result.put("score",score);
            return result;
        }).sorted((a,b)->Integer.compare((int)b.get("score"),(int)a.get("score"))).limit(6).collect(Collectors.toList());
    }

    @PostMapping("/assessment")
    public Map<String,Object> assessment(@RequestBody Map<String,Object> body) {
        String interest = value(body.get("interest"));
        String strength = value(body.get("strength"));
        List<Career> all = repository.findAll();
        Career chosen = all.stream().filter(c -> c.getCategory().equalsIgnoreCase(interest)).findFirst()
            .orElseGet(() -> all.stream().filter(c -> c.getSkills().stream().anyMatch(s -> s.equalsIgnoreCase(strength))).findFirst().orElse(all.get(0)));
        Map<String,Object> result = new LinkedHashMap<>();
        result.put("title",chosen.getTitle()); result.put("description","Based on your selected interest ("+interest+"), strength ("+strength+") and goals, this is a useful career path to explore. Treat it as a starting point and compare it with your own preferences.");
        result.put("skills",chosen.getSkills()); result.put("roadmap",chosen.getRoadmap()); result.put("careerKey",chosen.getCareerKey());
        return result;
    }

    @PostMapping("/chat")
    public Map<String,String> chat(@RequestBody Map<String,Object> body) {
        String message = value(body.get("message")).trim();
        String q = message.toLowerCase(Locale.ROOT);
        if (message.isBlank()) return Map.of("reply","Please type a question so I can help.");
        List<Career> careers = repository.findAll();
        String reply;
        if (has(q,"hello","hi","hey","good morning","good evening")) {
            reply = "Hello! Welcome to CareerCompass. I can help you explore careers, identify skills, plan a learning roadmap and prepare for interviews. What are you studying, and which subjects or activities interest you?";
        } else if (has(q,"recommend","which career","career for me","suitable career","choose a career")) {
            reply = "Let's narrow it down. Think about three things: (1) what you enjoy doing, (2) skills you already have, and (3) the kind of work you want. For example, coding and building apps can point toward Software or Frontend Development; working with data can point toward Data Analysis; design and creativity can point toward UI/UX. Tell me your education, interests and 2–3 skills and I'll suggest paths.";
        } else if (has(q,"roadmap","how to become","steps to become","learn software","learn java","learn python")) {
            Career c = careers.stream().filter(x -> q.contains(x.getTitle().toLowerCase()) || q.contains(x.getCareerKey())).findFirst()
                .orElse(careers.stream().filter(x -> x.getCareerKey().equals("software")).findFirst().orElse(careers.get(0)));
            reply = "A practical roadmap for "+c.getTitle()+":\n"+numbered(c.getRoadmap())+"\n\nBuild small projects as you learn, keep your code on GitHub, and review your progress every week. You do not need to learn everything at once.";
        } else if (has(q,"skill","skills","missing skill","improve")) {
            reply = "Start with the skills used in your target role. For a software role, focus on one programming language, problem solving, data structures, Git and APIs. For data roles, focus on Excel, SQL, Python, statistics and visualization. Choose one target role first so your learning stays focused. Which role interests you most?";
        } else if (has(q,"interview","hr","resume","cv")) {
            reply = "For fresher interviews, prepare a clear self-introduction, explain each project (problem, tools, your contribution and result), revise programming fundamentals, SQL and OOP, and practise explaining your decisions. I can conduct a mock interview: tell me the role you are applying for.";
        } else if (has(q,"salary","package","pay")) {
            reply = "Salary varies widely by location, company, skills and experience, so I don't want to give you a misleading number. Compare current job listings in your region, check the required skills, and focus first on building demonstrable projects and interview readiness.";
        } else if (has(q,"internship","job","fresher","placement")) {
            reply = "For internships and fresher roles, prepare a one-page resume, two or three projects you can explain confidently, a GitHub profile with clear READMEs, and fundamentals relevant to the role. Apply consistently and tailor your resume to each opening. Which role are you targeting?";
        } else if (has(q,"compare","difference")) {
            reply = "You can use the Compare section to select up to three careers and review their descriptions, key skills and roadmaps. In general, compare day-to-day work, required skills, learning time and the type of problems you enjoy solving—not only job titles.";
        } else {
            reply = "I can help with career selection, skills, learning roadmaps, projects, internships, resumes and interview preparation. To give a useful answer, tell me your education level, what subjects or tasks you enjoy, and the career or problem you're thinking about. I provide structured educational guidance; I am not a live human counselor or a generative AI service.";
        }
        return Map.of("reply",reply);
    }

    private boolean has(String text,String... terms) { for(String term:terms) if(text.contains(term)) return true; return false; }
    private String value(Object o) { return o == null ? "" : String.valueOf(o).trim(); }
    private List<String> stringList(Object o) {
        if (!(o instanceof List<?> list)) return List.of();
        return list.stream().map(String::valueOf).toList();
    }
    private boolean containsIgnoreCase(List<String> values,String target) { return values.stream().anyMatch(v -> v.equalsIgnoreCase(target)); }
    private String numbered(List<String> steps) {
        StringBuilder b = new StringBuilder();
        for(int i=0;i<steps.size();i++) b.append(i+1).append(". ").append(steps.get(i)).append("\n");
        return b.toString();
    }
}

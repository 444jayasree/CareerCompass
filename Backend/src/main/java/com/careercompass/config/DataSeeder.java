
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

            List<Career> careers = List.of(
                new Career("software","Software Developer","💻","Technology","Build applications, websites and software solutions.",List.of("Java","Python","JavaScript","Problem Solving"),List.of("Learn one programming language","Practice data structures and algorithms","Build 2–3 practical projects","Learn Git, APIs and deployment")),

                new Career("ai","AI / ML Engineer","🤖","Technology","Create intelligent systems using data, algorithms and machine learning.",List.of("Python","Machine Learning","Statistics","Problem Solving"),List.of("Strengthen Python","Learn statistics and linear algebra","Study machine learning fundamentals","Build prediction and classification projects")),

                new Career("data-analyst","Data Analyst","📊","Data","Turn raw data into useful insights for decision-making.",List.of("SQL","Excel","Python","Statistics"),List.of("Learn Excel and data cleaning","Practice SQL queries","Learn Python and pandas","Create dashboards and portfolio case studies")),

                new Career("data-scientist","Data Scientist","🔬","Data","Use statistics and machine learning to discover patterns and make predictions.",List.of("Python","Statistics","SQL","Machine Learning"),List.of("Build statistics foundations","Learn Python, pandas and visualization","Study machine learning","Complete end-to-end data projects")),

                new Career("frontend","Frontend Developer","🌐","Technology","Create responsive and interactive websites and user interfaces.",List.of("HTML","CSS","JavaScript","React"),List.of("Master HTML and CSS","Learn JavaScript","Build projects with React","Learn APIs, accessibility and deployment")),

                new Career("backend","Backend Developer","⚙️","Technology","Build server-side applications, APIs and database-driven services.",List.of("Java","Spring Boot","SQL","REST APIs"),List.of("Learn Java and object-oriented programming","Practice SQL and database design","Build REST APIs with Spring Boot","Add validation, testing and security")),

                new Career("uiux","UI/UX Designer","🎨","Design","Design useful, accessible and intuitive digital experiences.",List.of("Figma","Creativity","Research","Prototyping"),List.of("Study design principles","Learn Figma","Create wireframes and prototypes","Build a case-study portfolio")),

                new Career("database","Database Developer","🗄️","Data","Design, manage and optimize reliable data storage systems.",List.of("SQL","Database Design","Java","Problem Solving"),List.of("Learn relational database concepts","Practice SQL and joins","Study normalization and indexing","Build a database-backed application")),

                new Career("cybersecurity","Cybersecurity Analyst","🛡️","Security","Help protect systems, networks and information from security threats.",List.of("Networking","Linux","Security","Problem Solving"),List.of("Learn networking fundamentals","Practice Linux basics","Study security concepts and safe labs","Build a defensive security portfolio")),

                new Career("cloud","Cloud Engineer","☁️","Technology","Deploy and maintain scalable applications and cloud infrastructure.",List.of("Linux","Networking","Cloud","Scripting"),List.of("Learn Linux and networking","Understand cloud fundamentals","Practice deployment and monitoring","Build and document cloud projects")),

                new Career("business-analyst","Business Analyst","📈","Business","Translate business needs into clear requirements and useful solutions.",List.of("Communication","Excel","SQL","Analysis"),List.of("Practice structured problem solving","Learn Excel and data basics","Study requirements and process mapping","Create sample business case studies")),

                new Career("digital-marketing","Digital Marketing Specialist","📣","Business","Help organizations reach audiences through digital channels and measurable campaigns.",List.of("Communication","Analytics","Content","Creativity"),List.of("Learn digital marketing fundamentals","Practice content and SEO basics","Understand analytics and campaigns","Create a sample campaign portfolio"))
            );

            for (Career career : careers) {
                boolean exists = repository.findAll().stream()
                    .anyMatch(existing ->
                        existing.getCareerKey().equals(career.getCareerKey())
                    );

                if (!exists) {
                    repository.save(career);
                    System.out.println("Added career: " + career.getTitle());
                }
            }

            System.out.println("Career seeding completed. Total careers: "
                    + repository.count());
        };
    }
}

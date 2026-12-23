package com.careercompass.repository;

import com.careercompass.model.Career;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CareerRepository extends JpaRepository<Career, Long> {
    Optional<Career> findByCareerKey(String careerKey);
}

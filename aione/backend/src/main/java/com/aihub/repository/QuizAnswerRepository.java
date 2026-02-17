package com.aihub.repository;

import com.aihub.model.QuizAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface QuizAnswerRepository extends JpaRepository<QuizAnswer, Long> {

    List<QuizAnswer> findByUserIdOrderByIdAsc(Long userId);

    @Modifying
    @Query("DELETE FROM QuizAnswer a WHERE a.userId = :userId")
    void deleteByUserId(Long userId);
}

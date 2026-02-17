package com.aihub.controller;

import com.aihub.dto.QuizQuestionDto;
import com.aihub.dto.QuizSubmissionDto;
import com.aihub.dto.UserProfileDto;
import com.aihub.service.QuizService;
import javax.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/quiz")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://127.0.0.1:5173", "http://127.0.0.1:5177" })
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    /**
     * Get quiz questions for a user (branching can reduce to 2–4 questions).
     * For prototype, pass userId=1.
     */
    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestionDto>> getQuestions(
            @RequestParam(defaultValue = "1") Long userId) {
        List<QuizQuestionDto> questions = quizService.getQuestionsForUser(userId);
        return ResponseEntity.ok(questions);
    }

    /**
     * Submit quiz answers. Updates user profile with segment, interests, time_commitment.
     */
    @PostMapping("/submit")
    public ResponseEntity<UserProfileDto> submit(@Valid @RequestBody QuizSubmissionDto dto) {
        try {
            UserProfileDto profile = quizService.submitQuiz(dto);
            return ResponseEntity.ok(profile);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }
}

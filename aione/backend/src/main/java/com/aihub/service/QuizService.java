package com.aihub.service;

import com.aihub.dto.QuizAnswerRequestDto;
import com.aihub.dto.QuizQuestionDto;
import com.aihub.dto.QuizSubmissionDto;
import com.aihub.dto.UserProfileDto;
import com.aihub.model.QuizAnswer;
import com.aihub.model.QuizQuestion;
import com.aihub.model.User;
import com.aihub.repository.QuizAnswerRepository;
import com.aihub.repository.QuizQuestionRepository;
import com.aihub.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class QuizService {

    private final QuizQuestionRepository questionRepository;
    private final QuizAnswerRepository answerRepository;
    private final UserRepository userRepository;

    public QuizService(QuizQuestionRepository questionRepository,
                       QuizAnswerRepository answerRepository,
                       UserRepository userRepository) {
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.userRepository = userRepository;
    }

    /**
     * Returns questions for the quiz. For prototype we return first N questions.
     * Branching: in a full implementation we would filter by previous answers (e.g. only show Q2 if Q1 = Developer).
     */
    public List<QuizQuestionDto> getQuestionsForUser(Long userId) {
        List<QuizQuestion> all = questionRepository.findAllByOrderBySortOrderAsc();
        if (all.isEmpty()) {
            return List.of();
        }
        List<QuizAnswer> existing = answerRepository.findByUserIdOrderByIdAsc(userId);
        // Simple branching: for demo we return first 4 questions. Real logic would use branchKey + existing answers.
        int limit = Math.min(4, all.size());
        return all.subList(0, limit).stream().map(this::toDto).collect(Collectors.toList());
    }

    /**
     * Submit quiz answers, derive segment/interests/time and update user profile.
     */
    @Transactional
    public UserProfileDto submitQuiz(QuizSubmissionDto dto) {
        Long userId = dto.getUserId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("User not found: " + userId));

        // Delete previous answers for this user
        answerRepository.deleteByUserId(userId);

        for (QuizAnswerRequestDto a : dto.getAnswers()) {
            QuizAnswer answer = new QuizAnswer();
            answer.setUserId(userId);
            answer.setQuestionId(a.getQuestionId());
            answer.setAnswerValue(a.getAnswerValue());
            answerRepository.save(answer);
        }

        // Derive segment, interests, time from answers (simplified mapping)
        Map<String, String> derived = deriveProfileFromAnswers(dto.getAnswers());
        user.setSegment(derived.getOrDefault("segment", user.getSegment()));
        user.setTimeCommitment(derived.getOrDefault("time_commitment", user.getTimeCommitment()));
        if (derived.containsKey("interests")) {
            user.setInterests(Arrays.asList(derived.get("interests").split(",")));
        }
        userRepository.save(user);

        return toProfileDto(user);
    }

    private Map<String, String> deriveProfileFromAnswers(List<QuizAnswerRequestDto> answers) {
        Map<String, String> result = new HashMap<>();
        for (QuizAnswerRequestDto a : answers) {
            String v = a.getAnswerValue().toLowerCase();
            // Map Q1 (user type) to segment
            if (v.contains("everyday") || v.contains("not very technical")) {
                result.put("segment", "everyday");
            } else if (v.contains("developer") || v.contains("java") || v.contains(".net")) {
                result.put("segment", "developer");
            } else if (v.contains("parent") || v.contains("student")) {
                result.put("segment", "parent");
            } else if (v.contains("ai professional")) {
                result.put("segment", "ai_pro");
            } else if (v.contains("business") || v.contains("leader") || v.contains("founder") || v.contains("manager")) {
                result.put("segment", "business");
            } else if (v.contains("investor") || v.contains("stock")) {
                result.put("segment", "investor");
            }
            // Time commitment
            if (v.contains("less than 1 hour")) {
                result.put("time_commitment", "LESS_THAN_1H");
            } else if (v.contains("1–3") || v.contains("1-3")) {
                result.put("time_commitment", "ONE_TO_3H");
            } else if (v.contains("3–5") || v.contains("3-5")) {
                result.put("time_commitment", "THREE_TO_5H");
            } else if (v.contains("5+")) {
                result.put("time_commitment", "FIVE_PLUS_H");
            }
        }
        result.putIfAbsent("interests", "basics,practical_job,tools");
        return result;
    }

    private QuizQuestionDto toDto(QuizQuestion q) {
        QuizQuestionDto dto = new QuizQuestionDto();
        dto.setId(q.getId());
        dto.setText(q.getText());
        dto.setType(q.getType());
        dto.setOptions(q.getOptions());
        dto.setBranchKey(q.getBranchKey());
        dto.setSortOrder(q.getSortOrder());
        return dto;
    }

    private UserProfileDto toProfileDto(User u) {
        UserProfileDto dto = new UserProfileDto();
        dto.setId(u.getId());
        dto.setEmail(u.getEmail());
        dto.setName(u.getName());
        dto.setSegment(u.getSegment());
        dto.setInterests(u.getInterests());
        dto.setTimeCommitment(u.getTimeCommitment());
        return dto;
    }
}

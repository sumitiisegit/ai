package com.aihub.dto;

import javax.validation.Valid;
import javax.validation.constraints.NotNull;
import java.util.List;

public class QuizSubmissionDto {

    /**
     * For prototype: use a fixed userId (e.g. 1). In production this would come from auth.
     */
    @NotNull
    private Long userId;

    @Valid
    private List<QuizAnswerRequestDto> answers;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public List<QuizAnswerRequestDto> getAnswers() {
        return answers;
    }

    public void setAnswers(List<QuizAnswerRequestDto> answers) {
        this.answers = answers;
    }
}

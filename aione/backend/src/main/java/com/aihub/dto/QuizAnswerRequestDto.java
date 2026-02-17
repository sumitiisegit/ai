package com.aihub.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class QuizAnswerRequestDto {

    @NotNull
    private Long questionId;

    @NotBlank
    private String answerValue;

    public Long getQuestionId() {
        return questionId;
    }

    public void setQuestionId(Long questionId) {
        this.questionId = questionId;
    }

    public String getAnswerValue() {
        return answerValue;
    }

    public void setAnswerValue(String answerValue) {
        this.answerValue = answerValue;
    }
}

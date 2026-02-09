package com.example.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * DTO pour la soumission du quiz complet
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizSubmissionDTO {
    private List<UserAnswerDTO> answers;
}

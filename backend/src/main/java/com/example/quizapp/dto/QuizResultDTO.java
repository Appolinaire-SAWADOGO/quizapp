package com.example.quizapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour le résultat du quiz
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizResultDTO {
    private int score;
    private int totalQuestions;
    private double percentage;
}

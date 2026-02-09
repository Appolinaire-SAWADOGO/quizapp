package com.example.quizapp.controller;

import com.example.quizapp.dto.QuestionDTO;
import com.example.quizapp.dto.QuizResultDTO;
import com.example.quizapp.dto.QuizSubmissionDTO;
import lombok.extern.java.Log;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.quizapp.service.QuizService;

import java.util.List;

/**
 * Contrôleur REST pour l'API du quiz
 */
@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:3000")
@Log
public class QuizController {
    
    @Autowired
    private QuizService quizService;
    
    /**
     * GET /api/quiz - Récupère toutes les questions du quiz
     * @return Liste des questions (sans les bonnes réponses)
     */
    @GetMapping
    public ResponseEntity<List<QuestionDTO>> getQuestions() {
        List<QuestionDTO> questions = quizService.getAllQuestions();
        return ResponseEntity.ok(questions);
    }
    
    /**
     * POST /api/quiz/submit - Soumet les réponses et calcule le score
     * @param submission Les réponses de l'utilisateur
     * @return Le résultat avec le score
     */
    @PostMapping("/submit")
    public ResponseEntity<QuizResultDTO> submitQuiz(@RequestBody QuizSubmissionDTO submission) {
        QuizResultDTO result = quizService.submitQuiz(submission);
        return ResponseEntity.ok(result);
    }
}

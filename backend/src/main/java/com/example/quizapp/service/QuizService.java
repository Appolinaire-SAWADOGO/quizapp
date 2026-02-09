package com.example.quizapp.service;

import com.example.quizapp.dto.*;
import com.example.quizapp.model.Answer;
import com.example.quizapp.model.Question;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.quizapp.repository.AnswerRepository;
import com.example.quizapp.repository.QuestionRepository;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service métier pour la gestion du quiz
 */
@Service
public class QuizService {
    
    @Autowired
    private QuestionRepository questionRepository;
    
    @Autowired
    private AnswerRepository answerRepository;
    
    /**
     * Récupère toutes les questions du quiz (sans les bonnes réponses)
     * @return Liste des questions sous forme de DTO
     */
    public List<QuestionDTO> getAllQuestions() {
        List<Question> questions = questionRepository.findAll();
        
        return questions.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    /**
     * Calcule le score en fonction des réponses de l'utilisateur
     * @param submission Les réponses de l'utilisateur
     * @return Le résultat du quiz avec le score
     */
    public QuizResultDTO submitQuiz(QuizSubmissionDTO submission) {
        int score = 0;
        int totalQuestions = submission.getAnswers().size();
        
        // Parcourir chaque réponse de l'utilisateur
        for (UserAnswerDTO userAnswer : submission.getAnswers()) {
            // Récupérer la réponse depuis la base de données
            Answer answer = answerRepository.findById(userAnswer.getAnswerId())
                    .orElse(null);
            
            // Vérifier si la réponse est correcte
            if (answer != null && answer.getIsCorrect()) {
                score++;
            }
        }
        
        // Calculer le pourcentage
        double percentage = totalQuestions > 0 
                ? (double) score / totalQuestions * 100 
                : 0;
        
        return new QuizResultDTO(score, totalQuestions, percentage);
    }
    
    /**
     * Convertit une entité Question en QuestionDTO (sans les bonnes réponses)
     * @param question L'entité Question
     * @return Le DTO correspondant
     */
    private QuestionDTO convertToDTO(Question question) {
        List<AnswerDTO> answerDTOs = question.getAnswers().stream()
                .map(answer -> new AnswerDTO(answer.getId(), answer.getAnswerText()))
                .collect(Collectors.toList());
        
        return new QuestionDTO(
                question.getId(),
                question.getQuestionText(),
                answerDTOs
        );
    }
}

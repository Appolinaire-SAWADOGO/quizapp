-- Script de création et d'initialisation de la base de données QuizApp
-- Auteur: ESSITECH - Projet de sélection de stage

-- Supprimer les tables si elles existent déjà
DROP TABLE IF EXISTS answers CASCADE;
DROP TABLE IF EXISTS questions CASCADE;

-- Création de la table questions
CREATE TABLE questions (
    id BIGSERIAL PRIMARY KEY,
    question_text VARCHAR(500) NOT NULL,
    category VARCHAR(100) NOT NULL
);

-- Création de la table answers
CREATE TABLE answers (
    id BIGSERIAL PRIMARY KEY,
    answer_text VARCHAR(300) NOT NULL,
    is_correct BOOLEAN NOT NULL,
    question_id BIGINT NOT NULL,
    CONSTRAINT fk_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- ========================================
-- INSERTION DES QUESTIONS ET RÉPONSES
-- ========================================

-- Question 1: ReactJS - Hooks
INSERT INTO questions (question_text, category) 
VALUES ('Quel hook React permet de gérer l''état local d''un composant fonctionnel ?', 'ReactJS');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('useEffect', FALSE, 1),
('useState', TRUE, 1),
('useContext', FALSE, 1),
('useReducer', FALSE, 1);

-- Question 2: ReactJS - Virtual DOM
INSERT INTO questions (question_text, category) 
VALUES ('Qu''est-ce que le Virtual DOM dans React ?', 'ReactJS');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('Une copie du DOM réel stockée en mémoire', TRUE, 2),
('Un serveur virtuel pour React', FALSE, 2),
('Un fichier de configuration React', FALSE, 2),
('Une extension de navigateur', FALSE, 2);

-- Question 3: SQL - JOIN
INSERT INTO questions (question_text, category) 
VALUES ('Quelle clause SQL permet de combiner des lignes de deux ou plusieurs tables ?', 'SQL');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('MERGE', FALSE, 3),
('UNION', FALSE, 3),
('JOIN', TRUE, 3),
('COMBINE', FALSE, 3);

-- Question 4: SQL - Clé primaire
INSERT INTO questions (question_text, category) 
VALUES ('Quelle est la fonction principale d''une clé primaire (PRIMARY KEY) ?', 'SQL');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('Identifier de manière unique chaque ligne d''une table', TRUE, 4),
('Trier automatiquement les données', FALSE, 4),
('Crypter les données sensibles', FALSE, 4),
('Créer des sauvegardes automatiques', FALSE, 4);

-- Question 5: Java - Héritage
INSERT INTO questions (question_text, category) 
VALUES ('Quel mot-clé Java permet à une classe d''hériter d''une autre classe ?', 'Java');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('implements', FALSE, 5),
('inherits', FALSE, 5),
('extends', TRUE, 5),
('super', FALSE, 5);

-- Question 6: Java - Collection
INSERT INTO questions (question_text, category) 
VALUES ('Quelle interface Java représente une collection ordonnée qui accepte les doublons ?', 'Java');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('Set', FALSE, 6),
('Map', FALSE, 6),
('List', TRUE, 6),
('Queue', FALSE, 6);

-- Question 7: Spring Boot - Annotation
INSERT INTO questions (question_text, category) 
VALUES ('Quelle annotation Spring Boot marque une classe comme composant de service ?', 'Spring Boot');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('@Component', FALSE, 7),
('@Service', TRUE, 7),
('@Repository', FALSE, 7),
('@Controller', FALSE, 7);

-- Question 8: Spring Boot - REST
INSERT INTO questions (question_text, category) 
VALUES ('Quelle annotation Spring Boot permet de créer un contrôleur REST ?', 'Spring Boot');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('@Controller', FALSE, 8),
('@RestController', TRUE, 8),
('@Service', FALSE, 8),
('@Repository', FALSE, 8);

-- Question 9: PostgreSQL - Type de données
INSERT INTO questions (question_text, category) 
VALUES ('Quel type de données PostgreSQL est utilisé pour les identifiants auto-incrémentés ?', 'PostgreSQL');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('INTEGER AUTO_INCREMENT', FALSE, 9),
('SERIAL', TRUE, 9),
('AUTO_ID', FALSE, 9),
('INCREMENT', FALSE, 9);

-- Question 10: Git - Commande
INSERT INTO questions (question_text, category) 
VALUES ('Quelle commande Git permet de créer une nouvelle branche et de basculer dessus ?', 'Git');

INSERT INTO answers (answer_text, is_correct, question_id) VALUES
('git branch -new', FALSE, 10),
('git checkout -b', TRUE, 10),
('git create branch', FALSE, 10),
('git new-branch', FALSE, 10);

-- ========================================
-- VÉRIFICATION DES DONNÉES INSÉRÉES
-- ========================================

-- Afficher le nombre de questions
SELECT COUNT(*) as total_questions FROM questions;

-- Afficher le nombre de réponses
SELECT COUNT(*) as total_answers FROM answers;

-- Afficher toutes les questions avec leur catégorie
SELECT id, category, question_text FROM questions ORDER BY id;

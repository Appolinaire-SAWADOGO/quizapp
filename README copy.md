# QuizApp - Application de Quiz Full-Stack

## 📋 Description

QuizApp est une application web Full-Stack de type "Quiz" développée dans le cadre du projet de sélection de stage ESSITECH. L'application permet aux utilisateurs de répondre à un questionnaire technique et de visualiser leur score à la fin.

## 🛠️ Technologies Utilisées

### Backend

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **PostgreSQL**
- **Maven**
- **Docker & Docker Compose**

### Frontend

- **React 18**
- **JavaScript (ES6+)**
- **Axios** (pour les appels HTTP)
- **CSS3**

## 📁 Structure du Projet

```
quizapp/
├── backend/                    # Backend Spring Boot
│   ├── src/
│   │   └── main/
│   │       ├── java/com/example/quizapp/
│   │       │   ├── controller/     # Contrôleurs REST
│   │       │   ├── service/        # Logique métier
│   │       │   ├── repository/     # Accès aux données
│   │       │   ├── model/          # Entités JPA
│   │       │   ├── dto/            # Data Transfer Objects
│   │       │   └── QuizAppApplication.java
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
├── frontend/                   # Frontend React
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # Composants React
│   │   │   ├── Welcome.js
│   │   │   ├── Quiz.js
│   │   │   ├── Question.js
│   │   │   └── Results.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── database.sql                # Script d'initialisation de la BDD
├── docker-compose.yml          # Configuration Docker
└── README.md                   # Ce fichier
```

## 🚀 Installation et Lancement

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Java JDK 17** ou supérieur ([Télécharger](https://www.oracle.com/java/technologies/downloads/))
- **Maven 3.6+** ([Télécharger](https://maven.apache.org/download.cgi))
- **Node.js 16+** et **npm** ([Télécharger](https://nodejs.org/))
- **Docker** et **Docker Compose** ([Télécharger](https://www.docker.com/get-started))

> ⚠️ **Note** : Avec Docker, vous n'avez **plus besoin** d'installer PostgreSQL manuellement !

### Étape 1 : Démarrage de PostgreSQL avec Docker

1. **À la racine du projet**, lancer Docker Compose :

   ```bash
   docker-compose up
   ```

   Cette commande va :
   - Télécharger l'image PostgreSQL si nécessaire
   - Créer et démarrer un conteneur PostgreSQL
   - Initialiser automatiquement la base de données avec le script `database.sql`
   - Exposer PostgreSQL sur le port 5432

2. **Vérifier que le conteneur tourne** :
   ```bash
   docker ps
   ```
   Vous devriez voir un conteneur PostgreSQL actif.

> 💡 **Astuce** : Pour lancer Docker en arrière-plan, utilisez `docker-compose up -d`

### Étape 2 : Lancement du Backend

1. **Ouvrir un nouveau terminal** et naviguer vers le dossier backend :

   ```bash
   cd backend
   ```

2. **Lancer le serveur Spring Boot** :

   ```bash
   ./mvnw spring-boot:run
   ```

   Ou sur Windows :

   ```bash
   mvnw.cmd spring-boot:run
   ```

   Le serveur démarre sur `http://localhost:8080`

   ✅ **Vérification** : Ouvrir http://localhost:8080/api/quiz dans un navigateur
   → Vous devriez voir un JSON avec les questions

### Étape 3 : Lancement du Frontend

1. **Ouvrir un nouveau terminal** et naviguer vers le dossier frontend :

   ```bash
   cd frontend
   ```

2. **Installer les dépendances** (première fois uniquement) :

   ```bash
   npm install
   ```

3. **Lancer l'application React** :

   ```bash
   npm start
   ```

   L'application s'ouvre automatiquement sur `http://localhost:3000`

   ✅ **Vérification** : La page d'accueil du quiz s'affiche

## 🎮 Utilisation de l'Application

1. **Page d'accueil** : Cliquer sur "Démarrer le Quiz"
2. **Répondre aux questions** :
   - Sélectionner une réponse pour chaque question
   - Naviguer avec les boutons "Précédent" / "Suivant"
3. **Soumettre** : Cliquer sur "Terminer et voir les résultats"
4. **Résultats** : Visualiser votre score et redémarrer si désiré

## 🔌 API Endpoints

### GET `/api/quiz`

Récupère toutes les questions du quiz (sans les bonnes réponses).

**Réponse** :

```json
[
  {
    "id": 1,
    "questionText": "Quel hook React permet de gérer l'état local ?",
    "answers": [
      { "id": 1, "answerText": "useEffect" },
      { "id": 2, "answerText": "useState" },
      { "id": 3, "answerText": "useContext" },
      { "id": 4, "answerText": "useReducer" }
    ]
  }
]
```

### POST `/api/quiz/submit`

Soumet les réponses et calcule le score.

**Requête** :

```json
{
  "answers": [
    { "questionId": 1, "answerId": 2 },
    { "questionId": 2, "answerId": 5 }
  ]
}
```

**Réponse** :

```json
{
  "score": 8,
  "totalQuestions": 10,
  "percentage": 80.0
}
```

## 🏗️ Architecture

### Backend (Couches)

1. **Controller** (`QuizController`) : Expose les endpoints REST
2. **Service** (`QuizService`) : Contient la logique métier (calcul du score)
3. **Repository** (`QuestionRepository`, `AnswerRepository`) : Accès aux données
4. **Model** (`Question`, `Answer`) : Entités JPA avec relation @OneToMany
5. **DTO** : Objets de transfert pour l'API (sans données sensibles)

### Frontend (Composants)

1. **App** : Composant principal, gère les états (welcome, quiz, results)
2. **Welcome** : Page d'accueil
3. **Quiz** : Gestion du déroulement du quiz, appels API
4. **Question** : Affichage d'une question et ses réponses
5. **Results** : Affichage des résultats

## 🔒 Sécurité

- ✅ Les bonnes réponses ne sont **jamais** envoyées au frontend
- ✅ Le calcul du score est effectué **côté serveur**
- ✅ Validation des données côté backend

## 🐛 Dépannage

### Le backend ne démarre pas

- Vérifier que Docker est lancé : `docker ps`
- Vérifier que le conteneur PostgreSQL tourne : `docker-compose ps`
- Redémarrer Docker Compose : `docker-compose restart`
- Vérifier que le port 8080 n'est pas utilisé

### Le frontend ne charge pas les questions

- Vérifier que le backend est lancé sur http://localhost:8080
- Vérifier la console du navigateur (F12) pour les erreurs CORS
- Tester l'endpoint http://localhost:8080/api/quiz directement

### Erreur de connexion à la base de données

- Vérifier que Docker Compose est lancé : `docker-compose up`
- Vérifier les logs : `docker-compose logs postgres`
- Recréer les conteneurs : `docker-compose down` puis `docker-compose up`

### Erreur CORS

- Vérifier que `@CrossOrigin(origins = "http://localhost:3000")` est présent dans `QuizController`

## 🐳 Commandes Docker Utiles

```bash
# Démarrer les services
docker-compose up

# Démarrer en arrière-plan
docker-compose up -d

# Arrêter les services
docker-compose down

# Voir les logs
docker-compose logs

# Voir les logs PostgreSQL
docker-compose logs postgres

# Redémarrer les services
docker-compose restart

# Reconstruire les images
docker-compose up --build
```

## 📝 Notes de Développement

### Bonnes Pratiques Implémentées

- ✅ Séparation des couches (Controller, Service, Repository)
- ✅ Utilisation de DTOs pour séparer les entités des réponses API
- ✅ Code commenté et lisible
- ✅ Composants React réutilisables
- ✅ Design responsive

## 👨‍💻 Auteur

Projet réalisé dans le cadre de la sélection de stage ESSITECH.

## 📄 Licence

Ce projet est développé à des fins éducatives.

---

**Date de création** : Février 2026  
**Version** : 1.0.0

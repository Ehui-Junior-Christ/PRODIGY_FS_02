# Documentation du Projet : Système de Gestion des Employés (PRODIGY_FS_02)

## 📌 Introduction
Ce projet est une application web complète (Full-Stack) permettant aux administrateurs de gérer les dossiers des employés via des opérations CRUD (Créer, Lire, Mettre à jour, Supprimer). L'application a été conçue en mettant l'accent sur la **sécurité** (authentification et validation) et sur une **interface utilisateur (UI) moderne, élégante et responsive**.

---

## 🛠️ Technologies Utilisées

### 1. Back-end (Serveur)
*   **Node.js & Express.js :** Utilisés pour créer l'API RESTful. Express permet une gestion simple et rapide des routes et des middlewares.
*   **SQLite3 :** Une base de données légère, basée sur des fichiers, parfaite pour ce cas d'usage car elle ne nécessite pas de serveur de base de données externe.
*   **JSON Web Tokens (JWT) :** Utilisé pour l'authentification "stateless" (sans état). Lorsqu'un administrateur se connecte, un jeton sécurisé est généré et doit être fourni pour accéder aux routes protégées (CRUD des employés).
*   **Bcrypt :** Utilisé pour le hachage des mots de passe. Les mots de passe des administrateurs ne sont jamais stockés en clair dans la base de données.
*   **Cors & Express.json :** Middlewares pour permettre les requêtes inter-domaines et analyser les corps de requêtes au format JSON.

### 2. Front-end (Interface Client)
*   **HTML5 :** Structure sémantique de l'application, divisée en deux sections principales (Connexion et Tableau de Bord).
*   **CSS3 (Vanilla) :** Utilisation de CSS pur pour concevoir une interface haut de gamme. Intégration de variables CSS, de Flexbox/Grid, d'animations fluides, de "Glassmorphism" léger et de la typographie *Inter* de Google Fonts pour un rendu professionnel.
*   **JavaScript (Vanilla) :** Logique côté client pour gérer l'état de l'application (connexion, déconnexion), communiquer avec l'API REST via l'API `fetch`, et mettre à jour dynamiquement le DOM sans recharger la page (Single Page Application).
*   **FontAwesome :** Utilisé pour les icônes de l'interface utilisateur, améliorant ainsi l'expérience visuelle.

---

## 🚀 Fonctionnalités Implémentées

### 1. Authentification Sécurisée
*   **Portail de connexion :** Les utilisateurs doivent se connecter pour accéder au tableau de bord.
*   **Compte administrateur par défaut :** À l'initialisation du serveur, un administrateur est créé (`admin` / `admin123`) avec un mot de passe haché.
*   **Protection des Routes :** Toutes les routes de l'API permettant de manipuler les données des employés nécessitent un jeton JWT valide dans les en-têtes de la requête.

### 2. Opérations CRUD sur les Employés
Une fois connecté, l'administrateur peut :
*   **Create (Créer) :** Ajouter un nouvel employé via un formulaire modal avec validation des champs requis et vérification du format de l'e-mail.
*   **Read (Lire) :** Afficher la liste de tous les employés dans un tableau dynamique.
*   **Update (Mettre à jour) :** Modifier les informations d'un employé existant (pré-remplissage du formulaire et soumission).
*   **Delete (Supprimer) :** Retirer un employé de la base de données après une demande de confirmation pour éviter les suppressions accidentelles.

### 3. Validation des Données
*   **Côté Client :** Les formulaires HTML intègrent des attributs `required` et des types de champs spécifiques (comme `type="email"`, `type="number"`).
*   **Côté Serveur :** L'API vérifie la présence des champs obligatoires, valide le format de l'e-mail avec une expression régulière (Regex) et gère les contraintes d'unicité (ex: l'e-mail d'un employé doit être unique).

### 4. Expérience Utilisateur (UX / UI)
*   **Design Premium :** Couleurs harmonieuses, ombres subtiles, et transitions douces au survol des éléments interactifs.
*   **Notifications Toasts :** Affichage de messages de succès ou d'erreur temporaires en haut à droite de l'écran pour informer l'utilisateur de l'état de ses actions.
*   **Responsive Design :** L'interface s'adapte automatiquement aux écrans de smartphones, tablettes et ordinateurs de bureau.

---

## 💻 Comment exécuter le projet

1.  Assurez-vous que **Node.js** est installé sur votre machine.
2.  Ouvrez un terminal dans le dossier `PRODIGY_FS_02`.
3.  Installez les dépendances avec la commande :
    `npm install`
4.  Démarrez le serveur d'application :
    `node server.js`
5.  Ouvrez votre navigateur et allez sur l'adresse : **http://localhost:3000**
6.  Connectez-vous avec les identifiants par défaut :
    *   Utilisateur : `admin`
    *   Mot de passe : `admin123`

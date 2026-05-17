# PRODIGY_FS_02 - Système de Gestion des Employés

Un système complet de gestion des employés (Full-Stack) développé dans le cadre de mon stage chez **Prodigy InfoTech**. Cette application permet aux administrateurs de réaliser des opérations CRUD (Création, Lecture, Mise à jour, Suppression) sur les données des employés, tout en garantissant un accès sécurisé grâce à un système d'authentification.

## 🚀 Fonctionnalités
* **Authentification Sécurisée** : Connexion par jetons (JWT) et mots de passe hachés (Bcrypt).
* **Gestion des Employés (CRUD)** : Ajouter, voir, modifier et supprimer des employés.
* **Validation des Données** : Vérification des formulaires et des emails pour éviter les erreurs.
* **Interface Premium & Responsive** : Design moderne et épuré avec notifications en temps réel.

---

## 📂 Architecture du Projet (À quoi sert chaque fichier ?)

Voici l'explication simple de la structure de l'application :

* **`server.js`** : C'est le **"Cerveau" (Backend)** de l'application. Il contient toute la logique du serveur, crée les routes API (les portes d'accès aux données) et vérifie si l'utilisateur a le droit (authentification) de modifier les données.
* **`database.sqlite`** : C'est la **Base de données**. C'est le fichier qui stocke de manière persistante (même quand l'ordinateur est éteint) la liste des administrateurs et des employés.
* **`public/index.html`** : C'est la **Structure (Frontend)**. C'est la "charpente" visuelle de la page web (les champs de texte, les boutons, les tableaux).
* **`public/styles.css`** : C'est le **Design (Frontend)**. C'est ce fichier qui rend le site beau (les couleurs, les ombres, les animations, la disposition).
* **`public/app.js`** : C'est le **"Moteur visuel" (Frontend)**. Ce fichier écoute les clics de la souris (ex: quand on clique sur "Se connecter" ou "Supprimer") et envoie les requêtes au serveur (`server.js`) pour mettre à jour l'affichage sans avoir à recharger la page.
* **`package.json`** : C'est le **"Carnet d'identité"** du projet. Il liste tous les outils externes dont le projet a besoin pour fonctionner (comme Express pour le serveur, ou SQLite pour la base de données).
* **`explication.md`** : Un document de documentation technique détaillée.

---

## 🛠️ Technologies Utilisées
* **Backend** : Node.js, Express.js
* **Base de données** : SQLite3
* **Sécurité** : JSON Web Tokens (JWT), Bcrypt
* **Frontend** : HTML5, CSS3, JavaScript (Vanilla)

---

## 💻 Installation et Démarrage

1. Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé.
2. Clonez le projet ou ouvrez le dossier dans votre terminal.
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Lancez le serveur :
   ```bash
   npm start
   ```
5. Ouvrez votre navigateur sur : `http://localhost:3000`

**Identifiants administrateur par défaut :**
* Nom d'utilisateur : `admin`
* Mot de passe : `admin123`
# Email Masker — Masquage des adresses e-mail en JavaScript

Ce projet est un exemple simple illustrant le masquage des adresses e-mail en JavaScript.
Il permet de protéger la partie utilisateur des adresses e-mail en la remplaçant par des astérisques, tout en laissant visible le premier et le dernier caractère ainsi que le domaine.


---

## Description du projet

Le projet **Email Masker** contient une fonction maskEmail() qui :

- prend une adresse e-mail en entrée,
- sépare la partie utilisateur (avant le `@`) et le domaine (après le `@`),
- remplace les caractères intermédiaires de la partie utilisateur par des astérisques,
- reconstruit l’adresse e-mail masquée et la retourne.

Ce projet a pour objectif d’apprendre à manipuler des chaînes de caractères et des fonctions en JavaScript tout en réalisant une tâche pratique de protection de données.

---

## Objectifs du projet

- Créer des fonctions réutilisables en JavaScript.
- Manipuler des chaînes de caractères avec des méthodes telles que :
  - `indexOf()` → trouver la position du `@`,
  - `slice()` → découper la chaîne,
  - `repeat()` → générer des astérisques.
- Protéger les informations sensibles d’une adresse e-mail.
- Tester la fonction avec plusieurs exemples.


---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)


---

## Compétences acquises
  
- Découper une chaîne en plusieurs parties (`slice()`, `indexOf()`).
- Répéter des caractères avec `repeat()`.
- Construire une nouvelle chaîne à partir de morceaux.
- Créer des **fonctions réutilisables** et claires.
- Utilisation de la console pour afficher des résultats (`console.log()`).
- Comprendre la logique de **masquage des données sensibles**.

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/email-masker.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js

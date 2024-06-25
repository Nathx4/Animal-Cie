# Animal Adoption Website

## Description
Ce site web permet aux utilisateurs de mettre en adoption des animaux et d'adopter des animaux. Les utilisateurs peuvent rechercher des animaux par espèce (chien, serpent, kangourou, etc.) grâce à une barre de recherche. Le site utilise HTML et CSS pour le frontend, et Python et SQLite3 pour le backend.

## Fonctionnalités
- **Mettre en adoption un animal** : Les utilisateurs peuvent ajouter des animaux disponibles à l'adoption.
- **Adopter un animal** : Les utilisateurs peuvent voir les animaux disponibles et choisir d'en adopter un.
- **Recherche par espèce** : Une barre de recherche permet de filtrer les animaux par espèce.
- **Base de données** : Utilisation de SQLite3 pour stocker les informations des animaux.

## Technologies utilisées
- **Frontend** : HTML, CSS
- **Backend** : Python
- **Base de données** : SQLite3

## Prérequis
- Python 3.x
- SQLite3
- Un navigateur web

## Installation

1. Clonez le dépôt :
    ```bash
    git clone https://github.com/votre-utilisateur/animal-adoption-website.git
    ```
2. Accédez au répertoire du projet :
    ```bash
    cd animal_cie
    ```
3. Installez les dépendances Python :
    ```bash
    pip install -r requirements.txt
    ```
4. Exportez FLASK_APP :
    ```bash
    export FLASK_APP=index.py
    ```
5. Lancez le serveur web :
    ```bash
    flask run
    ```
6. Ouvrez votre navigateur web et accédez à l'adresse suivante :
    ```
    http://localhost:5000
    ```

## Utilisation

### Ajouter un animal à l'adoption
1. Accédez à la page "Ajouter un animal".
2. Remplissez le formulaire avec les informations de l'animal.
3. Cliquez sur "Ajouter".

### Adopter un animal
1. Parcourez la liste des animaux disponibles.
2. Cliquez sur "Adopter" pour l'animal souhaité.
3. Remplissez le formulaire d'adoption.

### Recherche par espèce
1. Utilisez la barre de recherche en haut de la page.
2. Entrez le nom de l'espèce (par exemple, "chien", "serpent", "kangourou").
3. Cliquez sur "Rechercher" pour voir les résultats filtrés.

## Licence
Ce projet est sous licence MIT. Veuillez consulter le fichier `LICENSE` pour plus d'informations.

## Auteurs
- [Nathan](https://github.com/Nathx4)

Merci d'utiliser notre site web d'adoption d'animaux ! Nous espérons que vous trouverez le compagnon parfait.

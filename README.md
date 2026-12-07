FloraDesk — Gestion de pépinière

## Live Demo

[Visit FloraDesk](https://latrach-mohssine.github.io/FloraDesk/)

## GitHub Repository

[View Source Code](https://github.com/latrach-mohssine/FloraDesk)

## GitHub Project Board

[GitHub Project Board](https://github.com/users/latrach-mohssine/projects/1/views/1)

## Captures d'écran

### Version mobile

![Mobile](screenshots/mobile-dashboard.png)

### Version desktop

![Desktop](screenshots/desktop-dashboard.png)

Présentation

FloraDesk est une application web de gestion de pépinière. Elle permet de gérer les plantes, suivre les stocks, consulter les statistiques et afficher les informations météorologiques d'une ville.

Fonctionnalités

- Charger les plantes depuis un fichier JSON.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Valider les champs du formulaire.
- Vérifier les noms des plantes en double.
- Afficher les statistiques du stock.
- Signaler les plantes en stock critique (quantité inférieure ou égale à 5).
- Rechercher par nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier par nom, prix et quantité.
- Consulter la météo par ville.
- Afficher un conseil d'arrosage.
- Sauvegarder les données dans LocalStorage.

Technologies utilisées

- HTML5
- CSS3
- Tailwind CSS
- JavaScript Vanilla
- LocalStorage
- Open-Meteo API

Structure du projet

- "index.html" : structure de l'application.
- "assets/" : fichiers CSS et images.
- "js/" : fichiers JavaScript.
- "data/plants.json" : données initiales des plantes.

Installation et lancement

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier dans Visual Studio Code.
3. Lancer le projet avec un serveur local, par exemple Live Server.
4. Ouvrir l'application dans le navigateur.

API utilisée

Open-Meteo : https://open-meteo.com/

Cette API permet de rechercher les coordonnées géographiques d'une ville et de récupérer les données météorologiques actuelles.

Auteur

Nom : Mouhssine Latrach

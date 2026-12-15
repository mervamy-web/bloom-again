# Bloom Again — version installable (PWA)

## Contenu
- `index.html` : interface de l'application
- `app.js` : agenda, suivi, journal, citations, Bible et synthèse vocale
- `manifest.webmanifest` : paramètres d'installation
- `sw.js` : cache hors connexion
- icônes de l'application

## Installation sur Android
1. Héberger tous les fichiers sur un site HTTPS (GitHub Pages est une option gratuite).
2. Ouvrir l'adresse HTTPS dans Chrome sur Android.
3. Menu ⋮ > « Installer l'application » ou « Ajouter à l'écran d'accueil ».
4. Ouvrir Bloom Again depuis son icône. Autoriser les notifications si souhaité.

## Sauvegarde
Les données sont stockées dans le stockage local du navigateur sur le téléphone. Dans Réglages, utiliser « Exporter mon journal » pour créer une sauvegarde JSON, et « Importer une sauvegarde » pour la restaurer. Effacer les données du navigateur peut supprimer les données locales : exporter régulièrement.

## Limite importante des notifications
Cette version déclenche le rappel quotidien lorsque l'application est ouverte et que le navigateur peut exécuter la page. Les navigateurs mobiles ne garantissent pas l'exécution d'une minuterie lorsque l'application est fermée. Pour des notifications quotidiennes fiables lorsque l'application est fermée, il faut connecter un service de notifications push hébergé (serveur/API, clés VAPID et abonnement push). Le simple service worker PWA ne peut pas programmer à lui seul une notification locale future garantie.

## Confidentialité
Aucun compte ni serveur de suivi n'est utilisé dans cette version. Les données restent dans le stockage local du navigateur. Le journal est personnel : protéger l'accès au téléphone et conserver une sauvegarde en lieu sûr.

## Notes
Les textes bibliques de l'application sont des reformulations de passages, pas le texte intégral d'une traduction biblique. La lecture audio utilise la synthèse vocale intégrée au navigateur/appareil.

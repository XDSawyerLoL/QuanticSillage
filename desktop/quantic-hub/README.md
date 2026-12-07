# Quantic Hub — Windows

Quantic Hub est une application Electron de bureau. Elle fournit un point d'entrée unique vers les services Quantic dont les destinations sont connues et vérifiées dans le dépôt Quantic Sillage.

## État de cette première version

- Liens : Quantic Sillage, Mail, News, Pulse, Vision, Glide et Quantic OS.
- Quantic ID : signalé comme suspendu sur le portail ; aucune authentification fictive n'est implémentée.
- Quantic Pay : affiché comme non publié ; aucun lien ni paiement simulé.
- Les services web s'ouvrent dans le navigateur par défaut. Le Hub ne prétend pas intégrer leurs comptes ou leurs données.
- Sécurité Electron : isolation du contexte, Node désactivé dans le renderer, sandbox et liste blanche des domaines externes.

## Construire localement

Prérequis : Windows x64, Node.js 22 et npm.

```powershell
cd desktop/quantic-hub
npm install
npm run start
npm run dist:win
```

L'installateur NSIS est produit dans `dist/Quantic-Hub-Setup-0.1.0.exe`.

## Build automatisé

Le workflow `.github/workflows/quantic-hub-windows.yml` construit l'installateur Windows sur GitHub Actions et le publie comme artefact téléchargeable du run. Il ne déploie rien sur Hostinger et n'utilise aucune API payante.

## Limites explicites

Cette version est un lanceur de bureau, pas encore un système d'identité unifié, un gestionnaire de sessions, ni un agrégateur de données. Les intégrations Quantic ID, Pay et les API locales ne seront activées qu'après vérification de leurs contrats et endpoints réels.

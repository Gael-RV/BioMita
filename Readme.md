#  BIO MITA — Plateforme de gestion et de suivi des aires protégées à Madagascar

**BIO MITA** est une application web conçue pour moderniser la gestion des aires protégées à Madagascar. Elle centralise les informations collectées sur le terrain afin de faciliter le suivi des visiteurs, des observations de biodiversité et des incidents environnementaux.

L'objectif est de rapprocher les activités de terrain et la prise de décision administrative grâce à un système d'information centralisé.

---

## 1. Contexte et problématique

La gestion d'une aire protégée implique plusieurs activités quotidiennes : accueil des visiteurs, suivi de la biodiversité, surveillance du territoire et signalement des incidents environnementaux.

Lorsque ces informations sont collectées à travers des supports dispersés ou des procédures manuelles, plusieurs difficultés peuvent apparaître :

- **Dispersion des informations :** les données relatives aux visiteurs, aux observations et aux incidents sont difficiles à centraliser.
- **Suivi limité :** l'historique des activités et des observations peut être difficile à consulter et à exploiter.
- **Réactivité insuffisante :** le signalement et le suivi des incidents environnementaux nécessitent une meilleure circulation de l'information.
- **Difficulté d'analyse :** l'absence de données consolidées complique l'évaluation de la fréquentation, des revenus et des activités de conservation.
- **Prise de décision :** les responsables ont besoin d'informations fiables et accessibles pour organiser les activités et suivre les performances de leur parc.

### Notre approche

BIO MITA propose une solution numérique centralisée qui facilite la collecte, l'organisation, la consultation et l'exploitation des données liées à la gestion des aires protégées.

L'idée est simple : permettre aux agents de terrain de saisir facilement les informations et donner aux responsables une vision globale des activités pour mieux orienter leurs décisions.

---

## 2.  Présentation de la solution

BIO MITA s'articule autour de quatre grands domaines fonctionnels.

###  Gestion des visiteurs

- Enregistrement des visiteurs et des groupes.
- Suivi des nationalités et des fréquentations.
- Calcul automatisé des tarifs de guidage et des droits d'accès.
- Consultation de l'historique des visites.

### Suivi de la biodiversité

- Enregistrement des observations de faune et de flore.
- Localisation géographique des observations.
- Historique des comptages.
- Suivi des comportements et des espèces observées.

###  Gestion des incidents environnementaux

- Déclaration des incidents : feux de brousse, déforestation, braconnage et autres menaces.
- Classification des incidents par type.
- Enregistrement de leur localisation.
- Centralisation des signalements pour faciliter leur suivi.

###  Statistiques et tableaux de bord

- Analyse de la fréquentation des visiteurs.
- Suivi des revenus générés.
- Consultation des statistiques par période.
- Visualisation des observations et des incidents.
- Génération et export de bilans.

---

## 3.  Profils utilisateurs

L'application distingue deux profils fonctionnels principaux.

### Agent de terrain

L'agent intervient directement dans l'aire protégée. Son rôle consiste à collecter et à enregistrer les informations quotidiennes.

Ses principales activités :
- Enregistrer les visiteurs.
- Effectuer les saisies liées aux visites.
- Ajouter des observations de faune et de flore.
- Signaler les incidents environnementaux.

### Responsable de parc

Le responsable dispose d'une vision plus globale des activités. Il exploite les données centralisées pour assurer le suivi et faciliter la prise de décision.

Ses principales activités :
- Consulter les données des visiteurs.
- Suivre les revenus et les statistiques.
- Analyser les observations de biodiversité.
- Consulter les incidents signalés.
- Suivre les activités du parc à travers un tableau de bord.

---

## 4.  Architecture technique

BIO MITA repose sur une architecture séparant le frontend et le backend.

| Couche | Technologie | Responsabilité |
|---|---|---|
| Frontend | React + TypeScript | Interface utilisateur et interactions |
| Backend | PHP + CodeIgniter 4 | Logique métier et API |
| Base de données | MySQL | Stockage et organisation des données |
| Gestion des dépendances frontend | npm | Installation des packages JavaScript |
| Gestion des dépendances backend | Composer | Installation des packages PHP |

### Fonctionnement général

1. L'utilisateur interagit avec l'interface React.
2. Le frontend envoie des requêtes HTTP à l'API.
3. Le backend CodeIgniter traite les demandes et applique les règles métier.
4. Les données sont récupérées ou enregistrées dans MySQL.
5. Le backend retourne une réponse au frontend.
6. React affiche les informations à l'utilisateur.

Cette séparation permet de distinguer la présentation, le traitement métier et la persistance des données.

---

## 5.  Structure générale du projet

```text
BioMita/
│
├── Backend/
│   ├── app/
│   │   ├── Config/
│   │   ├── Controllers/
│   │   ├── Models/
│   │   └── ...
│   ├── public/
│   ├── writable/
│   ├── biomita.sql
│   ├── bio_mita_data.sql
│   ├── composer.json
│   └── spark
│
└── Frontend/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   └── ...
    ├── package.json
    └── ...
```

---

## 6.  Installation et lancement local

### Prérequis

- PHP 8.2 ou version compatible avec le projet.
- Composer.
- Node.js et npm.
- MySQL.
- Git.

### A. Récupérer le projet

```bash
git clone <URL_DU_DEPOT>
cd BioMita
```

### B. Configurer le backend

Se placer dans le dossier Backend :

```bash
cd Backend
```

Installer les dépendances PHP :

```bash
composer install
```

Créer le fichier `.env` à partir du fichier `env` s'il n'existe pas, puis configurer l'environnement :

```ini
CI_ENVIRONMENT = development
```

Configurer également la connexion à MySQL selon les paramètres de l'environnement local :

```ini
database.default.hostname = localhost
database.default.database = biomita
database.default.username = root
database.default.password =
database.default.DBDriver = MySQLi
database.default.port = 3307
```

Importer le script SQL correspondant à la structure et aux données de la base dans phpMyAdmin.

Démarrer le backend :

```bash
php spark serve --port 8081
```

API accessible à :

```text
http://localhost:8081
```

### C. Configurer le frontend

Ouvrir un deuxième terminal :

```bash
cd Frontend
```

Installer les dépendances :

```bash
npm install
```

Démarrer React :

```bash
npm run dev
```

L'interface est généralement accessible à :

```text
http://localhost:5173
```

---

## 7.  Impact et valeur ajoutée

BIO MITA vise à apporter une réponse numérique aux besoins de gestion et de suivi des aires protégées à Madagascar.

Ses principaux apports :

- **Centralisation :** regrouper les informations essentielles dans un même système.
- **Traçabilité :** conserver un historique des activités et des observations.
- **Efficacité opérationnelle :** simplifier les tâches de collecte et de suivi sur le terrain.
- **Aide à la décision :** transformer les données collectées en informations utiles aux responsables.
- **Conservation :** faciliter le suivi des menaces et des observations liées à la biodiversité.

La technologie devient ainsi un outil au service de la gestion durable du patrimoine naturel malgache.

---

## 8.  Perspectives d'évolution

Plusieurs améliorations peuvent renforcer la solution :

- Mode hors ligne pour les agents travaillant dans les zones sans connexion Internet.
- Synchronisation automatique des données après reconnexion.
- Cartographie interactive des observations et des incidents.
- Notifications pour les incidents prioritaires.
- Renforcement des mécanismes de sécurité et de gestion des accès.
- Amélioration des outils d'analyse et de reporting.

---

## 9.  À propos du projet

**BIO MITA** est un projet de développement d'une solution numérique dédiée à la gestion des aires protégées et au suivi de la biodiversité à Madagascar.

Il met en œuvre une architecture frontend/backend, une API REST et une base de données relationnelle pour répondre à des besoins opérationnels concrets.

**Technologies :** React, TypeScript, PHP, CodeIgniter 4, MySQL.

---

*BIO MITA — La technologie au service de la biodiversité malgache.*
# //AXE-CODE

> Application mobile d'apprentissage de la programmation assistée par IA

## Présentation

**AXE-CODE** est une application mobile cross-platform (iOS & Android) qui permet d'apprendre n'importe quel langage de programmation grâce à un assistant IA conversationnel. L'app propose un fil d'actualités tech en temps réel, et un chat intelligent qui s'adapte au niveau de l'utilisateur.

---

## Fonctionnalités

- **Chat IA** — Assistant conversationnel propulsé par Groq (Llama 3.3)
- **Greeting dynamique** — Message d'accueil intelligent selon l'heure de la journée
- **Actus Tech** — Fil d'actualités tech en temps réel
- **Multi-langages** — Python, JavaScript, TypeScript, Dart, React, Rust, SQL, Node.js
- **Historique** — Conversations récentes accessibles via le menu burger
- **Dark mode** — Interface sombre optimisée

---

## Stack Technique

### Frontend

| Technologie                    | Usage                                        |
| ------------------------------ | -------------------------------------------- |
| React Native (Expo)            | Framework mobile cross-platform              |
| Expo Router                    | Navigation par fichiers (file-based routing) |
| TypeScript                     | Typage statique                              |
| React Native Safe Area Context | Gestion des zones sûres                      |

### Backend _(à venir)_

| Technologie           | Usage                  |
| --------------------- | ---------------------- |
| Node.js + Express     | Serveur API REST       |
| Supabase (PostgreSQL) | Base de données + Auth |
| JWT                   | Authentification       |

### IA

| Technologie               | Usage                            |
| ------------------------- | -------------------------------- |
| Groq API                  | Inférence rapide (Llama 3.3 70B) |
| Claude API _(production)_ | Migration prévue en production   |

---

## 📁 Structure du projet

```
axe-code/
├── app/
│   ├── _layout.tsx          → Layout racine (Stack)
│   └── (tabs)/
│       ├── _layout.tsx      → Configuration des onglets
│       ├── index.tsx        →  Écran Home
│       └── two.tsx          → 💬 Écran Chat
├── components/
│   └── DrawerMenu.tsx       → Menu burger latéral
├── constants/
│   └── Colors.ts            → Palette de couleurs
├── services/
│   └── claude.ts            → Service appels IA (Groq)
├── assets/
│   ├── fonts/               → Polices
│   └── images/              → Logos langages
├── app.json                 → Configuration Expo
├── package.json             → Dépendances
└── tsconfig.json            → Configuration TypeScript
```

---

## Installation & Lancement

### Prérequis

- Node.js >= 18
- npm ou yarn
- Expo Go (sur téléphone) ou émulateur Android/iOS

### Cloner le projet

```bash
git clone https://github.com/KingSSSdev/axe-code.git
cd axe-code
```

### Installer les dépendances

```bash
npm install
```

### Configurer les variables d'environnement

Crée un fichier `.env` à la racine :

```env
GROQ_API_KEY=ta_clé_groq_ici
```
ajouter la cleé dans claude.ts au tout debut du fichier 
├── services/
│   └── claude.ts            

### Lancer l'application

```bash
npx expo start
```

Puis scanne le QR code avec **Expo Go** sur ton téléphone.

---

## Variables d'environnement

| Variable            | Description                     | Obligatoire |
| ------------------- | ------------------------------- | ----------- |
| `GROQ_API_KEY`      | Clé API Groq (console.groq.com) | ✅          |
| `SUPABASE_URL`      | URL du projet Supabase          | _(à venir)_ |
| `SUPABASE_ANON_KEY` | Clé publique Supabase           | _(à venir)_ |
| `JWT_SECRET`        | Secret pour les tokens JWT      | _(à venir)_ |

---

## Roadmap

### Phase 1 — Frontend _(en cours)_

- [x] Design UI dark theme
- [x] Écran Home avec greeting dynamique
- [x] Actus Tech scrollables
- [x] Chips de langages de programmation
- [x] Menu burger avec conversations récentes
- [x] Écran Chat avec bulles de messages
- [x] Intégration Groq API (Llama 3.3)
- [ ] Vraies actus via NewsAPI / Dev.to API
- [ ] Navigation Home → Chat avec langage sélectionné
- [ ] Écran détail actu (contenu généré par IA)
- [ ] Authentification (login / register)

### Phase 2 — Backend Node.js _(à venir)_

- [ ] Setup Express + structure API REST
- [ ] Connexion Supabase
- [ ] Routes Auth (register / login / JWT)
- [ ] Route chat → appel Groq/Claude API côté serveur
- [ ] Sauvegarde historique des conversations
- [ ] Déploiement sur Railway

### Phase 3 — Finitions

- [ ] Tests globaux
- [ ] Build APK pour présentation
- [ ] Migration clé API côté backend
- [ ] Déploiement production

---

## Modèle de base de données _(à venir)_

```sql
users          → id, email, pseudo, niveau, created_at
conversations  → id, user_id, langage, created_at
messages       → id, conversation_id, role, contenu, created_at
```

---

## Auteur

Développé par [@KingSSSdev](https://github.com/KingSSSdev)

_Propulsé par //AXE-CODE © 2026_

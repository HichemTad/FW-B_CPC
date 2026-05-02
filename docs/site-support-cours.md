# Site de Support de Cours — Professeurs & Étudiants du Secondaire
> Document de référence pour Claude Design & Claude Code

---

## 1. Vision du projet

Un site web dédié à **une seule matière**, servant deux publics distincts avec une expérience adaptée à chacun : les **professeurs**, qui y trouvent un outil professionnel de préparation et de référence, et les **étudiants**, qui y accèdent à un espace d'apprentissage et de soutien.

Le site centralise les ressources pédagogiques, le programme par année scolaire, et un chatbot intelligent ancré dans les références officielles du cours — avec un ton et une profondeur de contenu calibrés selon le profil de l'utilisateur.

L'objectif est d'être un compagnon spécialisé, fiable et organisé — pas un portail généraliste.

> ⚠️ **Note de conception** : La différenciation précise de l'expérience étudiante est en cours de recherche et sera affinée. Le design et le code doivent être construits de façon à rendre cette couche facilement configurable et évolutive, sans restructurer l'architecture de base.

---

## 2. Public cible

Le site accueille deux profils distincts, avec des besoins et des contextes d'usage différents.

### Professeurs
- **Contexte d'usage** : préparation de cours, recherche de ressources, consultation du programme, questions pédagogiques rapides
- **Attentes** : professionnel, complet, fiable, citant ses sources
- **Niveau de confort tech** : intermédiaire — interface intuitive, pas technique

### Étudiants
- **Contexte d'usage** : révision, compréhension d'une notion, recherche d'exercices, aide rapide via chatbot
- **Attentes** : clair, encourageant, accessible, sans jargon professionnel
- **Niveau de confort tech** : variable — doit fonctionner sans formation préalable

> 🔍 **À affiner** : les besoins précis des étudiants (quelles ressources voir, quel ton pour le chatbot, quelles sections masquer ou adapter) feront l'objet d'une recherche utilisateur. Le design doit anticiper cette évolution sans la forcer.

---

## 3. Architecture du site

### Principe de différenciation par profil

Le site utilise un **système de profil** (professeur / étudiant) pour adapter l'expérience sans dupliquer les pages. Le profil est sélectionné à l'arrivée sur le site (ou détectable via un compte si l'authentification est activée) et persiste en session.

```
Profil "Professeur"  →  accès complet (programme détaillé, ressources toutes catégories, chatbot pédagogique)
Profil "Étudiant"    →  accès adapté (programme simplifié, ressources filtrées, chatbot en mode soutien)
```

> 🔍 **À affiner** : le mécanisme exact de sélection du profil (sélecteur à l'accueil, login, cookie simple) et la liste précise des différences par section sont à définir lors de la recherche utilisateur.

### Pages principales

```
/                        → Accueil (avec sélecteur de profil)
/programme               → Programme par année
/programme/[annee]       → Détail d'une année (ex : /programme/3e, /programme/5e)
/ressources              → Bibliothèque de ressources
/ressources/[categorie]  → Filtrage par type ou thème
/chatbot                 → Assistant IA (comportement adapté au profil)
/a-propos                → Présentation du site
```

---

## 4. Fonctionnalités détaillées

### 4.1 Page d'accueil

- Hero section avec accroche claire sur la matière
- **Sélecteur de profil prominent** : "Je suis professeur / Je suis étudiant(e)" — oriente l'expérience dès l'entrée
- Accès rapide aux 3 sections principales (Programme, Ressources, Chatbot), avec labels adaptés au profil choisi
- Aperçu des dernières ressources ajoutées
- Barre de recherche globale (ressources + programme)

---

### 4.2 Programme par année

**Objectif** : afficher le programme officiel structuré, année par année — avec une lecture adaptée au profil.

**Structure de données pour chaque année :**

```json
{
  "annee": "4e secondaire",
  "objectifs_generaux": ["...", "..."],
  "unites": [
    {
      "titre": "Nom de l'unité",
      "duree_estimee": "6 semaines",
      "competences": ["...", "..."],
      "themes": ["...", "..."],
      "ressources_liees": ["id_ressource_1", "id_ressource_2"]
    }
  ]
}
```

**Différenciation par profil :**

| Élément | Professeur | Étudiant |
|---|---|---|
| Objectifs généraux | Affichés (langage officiel) | Reformulés simplement *(à définir)* |
| Compétences | Toutes, avec codes officiels | Simplifiées ou masquées *(à définir)* |
| Ressources liées | Toutes catégories | Filtrées (ex : pas les évaluations) *(à définir)* |
| Durée estimée | Affichée | Masquée ou reformulée *(à définir)* |

**UI attendue :**
- Navigation latérale ou onglets par année scolaire
- Accordéon ou cards pour chaque unité
- Badges visuels pour les compétences
- Liens directs vers les ressources associées à chaque unité

---

### 4.3 Bibliothèque de ressources

**Objectif** : centraliser fiches, exercices, évaluations, vidéos, liens externes, etc. — avec une visibilité filtrée selon le profil.

**Métadonnées de chaque ressource :**

```json
{
  "id": "unique-id",
  "titre": "Titre de la ressource",
  "type": "fiche | exercice | evaluation | video | lien | sequence",
  "audience": ["professeur", "etudiant"],
  "annees": ["3e", "4e"],
  "themes": ["thème A", "thème B"],
  "description": "Courte description",
  "fichier_url": "...",
  "date_ajout": "2025-01-15",
  "auteur": "Nom ou source"
}
```

> Le champ `audience` permet de cibler chaque ressource. Une ressource peut être visible pour les deux profils ou réservée à l'un d'eux (ex : les corrigés d'évaluation réservés aux professeurs).

**Différenciation par profil :**

| Élément | Professeur | Étudiant |
|---|---|---|
| Types visibles | Tous | Hors évaluations (corrigés) *(à affiner)* |
| Filtre "séquence" | Oui | Non *(à affiner)* |
| Label des types | Langage prof | Langage étudiant (ex : "Fiche de révision") *(à affiner)* |

**UI attendue :**
- Grille de cards filtrables
- Filtres : par année, par type, par thème
- Barre de recherche dans les ressources
- Aperçu rapide au survol ou en modal
- Bouton de téléchargement / lien externe clairement identifié

---

### 4.4 Chatbot pédagogique IA

**Objectif** : un assistant capable de répondre aux questions sur le cours en s'appuyant sur des références définies — avec un ton et une posture adaptés au profil de l'utilisateur.

**Deux modes de fonctionnement (même moteur, system prompts différents) :**

#### Mode Professeur
- Répond aux questions sur le contenu du cours, les méthodes pédagogiques, les compétences à développer
- Cite ses sources (références du cours, documents officiels, ressources du site)
- Indique quand une question dépasse son périmètre de référence
- Ne génère pas de contenus non sourcés présentés comme certains
- Ton : collégial, précis, professionnel

#### Mode Étudiant
- Explique des notions du cours de façon accessible
- Aide à comprendre un exercice sans donner directement la réponse
- Encourage et oriente vers les bonnes ressources du site
- Ton : bienveillant, clair, adapté à l'âge secondaire
- 🔍 **À affiner** : niveau de guidage vs. autonomie, périmètre des questions autorisées, affichage des sources

**Références injectées dans le système (communes aux deux modes) :**
- Programme officiel de la matière (chargé comme contexte)
- Documents pédagogiques référencés sur le site
- Référentiels de compétences nationaux / communautaires

**Interface chatbot :**
- Fenêtre de chat classique (bulles gauche/droite)
- Sources citées affichées sous chaque réponse (collapsed par défaut, expandable) — *pour professeurs, à adapter pour étudiants*
- Suggestions de questions au démarrage (différentes selon le profil)
- Bouton "Nouvelle conversation" / "Effacer"
- Optionnel : bouton "Copier la réponse"

**Paramètre technique :**
- Appel à l'API Anthropic (`claude-sonnet-4-20250514`)
- System prompt sélectionné dynamiquement selon le profil actif
- Historique de conversation maintenu en session

---

## 5. Design & UI

### Principe général

La base visuelle est **commune aux deux profils**. La différenciation passe par le microcopy, les contenus visibles, et une légère variation d'accentuation — pas deux identités visuelles étrangères l'une à l'autre.

> 🔍 **À affiner** : l'intensité de la différenciation visuelle côté étudiant sera précisée après recherche utilisateur. En attendant, construire avec une logique de thème switchable via `ProfileContext`.

---

### 5.1 Design system — Profil Professeur

**Base : Zen Inspired Theme (tweakcn)**
Source : https://tweakcn.com/themes/cmlm03etv000204lh15608kec
Tags : minimal · professional · zen · saas

> ⚙️ **Pour Claude Code** : récupérer les tokens CSS exacts en ouvrant le lien ci-dessus → onglet "Code" → copier le bloc `:root` et `.dark` complet dans `globals.css`. Les valeurs ci-dessous sont la description du thème ; le code source fait foi.

#### Caractéristiques visuelles du thème Zen

- **Fond** : blanc cassé / ivoire (`--background` légèrement chaud, pas blanc pur)
- **Surfaces** : `--card` et `--popover` très proches du fond — faible contraste de surface, look aéré
- **Texte principal** : quasi-noir désaturé (`--foreground` en OKLCH sombre)
- **Accentuation** : neutre froid (gris-bleu ou ardoise) — pas de couleur vive
- **Bordures** : très subtiles (`--border` et `--input` discrets)
- **Border-radius** : minimal (`--radius: 0.3rem` ou similaire) — coins légèrement arrondis, pas ronds
- **Ombres** : absentes ou quasi-absentes — flat design sobre

#### Typographie (à appliquer par-dessus le thème Zen)

```css
/* Titres : serif élégant pour contraster avec l'interface sans-serif */
--font-heading: 'Lora', 'Playfair Display', Georgia, serif;

/* Corps et UI : sans-serif neutre et lisible */
--font-body: 'Inter', 'DM Sans', system-ui, sans-serif;

/* Taille de base généreuse pour la lisibilité professeur */
font-size: 16px; /* base */
line-height: 1.6; /* corps de texte */
```

> Les titres de sections (`h1`, `h2`) utilisent la serif pour une identité éditoriale, les labels UI et le corps de texte restent en sans-serif.

#### Tokens à personnaliser par rapport au thème Zen de base

Ces ajustements sont propres au projet — à appliquer après avoir importé le thème :

```css
:root {
  /* Couleur d'accentuation matière — à définir une fois la matière choisie */
  /* Exemple sciences humaines : ardoise bleutée */
  --accent-subject: oklch(0.45 0.08 240);  /* à remplacer */

  /* Typographie */
  --font-heading: 'Lora', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;

  /* Espacement UI dense mais aéré */
  --spacing-card: 1.25rem;
  --spacing-section: 2.5rem;
}
```

#### Règles UI spécifiques au profil Professeur

**Densité et layout**
- Cards compactes avec hiérarchie forte (titre dominant, métadonnées en `text-sm text-muted-foreground`)
- Pas de grandes zones décoratives sur les pages internes
- Sidebar fixe pour la navigation du programme sur desktop (toutes les années visibles d'un coup)
- Bottom navigation bar sur mobile (plus ergonomique qu'un hamburger pour un usage rapide)

**Programme**
- Unités déployées par défaut sur desktop, repliées sur mobile
- Compétences et ressources liées visibles sans clic supplémentaire
- Pas d'accordéons profonds (max 2 niveaux)

**Ressources**
- Filtres en colonne fixe à gauche sur desktop
- Filtres en drawer bottom sur mobile (bouton "Filtrer" persistant)
- Pas de filtres horizontaux scrollables

**Chatbot**
- Panneau latéral (`Sheet` shadcn/ui) ouvrable depuis n'importe quelle page, pas une page dédiée isolée
- Sur mobile : plein écran
- Sources citées en `Collapsible` sous chaque réponse (fermé par défaut)

**Micro-interactions**
- Transitions courtes : `duration-150` max
- Hover states subtils (légère variation de `--muted`)
- Pas d'animations d'entrée sur les listes ou cards
- État "dernière page visitée" mémorisé en `sessionStorage`

---

### 5.2 Design system — Profil Étudiant

> 🔍 **À définir** — en attente de recherche utilisateur. La base Zen reste, mais les ajustements suivants sont anticipés :
> - `--radius` légèrement augmenté (coins plus ronds, ton moins corporate)
> - Accentuation potentiellement plus chaude ou plus vive
> - Typographie : même body font, titres possiblement en sans-serif aussi (moins éditorial)
> - Cards plus espacées, moins denses
> - Microcopy encourageant ("Explore", "Découvre", vs. "Consulter", "Télécharger")

---

### 5.3 Composants clés à prévoir

| Composant | Usage |
|---|---|
| `NavBar` | Navigation principale, sticky, responsive, badge profil actif |
| `ProfileSwitcher` | Sélecteur de profil (accueil + accessible depuis la navbar) |
| `HeroSection` | Accueil — accroche + CTA (microcopy adapté au profil) |
| `ProgramCard` | Unité du programme, expandable, contenu filtré par profil |
| `ResourceCard` | Ressource avec type, tags, lien (visible selon audience) |
| `FilterBar` | Filtres colonne (desktop) / drawer (mobile), options selon profil |
| `ChatPanel` | Sheet latéral shadcn/ui, plein écran mobile |
| `SourceBadge` | Citation collapsible sous une réponse chatbot |
| `SearchBar` | Recherche globale avec suggestions |
| `YearNav` | Sidebar fixe desktop / select mobile pour les années |

### 5.4 Responsive

- **Mobile-first** — breakpoints Tailwind standard (`sm`, `md`, `lg`)
- Bottom nav bar sur mobile (profil professeur)
- Sidebar programme → select/drawer sur mobile
- Chat panel → plein écran sur mobile
- Filtres colonne → drawer bottom sur mobile

---

## 6. Stack technique recommandée

| Couche | Choix recommandé | Alternatives |
|---|---|---|
| Framework | **Next.js** (App Router) | Nuxt, Astro |
| Styling | **Tailwind CSS** | CSS Modules |
| Composants UI | **shadcn/ui** | Radix UI |
| Chatbot API | **Anthropic API** (`claude-sonnet-4-20250514`) | — |
| Contenu | Fichiers **JSON/MDX** locaux | CMS headless |
| Recherche | **Fuse.js** (client-side) | Algolia |
| Profil utilisateur | **Context React** + cookie/localStorage | Zustand |
| Hébergement | **Vercel** | Netlify |

> Le profil actif (professeur / étudiant) est stocké côté client et injecté dans tous les composants via un `ProfileContext`. Aucune donnée personnelle n'est collectée à ce stade.

---

## 7. Données et contenu

### Contenu à préparer avant développement

- [ ] Programme complet structuré en JSON (par année → unités → compétences)
- [ ] Catalogue initial de ressources (minimum 10–15 pour tester les filtres)
- [ ] Texte du system prompt du chatbot (références officielles incluses)
- [ ] Texte de la page "À propos"
- [ ] Nom, logo et palette de couleurs du site

### Stockage

- Phase 1 : fichiers JSON statiques dans le repo
- Phase 2 (optionnel) : base de données (Supabase, PocketBase) pour permettre l'ajout de ressources sans déploiement

---

## 8. Priorités de développement

### Phase 1 — MVP

1. Structure du site (routing, layout, navbar)
2. `ProfileContext` + sélecteur de profil (professeur / étudiant)
3. Page Programme (une seule année, contenu différencié basique)
4. Page Ressources (grille + filtres basiques + filtrage par audience)
5. Chatbot fonctionnel avec deux system prompts (un par profil)

### Phase 2 — Enrichissement

6. Toutes les années dans le programme
7. Recherche globale
8. Filtres avancés dans les ressources
9. Sources cliquables dans le chatbot
10. Affinage de l'expérience étudiant (selon résultats de recherche utilisateur)

### Phase 3 — Optionnel

11. Authentification professeur (espace contributeur)
12. Ajout de ressources via formulaire
13. Fonctionnalités étudiantes avancées (quiz, progression, favoris)

---

## 9. Contraintes et principes

- **Double audience, architecture unique** — une seule base de code, pas deux sites séparés ; la différenciation passe par le profil actif
- **Contenu vérifiable** — le chatbot doit citer ses sources, pas improviser
- **Maintenable** — le contenu (programme, ressources) doit être modifiable sans toucher au code
- **Accessible** — contrastes suffisants, navigation clavier, textes alternatifs
- **Évolutif** — la couche "expérience étudiant" est en cours de définition ; le code doit être écrit pour accueillir ces précisions sans refactoring majeur
- **Pas de données personnelles** — aucune collecte côté étudiant ou professeur à ce stade

---

## 10. Questions ouvertes à trancher

### Sur la matière et le contexte
- [ ] Quelle matière exactement ? (détermine le programme, les couleurs, le ton)
- [ ] Quel système scolaire de référence ? (Belgique francophone, France, autre)
- [ ] Le contenu est-il multilingue (fr/nl) ou uniquement en français ?
- [ ] Y a-t-il un logo ou une charte graphique existante ?

### Sur la différenciation professeur / étudiant *(recherche en cours)*
- [ ] Quelles sections du programme l'étudiant voit-il ? (même contenu reformulé, ou sous-ensemble ?)
- [ ] Quels types de ressources sont visibles pour les étudiants ? (les corrigés sont-ils masqués ?)
- [ ] Le chatbot étudiant peut-il répondre à des questions hors cours (méthode de travail, orientation) ?
- [ ] Y a-t-il des fonctionnalités exclusives étudiants ? (ex : quiz d'auto-évaluation, suivi de progression)
- [ ] La sélection du profil est-elle persistante (cookie) ou demandée à chaque visite ?

### Sur l'accès et l'authentification
- [ ] Le chatbot est-il accessible sans compte, ou réservé aux utilisateurs connectés ?
- [ ] Les professeurs ont-ils un espace contributeur (ajout de ressources) ?
- [ ] Y a-t-il une notion de classe ou de groupe pour les étudiants ?

# CLAUDE.md — Site de Support de Cours

> Brief complet : `docs/site-support-cours.md` — consulter pour design system détaillé, architecture des données et différenciation des profils.

---

## Projet

Site web pédagogique dédié à **une seule matière**, pour deux publics : **professeurs** (accès complet) et **étudiants** (accès adapté, en cours de définition). Une seule base de code, différenciation via `ProfileContext`.

---

## Stack

| Couche | Choix |
|---|---|
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Composants | shadcn/ui |
| Chatbot | Anthropic API `claude-sonnet-4-20250514` |
| Contenu | JSON/MDX statiques dans `/data` |
| Recherche | Fuse.js |
| Profil | React Context + cookie |
| Hébergement | Vercel |

---

## Structure des pages

```
/                     → Accueil + sélecteur de profil
/programme            → Programme par année
/programme/[annee]    → Détail d'une année
/ressources           → Bibliothèque de ressources
/ressources/[cat]     → Filtrage
/chatbot              → Assistant IA (comportement selon profil)
/a-propos             → Présentation
```

---

## ProfileContext

- Valeurs : `"professeur"` | `"etudiant"`
- Persisté en cookie/localStorage
- Injecté dans tous les composants — ne jamais hardcoder un profil
- Sélectionné via `ProfileSwitcher` à l'accueil et dans la navbar

---

## Design system

Base : **Zen Inspired Theme** (tweakcn)
→ https://tweakcn.com/themes/cmlm03etv000204lh15608kec
→ Copier le CSS `:root` + `.dark` depuis l'onglet "Code" dans `globals.css`

**Typo par-dessus le thème Zen :**
```css
--font-heading: 'Lora', Georgia, serif;   /* h1, h2 */
--font-body: 'Inter', system-ui, sans-serif; /* tout le reste */
/* base: 16px, line-height: 1.6 */
```

**Profil Professeur — règles clés :**
- Cards compactes, hiérarchie forte, pas de zones décoratives sur pages internes
- Programme : sidebar fixe desktop, unités déployées par défaut
- Ressources : filtres en colonne fixe desktop / drawer bottom mobile
- Chatbot : `Sheet` shadcn/ui latéral (pas une page isolée), plein écran mobile
- Transitions : `duration-150` max, pas d'animations d'entrée sur listes

**Profil Étudiant — à définir** (voir `docs/site-support-cours.md` §5.2)

---

## Composants à créer

`NavBar` · `ProfileSwitcher` · `HeroSection` · `ProgramCard` · `ResourceCard` · `FilterBar` · `ChatPanel` · `SourceBadge` · `SearchBar` · `YearNav`

---

## Schémas de données

**Unité du programme :**
```ts
type Unite = {
  titre: string
  duree_estimee: string
  competences: string[]
  themes: string[]
  ressources_liees: string[] // ids
}
```

**Ressource :**
```ts
type Ressource = {
  id: string
  titre: string
  type: 'fiche' | 'exercice' | 'evaluation' | 'video' | 'lien' | 'sequence'
  audience: ('professeur' | 'etudiant')[]
  annees: string[]
  themes: string[]
  description: string
  fichier_url: string
  date_ajout: string
  auteur: string
}
```

---

## Principes non négociables

- **Une seule base de code** — jamais de duplication de pages par profil
- **Contenu découplé du code** — programme et ressources dans `/data/*.json`
- **Chatbot sourcé** — deux system prompts distincts, sources citées en `Collapsible`
- **Pas de données personnelles** collectées
- **Expérience étudiant évolutive** — écrire le code pour accueillir des précisions futures sans refactoring

---

## Phases

**Phase 1 (MVP) :** layout + ProfileContext + Programme (1 année) + Ressources (filtres basiques) + Chatbot (2 prompts)
**Phase 2 :** toutes les années, recherche globale, filtres avancés, sources cliquables
**Phase 3 :** auth professeur, ajout de ressources, fonctionnalités étudiantes avancées

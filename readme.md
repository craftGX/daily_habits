# Cours JavaScript + CSS — Tableau de suivi des habitudes

**Durée : 1 h 30**  
**Niveau : intermédiaire**  
**Projet :** créer une petite application qui permet de suivre ses habitudes quotidiennes, de cocher celles qui sont réalisées et de visualiser automatiquement sa progression.

## Objectifs de la séance

À la fin de ce cours, tu sauras :
- manipuler les dates avec l'objet `Date` ;
- trier un tableau d'objets avec `sort()` ;
- utiliser `classList.toggle()` pour modifier l'apparence d'un élément ;
- transmettre une valeur JavaScript au CSS avec `style.setProperty()` ;
- créer une barre de progression animée ;
- améliorer l'accessibilité et le responsive avec CSS.

---

# 1. JavaScript — 20 minutes

## Notion 1 : manipuler les dates avec `Date`

JavaScript possède un objet intégré appelé `Date`. Il permet de récupérer la date actuelle et de formater une date.

```js
const maintenant = new Date();

console.log(maintenant);
console.log(maintenant.getDate());       // Jour du mois
console.log(maintenant.getMonth() + 1);  // Mois (de 1 à 12)
console.log(maintenant.getFullYear());   // Année
```

Attention : `getMonth()` commence à zéro. Janvier vaut `0`, février vaut `1`, etc. Il faut donc ajouter `1` pour obtenir le numéro habituel du mois.

Pour afficher une date lisible en français :

```js
const dateLisible = new Date().toLocaleDateString("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

console.log(dateLisible);
```

### Exercice 1

1. Crée une variable `aujourdHui` contenant la date actuelle.
2. Affiche le jour, le mois et l'année dans la console.
3. Affiche une phrase comme : `Nous sommes vendredi 18 décembre 2026`.

## Notion 2 : trier des objets avec `sort()`

`sort()` permet de classer les éléments d'un tableau. Pour trier des nombres, utilise une fonction de comparaison.

```js
const nombres = [40, 5, 100, 12];

nombres.sort((a, b) => a - b);

console.log(nombres); // [5, 12, 40, 100]
```

Pour trier des objets selon une propriété :

```js
const habitudes = [
  { nom: "Lire", priorite: 2 },
  { nom: "Sport", priorite: 1 },
  { nom: "Réviser", priorite: 3 }
];

habitudes.sort((a, b) => a.priorite - b.priorite);

console.log(habitudes);
```

- `a.priorite - b.priorite` : ordre croissant.
- `b.priorite - a.priorite` : ordre décroissant.

À retenir : `sort()` modifie le tableau d'origine. Si tu veux garder le tableau initial, tu peux trier une copie avec `[...habitudes].sort(...)`.

### Exercice 2

Crée un tableau de trois habitudes contenant `nom` et `priorite`. Trie-les de la priorité la plus élevée à la plus faible.

## Notion 3 : modifier une classe CSS depuis JavaScript

La propriété `classList` permet de gérer les classes CSS d'un élément.

```js
const carte = document.querySelector(".carte");

carte.classList.add("active");       // Ajoute une classe
carte.classList.remove("active");    // Retire une classe
carte.classList.toggle("active");    // Ajoute ou retire selon l'état
```

`toggle()` est très pratique pour une case cochée, un menu ou un thème.

### Exercice 3

Crée un bouton et une carte. Au clic sur le bouton, utilise `classList.toggle("active")` pour changer la couleur de la carte.

---

# 2. CSS — 20 minutes

## Notion 1 : `clamp()` pour des tailles adaptatives

`clamp(minimum, valeurPréférée, maximum)` permet de créer une taille qui s'adapte à l'écran tout en restant dans des limites.

```css
h1 {
  font-size: clamp(1.6rem, 4vw, 2.6rem);
}

.conteneur {
  width: min(92%, 900px);
}
```

- `1.6rem` : taille minimale.
- `4vw` : taille qui évolue avec la largeur de l'écran.
- `2.6rem` : taille maximale.

## Notion 2 : les transitions

Une transition rend un changement CSS progressif.

```css
.bouton {
  background: #167a52;
  transform: translateY(0);
  transition: background-color 200ms ease, transform 200ms ease;
}

.bouton:hover {
  background: #0e593b;
  transform: translateY(-2px);
}
```

Tu peux animer `opacity`, `transform`, `background-color`, `width` et beaucoup d'autres propriétés. Évite d'animer inutilement des propriétés coûteuses comme `top`, `left` ou de grandes mises en page.

## Notion 3 : `:focus-visible` et `accent-color`

`:focus-visible` rend visible le focus clavier sans forcément afficher le même contour lors d'un clic souris.

```css
button:focus-visible,
input:focus-visible {
  outline: 3px solid #f0a52b;
  outline-offset: 3px;
}

input[type="checkbox"] {
  accent-color: #167a52;
}
```

Ces propriétés améliorent l'accessibilité : on peut naviguer au clavier et les cases à cocher reprennent la couleur principale de l'application.

### Exercice CSS

Crée une carte avec :
- une largeur maximale de 320 px ;
- un titre utilisant `clamp()` ;
- un bouton avec une transition ;
- un contour `:focus-visible` bien visible.

---

# 3. Mini-projet — 40 minutes

## Projet : Daily Habits

Tu vas créer un tableau de suivi quotidien avec :
- une liste d'habitudes ;
- une case à cocher pour chaque habitude ;
- une barre de progression animée ;
- un pourcentage de réussite ;
- un compteur `habitudes réalisées / total` ;
- un tri par priorité ;
- une date affichée en français ;
- une sauvegarde dans `localStorage`.

### Étape 1 — Préparer les fichiers

Dans VS Code, crée un dossier `daily-habits` contenant :

```text
daily-habits/
├── index.html
├── style.css
└── script.js
```

### Étape 2 — Construire le HTML

Dans `index.html`, crée :
1. le titre et la date ;
2. une zone de statistiques ;
3. une barre de progression ;
4. une liste vide qui recevra les habitudes ;
5. un formulaire avec le nom et la priorité d'une nouvelle habitude.

Les identifiants à utiliser sont :
- `todayDate`
- `completedCount`
- `totalCount`
- `progressPercent`
- `progressBar`
- `habitList`
- `habitForm`
- `habitName`
- `habitPriority`

Relie `style.css` dans le `<head>` et `script.js` juste avant `</body>`.

### Étape 3 — Créer le CSS

Ton interface doit être :
- lisible sur ordinateur et smartphone ;
- centrée avec une largeur maximale ;
- composée de cartes avec des coins arrondis ;
- verte, avec un fond clair ;
- animée lorsque la progression évolue.

Prévois les classes `.habit-item`, `.habit-item.is-done`, `.progress-fill` et `.delete-button`.

### Étape 4 — Programmer le JavaScript

Structure ton code avec les fonctions suivantes :

| Fonction | Rôle |
|---|---|
| `getTodayKey()` | Retourner une date stable au format `AAAA-MM-JJ` |
| `loadHabits()` | Charger les habitudes sauvegardées |
| `saveHabits()` | Sauvegarder dans `localStorage` |
| `renderHabits()` | Afficher les habitudes |
| `updateProgress()` | Calculer et afficher la progression |
| `addHabit(name, priority)` | Ajouter une habitude |
| `deleteHabit(id)` | Supprimer une habitude |

Chaque habitude doit être un objet de cette forme :

```js
{
  id: 1,
  name: "Lire 20 minutes",
  priority: 1,
  done: false
}
```

### Étape 5 — La fonctionnalité qui combine JS et CSS

C'est le point central du projet.

JavaScript calcule le pourcentage :

```js
const percentage = total === 0
  ? 0
  : Math.round((completed / total) * 100);
```

Puis JavaScript transmet cette valeur à une variable CSS :

```js
progressBar.style.setProperty("--progress", `${percentage}%`);
```

Le CSS utilise cette variable :

```css
.progress-fill {
  width: var(--progress, 0%);
  transition: width 400ms ease;
}
```

Ainsi, JavaScript calcule la donnée et CSS gère l'affichage animé. C'est une manière propre de faire communiquer les deux langages.

### Étape 6 — Tests

Vérifie les cas suivants :
1. Au premier lancement, aucune habitude n'est affichée.
2. Ajoute « Lire 20 minutes » avec priorité 1.
3. Ajoute « Faire du sport » avec priorité 2.
4. Coche une habitude : le compteur et la barre doivent changer.
5. Recharge la page : les données doivent être conservées.
6. Supprime une habitude : les statistiques doivent être recalculées.
7. Réduis la largeur de la fenêtre : l'application doit rester lisible.

---

# 4. Bilan — 10 minutes

Sans regarder le cours, explique avec tes mots :

1. Pourquoi faut-il ajouter `1` à `getMonth()` ?
2. Quelle différence entre `a.priorite - b.priorite` et `b.priorite - a.priorite` ?
3. À quoi sert `classList.toggle()` ?
4. À quoi sert `clamp()` ?
5. Pourquoi utiliser `transition` sur la barre de progression ?
6. Comment JavaScript transmet-il le pourcentage au CSS ?

## Défi supplémentaire

Ajoute un bouton « Tout décocher » qui remet toutes les habitudes à `done: false`, sauvegarde les changements et actualise la progression.

## Conseils de travail

- Commence par faire fonctionner le HTML.
- Ajoute le CSS progressivement.
- Programme une fonction JavaScript à la fois.
- Ouvre la console du navigateur avec `F12` si quelque chose ne fonctionne pas.
- Ne copie pas immédiatement la correction : essaie d'abord chaque étape.

La correction complète se trouve dans le fichier `corrige.md`.

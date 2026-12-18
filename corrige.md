# Correction détaillée — Daily Habits

Cette correction fournit une version fonctionnelle du mini-projet. Crée les trois fichiers dans le dossier `daily-habits`.

## 1. `index.html`

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daily Habits — Suivi quotidien</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="app">
    <header class="app-header">
      <p class="eyebrow">MON ESPACE PERSONNEL</p>
      <h1>Mes habitudes</h1>
      <p id="todayDate" class="today-date"></p>
    </header>

    <section class="summary-card" aria-label="Progression quotidienne">
      <div class="summary-top">
        <div>
          <p class="summary-label">Ma progression</p>
          <p class="summary-number">
            <span id="completedCount">0</span>
            <span class="summary-separator">/</span>
            <span id="totalCount">0</span>
            <span class="summary-unit">habitudes</span>
          </p>
        </div>
        <strong id="progressPercent" class="percentage">0 %</strong>
      </div>

      <div
        class="progress-track"
        role="progressbar"
        aria-label="Progression des habitudes"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        id="progressTrack"
      >
        <div class="progress-fill" id="progressBar"></div>
      </div>
      <p id="progressMessage" class="progress-message">Chaque petit effort compte.</p>
    </section>

    <section class="habits-section">
      <div class="section-heading">
        <div>
          <h2>Ma liste du jour</h2>
          <p>Coche une habitude quand elle est réalisée.</p>
        </div>
      </div>
      <ul id="habitList" class="habit-list" aria-live="polite"></ul>
      <p id="emptyMessage" class="empty-message">
        Aucune habitude pour le moment. Ajoute ta première habitude ci-dessous.
      </p>
    </section>

    <section class="form-card">
      <h2>Ajouter une habitude</h2>
      <form id="habitForm">
        <div class="field">
          <label for="habitName">Nom de l'habitude</label>
          <input
            type="text"
            id="habitName"
            maxlength="60"
            placeholder="Ex. Lire 20 minutes"
            required
          >
        </div>

        <div class="field">
          <label for="habitPriority">Priorité</label>
          <select id="habitPriority">
            <option value="1">Haute</option>
            <option value="2" selected>Moyenne</option>
            <option value="3">Basse</option>
          </select>
        </div>

        <button class="add-button" type="submit">+ Ajouter</button>
      </form>
    </section>

    <p class="footer-note">Tes habitudes sont enregistrées sur cet appareil.</p>
  </main>
</body>
</html>
```

### Explication

- `defer` demande au navigateur de télécharger le JavaScript puis de l'exécuter après l'analyse du HTML. Les éléments existent donc lorsque le script les recherche.
- `label for="habitName"` relie le texte du label au champ correspondant.
- `aria-live="polite"` permet aux technologies d'assistance d'être informées des changements de la liste.
- Les attributs `role="progressbar"` et `aria-valuenow` donnent des informations accessibles sur la progression.

---

## 2. `style.css`

```css
:root {
  --primary: #167a52;
  --primary-dark: #105c3d;
  --primary-light: #e2f4e9;
  --background: #f3f7f4;
  --surface: #ffffff;
  --text: #20342a;
  --muted: #718078;
  --border: #dce8df;
  --danger: #c33d3d;
  --radius: 18px;
  --shadow: 0 8px 24px rgba(24, 70, 45, 0.07);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  background: var(--background);
  color: var(--text);
  font-family: Arial, Helvetica, sans-serif;
}

button,
input,
select {
  font: inherit;
}

.app {
  width: min(100%, 760px);
  margin: 0 auto;
}

.app-header {
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 8px;
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
}

.today-date {
  margin: 10px 0 0;
  color: var(--muted);
  text-transform: capitalize;
}

.summary-card,
.form-card,
.habits-section {
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.summary-card {
  margin-bottom: 24px;
}

.summary-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.summary-label,
.summary-number,
.progress-message {
  margin: 0;
}

.summary-label {
  margin-bottom: 8px;
  color: var(--muted);
  font-size: 0.9rem;
}

.summary-number {
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 800;
}

.summary-separator,
.summary-unit {
  color: var(--muted);
}

.summary-unit {
  font-size: 0.9rem;
  font-weight: 400;
}

.percentage {
  color: var(--primary);
  font-size: clamp(1.5rem, 4vw, 2rem);
}

.progress-track {
  overflow: hidden;
  height: 14px;
  border-radius: 999px;
  background: #e8eee9;
}

.progress-fill {
  width: var(--progress, 0%);
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #39a875, var(--primary));
  transition: width 400ms ease;
}

.progress-message {
  margin-top: 12px;
  color: var(--muted);
  font-size: 0.9rem;
}

.habits-section {
  margin-bottom: 24px;
}

.section-heading {
  margin-bottom: 18px;
}

.section-heading h2,
.form-card h2 {
  margin: 0;
  font-size: 1.25rem;
}

.section-heading p {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.habit-list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.habit-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 13px;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.habit-item.is-done {
  border-color: #b8dfc7;
  background: var(--primary-light);
}

.habit-checkbox {
  width: 21px;
  height: 21px;
  flex: 0 0 auto;
  accent-color: var(--primary);
  cursor: pointer;
}

.habit-info {
  min-width: 0;
  flex: 1;
}

.habit-name {
  display: block;
  overflow-wrap: anywhere;
  font-weight: 700;
}

.habit-item.is-done .habit-name {
  color: var(--muted);
  text-decoration: line-through;
}

.habit-priority {
  display: inline-block;
  margin-top: 5px;
  color: var(--muted);
  font-size: 0.78rem;
}

.delete-button {
  padding: 8px 10px;
  border: 0;
  border-radius: 9px;
  background: #fff0f0;
  color: var(--danger);
  cursor: pointer;
  transition: background-color 180ms ease, transform 180ms ease;
}

.delete-button:hover {
  background: #ffdddd;
  transform: translateY(-1px);
}

.empty-message {
  margin: 14px 0 0;
  color: var(--muted);
  line-height: 1.5;
}

.form-card h2 {
  margin-bottom: 18px;
}

#habitForm {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 150px auto;
  align-items: end;
  gap: 12px;
}

.field {
  display: grid;
  gap: 7px;
}

.field label {
  font-size: 0.85rem;
  font-weight: 700;
}

.field input,
.field select {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: white;
  color: var(--text);
}

.add-button {
  min-height: 44px;
  padding: 10px 16px;
  border: 0;
  border-radius: 10px;
  background: var(--primary);
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 180ms ease, transform 180ms ease;
}

.add-button:hover {
  background: var(--primary-dark);
  transform: translateY(-2px);
}

button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #e7a52d;
  outline-offset: 3px;
}

.footer-note {
  margin: 18px 0 0;
  color: var(--muted);
  font-size: 0.8rem;
  text-align: center;
}

@media (max-width: 620px) {
  body {
    padding: 20px 12px;
  }

  .summary-card,
  .form-card,
  .habits-section {
    padding: 18px;
  }

  #habitForm {
    grid-template-columns: 1fr;
  }

  .add-button {
    width: 100%;
  }

  .habit-item {
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

### Explication CSS

- `:root` contient les variables de couleurs et de dimensions. On peut ainsi modifier le thème à un seul endroit.
- `width: min(100%, 760px)` signifie que l'application prend toute la largeur disponible sans dépasser 760 px.
- `clamp()` adapte la taille du titre à la largeur de l'écran.
- `grid-template-columns: minmax(0, 1fr) 150px auto` crée trois colonnes pour le formulaire.
- `accent-color` personnalise la case à cocher native.
- `:focus-visible` donne un repère visible à la navigation au clavier.
- `prefers-reduced-motion` réduit les animations si la personne a demandé à son système de limiter les mouvements.

---

## 3. `script.js`

```js
const todayDate = document.querySelector("#todayDate");
const completedCount = document.querySelector("#completedCount");
const totalCount = document.querySelector("#totalCount");
const progressPercent = document.querySelector("#progressPercent");
const progressBar = document.querySelector("#progressBar");
const progressTrack = document.querySelector("#progressTrack");
const progressMessage = document.querySelector("#progressMessage");

const habitList = document.querySelector("#habitList");
const emptyMessage = document.querySelector("#emptyMessage");

const habitForm = document.querySelector("#habitForm");
const habitNameInput = document.querySelector("#habitName");
const habitPriorityInput = document.querySelector("#habitPriority");

const STORAGE_KEY = "daily-habits-v1";

let habits = loadHabits();

// --------------------------------------------------
// 1. DATE DU JOUR
// --------------------------------------------------

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function displayTodayDate() {
  todayDate.textContent = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// --------------------------------------------------
// 2. CHARGEMENT ET SAUVEGARDE
// --------------------------------------------------

function loadHabits() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return [];
    }

    const parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) {
      return [];
    }

    return parsedData;
  } catch (error) {
    console.error("Impossible de charger les habitudes :", error);
    return [];
  }
}

function saveHabits() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error("Impossible de sauvegarder les habitudes :", error);
    alert("La sauvegarde a échoué. Vérifie l'espace disponible du navigateur.");
  }
}

// --------------------------------------------------
// 3. AFFICHAGE DES HABITUDES
// --------------------------------------------------

function renderHabits() {
  habitList.replaceChildren();

  // On trie une copie : le tableau habits conserve son ordre d'origine.
  const sortedHabits = [...habits].sort(
    (a, b) => a.priority - b.priority
  );

  sortedHabits.forEach((habit) => {
    const item = document.createElement("li");
    item.className = "habit-item";

    if (habit.done) {
      item.classList.add("is-done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "habit-checkbox";
    checkbox.checked = habit.done;
    checkbox.dataset.id = String(habit.id);
    checkbox.setAttribute("aria-label", `Terminer : ${habit.name}`);

    const info = document.createElement("div");
    info.className = "habit-info";

    const name = document.createElement("span");
    name.className = "habit-name";
    name.textContent = habit.name;

    const priority = document.createElement("small");
    priority.className = "habit-priority";
    priority.textContent = getPriorityLabel(habit.priority);

    info.append(name, priority);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.id = String(habit.id);
    deleteButton.textContent = "Supprimer";
    deleteButton.setAttribute("aria-label", `Supprimer : ${habit.name}`);

    item.append(checkbox, info, deleteButton);
    habitList.append(item);
  });

  emptyMessage.hidden = habits.length > 0;

  updateProgress();
}

function getPriorityLabel(priority) {
  const labels = {
    1: "Priorité haute",
    2: "Priorité moyenne",
    3: "Priorité basse"
  };

  return labels[priority] ?? "Priorité non définie";
}

// --------------------------------------------------
// 4. CALCUL ET AFFICHAGE DE LA PROGRESSION
// --------------------------------------------------

function updateProgress() {
  const total = habits.length;
  const completed = habits.filter((habit) => habit.done).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  completedCount.textContent = completed;
  totalCount.textContent = total;
  progressPercent.textContent = `${percentage} %`;

  // Communication entre JavaScript et CSS :
  progressBar.style.setProperty("--progress", `${percentage}%`);

  // Mise à jour des informations accessibles de la barre.
  progressTrack.setAttribute("aria-valuenow", String(percentage));

  if (total === 0) {
    progressMessage.textContent = "Ajoute une habitude pour commencer.";
  } else if (percentage === 100) {
    progressMessage.textContent = "Bravo ! Toutes tes habitudes sont réalisées.";
  } else if (percentage >= 50) {
    progressMessage.textContent = "Très bien, continue tes efforts !";
  } else {
    progressMessage.textContent = "Chaque petit effort compte.";
  }
}

// --------------------------------------------------
// 5. AJOUT D'UNE HABITUDE
// --------------------------------------------------

function addHabit(name, priority) {
  const newHabit = {
    id: Date.now(),
    name,
    priority,
    done: false
  };

  habits.push(newHabit);
  saveHabits();
  renderHabits();
}

// --------------------------------------------------
// 6. SUPPRESSION D'UNE HABITUDE
// --------------------------------------------------

function deleteHabit(id) {
  habits = habits.filter((habit) => habit.id !== id);

  saveHabits();
  renderHabits();
}

// --------------------------------------------------
// 7. ÉVÉNEMENTS
// --------------------------------------------------

habitForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = habitNameInput.value.trim();
  const priority = Number(habitPriorityInput.value);

  if (name === "") {
    alert("Saisis le nom de ton habitude.");
    habitNameInput.focus();
    return;
  }

  if (![1, 2, 3].includes(priority)) {
    alert("Choisis une priorité valide.");
    return;
  }

  addHabit(name, priority);

  habitForm.reset();
  habitPriorityInput.value = "2";
  habitNameInput.focus();
});

// Un seul écouteur gère les cases à cocher de toute la liste.
habitList.addEventListener("change", (event) => {
  if (!event.target.matches(".habit-checkbox")) {
    return;
  }

  const id = Number(event.target.dataset.id);
  const habit = habits.find((item) => item.id === id);

  if (!habit) {
    return;
  }

  habit.done = event.target.checked;

  saveHabits();
  renderHabits();
});

// Délégation d'événement pour les boutons de suppression.
habitList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");

  if (!button || !habitList.contains(button)) {
    return;
  }

  const id = Number(button.dataset.id);
  deleteHabit(id);
});

// --------------------------------------------------
// 8. INITIALISATION
// --------------------------------------------------

displayTodayDate();
renderHabits();
```

---

## 4. Explications des notions importantes

### A. Pourquoi `getMonth() + 1` ?

Les mois de JavaScript sont numérotés de 0 à 11. Le mois de décembre vaut donc `11`. Ajouter `1` donne le numéro courant, de 1 à 12.

### B. Pourquoi `padStart(2, "0")` ?

Cette méthode ajoute un zéro devant un nombre qui ne contient qu'un chiffre.

```js
String(4).padStart(2, "0"); // "04"
```

Cela permet de fabriquer une clé de date stable comme `2026-12-18`.

### C. Pourquoi trier avec `[...habits].sort()` ?

`sort()` modifie le tableau sur lequel il est appelé. L'opérateur `...` crée ici une copie superficielle du tableau. On trie la copie sans changer l'ordre du tableau principal.

### D. Pourquoi `classList.add()` ?

La classe `.is-done` est ajoutée à la ligne quand l'habitude est terminée. Le CSS change alors son fond et barre le texte.

### E. Comment JavaScript communique avec CSS ?

Cette instruction :

```js
progressBar.style.setProperty("--progress", "60%");
```

modifie la variable CSS `--progress` directement sur la barre. La règle CSS `width: var(--progress, 0%)` utilise ensuite cette valeur. La transition CSS rend le changement progressif.

### F. Pourquoi `textContent` plutôt que `innerHTML` ?

Le nom d'une habitude est saisi par l'utilisateur. `textContent` l'insère comme du texte et évite de traiter une saisie comme du code HTML. C'est une bonne habitude de sécurité.

### G. Pourquoi `filter()` pour supprimer ?

`filter()` fabrique un nouveau tableau avec les éléments qui respectent une condition. Ici, on conserve toutes les habitudes dont l'identifiant est différent de celui à supprimer.

### H. Pourquoi `try...catch` avec `localStorage` ?

Une donnée enregistrée peut être illisible ou la sauvegarde peut échouer. `try...catch` évite que l'application s'arrête brutalement si une erreur survient.

---

## 5. Vérification du résultat

Effectue ce test :

| Action | Résultat attendu |
|---|---|
| Ajouter « Lire 20 minutes » | 1 habitude, 0 % |
| Ajouter « Faire du sport » | 2 habitudes, 0 % |
| Cocher « Lire 20 minutes » | 1 / 2, 50 % |
| Cocher la deuxième | 2 / 2, 100 % |
| Décocher une habitude | 1 / 2, 50 % |
| Supprimer une habitude | Le total et le pourcentage sont recalculés |
| Recharger la page | Les habitudes et leur état sont conservés |

## 6. Attention : portée de la sauvegarde

Cette version conserve les habitudes et leur état dans le navigateur. Elle ne réinitialise pas automatiquement les cases à cocher à minuit : les données restent telles qu'elles ont été enregistrées jusqu'à ce que l'utilisateur les modifie.

La fonction `getTodayKey()` est préparée pour une évolution future, par exemple un historique quotidien. Pour gérer un vrai suivi par date, il faudra enregistrer l'état de chaque habitude séparément pour chaque journée.

## 7. Exercices supplémentaires et corrections attendues

### Exercice 1 — Bouton « Tout décocher »

Ajoute un bouton dans le HTML :

```html
<button type="button" id="resetHabits">Tout décocher</button>
```

Puis dans `script.js` :

```js
const resetHabitsButton = document.querySelector("#resetHabits");

resetHabitsButton.addEventListener("click", () => {
  habits = habits.map((habit) => ({
    ...habit,
    done: false
  }));

  saveHabits();
  renderHabits();
});
```

`map()` crée un nouveau tableau. Pour chaque habitude, on recopie ses propriétés avec `...habit`, puis on remplace `done` par `false`.

### Exercice 2 — Trier par priorité décroissante

Dans `renderHabits()`, remplace :

```js
const sortedHabits = [...habits].sort(
  (a, b) => a.priority - b.priority
);
```

par :

```js
const sortedHabits = [...habits].sort(
  (a, b) => b.priority - a.priority
);
```

La priorité 3 apparaîtra alors avant la priorité 1. Dans notre convention, la priorité 1 est la plus haute : conserve donc le premier tri pour le comportement logique du projet.

### Exercice 3 — Afficher un message selon le pourcentage

La fonction `updateProgress()` contient déjà trois cas :
- aucune habitude ;
- toutes les habitudes terminées ;
- progression supérieure ou égale à 50 % ;
- progression inférieure à 50 %.

Tu peux modifier les phrases et ajouter un nouveau palier, par exemple `percentage >= 75`.

---

## 8. Dépannage

Si l'application ne fonctionne pas :

1. Vérifie que les trois fichiers portent exactement les noms `index.html`, `style.css` et `script.js`.
2. Vérifie que les trois fichiers sont dans le même dossier.
3. Ouvre la page dans le navigateur et appuie sur `F12`, puis sur l'onglet Console.
4. Vérifie qu'il n'y a pas d'erreur de syntaxe ou d'identifiant HTML incorrect.
5. Si les anciennes données gênent les essais, ouvre les outils de développement, onglet Application/Stockage local, puis supprime uniquement la clé `daily-habits-v1`.

**Conseil :** recopie d'abord le projet sans le défi supplémentaire. Quand l'ajout, la coche, la suppression, la progression et la sauvegarde fonctionnent, ajoute le bouton « Tout décocher ».

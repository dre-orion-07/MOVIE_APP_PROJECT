# 🎬 CineVault — Movie Discovery App

A clean, responsive movie discovery app built with **HTML, CSS, and vanilla JavaScript** — no frameworks, no build tools, no API key required. Browse a curated library of classic and modern films, filter by genre, search by title or director, and open a detail modal for each film.

---

## 📋 Project Spec

**Project name:** CineVault  
**Type:** Frontend static web app  
**Stack:** HTML5 · CSS3 · Vanilla JavaScript (ES6+)  
**Deployment:** GitHub Pages  

### Goal
Build a movie library UI that demonstrates:
- DOM manipulation with vanilla JS
- Reusable component pattern (`createCard` factory function)
- Real-time search with debouncing
- Genre filtering via state management
- Accessible modal for detail view
- Responsive grid layout (mobile → desktop)

### Core Features
| Feature | Implementation |
|---|---|
| Movie cards grid | CSS `auto-fill` grid, JS card factory |
| Search by title/director | Input event + debounce timer |
| Filter by genre | Button group toggling state |
| Movie detail modal | DOM overlay, keyboard/click dismissal |
| Responsive layout | CSS Grid + media queries |
| Accessibility | `aria-label`, `role`, keyboard nav, focus management |
| No broken images | `onerror` fallback on all `<img>` tags |

### Data
12 curated films stored as a static JS array (`MOVIES_DATA`). Poster images served from TMDB's public CDN (no API key required for static image paths).

---

## 🗂️ File Structure

```
movie-app/
├── index.html    ← Semantic HTML structure, no inline styles/scripts
├── style.css     ← All styles (custom properties, grid, modal, responsive)
├── script.js     ← All data, logic, rendering, and event handling
└── README.md     ← This file
```

---

## 🚀 How to Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/cinevault.git
   cd cinevault
   ```
2. Open `index.html` in any browser — no server needed.

---

## 🌐 How to Deploy on GitHub Pages

1. Push all files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select `main` branch and `/ (root)` folder.
4. Click **Save**. Your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/cinevault/
   ```

> It takes ~1 minute for GitHub Pages to go live after the first deploy.

---

## 🧠 What I Learned

- How to structure a vanilla JS app without a framework using a single state object and a `render()` function
- How to build reusable DOM components with factory functions instead of duplicating HTML
- How to handle real-time search with `setTimeout` debouncing to avoid excessive re-renders
- Accessible modal patterns: `aria-modal`, `aria-label`, focus trapping, `Escape` key dismissal
- CSS custom properties as a design token system for consistent theming

---

## 🛠️ Possible Extensions

- [ ] Connect to the real TMDB API for live data
- [ ] Add a "Watchlist" feature using `localStorage`
- [ ] Add star-rating by users
- [ ] Sort by rating, year, or title
- [ ] Dark/light mode toggle

---

## 👤 Author

**Dre (Ogunyeye Damilare)**  
GoMyCode Ikeja — Full-Stack Bootcamp  
[GitHub](https://github.com/YOUR_USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR_PROFILE)

---

*Built as part of the GoMyCode curriculum — JavaScript DOM project.*

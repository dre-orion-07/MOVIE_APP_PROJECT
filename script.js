/**
 * CineVault — script.js
 *
 * All movie data lives here as a plain JS array (no external API needed).
 * Poster images are sourced from publicly available TMDB poster URLs
 * via their CDN (no API key required for static image paths).
 *
 * Architecture:
 *   1. MOVIES_DATA   — source-of-truth array
 *   2. state         — single mutable state object
 *   3. render()      — pure render from state
 *   4. Event listeners — update state, call render()
 *   5. Modal         — open/close detail view
 */

'use strict';

/* ============================================================
   1. DATA
============================================================ */

const MOVIES_DATA = [
  {
    id: 1,
    title: 'The Shawshank Redemption',
    year: 1994,
    director: 'Frank Darabont',
    genre: 'Drama',
    rating: 9.3,
    runtime: '142 min',
    tags: ['Hope', 'Friendship', 'Prison', 'Redemption'],
    description:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency in a corrupt prison system.',
    poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
  },
  {
    id: 2,
    title: 'The Godfather',
    year: 1972,
    director: 'Francis Ford Coppola',
    genre: 'Crime',
    rating: 9.2,
    runtime: '175 min',
    tags: ['Mafia', 'Family', 'Power', 'Classic'],
    description:
      'The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son.',
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLLeHveHNAio.jpg',
  },
  {
    id: 3,
    title: 'Inception',
    year: 2010,
    director: 'Christopher Nolan',
    genre: 'Sci-Fi',
    rating: 8.8,
    runtime: '148 min',
    tags: ['Dreams', 'Mind-bending', 'Heist', 'Thriller'],
    description:
      'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
  },
  {
    id: 4,
    title: 'Interstellar',
    year: 2014,
    director: 'Christopher Nolan',
    genre: 'Sci-Fi',
    rating: 8.7,
    runtime: '169 min',
    tags: ['Space', 'Time', 'Love', 'Science'],
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth faces an ecological collapse.",
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  },
  {
    id: 5,
    title: 'Parasite',
    year: 2019,
    director: 'Bong Joon-ho',
    genre: 'Drama',
    rating: 8.6,
    runtime: '132 min',
    tags: ['Class', 'Satire', 'Thriller', 'Korean'],
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
  },
  {
    id: 6,
    title: 'The Dark Knight',
    year: 2008,
    director: 'Christopher Nolan',
    genre: 'Action',
    rating: 9.0,
    runtime: '152 min',
    tags: ['Batman', 'Joker', 'Chaos', 'Justice'],
    description:
      'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  },
  {
    id: 7,
    title: 'Spirited Away',
    year: 2001,
    director: 'Hayao Miyazaki',
    genre: 'Animation',
    rating: 9.3,
    runtime: '125 min',
    tags: ['Fantasy', 'Spirit', 'Coming of age', 'Japanese'],
    description:
      'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits where humans are transformed into beasts.',
    poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  },
  {
    id: 8,
    title: 'Pulp Fiction',
    year: 1994,
    director: 'Quentin Tarantino',
    genre: 'Crime',
    rating: 8.9,
    runtime: '154 min',
    tags: ['Non-linear', 'Dark comedy', 'LA', 'Crime'],
    description:
      'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  },
  {
    id: 9,
    title: 'No Country for Old Men',
    year: 2007,
    director: 'Coen Brothers',
    genre: 'Crime',
    rating: 8.1,
    runtime: '122 min',
    tags: ['West Texas', 'Fate', 'Violence', 'Pursuit'],
    description:
      'Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and takes the money, while a merciless killer pursues him across the Texas desert.',
    poster: 'https://image.tmdb.org/t/p/w500/6d5XOczc0bBMoFa7oGzfBNkBEhN.jpg',
  },
  {
    id: 10,
    title: 'Whiplash',
    year: 2014,
    director: 'Damien Chazelle',
    genre: 'Drama',
    rating: 8.5,
    runtime: '106 min',
    tags: ['Music', 'Obsession', 'Ambition', 'Jazz'],
    description:
      'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realise a perfect student.',
    poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg',
  },
  {
    id: 11,
    title: 'Mad Max: Fury Road',
    year: 2015,
    director: 'George Miller',
    genre: 'Action',
    rating: 8.1,
    runtime: '120 min',
    tags: ['Post-apocalyptic', 'Chase', 'Survival', 'Feminist'],
    description:
      'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.',
    poster: 'https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg',
  },
  {
    id: 12,
    title: 'Your Name',
    year: 2016,
    director: 'Makoto Shinkai',
    genre: 'Animation',
    rating: 8.4,
    runtime: '106 min',
    tags: ['Romance', 'Body swap', 'Time', 'Japanese'],
    description:
      'Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?',
    poster: 'https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg',
  },
];

/* ============================================================
   2. STATE
============================================================ */

const state = {
  query: '',
  genre: 'All',
};

/* ============================================================
   3. HELPERS
============================================================ */

/**
 * Returns ⭐ star display string for a rating number.
 * @param {number} rating
 * @returns {string}
 */
const formatRating = (rating) => `⭐ ${rating.toFixed(1)}`;

/**
 * Escapes HTML to prevent XSS when inserting user input.
 * @param {string} str
 * @returns {string}
 */
const escapeHTML = (str) =>
  str.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

/* ============================================================
   4. FILTER LOGIC
============================================================ */

/**
 * Returns filtered movies based on current state.
 * @returns {Array}
 */
const getFilteredMovies = () => {
  const q = state.query.toLowerCase().trim();
  return MOVIES_DATA.filter((movie) => {
    const matchesGenre =
      state.genre === 'All' || movie.genre === state.genre;
    const matchesQuery =
      !q ||
      movie.title.toLowerCase().includes(q) ||
      movie.director.toLowerCase().includes(q);
    return matchesGenre && matchesQuery;
  });
};

/* ============================================================
   5. CARD FACTORY
============================================================ */

/**
 * Creates and returns a movie card DOM element.
 * @param {Object} movie
 * @returns {HTMLElement}
 */
const createCard = (movie) => {
  const article = document.createElement('article');
  article.className = 'movie-card';
  article.setAttribute('tabindex', '0');
  article.setAttribute('role', 'button');
  article.setAttribute('aria-label', `${movie.title} (${movie.year})`);
  article.dataset.id = movie.id;

  article.innerHTML = `
    <div class="card-poster-wrap">
      <img
        class="card-poster"
        src="${movie.poster}"
        alt="Poster for ${escapeHTML(movie.title)}"
        loading="lazy"
        onerror="this.src='https://via.placeholder.com/300x450/18181c/8a8a9a?text=No+Poster'"
      />
      <span class="card-rating">${formatRating(movie.rating)}</span>
      <span class="card-genre">${escapeHTML(movie.genre)}</span>
    </div>
    <div class="card-body">
      <h2 class="card-title">${escapeHTML(movie.title)}</h2>
      <p class="card-meta">${movie.year} &middot; ${movie.runtime}</p>
      <p class="card-director">Dir. <span>${escapeHTML(movie.director)}</span></p>
    </div>
  `;

  // Open modal on click or Enter key
  const openModal = () => showModal(movie.id);
  article.addEventListener('click', openModal);
  article.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  return article;
};

/* ============================================================
   6. RENDER
============================================================ */

const grid = document.getElementById('movie-grid');
const emptyState = document.getElementById('empty-state');
const resultsMeta = document.getElementById('results-meta');

/**
 * Clears and re-renders the grid from filtered state.
 */
const render = () => {
  const movies = getFilteredMovies();

  // Clear grid
  grid.innerHTML = '';

  if (movies.length === 0) {
    emptyState.classList.remove('hidden');
    grid.classList.add('hidden');
    resultsMeta.textContent = '';
    return;
  }

  emptyState.classList.add('hidden');
  grid.classList.remove('hidden');

  // Results count
  resultsMeta.textContent = `${movies.length} film${movies.length !== 1 ? 's' : ''} found`;

  // Append cards
  const fragment = document.createDocumentFragment();
  movies.forEach((movie) => fragment.appendChild(createCard(movie)));
  grid.appendChild(fragment);
};

/* ============================================================
   7. MODAL
============================================================ */

const modalOverlay = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');

/**
 * Opens the modal and populates it with the selected movie's data.
 * @param {number} id — movie id
 */
const showModal = (id) => {
  const movie = MOVIES_DATA.find((m) => m.id === Number(id));
  if (!movie) return;

  document.getElementById('modal-poster').src = movie.poster;
  document.getElementById('modal-poster').alt = `Poster for ${movie.title}`;
  document.getElementById('modal-rating').textContent = formatRating(movie.rating);
  document.getElementById('modal-genre').textContent = movie.genre;
  document.getElementById('modal-title').textContent = movie.title;
  document.getElementById('modal-meta').textContent =
    `${movie.year} · ${movie.runtime} · Dir. ${movie.director}`;
  document.getElementById('modal-desc').textContent = movie.description;

  // Tags
  const tagsContainer = document.getElementById('modal-tags');
  tagsContainer.innerHTML = movie.tags
    .map((tag) => `<span class="modal-tag">${escapeHTML(tag)}</span>`)
    .join('');

  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Focus close button for accessibility
  modalClose.focus();
};

/**
 * Closes the modal.
 */
const closeModal = () => {
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
};

// Close on button click
modalClose.addEventListener('click', closeModal);

// Close on overlay background click
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ============================================================
   8. EVENT LISTENERS
============================================================ */

// Search input — debounced
const searchInput = document.getElementById('search-input');

let debounceTimer;
searchInput.addEventListener('input', (e) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    state.query = e.target.value;
    render();
  }, 250);
});

// Genre filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    state.genre = btn.dataset.genre;
    render();
  });
});

/* ============================================================
   9. INIT
============================================================ */

render();
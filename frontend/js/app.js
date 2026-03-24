// Smart Library Frontend with local fallback
const API_BASE = 'http://localhost:3000/api';

// Local DB fallback (same as backend)
const LOCAL_BOOKS = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', available: true },
  { id: 2, title: '1984', author: 'George Orwell', genre: 'Dystopian', available: false },
  { id: 3, title: 'Clean Code', author: 'Robert Martin', genre: 'Programming', available: true },
  { id: 4, title: 'The Intelligent Investor', author: 'Benjamin Graham', genre: 'Finance', available: true },
  { id: 5, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', available: true },
  { id: 6, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', genre: 'Programming', available: false },
  { id: 7, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', available: true },
  { id: 8, title: 'Dune', author: 'Frank Herbert', genre: 'Sci-Fi', available: true },
  { id: 9, title: 'You Don\'t Know JS', author: 'Kyle Simpson', genre: 'Programming', available: false },
  { id: 10, title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', available: true },
  { id: 11, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', available: true },
  { id: 12, title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', genre: 'Finance', available: true },
  { id: 13, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', available: false },
  { id: 14, title: 'The Martian', author: 'Andy Weir', genre: 'Sci-Fi', available: true },
  { id: 15, title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', genre: 'Programming', available: true },
  { id: 16, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', genre: 'Psychology', available: true },
  { id: 17, title: 'Brave New World', author: 'Aldous Huxley', genre: 'Dystopian', available: false },
  { id: 18, title: 'Python Crash Course', author: 'Eric Matthes', genre: 'Programming', available: true },
  { id: 19, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', available: true },
  { id: 20, title: 'Principles', author: 'Ray Dalio', genre: 'Business', available: true },
  { id: 21, title: 'Neuromancer', author: 'William Gibson', genre: 'Cyberpunk', available: false },
  { id: 22, title: 'React - Up and Running', author: 'Stoyan Stefanov', genre: 'Programming', available: true }
];

function filterBooks(books, query) {
  if (!query) return books;
  const [search] = query.split('=');
  const term = search === 'search' ? decodeURIComponent(query.split('=')[1]).toLowerCase() : '';
  return books.filter(b => 
    b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term)
  );
}

function recommendBooks(genre) {
  return LOCAL_BOOKS.filter(b => b.genre === genre).slice(0, 5);
}

async function fetchBooks(query = '') {
  const statusEl = document.getElementById('status');
  const booksEl = document.getElementById('books-list');
  
  statusEl.textContent = 'Loading...';
  statusEl.className = 'loading';
  
  try {
    const url = query ? `${API_BASE}/books?${query}` : `${API_BASE}/books`;
    const res = await fetch(url);
    if (!res.ok) throw new Error();
    const books = await res.json();
    
    renderBooks(books, statusEl);
    statusEl.textContent += ' (Server)';
  } catch (err) {
    // Fallback to local DB
    let books = LOCAL_BOOKS;
    if (query) books = filterBooks(books, query);
    renderBooks(books, statusEl);
    statusEl.textContent += ' (Local DB - run `npm start` for server)';
  }
}

function renderBooks(books, statusEl) {
  const booksEl = document.getElementById('books-list');
  booksEl.innerHTML = books.map(book => `
    <div class="book">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Genre:</strong> ${book.genre}</p>
      <p><strong>Status:</strong> <span class="${book.available ? 'available' : 'unavailable'}">${book.available ? 'Available' : 'Loaned'}</span></p>
    </div>
  `).join('');
  
  statusEl.textContent = `Found ${books.length} book(s)` + statusEl.textContent;
  statusEl.className = '';
}

function searchBooks() {
  const search = document.getElementById('search').value;
  const params = search ? `search=${encodeURIComponent(search)}` : '';
  fetchBooks(params);
}


function searchBooks() {
  const search = document.getElementById('search').value;
  const params = search ? `search=${encodeURIComponent(search)}` : '';
  fetchBooks(params);
}

async function recommend(genre) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = `Recommending ${genre}...`;
  statusEl.className = 'loading';
  
  try {
    const res = await fetch(`${API_BASE}/books/recommend/${genre}`);
    if (!res.ok) throw new Error();
    const books = await res.json();
    
    renderRecommend(books, statusEl, genre);
  } catch (err) {
    // Fallback
    const books = recommendBooks(genre);
    renderRecommend(books, statusEl, genre);
    statusEl.textContent += ' (Local DB)';
  }
}

function renderRecommend(books, statusEl, genre) {
  const booksEl = document.getElementById('books-list');
  booksEl.innerHTML = books.map(book => `
    <div class="book">
      <h3>🎯 ${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Genre:</strong> ${book.genre}</p>
      <p><strong>Status:</strong> <span class="${book.available ? 'available' : 'unavailable'}">${book.available ? 'Available' : 'Loaned'}</span></p>
    </div>
  `).join('');
  
  statusEl.textContent = `Recommended ${books.length} ${genre} books`;
  statusEl.className = '';
}

// Initial load
fetchBooks();

// Search on Enter
document.getElementById('search').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchBooks();
});



// Mock book data
const books = [ 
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

module.exports = {
  getAll: () => books,
};


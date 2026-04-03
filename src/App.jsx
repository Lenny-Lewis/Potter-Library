import './App.css'

const popularBooks = [
  {
    title: 'Origin',
    author: 'Dan Brown',
    category: 'Thriller / Suspense',
    coverTone: 'cover-origin',
  },
  {
    title: 'The Fury',
    author: 'Alex Michaelides',
    category: 'Thriller / Suspense',
    coverTone: 'cover-fury',
  },
  {
    title: 'The Mistress',
    author: 'Alex Michaelides',
    category: 'Thriller / Suspense',
    coverTone: 'cover-mistress',
  },
  {
    title: "Gerald's Game",
    author: 'Stephen King',
    category: 'Thriller / Suspense',
    coverTone: 'cover-gerald',
  },
  {
    title: "Don't Turn Around",
    author: 'Dupree-Lynch',
    category: 'Thriller / Suspense',
    coverTone: 'cover-turn',
  },
  {
    title: 'Origin',
    author: 'Dan Brown',
    category: 'Thriller / Suspense',
    coverTone: 'cover-origin-alt',
  },
]

function App() {
  return (
    <div className="page-shell">
      <main className="app-frame">
        <header className="topbar">
          <a className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              📚
            </span>
            <span>BookWise</span>
          </a>

          <nav className="topnav" aria-label="Primary">
            <a href="/">Home</a>
            <a href="/">Search</a>
            <button className="admin-chip" type="button">
              <span className="avatar" aria-hidden="true">
                A
              </span>
              <span>Admin</span>
            </button>
          </nav>
        </header>

        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Featured Book</p>
            <h1>Origin</h1>
            <p className="meta">
              By Dan Brown · Category: Thriller / Suspense · ⭐ 4.5/5
            </p>
            <p className="description">
              A future-shaking discovery pulls Robert Langdon into a layered
              mystery-thriller filled with symbols, secrets, and dangerous
              questions. As the clues unfold, science, faith, and power collide
              in a relentless race for the truth.
            </p>
            <button className="cta-button" type="button">
              SHOW BOOK STORE
            </button>
          </div>

          <div className="featured-cover" aria-label="Origin by Dan Brown cover">
            <span className="cover-kicker">Dan Brown</span>
            <div>
              <span className="cover-title">ORIGIN</span>
              <span className="cover-subtitle">Mystery Thriller Edition</span>
            </div>
          </div>
        </section>

        <section className="books-panel">
          <div className="section-head">
            <h2>Popular Books</h2>
          </div>

          <div className="book-row" aria-label="Popular books">
            {popularBooks.map((book, index) => (
              <article className="book-card" key={`${book.title}-${index}`}>
                <div className={`book-cover ${book.coverTone}`}>
                  <span>{book.title}</span>
                </div>
                <div className="book-details">
                  <h3>
                    {book.title} - By {book.author}
                  </h3>
                  <p>{book.category}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

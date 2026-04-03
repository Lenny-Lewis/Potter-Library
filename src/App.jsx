import { useId, useState } from 'react'
import './App.css'
import bookwiseMark from './assets/bookwise-mark.svg'
import {
  coverByTemplate,
  coverTemplates,
  initialBooks,
} from './templates/libraryCatalog'

const defaultTemplateId = coverTemplates[0].id

const createEmptyForm = () => ({
  title: '',
  author: '',
  category: '',
  templateId: defaultTemplateId,
  description: '',
  totalCopies: '1',
})

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function formatTemplateName(templateId) {
  return (
    coverTemplates.find((template) => template.id === templateId)?.name ??
    'Custom Template'
  )
}

function App() {
  const searchId = useId()
  const [books, setBooks] = useState(initialBooks)
  const [selectedId, setSelectedId] = useState(
    initialBooks.find((book) => book.featured)?.id ?? initialBooks[0].id,
  )
  const [searchOpen, setSearchOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [templateFilter, setTemplateFilter] = useState('all')
  const [borrowedIds, setBorrowedIds] = useState([])
  const [favoriteIds, setFavoriteIds] = useState([])
  const [formState, setFormState] = useState(createEmptyForm)
  const [formError, setFormError] = useState('')
  const [statusMessage, setStatusMessage] = useState('Browse the latest arrivals.')

  const selectedBook = books.find((book) => book.id === selectedId) ?? books[0]
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const categories = ['all', ...new Set(books.map((book) => book.category))]
  const availableBookCount = books.reduce(
    (count, book) => count + book.availableCopies,
    0,
  )
  const selectedCategoryParts = selectedBook.category
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean)

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      normalizedSearch === '' ||
      [book.title, book.author, book.category, formatTemplateName(book.templateId)]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch)

    const matchesCategory =
      categoryFilter === 'all' || book.category === categoryFilter
    const matchesTemplate =
      templateFilter === 'all' || book.templateId === templateFilter

    return matchesSearch && matchesCategory && matchesTemplate
  })

  const visibleBooks = filteredBooks.slice(0, 6)
  const isSelectedBorrowed = borrowedIds.includes(selectedBook.id)
  const featuredBookId =
    books.find((book) => book.featured)?.id ?? initialBooks[0]?.id ?? selectedId

  function resetToHome() {
    setSearchOpen(false)
    setAdminOpen(false)
    setSearchTerm('')
    setCategoryFilter('all')
    setTemplateFilter('all')
    setSelectedId(featuredBookId)
    setFormError('')
    setStatusMessage('Back to the featured shelf.')
  }

  function clearFilters() {
    setSearchTerm('')
    setCategoryFilter('all')
    setTemplateFilter('all')
    setStatusMessage('Search filters cleared.')
  }

  function toggleBorrow(bookId) {
    const isBorrowed = borrowedIds.includes(bookId)
    const currentBook = books.find((book) => book.id === bookId)

    if (!currentBook || (!isBorrowed && currentBook.availableCopies === 0)) {
      setStatusMessage('No copies available for checkout right now.')
      return
    }

    setBorrowedIds((currentIds) =>
      isBorrowed
        ? currentIds.filter((currentId) => currentId !== bookId)
        : [...currentIds, bookId],
    )

    setBooks((currentBooks) =>
      currentBooks.map((book) => {
        if (book.id !== bookId) {
          return book
        }

        return {
          ...book,
          availableCopies: isBorrowed
            ? Math.min(book.availableCopies + 1, book.totalCopies)
            : Math.max(book.availableCopies - 1, 0),
        }
      }),
    )

    setStatusMessage(
      isBorrowed
        ? `Returned "${currentBook.title}".`
        : `Borrowed "${currentBook.title}".`,
    )
  }

  function toggleFavorite(bookId) {
    const currentBook = books.find((book) => book.id === bookId)

    setFavoriteIds((currentIds) =>
      currentIds.includes(bookId)
        ? currentIds.filter((currentId) => currentId !== bookId)
        : [...currentIds, bookId],
    )

    if (currentBook) {
      setStatusMessage(
        favoriteIds.includes(bookId)
          ? `Removed "${currentBook.title}" from saved books.`
          : `Saved "${currentBook.title}" for later.`,
      )
    }
  }

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormState((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleAddBook(event) {
    event.preventDefault()

    const title = formState.title.trim()
    const author = formState.author.trim()
    const category = formState.category.trim()
    const description = formState.description.trim()
    const totalCopies = Number(formState.totalCopies)

    if (!title || !author || !category || !description) {
      setFormError('Complete all fields before adding a book.')
      setStatusMessage('Finish the required fields before adding a book.')
      return
    }

    if (!Number.isInteger(totalCopies) || totalCopies < 1) {
      setFormError('Total copies must be at least 1.')
      setStatusMessage('Total copies must be at least 1.')
      return
    }

    const nextId = slugify(`${title}-${author}`) || `book-${books.length + 1}`
    if (books.some((book) => book.id === nextId)) {
      setFormError('That book already exists in the catalog.')
      setStatusMessage('That title already exists in the catalog.')
      return
    }

    const newBook = {
      id: nextId,
      title,
      author,
      category,
      templateId: formState.templateId,
      cover:
        coverByTemplate[formState.templateId] ?? coverByTemplate[defaultTemplateId],
      rating: 4.0,
      availableCopies: totalCopies,
      totalCopies,
      featured: false,
      description,
    }

    setBooks((currentBooks) => [newBook, ...currentBooks])
    setSelectedId(newBook.id)
    setFormState(createEmptyForm())
    setFormError('')
    setAdminOpen(false)
    setSearchOpen(false)
    setStatusMessage(`Added "${title}" to the catalog.`)
  }

  return (
    <div className="page-shell">
      <main className="app-frame">
        <div className="screen-bezel">
          <header className="topbar">
            <a
              className="brand"
              href="/"
              onClick={(event) => {
                event.preventDefault()
                resetToHome()
              }}
            >
              <img className="brand-mark" src={bookwiseMark} alt="" />
              <span>BookWise</span>
            </a>

            <nav className="topnav" aria-label="Primary">
              <button
                className={!searchOpen && !adminOpen ? 'is-active' : ''}
                type="button"
                onClick={resetToHome}
              >
                Home
              </button>
              <button
                className={searchOpen ? 'is-active' : ''}
                type="button"
                onClick={() => {
                  setSearchOpen((current) => !current)
                  setAdminOpen(false)
                  setStatusMessage(
                    searchOpen ? 'Closed search tools.' : 'Opened search tools.',
                  )
                }}
              >
                Search
              </button>
              <button
                className={`admin-chip${adminOpen ? ' is-active' : ''}`}
                type="button"
                onClick={() => {
                  setAdminOpen((current) => !current)
                  setSearchOpen(false)
                  setStatusMessage(
                    adminOpen ? 'Closed admin tools.' : 'Opened admin tools.',
                  )
                }}
              >
                <span className="avatar" aria-hidden="true">
                  A
                </span>
                <span>Adrian</span>
              </button>
            </nav>
          </header>

          {searchOpen ? (
            <section className="utility-panel">
              <div className="toolbar">
                <label className="search-field" htmlFor={searchId}>
                  <span>Search</span>
                  <input
                    id={searchId}
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search title, author, category, template"
                  />
                </label>

                <label>
                  <span>Category</span>
                  <select
                    value={categoryFilter}
                    onChange={(event) => setCategoryFilter(event.target.value)}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All categories' : category}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>Template</span>
                  <select
                    value={templateFilter}
                    onChange={(event) => setTemplateFilter(event.target.value)}
                  >
                    <option value="all">All templates</option>
                    {coverTemplates.map((template) => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="panel-actions">
                <p>{filteredBooks.length} books match the current search.</p>
                <button className="ghost-button panel-button" type="button" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            </section>
          ) : null}

          {adminOpen ? (
            <section className="utility-panel admin-panel">
              <div className="section-head">
                <h2>Add Catalog Book</h2>
                <p>New books reuse the existing SVG cover system.</p>
              </div>

              <form className="admin-form" onSubmit={handleAddBook}>
                <label>
                  <span>Title</span>
                  <input
                    name="title"
                    type="text"
                    value={formState.title}
                    onChange={handleInputChange}
                    placeholder="The Silent Patient"
                  />
                </label>
                <label>
                  <span>Author</span>
                  <input
                    name="author"
                    type="text"
                    value={formState.author}
                    onChange={handleInputChange}
                    placeholder="Alex Michaelides"
                  />
                </label>
                <label>
                  <span>Category</span>
                  <input
                    name="category"
                    type="text"
                    value={formState.category}
                    onChange={handleInputChange}
                    placeholder="Psychological Thriller"
                  />
                </label>
                <label>
                  <span>Template</span>
                  <select
                    name="templateId"
                    value={formState.templateId}
                    onChange={handleInputChange}
                  >
                    {coverTemplates.map((template) => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Total copies</span>
                  <input
                    name="totalCopies"
                    type="number"
                    min="1"
                    value={formState.totalCopies}
                    onChange={handleInputChange}
                  />
                </label>
                <label className="field-span">
                  <span>Description</span>
                  <textarea
                    name="description"
                    rows="3"
                    value={formState.description}
                    onChange={handleInputChange}
                    placeholder="Short catalog summary"
                  />
                </label>

                <div className="admin-actions field-span">
                  {formError ? <p className="form-error">{formError}</p> : null}
                  <button className="cta-button" type="submit">
                    Add Book
                  </button>
                </div>
              </form>

              <div className="template-strip">
                {coverTemplates.map((template) => (
                  <article className="template-chip" key={template.id}>
                    <img src={template.preview} alt="" />
                    <div>
                      <strong>{template.name}</strong>
                      <span>{template.description}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <section className="hero-panel">
            <div className="hero-copy">
              <h1>{selectedBook.title}</h1>
              <p className="meta">
                <span>By {selectedBook.author}</span>
                {selectedCategoryParts.map((part) => (
                  <span key={part}>{part}</span>
                ))}
                <span>⭐ {selectedBook.rating.toFixed(1)}/5</span>
              </p>
              <p className="stock-line">
                Total books: <strong>{books.length}</strong>
                <span aria-hidden="true">•</span>
                Available books: <strong>{availableBookCount}</strong>
                <span aria-hidden="true">•</span>
                On hand: <strong>{selectedBook.availableCopies}</strong>
              </p>
              <p className="description">{selectedBook.description}</p>
              <p className="status-pill" aria-live="polite">
                {statusMessage}
              </p>

              <div className="hero-actions">
                <button
                  className="borrow-button"
                  type="button"
                  onClick={() => toggleBorrow(selectedBook.id)}
                  disabled={!isSelectedBorrowed && selectedBook.availableCopies === 0}
                >
                  {isSelectedBorrowed ? 'Return Book' : 'Borrow Now'}
                </button>
                <button
                  className={`ghost-button${
                    favoriteIds.includes(selectedBook.id) ? ' is-active' : ''
                  }`}
                  type="button"
                  onClick={() => toggleFavorite(selectedBook.id)}
                >
                  {favoriteIds.includes(selectedBook.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            <div className="hero-visual" aria-label="Featured book art">
              <div className="hero-badge">
                <span>The Reading List</span>
              </div>
              <div className="cover-echo">
                <img src={selectedBook.cover} alt="" />
              </div>
              <div className="featured-cover">
                <img
                  className="featured-cover-image"
                  src={selectedBook.cover}
                  alt={`${selectedBook.title} by ${selectedBook.author} cover page`}
                />
              </div>
            </div>
          </section>

          <section className="books-panel">
            <div className="section-head">
              <h2>Popular Books</h2>
              <p>{filteredBooks.length} in collection</p>
            </div>

            {visibleBooks.length === 0 ? (
              <div className="empty-state">
                <h3>No books match the current filters.</h3>
                <p>Adjust the search criteria or add a new title from Admin.</p>
              </div>
            ) : (
              <div className="book-row" aria-label="Popular books">
                {visibleBooks.map((book) => {
                  const isFavorite = favoriteIds.includes(book.id)
                  const isSelected = selectedBook.id === book.id

                  return (
                    <article
                      className={`book-card${isSelected ? ' is-selected' : ''}`}
                      key={book.id}
                    >
                      <button
                        className="cover-button"
                        type="button"
                        onClick={() => {
                          setSelectedId(book.id)
                          setStatusMessage(`Showing "${book.title}".`)
                        }}
                      >
                        <img
                          className="book-cover"
                          src={book.cover}
                          alt={`${book.title} by ${book.author} cover page`}
                        />
                      </button>

                      <div className="book-details">
                        <h3>{book.title}</h3>
                        <p>By {book.author}</p>
                      </div>
                      <div className="book-footer">
                        <span className="template-note">
                          {formatTemplateName(book.templateId)}
                        </span>
                        <div className="mini-actions">
                          <button
                            className={`ghost-button mini${
                              isFavorite ? ' is-active' : ''
                            }`}
                            type="button"
                            onClick={() => toggleFavorite(book.id)}
                          >
                            {isFavorite ? 'Saved' : 'Save'}
                          </button>
                          <button
                            className="mini-borrow"
                            type="button"
                            onClick={() => toggleBorrow(book.id)}
                            disabled={
                              !borrowedIds.includes(book.id) &&
                              book.availableCopies === 0
                            }
                          >
                            {borrowedIds.includes(book.id) ? 'Return' : 'Borrow'}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default App

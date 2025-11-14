import { useState } from 'react';
import { BookItem } from '../BookItem';
import { mockBooks } from '../../data/mockBooks';
import './BookList.css';

export const BookList = ({ initialBooks = mockBooks }) => {
  const [books, setBooks] = useState(initialBooks);
  const [bookCounter, setBookCounter] = useState(initialBooks.length + 1);

  const handleAddBook = () => {
    const newBookData = {
      id: `book-${bookCounter}`,
      title: `New Book ${bookCounter}`,
      description: `Newly added book with ID ${bookCounter}.`,
      imageUrl: bookCounter % 2 === 0 
        ? `https://images.unsplash.com/photo-${1500000000000 + bookCounter}?w=400&h=600&fit=crop`
        : undefined,
    };

    setBooks((prevBooks) => [...prevBooks, newBookData]);
    setBookCounter((prev) => prev + 1);

    const newBookElement = document.createElement('div');
    newBookElement.setAttribute('role', 'status');
    newBookElement.setAttribute('aria-live', 'polite');
    newBookElement.className = 'sr-only';
    newBookElement.textContent = `New book "${newBookData.title}" has been added to the list.`;
    document.body.appendChild(newBookElement);
    setTimeout(() => document.body.removeChild(newBookElement), 1000);
  };

  return (
    <div className="book-list">
      <header className="book-list__header">
        <h1 className="book-list__title">Book Library</h1>
        <p className="book-list__subtitle">
          Explore our collection of {books.length} {books.length === 1 ? 'book' : 'books'}
        </p>
        <button
          onClick={handleAddBook}
          className="book-list__add-button"
          type="button"
          aria-label="Add a new book to the library"
        >
          <span className="book-list__add-icon" aria-hidden="true">+</span>
          Add New Book
        </button>
      </header>

      <div 
        className="book-list__grid"
        role="list"
        aria-label="List of books"
      >
        {books.length === 0 ? (
          <div className="book-list__empty" role="status">
            <p>No books in the library yet. Add your first book!</p>
          </div>
        ) : (
          books.map((book) => (
            <div key={book.id} role="listitem">
              <BookItem book={book} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

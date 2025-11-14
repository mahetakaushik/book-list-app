import { useState } from 'react';
import './BookItem.css';

export const BookItem = ({ book }) => {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const [imageError, setImageError] = useState(false);

  const toggleDescription = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const hasDescription = Boolean(book.description);
  const hasImage = Boolean(book.imageUrl) && !imageError;

  return (
    <article 
      className="book-item"
      aria-labelledby={`book-title-${book.id}`}
    >
      <div className="book-item__content">
        {/* Book Image or Placeholder */}
        <div className="book-item__image-container">
          {hasImage ? (
            <img
              src={book.imageUrl}
              alt={`Cover of ${book.title}`}
              className="book-item__image"
              onError={handleImageError}
              loading="lazy"
            />
          ) : (
            <div 
              className="book-item__image-placeholder"
              role="img"
              aria-label="No cover image available"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
          )}
        </div>

        {/* Book Details */}
        <div className="book-item__details">
          <h2 
            id={`book-title-${book.id}`}
            className="book-item__title"
          >
            {book.title}
          </h2>

          {/* Toggle Button */}
          {hasDescription && (
            <button
              onClick={toggleDescription}
              className="book-item__toggle-button"
              aria-expanded={isDescriptionVisible}
              aria-controls={`book-description-${book.id}`}
              type="button"
            >
              {isDescriptionVisible ? 'Hide' : 'Show'} Description
              <span 
                className={`book-item__toggle-icon ${isDescriptionVisible ? 'book-item__toggle-icon--expanded' : ''}`}
                aria-hidden="true"
              >
                ▼
              </span>
            </button>
          )}

          {/* Description */}
          {hasDescription && (
            <div
              id={`book-description-${book.id}`}
              className={`book-item__description ${isDescriptionVisible ? 'book-item__description--visible' : ''}`}
              aria-hidden={!isDescriptionVisible}
            >
              <p>{book.description}</p>
            </div>
          )}

          {!hasDescription && (
            <p className="book-item__no-description">
              No description available
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BookList } from './BookList';

describe('BookList Component', () => {
  const mockBooks = [
    {
      id: '1',
      title: 'Book One',
      description: 'Description for book one',
      imageUrl: 'https://example.com/book1.jpg',
    },
    {
      id: '2',
      title: 'Book Two',
      description: 'Description for book two',
    },
  ];

  describe('Rendering', () => {
    it('should render the component title', () => {
      render(<BookList initialBooks={mockBooks} />);
      expect(screen.getByText('Book Library')).toBeInTheDocument();
    });

    it('should render the correct book count', () => {
      render(<BookList initialBooks={mockBooks} />);
      expect(screen.getByText(/Explore our collection of 2 books/i)).toBeInTheDocument();
    });

    it('should render all books', () => {
      render(<BookList initialBooks={mockBooks} />);
      expect(screen.getByText('Book One')).toBeInTheDocument();
      expect(screen.getByText('Book Two')).toBeInTheDocument();
    });

    it('should render add new book button', () => {
      render(<BookList initialBooks={mockBooks} />);
      const addButton = screen.getByRole('button', { name: /add a new book to the library/i });
      expect(addButton).toBeInTheDocument();
    });

    it('should use default mock books when no initialBooks prop is provided', () => {
      render(<BookList />);
      const bookItems = screen.getAllByRole('article');
      expect(bookItems.length).toBeGreaterThan(0);
    });
  });

  describe('Add Book Functionality', () => {
    it('should add a new book when add button is clicked', () => {
      render(<BookList initialBooks={mockBooks} />);
      
      const addButton = screen.getByRole('button', { name: /add a new book to the library/i });
      fireEvent.click(addButton);
      
      expect(screen.getByText('New Book 3')).toBeInTheDocument();
    });

    it('should increment book count after adding a book', () => {
      render(<BookList initialBooks={mockBooks} />);
      
      expect(screen.getByText(/Explore our collection of 2 books/i)).toBeInTheDocument();
      
      const addButton = screen.getByRole('button', { name: /add a new book to the library/i });
      fireEvent.click(addButton);
      
      expect(screen.getByText(/Explore our collection of 3 books/i)).toBeInTheDocument();
    });
  });
});

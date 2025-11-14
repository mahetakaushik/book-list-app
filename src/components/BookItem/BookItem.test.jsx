import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BookItem } from './BookItem';

describe('BookItem Component', () => {
  const mockBook = {
    id: '1',
    title: 'Test Book',
    description: 'This is a test description',
    imageUrl: 'https://example.com/image.jpg',
  };

  const mockBookWithoutImage = {
    id: '3',
    title: 'Book Without Image',
    description: 'Has description but no image',
  };

  describe('Rendering', () => {
    it('should render the book title', () => {
      render(<BookItem book={mockBook} />);
      expect(screen.getByText('Test Book')).toBeInTheDocument();
    });

    it('should render the book image when imageUrl is provided', () => {
      render(<BookItem book={mockBook} />);
      const image = screen.getByAltText('Cover of Test Book');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', mockBook.imageUrl);
    });

    it('should render a placeholder when imageUrl is not provided', () => {
      render(<BookItem book={mockBookWithoutImage} />);
      const placeholder = screen.getByRole('img', { name: /no cover image available/i });
      expect(placeholder).toBeInTheDocument();
    });

    it('should render toggle button when description is provided', () => {
      render(<BookItem book={mockBook} />);
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      expect(toggleButton).toBeInTheDocument();
    });
  });

  describe('Toggle Functionality', () => {
    it('should initially hide the description', () => {
      render(<BookItem book={mockBook} />);
      const description = screen.getByText(mockBook.description);
      const descriptionContainer = description.closest('.book-item__description');
      expect(descriptionContainer).not.toHaveClass('book-item__description--visible');
    });

    it('should show description when toggle button is clicked', () => {
      render(<BookItem book={mockBook} />);
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      
      fireEvent.click(toggleButton);
      
      const description = screen.getByText(mockBook.description);
      const descriptionContainer = description.closest('.book-item__description');
      expect(descriptionContainer).toHaveClass('book-item__description--visible');
    });

    it('should hide description when toggle button is clicked twice', () => {
      render(<BookItem book={mockBook} />);
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      
      fireEvent.click(toggleButton);
      fireEvent.click(toggleButton);
      
      const description = screen.getByText(mockBook.description);
      const descriptionContainer = description.closest('.book-item__description');
      expect(descriptionContainer).not.toHaveClass('book-item__description--visible');
    });

    it('should update button text when toggling', () => {
      render(<BookItem book={mockBook} />);
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      
      expect(toggleButton).toHaveTextContent('Show Description');
      
      fireEvent.click(toggleButton);
      expect(toggleButton).toHaveTextContent('Hide Description');
      
      fireEvent.click(toggleButton);
      expect(toggleButton).toHaveTextContent('Show Description');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes on article', () => {
      render(<BookItem book={mockBook} />);
      const article = screen.getByRole('article');
      expect(article).toHaveAttribute('aria-labelledby', `book-title-${mockBook.id}`);
    });

    it('should have proper ARIA attributes on toggle button', () => {
      render(<BookItem book={mockBook} />);
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      expect(toggleButton).toHaveAttribute('aria-controls', `book-description-${mockBook.id}`);
      
      fireEvent.click(toggleButton);
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    });

    it('should have proper ARIA attributes on description', () => {
      render(<BookItem book={mockBook} />);
      const description = screen.getByText(mockBook.description);
      const descriptionContainer = description.closest('.book-item__description');
      
      expect(descriptionContainer).toHaveAttribute('id', `book-description-${mockBook.id}`);
      expect(descriptionContainer).toHaveAttribute('aria-hidden', 'true');
      
      const toggleButton = screen.getByRole('button', { name: /show description/i });
      fireEvent.click(toggleButton);
      
      expect(descriptionContainer).toHaveAttribute('aria-hidden', 'false');
    });

    it('should have proper alt text for images', () => {
      render(<BookItem book={mockBook} />);
      const image = screen.getByAltText(`Cover of ${mockBook.title}`);
      expect(image).toBeInTheDocument();
    });
  });
});

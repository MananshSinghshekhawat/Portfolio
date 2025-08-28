import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App Routing and Rendering', () => {
  test('renders Navbar', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    // Assuming Navbar contains a logo or text, e.g., "Portfolio"
    // Replace 'Portfolio' with actual text in your Navbar
    // expect(screen.getByText(/Portfolio/i)).toBeInTheDocument();
  });

  test('renders Home page by default', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    // Replace 'Home' with actual text in your Home component
    // expect(screen.getByText(/Home/i)).toBeInTheDocument();
  });

  test('renders About page', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );
    // Replace 'About' with actual text in your About component
    // expect(screen.getByText(/About/i)).toBeInTheDocument();
  });

  test('renders Projects page', () => {
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <App />
      </MemoryRouter>
    );
    // Replace 'Projects' with actual text in your Projects component
    // expect(screen.getByText(/Projects/i)).toBeInTheDocument();
  });

  test('renders Skills page', () => {
    render(
      <MemoryRouter initialEntries={['/skills']}>
        <App />
      </MemoryRouter>
    );
    // Replace 'Skills' with actual text in your Skills component
    // expect(screen.getByText(/Skills/i)).toBeInTheDocument();
  });

  test('renders Contact page', () => {
    render(
      <MemoryRouter initialEntries={['/contact']}>
        <App />
      </MemoryRouter>
    );
    // Replace 'Contact' with actual text in your Contact component
    // expect(screen.getByText(/Contact/i)).toBeInTheDocument();
  });
});

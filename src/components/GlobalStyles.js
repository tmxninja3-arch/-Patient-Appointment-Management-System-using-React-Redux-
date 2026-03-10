// src/components/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* Reset and Base Styles */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background-color: #f0f4f8;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont,
      'Roboto', 'Oxygen', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #2d3748;
    min-height: 100vh;
  }

  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #e2e8f0;
  }

  ::-webkit-scrollbar-thumb {
    background: #a0aec0;
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #718096;
  }

  /* Override Bootstrap focus shadows with custom color */
  .form-control:focus,
  .form-select:focus {
    border-color: #2d5f8a !important;
    box-shadow: 0 0 0 0.2rem rgba(45, 95, 138, 0.25) !important;
  }
`;

export default GlobalStyles;
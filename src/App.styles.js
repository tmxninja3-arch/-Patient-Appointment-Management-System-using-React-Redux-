// src/App.styles.js
import styled from 'styled-components';

// Full page wrapper
export const AppWrapper = styled.div`
  min-height: 100vh;
  background-color: #f0f4f8;
`;

// Main content area with two-column grid layout
export const MainContent = styled.main`
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 24px;
  padding: 24px 30px;
  max-width: 1400px;
  margin: 0 auto;

  /* Responsive: Stack columns on smaller screens */
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    padding: 16px;
  }
`;

// Left sidebar containing the form and doctor overview
export const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  /* On mobile the sidebar appears on top */
  @media (max-width: 992px) {
    order: 1;
  }
`;

// Right content area for the appointment list
export const Content = styled.div`
  min-width: 0;

  @media (max-width: 992px) {
    order: 2;
  }
`;
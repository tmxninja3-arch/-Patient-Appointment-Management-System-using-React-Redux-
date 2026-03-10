// src/components/Navbar/Navbar.styles.js
import styled from 'styled-components';
import { Navbar as BSNavbar } from 'react-bootstrap';

// Main navbar wrapper with gradient background
export const StyledNavbar = styled(BSNavbar)`
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5f8a 100%);
  padding: 14px 0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

// Brand section holding icon and title
export const BrandWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

// Hospital icon styling
export const BrandIcon = styled.span`
  font-size: 30px;
  display: flex;
  align-items: center;
`;

// Application title
export const BrandTitle = styled.h1`
  color: #ffffff;
  font-size: 22px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 0.5px;

  @media (max-width: 576px) {
    font-size: 16px;
  }
`;

// Container for stat badges on the right side
export const StatsWrapper = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  @media (max-width: 576px) {
    gap: 6px;
  }
`;

// Individual stat badge
export const StatBadge = styled.span`
  background: ${(props) =>
    props.$variant === 'pending'
      ? 'rgba(255, 193, 7, 0.25)'
      : 'rgba(255, 255, 255, 0.15)'};
  border: ${(props) =>
    props.$variant === 'pending'
      ? '1px solid rgba(255, 193, 7, 0.5)'
      : '1px solid rgba(255, 255, 255, 0.2)'};
  color: #ffffff;
  padding: 7px 16px;
  border-radius: 20px;
  font-size: 13px;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 6px;

  strong {
    font-size: 15px;
  }

  @media (max-width: 576px) {
    padding: 5px 10px;
    font-size: 11px;
  }
`;
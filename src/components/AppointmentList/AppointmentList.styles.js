// src/components/AppointmentList/AppointmentList.styles.js
import styled, { keyframes } from 'styled-components';
import { Card, Badge } from 'react-bootstrap';

// Fade-in animation for appointment cards
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Outer container card
export const ListCard = styled(Card)`
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e8ecf1;
  overflow: hidden;
`;

export const ListCardBody = styled(Card.Body)`
  padding: 28px;
`;

// Header row with title and count
export const ListHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const ListHeading = styled.h2`
  font-size: 20px;
  color: #1e3a5f;
  margin: 0;
  font-weight: 700;
`;

// Shows "Showing X of Y"
export const CountBadge = styled.span`
  font-size: 13px;
  color: #718096;
  background: #f0f4f8;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 500;
`;

// Filter buttons container
export const FilterBar = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

// Individual filter button with active state
export const FilterButton = styled.button`
  padding: 8px 18px;
  border: 2px solid ${(props) => (props.$active ? '#1e3a5f' : '#e2e8f0')};
  border-radius: 20px;
  background: ${(props) => (props.$active ? '#1e3a5f' : '#f8fafc')};
  color: ${(props) => (props.$active ? '#ffffff' : '#4a5568')};
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    border-color: #1e3a5f;
    background: ${(props) => (props.$active ? '#163050' : '#edf2f7')};
  }
`;

// Each appointment card
export const AppointmentCard = styled.div`
  border: 1px solid #e8ecf1;
  border-radius: 12px;
  padding: 20px;
  background: #fafbfd;
  margin-bottom: 14px;
  transition: all 0.2s ease;
  animation: ${fadeIn} 0.3s ease-out;
  border-left: 4px solid
    ${(props) => {
      switch (props.$status) {
        case 'Pending':
          return '#ffc107';
        case 'Confirmed':
          return '#007bff';
        case 'Completed':
          return '#28a745';
        default:
          return '#e8ecf1';
      }
    }};

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

// Status badge with dynamic colors
export const StatusBadge = styled(Badge)`
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  background-color: ${(props) => {
    switch (props.$status) {
      case 'Pending':
        return '#fff3cd';
      case 'Confirmed':
        return '#cce5ff';
      case 'Completed':
        return '#d4edda';
      default:
        return '#f0f0f0';
    }
  }} !important;

  color: ${(props) => {
    switch (props.$status) {
      case 'Pending':
        return '#856404';
      case 'Confirmed':
        return '#004085';
      case 'Completed':
        return '#155724';
      default:
        return '#333';
    }
  }} !important;

  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case 'Pending':
          return '#ffc107';
        case 'Confirmed':
          return '#007bff';
        case 'Completed':
          return '#28a745';
        default:
          return '#ccc';
      }
    }};
`;

// Grid layout for appointment details
export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

// Single info item
export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

// Label text like "Patient" or "Doctor"
export const InfoLabel = styled.span`
  font-size: 11px;
  color: #a0aec0;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

// Value text like the actual patient name
export const InfoValue = styled.span`
  font-size: 15px;
  color: #2d3748;
  font-weight: 500;
`;

// Container for action buttons at card bottom
export const ActionsRow = styled.div`
  display: flex;
  gap: 8px;
  border-top: 1px solid #e8ecf1;
  padding-top: 14px;
  flex-wrap: wrap;
`;

// Base action button
export const ActionButton = styled.button`
  padding: 7px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
  }
`;

// Status change button with dynamic colors
export const StatusButton = styled(ActionButton)`
  background: ${(props) => {
    switch (props.$status) {
      case 'Pending':
        return '#fff3cd';
      case 'Confirmed':
        return '#cce5ff';
      case 'Completed':
        return '#d4edda';
      default:
        return '#f0f0f0';
    }
  }};
  color: ${(props) => {
    switch (props.$status) {
      case 'Pending':
        return '#856404';
      case 'Confirmed':
        return '#004085';
      case 'Completed':
        return '#155724';
      default:
        return '#333';
    }
  }};
  border: 1px solid
    ${(props) => {
      switch (props.$status) {
        case 'Pending':
          return '#ffc107';
        case 'Confirmed':
          return '#007bff';
        case 'Completed':
          return '#28a745';
        default:
          return '#ccc';
      }
    }};
`;

// Edit button styling
export const EditButton = styled(ActionButton)`
  background: #ebf4ff;
  color: #2b6cb0;
  border: 1px solid #90cdf4;
`;

// Delete button styling
export const DeleteButton = styled(ActionButton)`
  background: #fed7d7;
  color: #c53030;
  border: 1px solid #fc8181;
`;

// Empty state container
export const EmptyState = styled.div`
  text-align: center;
  padding: 50px 20px;
`;

export const EmptyIcon = styled.p`
  font-size: 56px;
  margin: 0 0 12px 0;
`;

export const EmptyTitle = styled.p`
  font-size: 18px;
  font-weight: 600;
  color: #4a5568;
  margin: 0 0 6px 0;
`;

export const EmptySubtitle = styled.p`
  font-size: 14px;
  color: #a0aec0;
  margin: 0;
`;
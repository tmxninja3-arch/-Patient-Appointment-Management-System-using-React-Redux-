// src/components/AddAppointmentForm/AddAppointmentForm.styles.js
import styled, { keyframes } from 'styled-components';
import { Card, Button } from 'react-bootstrap';

// Slide-in animation for the success message
const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Main card wrapper for the form
export const FormCard = styled(Card)`
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  border: 1px solid #e8ecf1;
`;

// Card body with padding
export const FormCardBody = styled(Card.Body)`
  padding: 28px;
`;

// Form heading with bottom border
export const FormHeading = styled.h2`
  font-size: 20px;
  color: #1e3a5f;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e8ecf1;
  font-weight: 700;
`;

// Success message after adding or editing
export const SuccessAlert = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 12px 16px;
  border-radius: 10px;
  margin-bottom: 16px;
  font-size: 14px;
  border: 1px solid #c3e6cb;
  animation: ${slideIn} 0.3s ease-out;
  display: flex;
  align-items: center;
  gap: 8px;
`;

// Label above each input field
export const FieldLabel = styled.label`
  font-size: 12px;
  font-weight: 700;
  color: #4a5568;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

// Styled input and select fields
export const StyledInput = styled.input`
  padding: 12px 14px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 15px;
  background: #f8fafc;
  width: 100%;
  transition: all 0.2s ease;

  &:focus {
    border-color: #2d5f8a;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(45, 95, 138, 0.15);
    outline: none;
  }

  &::placeholder {
    color: #a0aec0;
  }
`;

export const StyledSelect = styled.select`
  padding: 12px 14px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 15px;
  background: #f8fafc;
  width: 100%;
  transition: all 0.2s ease;
  cursor: pointer;

  &:focus {
    border-color: #2d5f8a;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(45, 95, 138, 0.15);
    outline: none;
  }
`;

// Submit button with gradient background
export const SubmitButton = styled(Button)`
  flex: 1;
  padding: 12px;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5f8a 100%);
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #163050 0%, #245070 100%);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(30, 58, 95, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

// Cancel button shown during edit mode
export const CancelButton = styled(Button)`
  padding: 12px 24px;
  background: #e53e3e;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.2s ease;

  &:hover {
    background: #c53030;
    transform: translateY(-1px);
  }
`;

// Wrapper for the button group at the bottom
export const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 8px;
`;

// Wrapper for each form field
export const FieldGroup = styled.div`
  margin-bottom: 16px;
`;
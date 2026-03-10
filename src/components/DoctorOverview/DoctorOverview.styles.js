// src/components/DoctorOverview/DoctorOverview.styles.js
import styled from 'styled-components';
import { Card } from 'react-bootstrap';

// Card gradient colors for each doctor
const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
];

// Outer container
export const OverviewCard = styled(Card)`
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e8ecf1;
  overflow: hidden;
`;

export const OverviewCardBody = styled(Card.Body)`
  padding: 28px;
`;

export const OverviewHeading = styled.h2`
  font-size: 20px;
  color: #1e3a5f;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e8ecf1;
  font-weight: 700;
`;

// Grid for doctor cards
export const DoctorGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

// Individual doctor card with gradient background
export const DoctorCard = styled.div`
  border-radius: 14px;
  padding: 22px;
  color: #ffffff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  background: ${(props) => gradients[props.$index % gradients.length]};
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
`;

// Top section with avatar and name
export const DoctorHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
`;

export const DoctorAvatar = styled.span`
  font-size: 32px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DoctorName = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
`;

export const DoctorSpecialty = styled.p`
  margin: 2px 0 0 0;
  font-size: 12px;
  opacity: 0.85;
`;

// Stats grid showing Total, Pending, Confirmed, Done
export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 14px;
`;

export const StatBox = styled.div`
  text-align: center;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 8px 4px;
  backdrop-filter: blur(5px);
`;

export const StatNumber = styled.span`
  display: block;
  font-size: 20px;
  font-weight: 800;
`;

export const StatLabel = styled.span`
  font-size: 10px;
  text-transform: uppercase;
  opacity: 0.8;
  letter-spacing: 0.3px;
`;

// Summary text at bottom of doctor card
export const SummaryText = styled.p`
  font-size: 13px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;

  strong {
    font-size: 15px;
  }
`;
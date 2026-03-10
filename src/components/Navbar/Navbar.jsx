// src/components/Navbar/Navbar.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Container } from 'react-bootstrap';
import {
  StyledNavbar,
  BrandWrapper,
  BrandIcon,
  BrandTitle,
  StatsWrapper,
  StatBadge,
} from './Navbar.styles';

const NavbarComponent = () => {
  // useSelector reads data from the Redux store
  const totalAppointments = useSelector(
    (state) => state.appointments.appointmentList.length
  );

  const pendingCount = useSelector(
    (state) =>
      state.appointments.appointmentList.filter(
        (apt) => apt.status === 'Pending'
      ).length
  );

  return (
    <StyledNavbar>
      <Container
        fluid
        className="d-flex justify-content-between align-items-center px-4"
      >
        {/* Left Side - Brand */}
        <BrandWrapper>
          <BrandIcon>🏥</BrandIcon>
          <BrandTitle>MediCare Appointments</BrandTitle>
        </BrandWrapper>

        {/* Right Side - Live Stats from Redux Store */}
        <StatsWrapper>
          <StatBadge>
            📋 Total: <strong>{totalAppointments}</strong>
          </StatBadge>
          <StatBadge $variant="pending">
            ⏳ Pending: <strong>{pendingCount}</strong>
          </StatBadge>
        </StatsWrapper>
      </Container>
    </StyledNavbar>
  );
};

export default NavbarComponent;
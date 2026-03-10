// src/components/DoctorOverview/DoctorOverview.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import {
  OverviewCard,
  OverviewCardBody,
  OverviewHeading,
  DoctorGrid,
  DoctorCard,
  DoctorHeader,
  DoctorAvatar,
  DoctorName,
  DoctorSpecialty,
  StatsGrid,
  StatBox,
  StatNumber,
  StatLabel,
  SummaryText,
} from './DoctorOverview.styles';

const DoctorOverview = () => {
  // Read data from BOTH slices using useSelector
  const doctorList = useSelector((state) => state.doctors.doctorList);
  const appointments = useSelector(
    (state) => state.appointments.appointmentList
  );

  // Calculate statistics for each doctor by cross-referencing both slices
  const doctorStats = doctorList.map((doctor) => {
    // Filter appointments that belong to this doctor
    const doctorAppointments = appointments.filter(
      (apt) => apt.doctorName === doctor.name
    );

    // Count each status type
    const pending = doctorAppointments.filter(
      (apt) => apt.status === 'Pending'
    ).length;

    const confirmed = doctorAppointments.filter(
      (apt) => apt.status === 'Confirmed'
    ).length;

    const completed = doctorAppointments.filter(
      (apt) => apt.status === 'Completed'
    ).length;

    return {
      ...doctor,
      total: doctorAppointments.length,
      pending,
      confirmed,
      completed,
      upcoming: pending + confirmed,
    };
  });

  return (
    <OverviewCard>
      <OverviewCardBody>
        <OverviewHeading>👨‍⚕️ Doctor Overview</OverviewHeading>

        <DoctorGrid>
          {doctorStats.map((doc, index) => (
            <DoctorCard key={doc.id} $index={index}>
              {/* Doctor Info Header */}
              <DoctorHeader>
                <DoctorAvatar>👨‍⚕️</DoctorAvatar>
                <div>
                  <DoctorName>{doc.name}</DoctorName>
                  <DoctorSpecialty>{doc.specialty}</DoctorSpecialty>
                </div>
              </DoctorHeader>

              {/* Stats Boxes */}
              <StatsGrid>
                <StatBox>
                  <StatNumber>{doc.total}</StatNumber>
                  <StatLabel>Total</StatLabel>
                </StatBox>
                <StatBox>
                  <StatNumber>{doc.pending}</StatNumber>
                  <StatLabel>Pending</StatLabel>
                </StatBox>
                <StatBox>
                  <StatNumber>{doc.confirmed}</StatNumber>
                  <StatLabel>Confirmed</StatLabel>
                </StatBox>
                <StatBox>
                  <StatNumber>{doc.completed}</StatNumber>
                  <StatLabel>Done</StatLabel>
                </StatBox>
              </StatsGrid>

              {/* Summary Line */}
              <SummaryText>
                {doc.name} has <strong>{doc.upcoming}</strong> upcoming
                appointment{doc.upcoming !== 1 ? 's' : ''}.
              </SummaryText>
            </DoctorCard>
          ))}
        </DoctorGrid>
      </OverviewCardBody>
    </OverviewCard>
  );
};

export default DoctorOverview;
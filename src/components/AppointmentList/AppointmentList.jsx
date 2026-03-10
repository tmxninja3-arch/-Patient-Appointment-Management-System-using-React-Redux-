// src/components/AppointmentList/AppointmentList.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  FaUserInjured,
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaSyncAlt,
  FaEdit,
  FaTrashAlt,
} from 'react-icons/fa';
import {
  updateAppointmentStatus,
  deleteAppointment,
  setEditingAppointment,
  setFilterStatus,
} from '../../features/appointmentsSlice';
import {
  ListCard,
  ListCardBody,
  ListHeader,
  ListHeading,
  CountBadge,
  FilterBar,
  FilterButton,
  AppointmentCard,
  StatusBadge,
  InfoGrid,
  InfoItem,
  InfoLabel,
  InfoValue,
  ActionsRow,
  StatusButton,
  EditButton,
  DeleteButton,
  EmptyState,
  EmptyIcon,
  EmptyTitle,
  EmptySubtitle,
} from './AppointmentList.styles';

const AppointmentList = () => {
  const dispatch = useDispatch();

  // Read all appointments from Redux store
  const allAppointments = useSelector(
    (state) => state.appointments.appointmentList
  );
  const filterStatus = useSelector(
    (state) => state.appointments.filterStatus
  );

  // Filter appointments based on selected filter
  const filteredAppointments =
    filterStatus === 'All'
      ? allAppointments
      : allAppointments.filter((apt) => apt.status === filterStatus);

  // Determine the next status in the flow
  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      Pending: 'Confirmed',
      Confirmed: 'Completed',
      Completed: 'Pending',
    };
    return statusFlow[currentStatus];
  };

  // Get icon for each status
  const getStatusIcon = (status) => {
    const icons = {
      Pending: '⏳',
      Confirmed: '✅',
      Completed: '🎉',
    };
    return icons[status];
  };

  // Dispatch status update action to Redux store
  const handleStatusChange = (id, currentStatus) => {
    dispatch(
      updateAppointmentStatus({
        id,
        status: getNextStatus(currentStatus),
      })
    );
  };

  // Dispatch delete action after confirmation
  const handleDelete = (id, patientName) => {
    const confirmed = window.confirm(
      `Delete appointment for "${patientName}"?`
    );
    if (confirmed) {
      dispatch(deleteAppointment(id));
    }
  };

  // Set the appointment to edit mode and scroll to form
  const handleEdit = (appointment) => {
    dispatch(setEditingAppointment(appointment));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format date string to readable format
  const formatDate = (dateStr) => {
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  // Format 24hr time to 12hr format
  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedH = h % 12 || 12;
    return `${formattedH}:${minutes} ${ampm}`;
  };

  // Filter options with their icons
  const filterOptions = [
    { label: 'All', icon: '📋' },
    { label: 'Pending', icon: '⏳' },
    { label: 'Confirmed', icon: '✅' },
    { label: 'Completed', icon: '🎉' },
  ];

  return (
    <ListCard>
      <ListCardBody>
        {/* Header with title and count */}
        <ListHeader>
          <ListHeading>📋 Appointments</ListHeading>
          <CountBadge>
            Showing {filteredAppointments.length} of {allAppointments.length}
          </CountBadge>
        </ListHeader>

        {/* Filter Buttons */}
        <FilterBar>
          {filterOptions.map((option) => (
            <FilterButton
              key={option.label}
              $active={filterStatus === option.label}
              onClick={() => dispatch(setFilterStatus(option.label))}
            >
              {option.icon} {option.label}
            </FilterButton>
          ))}
        </FilterBar>

        {/* Appointment Cards or Empty State */}
        {filteredAppointments.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📭</EmptyIcon>
            <EmptyTitle>No appointments found</EmptyTitle>
            <EmptySubtitle>
              {filterStatus !== 'All'
                ? `No ${filterStatus.toLowerCase()} appointments. Try a different filter.`
                : 'Add your first appointment using the form on the left.'}
            </EmptySubtitle>
          </EmptyState>
        ) : (
          filteredAppointments.map((apt) => (
            <AppointmentCard key={apt.id} $status={apt.status}>
              {/* Status Badge */}
              <StatusBadge $status={apt.status}>
                {getStatusIcon(apt.status)} {apt.status}
              </StatusBadge>

              {/* Appointment Details Grid */}
              <InfoGrid>
                <InfoItem>
                  <InfoLabel>
                    <FaUserInjured /> Patient
                  </InfoLabel>
                  <InfoValue>{apt.patientName}</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>
                    <FaUserMd /> Doctor
                  </InfoLabel>
                  <InfoValue>{apt.doctorName}</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>
                    <FaCalendarAlt /> Date
                  </InfoLabel>
                  <InfoValue>{formatDate(apt.date)}</InfoValue>
                </InfoItem>
                <InfoItem>
                  <InfoLabel>
                    <FaClock /> Time
                  </InfoLabel>
                  <InfoValue>{formatTime(apt.time)}</InfoValue>
                </InfoItem>
              </InfoGrid>

              {/* Action Buttons */}
              <ActionsRow>
                <StatusButton
                  $status={apt.status}
                  onClick={() => handleStatusChange(apt.id, apt.status)}
                  title={`Move to ${getNextStatus(apt.status)}`}
                >
                  <FaSyncAlt /> {getNextStatus(apt.status)}
                </StatusButton>
                <EditButton
                  onClick={() => handleEdit(apt)}
                  title="Edit this appointment"
                >
                  <FaEdit /> Edit
                </EditButton>
                <DeleteButton
                  onClick={() => handleDelete(apt.id, apt.patientName)}
                  title="Delete this appointment"
                >
                  <FaTrashAlt /> Delete
                </DeleteButton>
              </ActionsRow>
            </AppointmentCard>
          ))
        )}
      </ListCardBody>
    </ListCard>
  );
};

export default AppointmentList;
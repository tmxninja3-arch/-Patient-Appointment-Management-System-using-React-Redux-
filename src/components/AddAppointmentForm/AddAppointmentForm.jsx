// src/components/AddAppointmentForm/AddAppointmentForm.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form } from 'react-bootstrap';
import { FaUserInjured, FaUserMd, FaCalendarAlt, FaClock } from 'react-icons/fa';
import {
  addAppointment,
  editAppointment,
  clearEditingAppointment,
} from '../../features/appointmentsSlice';
import {
  FormCard,
  FormCardBody,
  FormHeading,
  SuccessAlert,
  FieldLabel,
  StyledInput,
  StyledSelect,
  SubmitButton,
  CancelButton,
  ButtonGroup,
  FieldGroup,
} from './AddAppointmentForm.styles';

const AddAppointmentForm = () => {
  // useDispatch gives us the dispatch function to send actions to the store
  const dispatch = useDispatch();

  // useSelector reads the doctor list from Redux store
  const doctorList = useSelector((state) => state.doctors.doctorList);

  // Check if we are currently editing an existing appointment
  const editingAppointment = useSelector(
    (state) => state.appointments.editingAppointment
  );

  // Local state for form fields
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [validated, setValidated] = useState(false);

  // When editingAppointment changes, fill the form with existing data
  useEffect(() => {
    if (editingAppointment) {
      setPatientName(editingAppointment.patientName);
      setDoctorName(editingAppointment.doctorName);
      setDate(editingAppointment.date);
      setTime(editingAppointment.time);
      setValidated(false);
    }
  }, [editingAppointment]);

  // Helper to clear all form fields
  const resetForm = () => {
    setPatientName('');
    setDoctorName('');
    setDate('');
    setTime('');
    setValidated(false);
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setValidated(true);

    // Check that every field has a value
    if (!patientName.trim() || !doctorName || !date || !time) {
      return; // Stop here if validation fails
    }

    if (editingAppointment) {
      // Dispatch the EDIT action with updated values
      dispatch(
        editAppointment({
          id: editingAppointment.id,
          patientName: patientName.trim(),
          doctorName,
          date,
          time,
        })
      );
      dispatch(clearEditingAppointment());
    } else {
      // Dispatch the ADD action for a brand new appointment
      dispatch(
        addAppointment({
          patientName: patientName.trim(),
          doctorName,
          date,
          time,
        })
      );
    }

    resetForm();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  // Cancel editing and reset the form
  const handleCancelEdit = () => {
    dispatch(clearEditingAppointment());
    resetForm();
  };

  return (
    <FormCard>
      <FormCardBody>
        {/* Dynamic heading based on mode */}
        <FormHeading>
          {editingAppointment ? '✏️ Edit Appointment' : '➕ New Appointment'}
        </FormHeading>

        {/* Success notification */}
        {showSuccess && (
          <SuccessAlert>
            ✅ Appointment {editingAppointment ? 'updated' : 'booked'}{' '}
            successfully!
          </SuccessAlert>
        )}

        <Form noValidate onSubmit={handleSubmit}>
          {/* Patient Name Field */}
          <FieldGroup>
            <FieldLabel>
              <FaUserInjured /> Patient Name
            </FieldLabel>
            <StyledInput
              type="text"
              placeholder="Enter patient's full name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              style={
                validated && !patientName.trim()
                  ? { borderColor: '#e53e3e' }
                  : {}
              }
            />
            {validated && !patientName.trim() && (
              <small style={{ color: '#e53e3e', fontSize: '12px' }}>
                Patient name is required
              </small>
            )}
          </FieldGroup>

          {/* Doctor Selection Dropdown */}
          <FieldGroup>
            <FieldLabel>
              <FaUserMd /> Doctor
            </FieldLabel>
            <StyledSelect
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              style={
                validated && !doctorName
                  ? { borderColor: '#e53e3e' }
                  : {}
              }
            >
              <option value="">-- Select Doctor --</option>
              {doctorList.map((doc) => (
                <option key={doc.id} value={doc.name}>
                  {doc.name} — {doc.specialty}
                </option>
              ))}
            </StyledSelect>
            {validated && !doctorName && (
              <small style={{ color: '#e53e3e', fontSize: '12px' }}>
                Please select a doctor
              </small>
            )}
          </FieldGroup>

          {/* Date Picker */}
          <FieldGroup>
            <FieldLabel>
              <FaCalendarAlt /> Date
            </FieldLabel>
            <StyledInput
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={
                validated && !date ? { borderColor: '#e53e3e' } : {}
              }
            />
            {validated && !date && (
              <small style={{ color: '#e53e3e', fontSize: '12px' }}>
                Date is required
              </small>
            )}
          </FieldGroup>

          {/* Time Picker */}
          <FieldGroup>
            <FieldLabel>
              <FaClock /> Time
            </FieldLabel>
            <StyledInput
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              style={
                validated && !time ? { borderColor: '#e53e3e' } : {}
              }
            />
            {validated && !time && (
              <small style={{ color: '#e53e3e', fontSize: '12px' }}>
                Time is required
              </small>
            )}
          </FieldGroup>

          {/* Action Buttons */}
          <ButtonGroup>
            <SubmitButton type="submit">
              {editingAppointment
                ? '💾 Update Appointment'
                : '📅 Book Appointment'}
            </SubmitButton>
            {editingAppointment && (
              <CancelButton type="button" onClick={handleCancelEdit}>
                ❌ Cancel
              </CancelButton>
            )}
          </ButtonGroup>
        </Form>
      </FormCardBody>
    </FormCard>
  );
};

export default AddAppointmentForm;
// src/features/appointmentsSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Pre-loaded sample appointments so the app is not empty on first load
const initialState = {
  // Array holding all appointment objects
  appointmentList: [
    {
      id: uuidv4(),
      patientName: 'Alice Johnson',
      doctorName: 'Dr. Smith',
      date: '2025-02-15',
      time: '10:00',
      status: 'Pending',
    },
    {
      id: uuidv4(),
      patientName: 'Bob Williams',
      doctorName: 'Dr. Patel',
      date: '2025-02-16',
      time: '14:30',
      status: 'Confirmed',
    },
    {
      id: uuidv4(),
      patientName: 'Carol Davis',
      doctorName: 'Dr. Smith',
      date: '2025-02-14',
      time: '09:00',
      status: 'Completed',
    },
    {
      id: uuidv4(),
      patientName: 'Dan Brown',
      doctorName: 'Dr. Lee',
      date: '2025-02-17',
      time: '11:15',
      status: 'Pending',
    },
    {
      id: uuidv4(),
      patientName: 'Eva Martinez',
      doctorName: 'Dr. Garcia',
      date: '2025-02-18',
      time: '16:00',
      status: 'Confirmed',
    },
  ],

  // Stores the appointment object currently being edited (null when not editing)
  editingAppointment: null,

  // Current filter value for displaying filtered appointments
  filterStatus: 'All',
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    // CREATE: Adds a new appointment to the list
    addAppointment: (state, action) => {
      const newAppointment = {
        id: uuidv4(),
        patientName: action.payload.patientName,
        doctorName: action.payload.doctorName,
        date: action.payload.date,
        time: action.payload.time,
        status: 'Pending',
      };
      state.appointmentList.push(newAppointment);
    },

    // UPDATE STATUS: Changes only the status field of an appointment
    updateAppointmentStatus: (state, action) => {
      const { id, status } = action.payload;
      const existingAppointment = state.appointmentList.find(
        (apt) => apt.id === id
      );
      if (existingAppointment) {
        existingAppointment.status = status;
      }
    },

    // UPDATE DETAILS: Edits patient name, doctor, date, and time
    editAppointment: (state, action) => {
      const { id, patientName, doctorName, date, time } = action.payload;
      const existingAppointment = state.appointmentList.find(
        (apt) => apt.id === id
      );
      if (existingAppointment) {
        existingAppointment.patientName = patientName;
        existingAppointment.doctorName = doctorName;
        existingAppointment.date = date;
        existingAppointment.time = time;
      }
    },

    // DELETE: Removes an appointment by its id
    deleteAppointment: (state, action) => {
      const idToRemove = action.payload;
      state.appointmentList = state.appointmentList.filter(
        (apt) => apt.id !== idToRemove
      );
    },

    // Sets which appointment is currently being edited
    setEditingAppointment: (state, action) => {
      state.editingAppointment = action.payload;
    },

    // Clears the editing state back to null
    clearEditingAppointment: (state) => {
      state.editingAppointment = null;
    },

    // Sets the active filter for the appointment list
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },
  },
});

// Export all action creators
export const {
  addAppointment,
  updateAppointmentStatus,
  editAppointment,
  deleteAppointment,
  setEditingAppointment,
  clearEditingAppointment,
  setFilterStatus,
} = appointmentsSlice.actions;

// Export the reducer
export default appointmentsSlice.reducer;
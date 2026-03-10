// src/features/doctorSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Initial list of doctors in the hospital
const initialState = {
  doctorList: [
    { id: 1, name: 'Dr. Smith', specialty: 'Cardiology' },
    { id: 2, name: 'Dr. Patel', specialty: 'Dermatology' },
    { id: 3, name: 'Dr. Lee', specialty: 'Orthopedics' },
    { id: 4, name: 'Dr. Garcia', specialty: 'Neurology' },
  ],
};

const doctorSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    // Action to add a new doctor to the list
    addDoctor: (state, action) => {
      state.doctorList.push(action.payload);
    },
  },
});

// Export the action creator
export const { addDoctor } = doctorSlice.actions;

// Export the reducer as default
export default doctorSlice.reducer;
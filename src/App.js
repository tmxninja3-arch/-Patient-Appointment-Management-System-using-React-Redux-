// src/App.js
import React from 'react';
import NavbarComponent from './components/Navbar/Navbar';
import AddAppointmentForm from './components/AddAppointmentForm/AddAppointmentForm';
import AppointmentList from './components/AppointmentList/AppointmentList';
import DoctorOverview from './components/DoctorOverview/DoctorOverview';
import GlobalStyles from './components/GlobalStyles';
import { AppWrapper, MainContent, Sidebar, Content } from './App.styles';

function App() {
  return (
    <>
      {/* GlobalStyles applies reset and base styles to entire app */}
      <GlobalStyles />

      <AppWrapper>
        {/* Top Navigation Bar */}
        <NavbarComponent />

        {/* Two Column Layout */}
        <MainContent>
          {/* Left Column */}
          <Sidebar>
            <AddAppointmentForm />
            <DoctorOverview />
          </Sidebar>

          {/* Right Column */}
          <Content>
            <AppointmentList />
          </Content>
        </MainContent>
      </AppWrapper>
    </>
  );
}

export default App;
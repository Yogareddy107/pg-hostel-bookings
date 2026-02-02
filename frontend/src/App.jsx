import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Login from '@pages/Login';
import About from '@pages/About';
import ReserveBed from '@pages/ReserveBed';
import SearchResults from '@pages/SearchResults';
import AdminDashboard from '@pages/AdminDashboard';
import PropertyDetail from '@pages/PropertyDetail';
import ScheduleVisit from '@pages/ScheduleVisit';
import UserDashboard from '@pages/UserDashboard';
import OwnerDashboard from '@pages/OwnerDashboard';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/reservebed" element={<ReserveBed />} />
        <Route path="/searchresults" element={<SearchResults />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/propertydetail" element={<PropertyDetail />} />
        <Route path="/schedulevisit" element={<ScheduleVisit />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
        <Route path="/ownerdashboard" element={<OwnerDashboard />} />
      </Routes>
    </div>
  );
}

export default App;

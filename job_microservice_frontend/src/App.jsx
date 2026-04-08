import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './componenets/Navbar';
import HomePage from './componenets/HomePage';
import Company_ms from './componenets/Company_ms';
import JobList from './componenets/JobList';
import ReviewUI from './componenets/ReviewUI';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/"          element={<HomePage />} />
          <Route path="/companies" element={<Company_ms />} />
          <Route path="/jobs"      element={<JobList />} />
          <Route path="/reviews"   element={<ReviewUI />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

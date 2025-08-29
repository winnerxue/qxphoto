// client/src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import Home from './components/Home';
import CreateSubmission from './components/CreateSubmission';
import DisplaySubmission from './components/DisplaySubmission';
import AdminView from './components/AdminView';
import AdminLogin from './components/AdminLogin';
import Header from './components/layout/Header';
import { getCurrentTheme } from './utils/themeManager';

function App() {
  const [currentTheme] = useState(() => getCurrentTheme());

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ position: 'relative', minHeight: '100vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateSubmission />} />
            <Route path="/display/:uniqueId" element={<DisplaySubmission />} />
            <Route path="/s/winnerxue" element={<><Header /><AdminView /></>} />
            <Route path="/admin/login" element={<AdminLogin />} />
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
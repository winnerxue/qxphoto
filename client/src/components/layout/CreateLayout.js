// client/src/components/layout/CreateLayout.js
import React from 'react';
import { Box, Container, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { getCurrentTheme } from '../../utils/themeManager';

const CreateLayout = ({ children }) => {
  const currentTheme = getCurrentTheme();
  
  // 为创建页面使用特定的背景
  const getBackground = (theme) => {
    if (theme.palette.mode === 'dark') {
      return 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
    }
    return 'linear-gradient(135deg, #fceabb 0%, #f8b500 100%)';
  };

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: getBackground(currentTheme),
          py: 4,
          position: 'relative'
        }}
      >
        <Container maxWidth="sm">
          {children}
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default CreateLayout;
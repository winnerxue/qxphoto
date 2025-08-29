// client/src/components/Home.js
import React from 'react';
import { Button, Container, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { getCurrentTheme } from '../utils/themeManager';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

const Home = () => {
  const currentTheme = getCurrentTheme();
  
  // 为首页使用特定的背景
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
        <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70vh' }}>
          <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', color: currentTheme.palette.primary.main }}>
            七夕表白墙
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom align="center" sx={{ mb: 4, color: currentTheme.palette.secondary.main }}>
            表达你的爱意
          </Typography>
          <Button
            component={Link}
            to="/create"
            variant="contained"
            size="large"
            sx={{ 
              py: 1.5, 
              px: 4,
              fontSize: '1.2rem',
              backgroundColor: currentTheme.palette.primary.main,
              '&:hover': {
                backgroundColor: currentTheme.palette.primary.dark,
              }
            }}
            startIcon={<FavoriteIcon />}
          >
            创建表白
          </Button>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Home;
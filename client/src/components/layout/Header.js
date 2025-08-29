// client/src/components/layout/Header.js
import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

const Header = () => {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <FavoriteIcon sx={{ mr: 1 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          七夕表白墙
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
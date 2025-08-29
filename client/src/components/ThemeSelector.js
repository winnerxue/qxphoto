// client/src/components/ThemeSelector.js
import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
} from '@mui/material';

const ThemeSelector = ({ value, onChange }) => {
  const themes = [
    { id: 'qixi', name: '七夕主题' },
    { id: 'dark', name: '深色主题' },
    { id: 'spring', name: '春天主题' },
    { id: 'ocean', name: '海洋主题' },
    { id: 'purple', name: '紫色主题' },
  ];

  return (
    <FormControl fullWidth margin="normal">
      <InputLabel id="theme-select-label">选择主题</InputLabel>
      <Select
        labelId="theme-select-label"
        id="theme-select"
        value={value}
        label="选择主题"
        onChange={(e) => onChange(e.target.value)}
      >
        {themes.map((theme) => (
          <MenuItem key={theme.id} value={theme.id}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  backgroundColor: 
                    theme.id === 'qixi' ? '#d32f2f' :
                    theme.id === 'dark' ? '#121212' :
                    theme.id === 'spring' ? '#4caf50' :
                    theme.id === 'ocean' ? '#2196f3' :
                    theme.id === 'purple' ? '#9c27b0' : '#d32f2f',
                  marginRight: 1,
                  border: theme.id === 'dark' ? '1px solid #fff' : 'none',
                }}
              />
              <Typography>{theme.name}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default ThemeSelector;
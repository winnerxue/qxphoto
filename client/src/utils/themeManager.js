// client/src/utils/themeManager.js
import { createTheme } from '@mui/material/styles';

// 定义多种主题
export const themes = {
  // 默认主题 (七夕主题)
  qixi: createTheme({
    palette: {
      primary: {
        main: '#d32f2f', // 红色，符合七夕主题
      },
      secondary: {
        main: '#f8bbd0', // 粉色，作为辅助色
      },
      background: {
        default: '#fff9f0', // 浅米色背景
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }),
  
  // 深色主题
  dark: createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#f48fb1',
      },
      secondary: {
        main: '#90caf9',
      },
      background: {
        default: '#121212',
        paper: '#1e1e1e',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }),
  
  // 春天主题
  spring: createTheme({
    palette: {
      primary: {
        main: '#4caf50', // 绿色
      },
      secondary: {
        main: '#ff9800', // 橙色
      },
      background: {
        default: '#f1f8e9', // 浅绿色背景
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }),
  
  // 海洋主题
  ocean: createTheme({
    palette: {
      primary: {
        main: '#2196f3', // 蓝色
      },
      secondary: {
        main: '#00bcd4', // 青色
      },
      background: {
        default: '#e3f2fd', // 浅蓝色背景
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }),
  
  // 紫色主题
  purple: createTheme({
    palette: {
      primary: {
        main: '#9c27b0', // 紫色
      },
      secondary: {
        main: '#e91e63', // 粉色
      },
      background: {
        default: '#f3e5f5', // 浅紫色背景
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  }),
};

// 获取当前主题
export const getCurrentTheme = () => {
  const savedTheme = localStorage.getItem('appTheme');
  return themes[savedTheme] || themes.qixi;
};

// 保存主题选择
export const saveTheme = (themeName) => {
  localStorage.setItem('appTheme', themeName);
};

export default themes;
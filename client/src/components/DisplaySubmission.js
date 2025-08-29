// client/src/components/DisplaySubmission.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Snackbar,
  Button,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import axios from 'axios';
import { displayThemes } from '../utils/displayThemes';

const DisplaySubmission = () => {
  const { uniqueId } = useParams();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await axios.get(`/api/v1/submissions/${uniqueId}`);
        setSubmission(res.data.data);
      } catch (err) {
        console.error(err);
        setError('获取表白信息失败');
        setSnackbar({
          open: true,
          message: '获取表白信息失败',
          severity: 'error',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [uniqueId]);

  const handleShareToWeChat = () => {
    // 复制带描述文字的链接到剪贴板
    const url = window.location.href;
    const shareText = `给你分享一个好东西\n${url}`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        setSnackbar({
          open: true,
          message: '内容已复制到剪贴板，请在微信中粘贴分享',
          severity: 'success',
        });
      }).catch(err => {
        console.error('复制失败:', err);
        setSnackbar({
          open: true,
          message: '复制失败，请手动复制链接',
          severity: 'error',
        });
      });
    } else {
      // 兼容性处理
      const textArea = document.createElement("textarea");
      textArea.value = shareText;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        const successful = document.execCommand('copy');
        if (successful) {
          setSnackbar({
            open: true,
            message: '内容已复制到剪贴板，请在微信中粘贴分享',
            severity: 'success',
          });
        } else {
          setSnackbar({
            open: true,
            message: '复制失败，请手动复制链接',
            severity: 'error',
          });
        }
      } catch (err) {
        console.error('复制失败:', err);
        setSnackbar({
          open: true,
          message: '复制失败，请手动复制链接',
          severity: 'error',
        });
      }
      
      document.body.removeChild(textArea);
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!submission) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <Alert severity="warning">未找到该表白信息</Alert>
      </Container>
    );
  }

  // 获取主题配置
  const themeConfig = displayThemes[submission.theme] || displayThemes.qixi;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: themeConfig.background,
        py: 4,
        position: 'relative'
      }}
    >
      <Container component="main" maxWidth="sm">
        <Card variant="outlined" sx={{ mt: 4, borderRadius: 3, boxShadow: 3 }}>
          <CardContent sx={{ 
            background: themeConfig.cardBackground,
            padding: 3 
          }}>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Typography 
                variant="h4" 
                gutterBottom 
                sx={{ 
                  fontWeight: 'bold', 
                  color: themeConfig.textColor 
                }}
              >
                {submission.fromName} 对 {submission.toName} 的表白
              </Typography>
              <FavoriteIcon sx={{ fontSize: 40, color: themeConfig.iconColor }} />
            </Box>
            
            {submission.imagePath && (
              <Box
                component="img"
                src={submission.imagePath}
                alt="表白配图"
                sx={{
                  maxWidth: '100%',
                  height: 'auto',
                  borderRadius: 2,
                  my: 3,
                  mx: 'auto',
                  display: 'block',
                  boxShadow: 3,
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            
            <Typography 
              variant="body1" 
              paragraph 
              sx={{ 
                fontSize: '1.3rem', 
                lineHeight: 1.8, 
                textAlign: 'center',
                fontStyle: 'italic',
                color: themeConfig.messageColor,
                px: 2
              }}
            >
              {submission.message}
            </Typography>
          </CardContent>
        </Card>
        
        {/* 分享到微信按钮 */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            variant="contained"
            startIcon={<ShareIcon />}
            onClick={handleShareToWeChat}
            sx={{
              backgroundColor: '#07c160', // 微信绿色
              '&:hover': {
                backgroundColor: '#06ad56',
              },
              py: 1.5,
              px: 4,
              fontSize: '1.1rem',
              borderRadius: 3,
            }}
          >
            分享到微信
          </Button>
        </Box>
      </Container>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DisplaySubmission;
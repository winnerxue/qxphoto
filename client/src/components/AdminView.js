// client/src/components/AdminView.js
import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
  Tooltip,
  Button,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import VisibilityIcon from '@mui/icons-material/Visibility';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StyledListItem = styled(ListItem)(({ theme }) => ({
  '&:not(:last-child)': {
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
}));

const AdminView = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    // 检查是否有有效的 session ID
    const sessionId = localStorage.getItem('adminSessionId');
    if (!sessionId) {
      // 如果没有 session ID，重定向到登录页面
      navigate('/admin/login');
      return;
    }

    const fetchSubmissions = async () => {
      try {
        const res = await axios.get('/api/v1/submissions', {
          headers: {
            'x-session-id': sessionId
          }
        });
        setSubmissions(res.data.data);
      } catch (err) {
        console.error(err);
        
        // 如果是鉴权错误，重定向到登录页面
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('adminSessionId'); // 清除无效的 session ID
          navigate('/admin/login');
          return;
        }
        
        setError('获取表白列表失败');
        setSnackbar({
          open: true,
          message: '获取表白列表失败',
          severity: 'error',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [navigate]);

  const handleViewSubmission = (uniqueId) => {
    navigate(`/display/${uniqueId}`);
  };

  const handleLogout = () => {
    const sessionId = localStorage.getItem('adminSessionId');
    if (sessionId) {
      // 向后端发送登出请求
      axios.post('/api/v1/auth/logout', {}, {
        headers: {
          'x-session-id': sessionId
        }
      }).catch(err => {
        console.error('登出请求失败:', err);
      });
    }
    
    // 清除本地存储并重定向到登录页面
    localStorage.removeItem('adminSessionId');
    navigate('/admin/login');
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
        <Alert severity="error">
          {error}
          <Button onClick={handleLogout} color="error" size="small" sx={{ ml: 2 }}>
            重新登录
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="md">
      <Card variant="outlined">
        <CardHeader
          title="表白墙管理"
          subheader={`共 ${submissions.length} 条表白`}
          action={
            <Button onClick={handleLogout} color="inherit">
              登出
            </Button>
          }
          avatar={<FavoriteIcon color="primary" />}
        />
        <CardContent>
          {submissions.length === 0 ? (
            <Alert severity="info">暂无表白信息</Alert>
          ) : (
            <List>
              {submissions.map((submission) => (
                <StyledListItem key={submission._id} alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar>
                      <FavoriteIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <React.Fragment>
                        <Typography
                          component="span"
                          variant="body1"
                          color="textPrimary"
                        >
                          {submission.fromName}
                        </Typography>
                        {' — '}
                        <Typography
                          component="span"
                          variant="body2"
                          color="textSecondary"
                        >
                          向 {submission.toName} 表白
                        </Typography>
                      </React.Fragment>
                    }
                    secondary={
                      <React.Fragment>
                        <Typography
                          component="span"
                          variant="body2"
                          display="block"
                          sx={{ mt: 1 }}
                        >
                          {submission.message.substring(0, 50)}...
                        </Typography>
                      </React.Fragment>
                    }
                  />
                  <Tooltip title="查看">
                    <IconButton
                      edge="end"
                      aria-label="view"
                      onClick={() => handleViewSubmission(submission.uniqueId)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                  </Tooltip>
                </StyledListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
      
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
    </Container>
  );
};

export default AdminView;
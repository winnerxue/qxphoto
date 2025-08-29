// client/src/components/CreateSubmission.js
import React, { useState, useRef } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Container,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
  Snackbar,
  Alert,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import FavoriteIcon from '@mui/icons-material/Favorite';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CreateLayout from './layout/CreateLayout';
import ThemeSelector from './ThemeSelector';

// 自定义样式组件
const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const ImagePreviewContainer = styled('div')(({ theme }) => ({
  position: 'relative',
  display: 'inline-block',
  marginTop: theme.spacing(2),
}));

const ImagePreview = styled('img')(({ theme }) => ({
  maxWidth: '100%',
  maxHeight: 300,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
}));

const ImageActions = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(1),
  right: theme.spacing(1),
  display: 'flex',
  gap: theme.spacing(1),
}));

const CreateSubmission = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    toName: '',
    fromName: '',
    message: '',
    theme: 'qixi', // 默认主题
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const { toName, fromName, message, theme } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleThemeChange = (newTheme) => {
    setFormData({ ...formData, theme: newTheme });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDeleteImage = () => {
    setImage(null);
    setImagePreview(null);
    // 重置文件输入框
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRechooseImage = () => {
    // 触发文件选择对话框
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleGeneratePhrase = async () => {
    setIsGenerating(true);
    try {
      const res = await axios.get('/api/v1/submissions/phrases');
      setFormData({ ...formData, message: res.data.data.phrase });
    } catch (err) {
      console.error(err);
      setSnackbar({
        open: true,
        message: '生成表白语失败',
        severity: 'error',
    });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!toName || !fromName || !message) {
      setSnackbar({
        open: true,
        message: '请填写所有必填字段',
        severity: 'warning',
      });
      return;
    }

    setIsSubmitting(true);
    const data = new FormData();
    data.append('toName', toName);
    data.append('fromName', fromName);
    data.append('message', message);
    data.append('theme', theme);
    if (image) {
      data.append('image', image);
    }

    try {
      const res = await axios.post('/api/v1/submissions', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSnackbar({
        open: true,
        message: '表白提交成功！',
        severity: 'success',
      });
      // 跳转到展示页面
      navigate(res.data.data.displayUrl);
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.error || '提交失败';
      setSnackbar({
        open: true,
        message: errorMsg,
        severity: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <CreateLayout>
      <Container component="main" maxWidth="sm">
        <Card variant="outlined">
          <CardHeader
            title="新建表白"
            subheader="填写信息并可选择上传图片，生成你的专属表白页面"
            avatar={<FavoriteIcon color="primary" />}
          />
          <CardContent>
            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="toName"
                label="表白对象的昵称"
                name="toName"
                autoComplete="name"
                value={toName}
                onChange={handleChange}
                autoFocus
              />
              <TextField
                margin="normal"
                required
                fullWidth
                id="fromName"
                label="你的昵称"
                name="fromName"
                autoComplete="name"
                value={fromName}
                onChange={handleChange}
              />
              <FormControl fullWidth margin="normal">
                <InputLabel htmlFor="message">表白内容</InputLabel>
                <OutlinedInput
                  id="message"
                  name="message"
                  multiline
                  rows={4}
                  value={message}
                  onChange={handleChange}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="随机生成表白语"
                        onClick={handleGeneratePhrase}
                        edge="end"
                        disabled={isGenerating}
                      >
                        {isGenerating ? <CircularProgress size={20} /> : <AutoFixHighIcon />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="表白内容"
                />
                <FormHelperText>点击右侧按钮可随机生成一句浪漫表白语</FormHelperText>
              </FormControl>

              <ThemeSelector value={theme} onChange={handleThemeChange} />

              <Button
                component="label"
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                fullWidth
                sx={{ mt: 2, mb: 1 }}
              >
                上传配图
                <VisuallyHiddenInput
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  ref={fileInputRef}
                />
              </Button>
              {imagePreview && (
                <ImagePreviewContainer>
                  <ImagePreview src={imagePreview} alt="预览" />
                  <ImageActions>
                    <Tooltip title="重新选择">
                      <IconButton 
                        onClick={handleRechooseImage}
                        sx={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                          '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.9)' }
                        }}
                      >
                        <RefreshIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="删除">
                      <IconButton 
                        onClick={handleDeleteImage}
                        sx={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                          '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.9)' }
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </ImageActions>
                </ImagePreviewContainer>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : <FavoriteIcon />}
                disabled={isSubmitting}
                sx={{ mt: 3, mb: 2 }}
              >
                {isSubmitting ? '提交中...' : '提交表白'}
              </Button>
            </Box>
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
    </CreateLayout>
  );
};

export default CreateSubmission;
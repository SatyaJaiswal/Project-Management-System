import React from 'react';
import { Box, Fade } from '@mui/material';
import LoginForm from '../components/Auth/LoginForm';

const LoginPage: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `
          radial-gradient(circle at 15% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 25%),
          radial-gradient(circle at 85% 30%, rgba(255, 119, 198, 0.2) 0%, transparent 25%),
          radial-gradient(circle at 50% 80%, rgba(120, 219, 255, 0.2) 0%, transparent 25%),
          linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
        `,
        margin: 0,
        padding: 3,
        overflow: 'auto',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.1) 0%, transparent 40%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.1) 0%, transparent 40%)
          `,
          zIndex: 0,
        },
      }}
    >
      <Fade in timeout={800}>
        <Box sx={{ zIndex: 1 }}>
          <LoginForm />
        </Box>
      </Fade>
    </Box>
  );
};

export default LoginPage;
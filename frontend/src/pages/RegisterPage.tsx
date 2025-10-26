import React from 'react';
import { Box, Fade } from '@mui/material';
import RegisterForm from '../components/Auth/RegisterForm';

const RegisterPage: React.FC = () => {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `
          radial-gradient(circle at 85% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 25%),
          radial-gradient(circle at 15% 30%, rgba(255, 119, 198, 0.2) 0%, transparent 25%),
          radial-gradient(circle at 50% 20%, rgba(120, 219, 255, 0.2) 0%, transparent 25%),
          linear-gradient(135deg, #f093fb 0%, #764ba2 50%, #667eea 100%)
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
            radial-gradient(circle at 80% 80%, rgba(120, 119, 198, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 20% 20%, rgba(255, 119, 198, 0.1) 0%, transparent 40%),
            radial-gradient(circle at 60% 60%, rgba(120, 219, 255, 0.1) 0%, transparent 40%)
          `,
          zIndex: 0,
        },
      }}
    >
      <Fade in timeout={800}>
        <Box sx={{ zIndex: 1 }}>
          <RegisterForm />
        </Box>
      </Fade>
    </Box>
  );
};

export default RegisterPage;
import React, { useContext } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Fade, 
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';

const Navbar: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/');
  };

  const handleDashboard = () => {
    handleMenuClose();
    navigate('/dashboard');
  };

  const getUserInitial = () => {
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  const getDisplayEmail = () => {
    if (user?.email) {
      // Show only first part of email if it's too long
      const parts = user.email.split('@');
      if (parts[0].length > 12) {
        return parts[0].substring(0, 12) + '...@' + parts[1];
      }
      return user.email;
    }
    return 'User';
  };

  return (
    <Fade in timeout={600}>
      <AppBar
        position="fixed"
        sx={{
          backgroundImage: 'linear-gradient(135deg, #434142 0%, #223437 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
          borderBottom: '1px solid rgba(169, 170, 171, 0.2)',
          py: 1,
          ml: { xs: 0, sm: '250px' },
          width: { xs: '100%', sm: 'calc(100% - 250px)' },
          zIndex: 1100,
        }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: 1200,
            width: '100%',
            mx: 'auto',
            px: { xs: 2, sm: 3 },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              fontSize: { xs: '1.1rem', sm: '1.25rem' },
            }}
          >
            Project Management System
          </Typography>
          
          <Box sx={{ display: 'flex', gap: { xs: 1, sm: 2 }, alignItems: 'center' }}>
            {user ? (
              <>
                {/* Desktop View - User Info with Menu */}
                <Box 
                  sx={{ 
                    display: { xs: 'none', sm: 'flex' }, 
                    alignItems: 'center', 
                    gap: 1,
                    cursor: 'pointer',
                    p: 1,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(169, 170, 171, 0.1)',
                    }
                  }}
                  onClick={handleMenuOpen}
                >
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: 'primary.main',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                    }}
                  >
                    {getUserInitial()}
                  </Avatar>
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#ffffff',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    >
                      {getDisplayEmail()}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: '0.75rem',
                      }}
                    >
                      Welcome back!
                    </Typography>
                  </Box>
                </Box>

                {/* Mobile View - Icon Only */}
                <IconButton
                  sx={{
                    display: { xs: 'flex', sm: 'none' },
                    color: '#ffffff',
                    p: 1,
                    '&:hover': {
                      backgroundColor: 'rgba(169, 170, 171, 0.1)',
                    }
                  }}
                  onClick={handleMenuOpen}
                >
                  <AccountCircleIcon />
                </IconButton>

                {/* User Menu */}
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  PaperProps={{
                    sx: {
                      mt: 1.5,
                      minWidth: 200,
                      borderRadius: 2,
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                      bgcolor: 'background.paper',
                      border: '1px solid rgba(169, 170, 171, 0.2)',
                      '& .MuiMenuItem-root': {
                        py: 1.5,
                        px: 2,
                      }
                    }
                  }}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                  {/* User Info in Menu */}
                  <MenuItem disabled>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: 'primary.main',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                        }}
                      >
                        {getUserInitial()}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.primary',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                          }}
                        >
                          {getDisplayEmail()}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '0.75rem',
                          }}
                        >
                          Active User
                        </Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                  
                  <Divider />
                  
                  <MenuItem onClick={handleDashboard}>
                    <DashboardIcon sx={{ mr: 2, fontSize: 20, color: 'text.secondary' }} />
                    <Typography variant="body2">Dashboard</Typography>
                  </MenuItem>
                  
                  <Divider />
                  
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
                    <Typography variant="body2">Logout</Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  color="inherit"
                  onClick={() => navigate('/')}
                  sx={{
                    color: '#ffffff',
                    fontWeight: 600,
                    borderRadius: 8,
                    px: { xs: 1.5, sm: 2.5 },
                    py: 0.75,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(169, 170, 171, 0.2)',
                      color: '#ffffff',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  onClick={() => navigate('/register')}
                  sx={{
                    background: 'linear-gradient(135deg, #94817f 0%, #644d4d 100%)',
                    color: '#ffffff',
                    fontWeight: 600,
                    borderRadius: 8,
                    px: { xs: 1.5, sm: 2.5 },
                    py: 0.75,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #a9958f 0%, #75605f 100%)',
                      color: '#ffffff',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.5)',
                    },
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </Fade>
  );
};

export default Navbar;
import React, { useState } from 'react';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Collapse, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const [openProjects, setOpenProjects] = useState(false);
  const [openTasks, setOpenTasks] = useState(false);

  const handleProjectsClick = () => {
    setOpenProjects(!openProjects);
  };

  const handleTasksClick = () => {
    setOpenTasks(!openTasks);
  };

  return (
    <Box
      sx={{
        width: 250,
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        backgroundImage: 'linear-gradient(180deg, #434142 0%, #223437 100%)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        borderRight: '1px solid rgba(169, 170, 171, 0.2)',
        overflowY: 'auto',
        zIndex: 1200,
      }}
    >
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <ListItemText
          primary="Soffrik"
          primaryTypographyProps={{
            variant: 'h6',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '1.25rem',
          }}
        />
      </Box>
      <Divider sx={{ bgcolor: 'rgba(169, 170, 171, 0.2)' }} />
      <List sx={{ pt: 2 }}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => navigate('/dashboard')}
            sx={{
              py: 1.5,
              mx: 2,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(169, 170, 171, 0.2)',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              primaryTypographyProps={{ color: '#ffffff', fontWeight: 500 }}
            />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton
            onClick={handleProjectsClick}
            sx={{
              py: 1.5,
              mx: 2,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(169, 170, 171, 0.2)',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
              <AssignmentIcon />
            </ListItemIcon>
            <ListItemText
              primary="Projects"
              primaryTypographyProps={{ color: '#ffffff', fontWeight: 500 }}
            />
            {openProjects ? <ExpandLess sx={{ color: '#ffffff' }} /> : <ExpandMore sx={{ color: '#ffffff' }} />}
          </ListItemButton>
        </ListItem>
        <Collapse in={openProjects} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{
                pl: 6,
                py: 1,
                mx: 2,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(169, 170, 171, 0.2)',
                },
              }}
              onClick={() => navigate('/projects/view')}
            >
              <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
                <VisibilityIcon />
              </ListItemIcon>
              <ListItemText
                primary="View Projects"
                primaryTypographyProps={{ color: '#ffffff', fontWeight: 400 }}
              />
            </ListItemButton>
            <ListItemButton
              sx={{
                pl: 6,
                py: 1,
                mx: 2,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(169, 170, 171, 0.2)',
                },
              }}
              onClick={() => navigate('/projects/create')}
            >
              <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
                <AddCircleIcon />
              </ListItemIcon>
              <ListItemText
                primary="Create Project"
                primaryTypographyProps={{ color: '#ffffff', fontWeight: 400 }}
              />
            </ListItemButton>
          </List>
        </Collapse>

        <ListItem disablePadding>
          <ListItemButton
            onClick={handleTasksClick}
            sx={{
              py: 1.5,
              mx: 2,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'rgba(169, 170, 171, 0.2)',
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
              <AssignmentIcon />
            </ListItemIcon>
            <ListItemText
              primary="Tasks"
              primaryTypographyProps={{ color: '#ffffff', fontWeight: 500 }}
            />
            {openTasks ? <ExpandLess sx={{ color: '#ffffff' }} /> : <ExpandMore sx={{ color: '#ffffff' }} />}
          </ListItemButton>
        </ListItem>
        <Collapse in={openTasks} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              sx={{
                pl: 6,
                py: 1,
                mx: 2,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(169, 170, 171, 0.2)',
                },
              }}
              onClick={() => navigate('/tasks/create')} // Changed from /tasks/create
            >
              <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
                <AddCircleIcon />
              </ListItemIcon>
              <ListItemText
                primary="Create Task"
                primaryTypographyProps={{ color: '#ffffff', fontWeight: 400 }}
              />
            </ListItemButton>
            <ListItemButton
              sx={{
                pl: 6,
                py: 1,
                mx: 2,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(169, 170, 171, 0.2)',
                },
              }}
              onClick={() => navigate('/tasks')}
            >
              <ListItemIcon sx={{ minWidth: 40, color: '#ffffff' }}>
                <VisibilityIcon />
              </ListItemIcon>
              <ListItemText
                primary="View Tasks"
                primaryTypographyProps={{ color: '#ffffff', fontWeight: 400 }}
              />
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Box>
  );
};

export default Sidebar;
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  CircularProgress, 
  Fade,
  Container,
  Alert
} from '@mui/material';
import ProjectList from '../components/Project/ProjectList';
import ProjectForm from '../components/Project/ProjectForm';
import ProjectTasksModal from '../components/Layout/ProjectTasksModal';
import { Project } from '../types';
import { createProject, deleteProject, updateProject, getProjects } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AddIcon from '@mui/icons-material/Add';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [formOpen, setFormOpen] = useState(false);
  const [tasksModalOpen, setTasksModalOpen] = useState(false);
  const [editProject, setEditProject] = useState<Partial<Project> | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await getProjects();
        console.log('Fetched projects:', response);
        const projectArray = Array.isArray(response.data) ? response.data : response.data.data || [];
        setProjects(projectArray);
        setError(null);
      } catch (err: any) {
        console.error('Failed to fetch projects:', err);
        const msg = err.response?.data?.message || 'Failed to load projects';
        setError(msg);
        toast.error(msg, { position: 'top-right', autoClose: 3000 });
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleCreate = async (data: Partial<Project>) => {
  try {
    const newProject = await createProject(data as Omit<Project, '_id' | 'user'>);
    setProjects([...projects, newProject]);
    toast.success('Project created successfully', { position: 'top-right', autoClose: 3000 });
    setFormOpen(false); // Modal close karo
    setError(null);
  } catch (error: any) {
    console.error('Create failed', error);
    const msg = error.response?.data?.message || 'Failed to create project';
    setError(msg);
    toast.error(msg, { position: 'top-right', autoClose: 3000 });
  }
};

const handleUpdate = async (data: Partial<Project>) => {
  try {
    if (editProject?._id) {
      const updatedProject = await updateProject(editProject._id, data);
      setProjects(projects.map((p) => (p._id === editProject._id ? updatedProject : p)));
      toast.success('Project updated successfully', { position: 'top-right', autoClose: 3000 });
      setFormOpen(false); // Modal close karo
      setEditProject(null);
      setError(null);
    }
  } catch (error: any) {
    console.error('Update failed', error);
    const msg = error.response?.data?.message || 'Failed to update project';
    setError(msg);
    toast.error(msg, { position: 'top-right', autoClose: 3000 });
  }
};

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(id);
        setProjects(projects.filter((p) => p._id !== id));
        toast.success('Project deleted successfully', { position: 'top-right', autoClose: 3000 });
      } catch (error: any) {
        console.error('Delete failed', error);
        const msg = error.response?.data?.message || 'Failed to delete project';
        setError(msg);
        toast.error(msg, { position: 'top-right', autoClose: 3000 });
      }
    }
  };

  const handleSelectProject = (project: Project) => {
    // Open tasks modal instead of navigating
    setSelectedProject(project);
    setTasksModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditProject(project);
    setFormOpen(true);
  };

  const handleFormSubmit = async (data: Partial<Project>) => {
    if (editProject) {
      await handleUpdate(data);
    } else {
      await handleCreate(data);
    }
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditProject(null);
  };

  const handleTasksModalClose = () => {
    setTasksModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <Fade in timeout={600}>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          pt: { xs: 8, sm: 10 },
          pb: 6,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          {/* Header Section */}
          <Box sx={{ mb: 6 }}>
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: { xs: 'flex-start', sm: 'center' },
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 3,
              mb: 2 
            }}>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                    backgroundClip: 'text',
                    textFillColor: 'transparent',
                    mb: 1,
                  }}
                >
                  My Projects
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 400,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                  }}
                >
                  Manage and organize your projects
                </Typography>
              </Box>
              
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setFormOpen(true)}
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: '0 8px 24px rgba(25, 118, 210, 0.2)',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 32px rgba(25, 118, 210, 0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                New Project
              </Button>
            </Box>

            {/* Stats Bar */}
            <Box sx={{ 
              display: 'flex', 
              gap: 3, 
              flexWrap: 'wrap',
              mt: 3 
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  borderRadius: '50%', 
                  bgcolor: 'success.main' 
                }} />
                <Typography variant="body2" color="text.secondary">
                  Active: {projects.filter(p => p.status === 'active').length}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  borderRadius: '50%', 
                  bgcolor: 'warning.main' 
                }} />
                <Typography variant="body2" color="text.secondary">
                  Completed: {projects.filter(p => p.status === 'completed').length}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  borderRadius: '50%', 
                  bgcolor: 'primary.main' 
                }} />
                <Typography variant="body2" color="text.secondary">
                  Total: {projects.length}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Loading State */}
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
              <CircularProgress size={60} />
            </Box>
          )}

          {/* Error State */}
          {error && !loading && (
            <Alert 
              severity="error" 
              sx={{ 
                mb: 4,
                borderRadius: 2,
              }}
              onClose={() => setError(null)}
            >
              {error}
            </Alert>
          )}

          {/* Projects Grid */}
          {!loading && (
            <ProjectList 
              projects={projects} 
              onSelectProject={handleSelectProject} 
              onDeleteProject={handleDelete}
              onEditProject={handleEditProject}
            />
          )}
        </Container>

        {/* Project Form Modal */}
        <ProjectForm
          open={formOpen}
          onClose={handleFormClose}
          initialData={editProject || {}}
          onSubmit={handleFormSubmit}
        />

        {/* Project Tasks Modal */}
        <ProjectTasksModal
          open={tasksModalOpen}
          onClose={handleTasksModalClose}
          projectId={selectedProject?._id || ''}
          projectTitle={selectedProject?.title || ''}
        />
      </Box>
    </Fade>
  );
};

export default DashboardPage;
import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
  Paper,
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon } from '@mui/icons-material';
import { UserTable } from './UserTable';
import { AddUserForm } from './AddUserForm';
import { EditUserForm } from './EditUserForm';
import type { User } from '../types/user';

export const UserManagement: React.FC = () => {
  const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);
  const [editUserDialogOpen, setEditUserDialogOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleEditUser = (user: User) => {
    setUserToEdit(user);
    setEditUserDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setEditUserDialogOpen(false);
    setUserToEdit(null);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f7fa', 
      py: 4,
      width: '100vw',
      overflow: 'hidden'
    }}>
      <Container 
        maxWidth={false} 
        sx={{ 
          width: '1200px', 
          maxWidth: '90vw',
          mx: 'auto',
          px: 2
        }}
      >
        {/* Header Section */}
        <Paper 
          elevation={1} 
          sx={{ 
            p: 4, 
            mb: 3, 
            borderRadius: 3, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography 
                variant="h3" 
                component="h1"
                sx={{ 
                  fontWeight: 700, 
                  mb: 1,
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                User Management
              </Typography>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  opacity: 0.9,
                  fontWeight: 400
                }}
              >
                Manage your users with ease - Create, Read, Update, and Delete
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => setAddUserDialogOpen(true)}
              sx={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                borderRadius: 3,
                px: 4,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 600,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
                },
                transition: 'all 0.3s ease-in-out'
              }}
            >
              Add New User
            </Button>
          </Box>
        </Paper>

        
        {/* Search and Content Section */}
        <Paper 
          elevation={2} 
          sx={{ 
            p: 4, 
            borderRadius: 3, 
            backgroundColor: 'white',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          {/* Search Box */}
          <Box mb={4} sx={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#333', fontWeight: 600 }}>
              Search Users
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{
                width: '100%',
                minWidth: '300px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  backgroundColor: '#f8f9fa',
                  fontSize: '1.1rem',
                  width: '100%',
                  '&:hover': {
                    backgroundColor: 'white',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#667eea',
                    borderWidth: 2,
                  },
                  '&.Mui-focused': {
                    backgroundColor: 'white',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#667eea',
                    borderWidth: 2,
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#667eea', fontSize: '1.5rem' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* User Table Section */}
          <Box sx={{ width: '100%', overflow: 'hidden' }}>
            <Typography variant="h6" sx={{ mb: 3, color: '#333', fontWeight: 600 }}>
              Users Directory
            </Typography>
            <Box sx={{ width: '100%', overflowX: 'auto' }}>
              <UserTable searchQuery={searchQuery} onEditUser={handleEditUser} />
            </Box>
          </Box>
        </Paper>

        {/* Add User Dialog */}
        <AddUserForm
          open={addUserDialogOpen}
          onClose={() => setAddUserDialogOpen(false)}
        />

        {/* Edit User Dialog */}
        <EditUserForm
          open={editUserDialogOpen}
          onClose={handleCloseEditDialog}
          user={userToEdit}
        />
      </Container>
    </Box>
  );
};
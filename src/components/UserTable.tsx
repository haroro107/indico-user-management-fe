import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import { useUsers, useDeleteUser } from '../hooks/useUsers';
import type { User } from '../types/user';

interface UserTableProps {
  searchQuery?: string;
  onEditUser?: (user: User) => void;
}

export const UserTable: React.FC<UserTableProps> = ({ searchQuery = '', onEditUser }) => {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const { data: users, isLoading, error } = useUsers();
  const deleteUserMutation = useDeleteUser();

  // Filter users based on search query (client-side filtering)
  const filteredUsers = users?.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const handleDeleteClick = (user: User) => {
    setUserToDelete(user);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;

    try {
      await deleteUserMutation.mutateAsync(userToDelete.id);
      setDeleteConfirmOpen(false);
      setUserToDelete(null);
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteConfirmOpen(false);
    setUserToDelete(null);
    deleteUserMutation.reset();
  };

  if (isLoading) {
    return (
      <Box 
        display="flex" 
        flexDirection="column"
        justifyContent="center" 
        alignItems="center" 
        minHeight="300px"
        sx={{
          backgroundColor: '#f8f9fa',
          borderRadius: 3,
          border: '2px dashed #dee2e6'
        }}
      >
        <CircularProgress size={60} sx={{ color: '#667eea', mb: 2 }} />
        <Typography variant="h6" sx={{ color: '#6c757d', fontWeight: 500 }}>
          Loading users...
        </Typography>
        <Typography variant="body2" sx={{ color: '#adb5bd', mt: 1 }}>
          Please wait while we fetch the data
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        sx={{ 
          borderRadius: 3,
          fontSize: '1rem',
          '& .MuiAlert-icon': { fontSize: '1.5rem' }
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Something went wrong
        </Typography>
        Failed to load users. Please try again later.
      </Alert>
    );
  }

  if (!users || users.length === 0) {
    return (
      <Box 
        sx={{
          textAlign: 'center',
          py: 8,
          backgroundColor: '#f8f9fa',
          borderRadius: 3,
          border: '2px dashed #dee2e6'
        }}
      >
        <Typography variant="h5" sx={{ color: '#6c757d', fontWeight: 600, mb: 2 }}>
          No users found
        </Typography>
        <Typography variant="body1" sx={{ color: '#adb5bd' }}>
          It looks like there are no users in the system yet.
        </Typography>
      </Box>
    );
  }

  if (filteredUsers.length === 0 && searchQuery) {
    return (
      <Box 
        sx={{
          textAlign: 'center',
          py: 6,
          backgroundColor: '#f8f9fa',
          borderRadius: 3,
          border: '2px dashed #dee2e6'
        }}
      >
        <Typography variant="h6" sx={{ color: '#6c757d', fontWeight: 600, mb: 1 }}>
          No results found
        </Typography>
        <Typography variant="body1" sx={{ color: '#adb5bd' }}>
          No users found matching "<strong>{searchQuery}</strong>".
        </Typography>
        <Typography variant="body2" sx={{ color: '#adb5bd', mt: 1 }}>
          Try adjusting your search terms.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: 3, 
          overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          border: '1px solid #e0e0e0',
          width: '100%',
          maxWidth: '100%'
        }}
      >
        <Table sx={{ 
          minWidth: 700, 
          width: '100%',
          tableLayout: 'fixed'
        }}>
          <TableHead>
            <TableRow sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: 'white',
                fontSize: '1rem',
                py: 2,
                width: '60px',
                minWidth: '60px',
                maxWidth: '60px'
              }}>
                ID
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: 'white',
                fontSize: '1rem',
                py: 2,
                width: '20%'
              }}>
                Name
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: 'white',
                fontSize: '1rem',
                py: 2,
                width: '30%'
              }}>
                Email
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: 'white',
                fontSize: '1rem',
                py: 2,
                width: '25%'
              }}>
                Company
              </TableCell>
              <TableCell sx={{ 
                fontWeight: 600, 
                color: 'white', 
                textAlign: 'center',
                fontSize: '1rem',
                py: 2,
                width: '120px',
                minWidth: '120px'
              }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow 
                key={user.id} 
                hover
                sx={{ 
                  '&:nth-of-type(even)': { backgroundColor: '#f8f9fa' },
                  '&:hover': { 
                    backgroundColor: '#e8f4fd',
                    transform: 'scale(1.002)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                <TableCell sx={{ 
                  fontWeight: 600, 
                  color: '#667eea',
                  fontSize: '1rem',
                  py: 2.5
                }}>
                  #{user.id}
                </TableCell>
                <TableCell sx={{ 
                  fontWeight: 600, 
                  color: '#2c3e50',
                  fontSize: '1rem',
                  py: 2.5
                }}>
                  {user.name}
                </TableCell>
                <TableCell sx={{ 
                  color: '#5a6c7d',
                  fontSize: '0.95rem',
                  py: 2.5
                }}>
                  {user.email}
                </TableCell>
                <TableCell sx={{ 
                  color: '#7b8794', 
                  fontStyle: user.company?.name ? 'normal' : 'italic',
                  fontSize: '0.95rem',
                  py: 2.5
                }}>
                  {user.company?.name || 'N/A'}
                </TableCell>
                <TableCell sx={{ textAlign: 'center', py: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                    <IconButton
                      onClick={() => onEditUser?.(user)}
                      size="medium"
                      sx={{ 
                        backgroundColor: '#e8f4fd',
                        color: '#667eea',
                        borderRadius: 2,
                        '&:hover': { 
                          backgroundColor: '#667eea',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        transition: 'all 0.2s ease-in-out'
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      onClick={() => handleDeleteClick(user)}
                      disabled={deleteUserMutation.isPending}
                      size="medium"
                      sx={{ 
                        backgroundColor: '#ffe8e8',
                        color: '#e74c3c',
                        borderRadius: 2,
                        '&:hover': { 
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        '&:disabled': {
                          backgroundColor: '#f5f5f5',
                          color: '#ccc'
                        },
                        transition: 'all 0.2s ease-in-out'
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
      >
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete user "{userToDelete?.name}"? 
            This action cannot be undone.
          </DialogContentText>
          {deleteUserMutation.isError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Failed to delete user. Please try again.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleDeleteCancel}
            disabled={deleteUserMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={deleteUserMutation.isPending}
          >
            {deleteUserMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { useUpdateUser } from '../hooks/useUsers';
import type { CreateUserRequest, User } from '../types/user';

interface EditUserFormProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
}

export const EditUserForm: React.FC<EditUserFormProps> = ({ open, onClose, user }) => {
  const [formData, setFormData] = useState<CreateUserRequest>({
    name: '',
    email: '',
  });
  const [errors, setErrors] = useState<Partial<CreateUserRequest>>({});

  const updateUserMutation = useUpdateUser();

  // Initialize form data when user prop changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
      });
    }
  }, [user]);

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateUserRequest> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !validateForm()) return;

    try {
      await updateUserMutation.mutateAsync({
        id: user.id,
        userData: formData,
      });
      handleClose();
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };

  const handleClose = () => {
    setFormData({ name: '', email: '' });
    setErrors({});
    updateUserMutation.reset();
    onClose();
  };

  const handleInputChange = (field: keyof CreateUserRequest) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, overflow: 'hidden' }
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ 
          backgroundColor: '#f5f5f5', 
          fontWeight: 600,
          fontSize: '1.25rem',
          color: '#1976d2'
        }}>
          Edit User
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {updateUserMutation.isError && (
              <Alert severity="error">
                Failed to update user. Please try again.
              </Alert>
            )}
            
            <TextField
              label="Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              error={Boolean(errors.name)}
              helperText={errors.name}
              fullWidth
              required
              autoFocus
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1976d2',
                  },
                },
              }}
            />
            
            <TextField
              label="Email"
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              error={Boolean(errors.email)}
              helperText={errors.email}
              fullWidth
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1976d2',
                  },
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, backgroundColor: '#fafafa' }}>
          <Button 
            onClick={handleClose} 
            disabled={updateUserMutation.isPending}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={updateUserMutation.isPending}
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
              },
            }}
          >
            {updateUserMutation.isPending ? 'Updating...' : 'Update User'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
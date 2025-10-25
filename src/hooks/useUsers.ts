import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';
import { userService } from '../services/userService';
import type { User, CreateUserRequest } from '../types/user';

// Query keys
export const QUERY_KEYS = {
  users: ['users'] as const,
  usersByName: (name: string) => ['users', 'filter', name] as const,
};

// Hook to fetch all users
export const useUsers = () => {
  return useQuery({
    queryKey: QUERY_KEYS.users,
    queryFn: userService.getAllUsers,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook to filter users by name
export const useFilteredUsers = (name: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.usersByName(name),
    queryFn: () => userService.filterUsersByName(name),
    enabled: Boolean(name.trim()),
    staleTime: 5 * 60 * 1000,
  });
};

// Hook to create a new user
export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (userData: CreateUserRequest) => userService.createUser(userData),
    onSuccess: (newUser: User) => {
      // Update the cache with the new user
      queryClient.setQueryData<User[]>(QUERY_KEYS.users, (oldUsers = []) => {
        return [...oldUsers, newUser];
      });
      // Invalidate queries to refetch fresh data
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.users });
      
      // Show success notification
      enqueueSnackbar('User created successfully!', { 
        variant: 'success',
        autoHideDuration: 3000 
      });
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
      
      // Show error notification
      enqueueSnackbar(error.message || 'Failed to create user', { 
        variant: 'error',
        autoHideDuration: 5000 
      });
    },
  });
};

// Hook to update an existing user
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: CreateUserRequest }) =>
      userService.updateUser(id, userData),
    onSuccess: (updatedUser: User) => {
      // Update the cache with the updated user
      queryClient.setQueryData<User[]>(QUERY_KEYS.users, (oldUsers = []) => {
        return oldUsers.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        );
      });
      // Invalidate queries to refetch fresh data
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.users });
      
      // Show success notification
      enqueueSnackbar('User updated successfully!', { 
        variant: 'success',
        autoHideDuration: 3000 
      });
    },
    onError: (error) => {
      console.error('Failed to update user:', error);
      
      // Show error notification
      enqueueSnackbar(error.message || 'Failed to update user', { 
        variant: 'error',
        autoHideDuration: 5000 
      });
    },
  });
};

// Hook to delete a user
export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: (userId: number) => userService.deleteUser(userId),
    onSuccess: (_, deletedUserId) => {
      // Remove the user from the cache
      queryClient.setQueryData<User[]>(QUERY_KEYS.users, (oldUsers = []) => {
        return oldUsers.filter((user) => user.id !== deletedUserId);
      });
      // Invalidate queries to refetch fresh data
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.users });
      
      // Show success notification
      enqueueSnackbar('User deleted successfully!', { 
        variant: 'success',
        autoHideDuration: 3000 
      });
    },
    onError: (error) => {
      console.error('Failed to delete user:', error);
      
      // Show error notification
      enqueueSnackbar(error.message || 'Failed to delete user', { 
        variant: 'error',
        autoHideDuration: 5000 
      });
    },
  });
};
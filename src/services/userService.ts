import type { User, CreateUserRequest } from '../types/user';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const userService = {
  // Fetch all users
  getAllUsers: async (): Promise<User[]> => {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch users (${response.status}): ${response.statusText}`);
    }
    return response.json();
  },

  // Filter users by name
  filterUsersByName: async (name: string): Promise<User[]> => {
    const response = await fetch(`${BASE_URL}?name=${encodeURIComponent(name)}`);
    if (!response.ok) {
      throw new Error('Failed to filter users');
    }
    return response.json();
  },

  // Create a new user (dummy response from JSONPlaceholder)
  createUser: async (userData: CreateUserRequest): Promise<User> => {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
        username: userData.name.toLowerCase().replace(/\s+/g, ''),
        company: {
          name: 'New Company',
          catchPhrase: 'Innovation at its best',
          bs: 'synergistic solutions',
        },
        address: {
          street: '123 Main St',
          suite: 'Apt 1',
          city: 'Anytown',
          zipcode: '12345',
          geo: {
            lat: '0',
            lng: '0',
          },
        },
        phone: '555-0123',
        website: 'example.com',
      }),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to create user (${response.status}): ${response.statusText}`);
    }
    return response.json();
  },

  // Update a user (dummy response from JSONPlaceholder)
  updateUser: async (id: number, userData: CreateUserRequest): Promise<User> => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        id,
        name: userData.name,
        email: userData.email,
        username: userData.name.toLowerCase().replace(/\s+/g, ''),
      }),
    });
    
    if (!response.ok) {
      throw new Error(`Failed to update user (${response.status}): ${response.statusText}`);
    }
    return response.json();
  },

  // Delete a user (dummy response from JSONPlaceholder)
  deleteUser: async (id: number): Promise<void> => {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`Failed to delete user (${response.status}): ${response.statusText}`);
    }
  },
};
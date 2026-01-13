import { useState, useEffect } from 'react';

// Mock user object
const mockUser = {
  uid: 'mock-user-123',
  email: 'tester@example.com',
  displayName: 'Alex Doe',
  photoURL: 'https://i.pravatar.cc/150?u=alexdoe'
};

export type User = typeof mockUser;

// This is a mock implementation of a useUser hook.
// In a real application, you would implement this with Firebase Authentication.
export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user data
    const timer = setTimeout(() => {
      // To test the logged-out state, change mockUser to null
      setUser(mockUser); 
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return { user, loading };
}

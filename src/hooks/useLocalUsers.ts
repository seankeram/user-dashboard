import { useState, useCallback } from 'react';
import type { LocalUser } from '../types';
import { getLocalUsers, saveLocalUsers } from '../utils/localStorage';

export const useLocalUsers = () => {
  const [localUsers, setLocalUsers] = useState<LocalUser[]>(() => getLocalUsers());

  const addUser = useCallback((user: Omit<LocalUser, 'id'>) => {
    setLocalUsers((prev) => {
      const newUser: LocalUser = {
        ...user,
        id: Date.now(),
      };
      const updated = [...prev, newUser];
      saveLocalUsers(updated);
      return updated;
    });
  }, []);

  const removeUser = useCallback((id: number) => {
    setLocalUsers((prev) => {
      const updated = prev.filter((user) => user.id !== id);
      saveLocalUsers(updated);
      return updated;
    });
  }, []);

  return {
    localUsers,
    addUser,
    removeUser,
  };
};


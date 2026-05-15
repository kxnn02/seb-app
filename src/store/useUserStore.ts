import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

type Role = 'student' | 'admin' | 'org_member';

interface UserState {
  uid: string | null;
  roles: Role[];
  onboarded: boolean;
  addRole: (role: Role) => void;
  removeRole: (role: Role) => void;
  setOnboarded: (status: boolean) => void;
  resetUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      uid: null,
      roles: ['student'],
      onboarded: false,
      addRole: (role) => set((state) => ({ 
        roles: Array.from(new Set([...state.roles, role])) 
      })),
      removeRole: (role) => set((state) => ({ 
        roles: state.roles.filter((r) => r !== role) 
      })),
      setOnboarded: (status) => set({ onboarded: status }),
      resetUser: () => set({ uid: null, roles: ['student'], onboarded: false }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import { useUserStore } from './src/store/useUserStore';

describe('RoleSelectionScreen Persistence', () => {
  it('updates store and navigates', async () => {
    const navigationMock = { navigate: jest.fn() };
    const { getByText, getByRole } = render(<RoleSelectionScreen navigation={navigationMock} />);
    
    // Toggle role
    const switchEl = getByRole('switch');
    fireEvent(switchEl, 'valueChange', true);
    
    // Confirm
    const button = getByText('Confirm Identity');
    fireEvent.press(button);
    
    const state = useUserStore.getState();
    expect(state.onboarded).toBe(true);
    expect(state.roles).toContain('org_member');
    expect(navigationMock.navigate).toHaveBeenCalledWith('Home');
  });
});

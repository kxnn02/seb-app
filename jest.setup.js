import { jest } from '@jest/globals';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native/Libraries/Interaction/InteractionManager', () => ({
  ...jest.requireActual('react-native/Libraries/Interaction/InteractionManager'),
  clearInteractionHandle: jest.fn(),
  createInteractionHandle: jest.fn(() => 1),
}));

// SafeAreaProvider renders nothing until it measures the screen; use the library's
// official Jest mock so navigation renders in tests.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

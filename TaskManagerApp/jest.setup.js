// Jest setup file - mock Expo and problematic modules before tests run

// Mock expo router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(() => ({ push: jest.fn(), back: jest.fn() })),
  useLocalSearchParams: jest.fn(() => ({})),
  Link: 'Link',
  Stack: { Screen: 'Screen' },
}));

// Mock expo status bar
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

// Mock @react-navigation
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }) => children,
  useNavigation: jest.fn(() => ({ navigate: jest.fn() })),
}));

jest.mock('@react-navigation/native-stack', () => {
  const React = require('react');
  return {
    createNativeStackNavigator: jest.fn(() => {
      const Navigator = ({ children, initialRouteName }) => {
        const screens = React.Children.toArray(children);
        // Determine initial screen name
        const firstScreenName = initialRouteName || (screens[0] && screens[0].props && screens[0].props.name);
        const [currentScreen, setCurrentScreen] = React.useState(firstScreenName);

        const navigation = {
          navigate: jest.fn((screenName) => {
            setCurrentScreen(screenName);
          }),
          goBack: jest.fn(),
        };

        // Find and render only the active screen
        const activeScreen = screens.find(
          (s) => s && s.props && s.props.name === currentScreen
        );

        if (activeScreen && activeScreen.props.component) {
          const Component = activeScreen.props.component;
          return <Component navigation={navigation} />;
        }
        return null;
      };

      const Screen = () => null; // Screen is just a config holder, Navigator renders the component
      Screen.displayName = 'Screen';

      return { Navigator, Screen };
    }),
  };
});

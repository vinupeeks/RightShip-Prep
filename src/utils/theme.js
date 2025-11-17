// theme.js

const common = {
    accent: '#007AFF', // Blue accent
};

export const darkTheme = {
    background: '#121212', // Very dark background
    headerBackground: '#1A1A1A',
    elementBackground: '#2C2C2E', // Used for Search/Filter buttons
    text: '#FFFFFF',
    secondaryText: '#8E8E93',
    border: '#3A3A3C',
    statusBar: 'light-content',
    ...common,
};

export const lightTheme = {
    background: '#F2F2F7',
    headerBackground: '#FFFFFF',
    elementBackground: '#EAEAEA',
    text: '#000000',
    secondaryText: '#8E8E93',
    border: '#CCCCCC',
    statusBar: 'dark-content',
    ...common,
};
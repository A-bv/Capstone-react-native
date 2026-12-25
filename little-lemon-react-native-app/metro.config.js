const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Turns the Tailwind classes of global.css into React Native styles. Text sizes keep the
// 16-pixel base they had before NativeWind 4, which uses 14 by default.
module.exports = withNativeWind(config, { input: './global.css', inlineRem: 16 });

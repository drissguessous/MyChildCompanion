const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push('pack'); // cours embarqués dans l'application installée
module.exports = config;

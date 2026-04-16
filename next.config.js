const path = require("path");

module.exports = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "css")],
  },
  env: {
    NEXT_APP_URL_BACK: process.env.NEXT_APP_URL_BACK,
    NEXT_APP_URL_FRONT: process.env.NEXT_APP_URL_FRONT,
    NEXT_APP_PRESET_KEY: process.env.NEXT_APP_PRESET_KEY,
    NEXT_APP_CLOUD_NAME: process.env.NEXT_APP_CLOUD_NAME,
    NEXT_APP_apiKey: process.env.NEXT_APP_apiKey,
    NEXT_APP_authDomain: process.env.NEXT_APP_authDomain,
    NEXT_APP_projectId: process.env.NEXT_APP_projectId,
    NEXT_APP_storageBucket: process.env.NEXT_APP_storageBucket,
    NEXT_APP_messagingSenderId: process.env.NEXT_APP_messagingSenderId,
    NEXT_APP_appId: process.env.NEXT_APP_appId,
    NEXT_APP_measurementId: process.env.NEXT_APP_measurementId,
  },
  trailingSlash: true,
  devIndicators: {
    buildActivity: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

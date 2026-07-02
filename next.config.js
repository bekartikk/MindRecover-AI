const path = require("path");
console.log("LOADED next.config.js", __dirname);

module.exports = {
  typedRoutes: true,
  turbopack: {
    root: path.resolve(__dirname)
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

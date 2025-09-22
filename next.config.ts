// At the very top of the file, add this line
require('dotenv').config({ path: './.env.local' });

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your other config options can remain here
  turbopack: {
    root: process.cwd(),
  },
};

module.exports = nextConfig;
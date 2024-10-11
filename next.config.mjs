/** @type {import('next').NextConfig} */
export const nextConfig = {
    reactStrictMode: true,
    webpack: (config) => {
      config.resolve.alias.canvas = false
      return config
    },
  }
  
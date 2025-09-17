/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // images: {
    
  //   domains: ['127.0.0.1', 'localhost','back.zanvisionlabs.com/'], // Add other domains as needed
  // },
  images:{
    unoptimized: true, // Enable unoptimized images
  },
  env: {
    NEXT_PUBLIC_API_SERVER: process.env.NEXT_PUBLIC_API_SERVER, // Expose the API server environment variable
  },
  // output: "export", 
  // useFileSystemPublicRoutes: false,
};

export default nextConfig;

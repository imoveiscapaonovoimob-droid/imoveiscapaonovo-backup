/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // aceita ?v=2 nas imagens locais (troca de versão do banner do Barra Norte)
    localPatterns: [{ pathname: '/**' }],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
};

export default nextConfig;

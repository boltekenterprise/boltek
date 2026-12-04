import type { NextConfig } from "next";
import { ARTICLES, GUIDES } from "./src/lib/educationData";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.64'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/education/blogs', destination: '/blogs', permanent: true },
      { source: '/education/blogs/:post', destination: '/blogs/:post', permanent: true },
      { source: '/education/resources', destination: '/resources', permanent: true },
      { source: '/education/boltekpedia', destination: '/boltekpedia', permanent: true },
      { source: '/education/boltekpedia/:term', destination: '/boltekpedia/:term', permanent: true },
      { source: '/education/articles', destination: '/blogs', permanent: true },
      { source: '/education/articles/:post', destination: '/blogs/:post', permanent: true },
      { source: '/education/guides', destination: '/blogs', permanent: true },
      { source: '/education/guides/:guide', destination: '/blogs/:guide', permanent: true },
      { source: '/education', destination: '/blogs', permanent: true },
      { source: '/education/:slug', destination: '/blogs/:slug', permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/blogs', destination: '/education/blogs' },
        ...[...ARTICLES, ...GUIDES].map(({ slug }) => ({
          source: `/blogs/${slug}`,
          destination: `/education/blogs/${slug}`,
        })),
        { source: '/resources', destination: '/education/resources' },
        { source: '/boltekpedia', destination: '/education/boltekpedia' },
        { source: '/boltekpedia/:term', destination: '/education/boltekpedia/:term' },
      ],
      fallback: [
        { source: '/blogs/:slug', destination: '/education/:slug' },
      ],
    };
  },
};

export default nextConfig;

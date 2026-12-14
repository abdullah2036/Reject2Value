import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@electric-sql/pglite'],
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      ],
    }];
  },
  // the exhibition ticket page: the QR code printed on the booth sign opens /welcome exactly
  async rewrites() {
    return { beforeFiles: [{ source: '/welcome', destination: '/welcome/index.html' }], afterFiles: [], fallback: [] };
  },
  // ship the exported soft-sensor model (if present) with every server function
  outputFileTracingIncludes: { '/**': ['./ml/*.json.gz', './db/migrations/*.sql'] },
};

export default nextConfig;

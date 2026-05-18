/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['media2.dev.to', 'raw.githubusercontent.com'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;

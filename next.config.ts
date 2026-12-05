import type { NextConfig } from 'next';

const pages = process.env.GITHUB_PAGES === 'true';
const basePath = pages ? (process.env.PAGES_BASE_PATH ?? '') : '';

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && { output: 'export', basePath, trailingSlash: true, images: { unoptimized: true } }),
};

export default config;

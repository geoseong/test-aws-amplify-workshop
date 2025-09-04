/** @type {import('next').NextConfig} */
export default (phase, { defaultConfig }) => {
  const commonConfig = {
    output: 'standalone',
    distDir: ".next",
    transpilePackages: [
      '@cloudscape-design/components',
      '@cloudscape-design/component-toolkit'
    ],
    basePath: '/RetailStore'  // 모든 환경에서 동일하게 적용
  };

  if (phase === 'phase-development-server') {
    return commonConfig;
  } else {
    return commonConfig;
  }
}
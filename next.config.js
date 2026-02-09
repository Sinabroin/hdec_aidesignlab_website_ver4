/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages 배포를 위한 설정
  output: 'export',
  images: {
    unoptimized: true,
  },
  // basePath: '/ai_designlab_website_ver4', // GitHub Pages 사용 시 주석 해제
};

module.exports = nextConfig;

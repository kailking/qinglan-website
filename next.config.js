/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // 防止点击劫持
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // 防止 MIME 类型嗅探
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // 启用 XSS 过滤
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          // IE 下载安全选项
          { key: 'X-Download-Options', value: 'noopen' },
          // 禁止跨域策略文件
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          // 控制 Referrer 信息泄露
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // 跨域嵌入策略
          { key: 'Cross-Origin-Embedder-Policy', value: 'credentialless' },
          // 跨域窗口策略
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // 跨域资源策略
          { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
          // 权限策略（禁用摄像头、麦克风等敏感功能）
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          // 内容安全策略
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: blob: https:",
              "connect-src 'self'",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

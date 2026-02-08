# 广东青岚智能科技有限公司 - 企业官网

以「技术+服务+数据赋能能源」为使命的综合能源领域技术领先者企业官网。

## 技术栈

- **Next.js 14** - App Router，SEO 友好
- **Tailwind CSS** - 现代化设计系统
- **Framer Motion** - 流畅动画
- **TypeScript** - 类型安全

## 设计特点

- 深色科技主题 + 渐变背景
- 玻璃态效果 + 霓虹光晕
- 微交互 + 流畅动画

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务
npm start
```

开发环境启动后访问 [http://localhost:3000](http://localhost:3000)。

## Vercel 部署

1. 将项目推送到 GitHub/GitLab/Bitbucket
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动识别 Next.js 项目并完成部署

或使用 Vercel CLI：

```bash
npm i -g vercel
vercel
```

## 项目结构

```
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 首页
├── components/
│   ├── Header.tsx       # 导航栏
│   ├── Footer.tsx       # 页脚
│   ├── Hero.tsx         # 首屏
│   ├── About.tsx        # 关于我们
│   ├── Services.tsx     # 核心业务
│   ├── Sectors.tsx      # 服务领域
│   ├── TechHighlights.tsx # 技术亮点
│   └── Contact.tsx      # 联系我们
└── package.json
```

## 安全配置

项目已配置以下 HTTP 安全响应头（`next.config.js`）：

| 响应头 | 用途 |
|--------|------|
| X-Frame-Options | 防止点击劫持 |
| X-Content-Type-Options | 防止 MIME 嗅探 |
| X-XSS-Protection | XSS 过滤 |
| Referrer-Policy | 控制 Referrer 泄露 |
| Cross-Origin-Embedder-Policy | 跨域嵌入策略 |
| Cross-Origin-Opener-Policy | 跨域窗口隔离 |
| Cross-Origin-Resource-Policy | 跨域资源策略 |
| Permissions-Policy | 禁用摄像头等敏感功能 |
| Content-Security-Policy | 内容安全策略 |

**需在服务器/基础设施层面处理的项**（非应用代码可控）：
- SSL 证书续期：联系证书颁发机构
- 虚拟主机与域名访问限制：在 Vercel / Nginx / 云服务控制台配置
- Clear-Site-Data：仅建议在登出页面使用，全站启用会清除用户会话

## 公司信息

- **公司全称**: 广东青岚智能科技有限公司
- **成立时间**: 2023 年 4 月
- **注册资本**: 500 万元
- **企业性质**: 中外合资
- **经营范围**: 光伏、风电、储能、能源管理、技术开发

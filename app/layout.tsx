import type { Metadata } from 'next';
import { Noto_Sans_SC } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const notoSans = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: '广东青岚智能科技 | 综合能源领域技术领先者',
  description: '以技术+服务+数据赋能能源为使命，致力于光伏、风电、储能、能源管理及数据分析等综合能源解决方案。AI、数字孪生、云边协同技术领先。',
  keywords: '青岚智能,能源管理,光伏发电,风电,储能系统,数字孪生,能源数据分析,EPC总包',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSans.className} antialiased`}>
        <div className="bg-mesh min-h-screen">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

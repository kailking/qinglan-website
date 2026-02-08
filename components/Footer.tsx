'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/#about', label: '关于我们' },
  { href: '/#services', label: '核心业务' },
  { href: '/#sectors', label: '服务领域' },
  { href: '/#contact', label: '联系我们' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-primary-400 to-cyan-500 bg-clip-text text-transparent">
                广东青岚智能科技有限公司
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                以「技术+服务+数据赋能能源」为使命，依据「双碳目标+数字经济+新质生产力」为愿景，
                致力于成为综合能源领域的技术领先者。
              </p>
            </motion.div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-4">快速链接</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-slate-400 hover:text-cyan-400 transition-colors text-sm inline-block hover:translate-x-1 duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-4">企业信息</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>成立时间：2023年4月</li>
              <li>注册资本：500万元</li>
              <li>企业性质：中外合资</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800/50 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} 广东青岚智能科技有限公司 版权所有
        </div>
      </div>
    </footer>
  );
}

'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card-gradient rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          {/* 渐变光晕装饰 */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-500/15 to-transparent rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-primary-400 to-purple-400 bg-clip-text text-transparent">
                联系我们
              </span>
            </h2>
            <p className="text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
              期待与您携手，共同推进能源产业数字化、智能化转型。欢迎来电或邮件咨询合作事宜。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:jerrykwok@qleco.cn"
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(6, 182, 212, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-primary-500 to-cyan-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
              >
                发送邮件
              </motion.a>
              <motion.a
                href="tel:+8615807526562"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-4 rounded-xl glass-card text-slate-200 font-medium border border-cyan-500/30 hover:border-cyan-500/60 hover:text-cyan-400 transition-all duration-300"
              >
                致电咨询
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

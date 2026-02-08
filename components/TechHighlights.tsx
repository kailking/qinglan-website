'use client';

import { motion } from 'framer-motion';

const highlights = [
  { label: 'AI 赋能', desc: '人工智能集成', icon: '🤖', gradient: 'from-violet-500 to-purple-600' },
  { label: '数字孪生', desc: '电站虚拟化', icon: '🔄', gradient: 'from-cyan-500 to-blue-600' },
  { label: '云边协同', desc: '混合架构', icon: '☁️', gradient: 'from-sky-500 to-cyan-500' },
  { label: '双碳目标', desc: '数字化转型', icon: '🌱', gradient: 'from-emerald-500 to-teal-600' },
  { label: '区块链技术', desc: '数据存证（能源交易）', icon: '⛓️', gradient: 'from-indigo-500 to-purple-600' },
];

export default function TechHighlights() {
  return (
    <section className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              技术亮点
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.08, y: -6 }}
              className="glass-card rounded-xl px-6 py-4 flex items-center gap-4 cursor-default group relative overflow-hidden min-w-[200px] border border-slate-700/30 hover:border-cyan-500/30 transition-all duration-500"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <motion.span 
                className="text-3xl relative z-10"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {item.icon}
              </motion.span>
              <div className="relative z-10">
                <p className="font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {item.label}
                </p>
                <p className="text-slate-500 text-sm group-hover:text-slate-400 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

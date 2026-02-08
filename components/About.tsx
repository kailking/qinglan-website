'use client';

import { motion } from 'framer-motion';

const advantages = [
  {
    title: '技术领先',
    desc: 'AI + 数字孪生 + 云边协同',
    icon: '⚡',
    gradient: 'from-cyan-500/20 to-primary-500/10',
  },
  {
    title: '数据驱动',
    desc: '实时监测、智能分析、预测模型',
    icon: '📊',
    gradient: 'from-purple-500/20 to-pink-500/10',
  },
  {
    title: '快速响应',
    desc: '7×24 小时智能运维服务',
    icon: '🔄',
    gradient: 'from-emerald-500/20 to-cyan-500/10',
  },
  {
    title: '全流程服务',
    desc: '从勘察到运维的一站式解决方案',
    icon: '🎯',
    gradient: 'from-amber-500/20 to-orange-500/10',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      {/* 背景光晕 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-primary-400 to-cyan-500 bg-clip-text text-transparent">
              关于青岚智能
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            广东青岚智能科技有限公司成立于2023年4月，注册资本500万元，为中外合资企业。
            专注于光伏、风电、储能、能源管理及技术开发，致力于成为综合能源领域的技术领先者。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card-gradient rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-2xl" />
          <h3 className="text-xl font-semibold text-slate-200 mb-4 relative">
            公司使命
          </h3>
          <p className="text-slate-400 leading-relaxed relative z-10">
            我们以「<span className="text-cyan-400 font-medium">技术+服务+数据赋能能源</span>」为使命，
            依据「双碳目标+数字经济+新质生产力」为愿景，致力于成为综合能源领域的技术领先者。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card rounded-2xl p-6 relative overflow-hidden group cursor-default float-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative z-10">
                <motion.div 
                  className="text-4xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  {item.icon}
                </motion.div>
                <h4 className="font-semibold text-slate-200 mb-2 text-lg">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';

const services = [
  {
    title: '智能运维系统',
    content: '发电/储能/配电系统运维、数字孪生、故障预警',
    tech: '云边端协同、实时监控',
    icon: '🖥️',
    hue: 'cyan',
  },
  {
    title: '智慧储能',
    content: 'BMS、充放电优化、电池寿命管理',
    tech: '数据驱动、需量预测',
    icon: '🔋',
    hue: 'emerald',
  },
  {
    title: '光伏云平台',
    content: '数据采集、电站效率、收益分析、资产评估',
    tech: 'ETL 流程、BI 仪表板',
    icon: '☀️',
    hue: 'amber',
  },
  {
    title: '能源数据分析',
    content: '数据仓库、预测模型、报表生成',
    tech: 'AI 技术集成、负荷预测',
    icon: '📊',
    hue: 'purple',
  },
  {
    title: '定制开发',
    content: '电站管理、微电网控制、能源交易',
    tech: '按需定制、模块化设计',
    icon: '⚙️',
    hue: 'blue',
  },
  {
    title: 'IoT 解决方案',
    content: '传感器网络、边缘计算、设备管理',
    tech: '物联网架构、数据传输',
    icon: '🌐',
    hue: 'cyan',
  },
  {
    title: '项目 EPC 总包',
    content: '勘察→设计→采购→施工→验收',
    tech: '全流程服务、质量把控',
    icon: '🏗️',
    hue: 'slate',
  },
  {
    title: '咨询服务',
    content: '可行性研究、政策解读、标准编制',
    tech: '技术领先、快速响应',
    icon: '📋',
    hue: 'indigo',
  },
];

const hueBorder: Record<string, string> = {
  cyan: 'group-hover:border-cyan-500/40 group-hover:shadow-cyan-500/20',
  emerald: 'group-hover:border-emerald-500/40 group-hover:shadow-emerald-500/20',
  amber: 'group-hover:border-amber-500/40 group-hover:shadow-amber-500/20',
  purple: 'group-hover:border-purple-500/40 group-hover:shadow-purple-500/20',
  blue: 'group-hover:border-blue-500/40 group-hover:shadow-blue-500/20',
  slate: 'group-hover:border-slate-400/40 group-hover:shadow-slate-400/20',
  indigo: 'group-hover:border-indigo-500/40 group-hover:shadow-indigo-500/20',
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-primary-400 to-purple-400 bg-clip-text text-transparent">
              核心业务板块
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            从智能运维到定制开发，提供覆盖能源全产业链的专业解决方案
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              whileHover={{ y: -12 }}
              className={`glass-card rounded-2xl p-6 group cursor-default transition-all duration-500 border border-slate-700/30 hover:shadow-2xl ${hueBorder[item.hue] || hueBorder.cyan}`}
            >
              <motion.div 
                className="text-4xl mb-4"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="font-semibold text-slate-200 mb-2 text-lg">{item.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{item.content}</p>
              <motion.span 
                whileHover={{ scale: 1.02 }}
                className="inline-block text-xs px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/15 to-purple-500/15 text-cyan-400 border border-cyan-500/20"
              >
                {item.tech}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

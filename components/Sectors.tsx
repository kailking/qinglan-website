'use client';

import { motion } from 'framer-motion';

const sectors = [
  {
    icon: '☀️',
    title: '光伏发电',
    items: ['集中式', '分布式', '农光互补'],
    gradient: 'from-amber-500/20 to-orange-500/10',
  },
  {
    icon: '💨',
    title: '风力发电',
    items: ['陆上风电', '海上风电', '分散式'],
    gradient: 'from-sky-500/20 to-cyan-500/10',
  },
  {
    icon: '🔋',
    title: '储能系统',
    items: ['电化学储能', '抽水蓄能', '飞轮储能'],
    gradient: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    icon: '⚡',
    title: '能源管理',
    items: ['调度管理', '负荷预测', '能效分析'],
    gradient: 'from-yellow-500/20 to-amber-500/10',
  },
  {
    icon: '📊',
    title: '数据平台',
    items: ['能源大数据', '可视化报表', '预测模型'],
    gradient: 'from-purple-500/20 to-indigo-500/10',
  },
];

export default function Sectors() {
  return (
    <section id="sectors" className="py-24 relative">
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-primary-500 bg-clip-text text-transparent">
              服务领域
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            覆盖清洁能源全产业链，助力双碳目标实现
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {sectors.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="glass-card-gradient rounded-2xl p-6 text-center group cursor-default relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <motion.div 
                className="text-5xl mb-4 relative z-10"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="font-semibold text-slate-200 mb-4 text-lg relative z-10">{item.title}</h3>
              <ul className="space-y-2 relative z-10">
                {item.items.map((sub) => (
                  <motion.li 
                    key={sub} 
                    className="text-slate-400 text-sm"
                    whileHover={{ x: 4, color: 'rgb(34 211 238)' }}
                  >
                    {sub}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

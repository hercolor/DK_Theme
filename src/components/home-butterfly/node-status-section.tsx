import { motion } from 'framer-motion'
import { Activity, Server, Wifi } from 'lucide-react'

export function NodeStatusSection() {
  const stats = [
    { label: '全球节点', value: '150+', icon: Server, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: '实时在线', value: '99.99%', icon: Activity, color: 'text-green-500', bg: 'bg-green-50' },
    { label: '平均延迟', value: '< 30ms', icon: Wifi, color: 'text-[#007AFF]', bg: 'bg-blue-50' },
  ]

  return (
    <section id="status" className="py-24 bg-white relative overflow-hidden">
      <div className="container px-6 mx-auto lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            感知每一次<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#38BDF8]">心跳</span>
          </h2>
          <p className="text-gray-500 text-lg font-light">
            全透明的节点状态监控，确保您的每一次连接都如丝般顺滑。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative p-8 rounded-[2rem] bg-white/50 backdrop-blur-xl border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-2xl ${stat.bg} flex items-center justify-center mb-6 shadow-sm`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

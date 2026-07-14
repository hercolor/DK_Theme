import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Lock } from 'lucide-react'

export function ProtocolSection() {
  const protocols = [
    { name: 'Xray', desc: '新一代穿透协议，轻量高效', icon: Zap, color: 'text-[#007AFF]' },
    { name: 'Trojan', desc: '强大的抗干扰能力，极致隐蔽', icon: ShieldCheck, color: 'text-blue-500' },
    { name: 'V2Ray', desc: '成熟稳定的多功能代理核心', icon: Lock, color: 'text-cyan-500' },
  ]

  return (
    <section id="protocols" className="py-24 bg-white relative overflow-hidden">
      <div className="container px-6 mx-auto lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            全协议<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#38BDF8]">无缝支持</span>
          </h2>
          <p className="text-gray-500 text-lg font-light">
            摒弃繁琐设置，我们在底层为您智能调度最适合当前网络环境的安全协议。
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {protocols.map((protocol, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="flex-1 min-w-[250px] p-6 rounded-3xl bg-gray-50/50 hover:bg-white border border-gray-100/50 hover:border-gray-200 transition-all shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] cursor-default"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-white shadow-sm border border-gray-50 ${protocol.color}`}>
                  <protocol.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{protocol.name}</h3>
              </div>
              <p className="text-gray-500 text-sm">{protocol.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

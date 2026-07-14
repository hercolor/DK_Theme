import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="container px-6 mx-auto lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            轻盈起飞，<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#38BDF8]">自由定价</span>
          </h2>
          <p className="text-gray-500 text-lg font-light">
            选择最适合您的流量方案，随时升级，无缝切换。
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-8 max-w-5xl mx-auto relative perspective-1000">

          {/* Basic Plan */}
          <motion.div
            initial={{ opacity: 0, x: -30, rotateY: 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/3 relative z-10 p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-shadow"
          >
            <div className="text-gray-500 font-medium tracking-wider text-sm mb-4">LITE</div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-bold text-gray-900">¥15</span>
              <span className="text-gray-500">/月</span>
            </div>
            <ul className="space-y-4 mb-10">
              {['100GB 极速流量', '最高 3 台设备同时在线', '解锁流媒体', '标准技术支持'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                  <Check className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-full bg-gray-50 text-gray-900 font-medium hover:bg-gray-100 transition-colors border border-gray-200">
              选择 Lite
            </button>
          </motion.div>

          {/* Pro Plan (Highlighted) */}
          <motion.div
            initial={{ opacity: 0, y: 30, z: 50 }}
            whileInView={{ opacity: 1, y: 0, z: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="w-full lg:w-1/3 relative z-20 p-8 rounded-[2.5rem] bg-gray-900 border border-gray-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] lg:-mt-8 lg:mb-8"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#007AFF] via-[#38BDF8] to-[#67E8F9] rounded-t-[2.5rem]" />
            <div className="text-blue-400 font-medium tracking-wider text-sm mb-4">PRO (RECOMMENDED)</div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold text-white">¥35</span>
              <span className="text-gray-400">/月</span>
            </div>
            <ul className="space-y-4 mb-10">
              {['500GB 极速流量', '最高 5 台设备同时在线', '全节点 IEPL 专线', '解锁所有流媒体区服', '24/7 优先支持'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-full bg-white text-gray-900 font-medium hover:bg-gray-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              立即订阅 Pro
            </button>
          </motion.div>

          {/* Max Plan */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/3 relative z-10 p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-shadow"
          >
             <div className="text-gray-500 font-medium tracking-wider text-sm mb-4">ULTRA</div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-bold text-gray-900">¥85</span>
              <span className="text-gray-500">/月</span>
            </div>
            <ul className="space-y-4 mb-10">
              {['2000GB 极速流量', '不限制设备数量', '包含独立专线节点', '专属定制路由', '1v1 客户成功经理'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 text-sm">
                  <Check className="w-4 h-4 text-[#007AFF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-full bg-gray-50 text-gray-900 font-medium hover:bg-gray-100 transition-colors border border-gray-200">
              选择 Ultra
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

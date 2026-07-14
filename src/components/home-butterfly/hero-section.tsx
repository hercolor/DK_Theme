import { motion } from 'framer-motion'
import { ArrowRight, Globe, Shield, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/auth-context'

export function HeroSection() {
  const { token } = useAuth()

  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden bg-[#FAFAFA] flex items-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[#EFF6FF] rounded-full blur-[120px] opacity-60 mix-blend-multiply" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#EAF4FF] rounded-full blur-[100px] opacity-50 mix-blend-multiply" />
        <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] bg-[#E0F2FE] rounded-full blur-[80px] opacity-40 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 px-6 mx-auto lg:px-12 h-full flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* Left Content */}
        <div className="w-full lg:w-5/12 pt-10 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-gray-200/50 text-sm font-medium text-gray-600 mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Next-Gen Global Network
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-6">
              像蝴蝶一样，<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#38BDF8]">自由连接世界</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-500 leading-relaxed mb-10 max-w-lg font-light">
              稳定、安全、低延迟的全球网络加速服务，让连接跨越边界，轻盈而迅速。
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to={token ? '/dashboard' : '/login'}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1"
              >
                立即开始
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/download"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-900 font-medium hover:bg-gray-50 transition-all border border-gray-200 shadow-sm flex items-center justify-center gap-2"
              >
                下载客户端
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-500" />
                <span>50+ 国家覆盖</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#007AFF]" />
                <span>99.9% 在线率</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Visual Apparatus */}
        <div
          className="w-full lg:w-7/12 relative h-[500px] lg:h-[600px] flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[500px] aspect-square"
          >
            {/* Abstract Butterfly Wing 1 (Left) */}
            <motion.div
              animate={{
                rotateY: [0, 20, 0],
                rotateX: [0, 5, 0],
                y: [0, -10, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] right-[50%] w-[40%] h-[70%] rounded-[50px] rounded-r-2xl bg-gradient-to-br from-white/90 to-white/30 backdrop-blur-xl border border-white/60 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] origin-right z-10"
              style={{ transformStyle: 'preserve-3d' }}
            >
               <div className="absolute inset-4 rounded-[36px] rounded-r-xl border border-white/50 bg-gradient-to-b from-[#007AFF]/5 to-transparent" />
            </motion.div>

            {/* Abstract Butterfly Wing 2 (Right) */}
            <motion.div
              animate={{
                rotateY: [0, -20, 0],
                rotateX: [0, 5, 0],
                y: [0, -10, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="absolute top-[20%] left-[50%] w-[35%] h-[60%] rounded-[40px] rounded-l-2xl bg-gradient-to-bl from-white/90 to-white/30 backdrop-blur-xl border border-white/60 shadow-[0_30px_60px_-15px_rgba(96,165,250,0.15)] origin-left z-10"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-4 rounded-[26px] rounded-l-xl border border-white/50 bg-gradient-to-b from-[#007AFF]/5 to-transparent" />
            </motion.div>

            {/* Floating UI Card - Speed */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-0 p-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-gray-100 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] flex items-center gap-4 z-20"
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Zap className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Ping</div>
                <div className="text-sm font-bold text-gray-900">12ms</div>
              </div>
            </motion.div>

            {/* Floating UI Card - Security */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[20%] right-0 p-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-gray-100 shadow-[0_20px_40px_-10px_rgba(0,122,255,0.1)] flex items-center gap-4 z-20"
            >
               <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#007AFF]" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Protocol</div>
                <div className="text-sm font-bold text-gray-900">Xray-core</div>
              </div>
            </motion.div>

            {/* Center Connection Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-[0_0_40px_rgba(96,165,250,0.5)] flex items-center justify-center z-30">
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#007AFF] to-[#38BDF8] animate-pulse" />
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

export function GlobalMapSection() {
  return (
    <section id="network" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
       {/* Background Ambience */}
       <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#EFF6FF] rounded-full blur-[100px] opacity-40 mix-blend-multiply" />
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-[#EAF4FF] rounded-full blur-[120px] opacity-40 mix-blend-multiply" />
      </div>

      <div className="container px-6 mx-auto lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            跨越边界的<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#67E8F9]">光流网络</span>
          </h2>
          <p className="text-gray-500 text-lg font-light">
            精心优化的全球骨干网络，让数据如光般穿梭，无视地理界限。
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto aspect-[2/1] bg-white/40 backdrop-blur-3xl rounded-[3rem] border border-white/60 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] p-8 flex items-center justify-center overflow-hidden">
          {/* Conceptual Map Visualization */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='a' patternUnits='userSpaceOnUse' width='20' height='20'%3E%3Ccircle cx='2' cy='2' r='1' fill='%23000'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23a)'/%3E%3C/svg%3E")`
          }}/>

          <svg viewBox="0 0 1000 500" className="w-full h-full opacity-60 drop-shadow-sm" fill="none" stroke="currentColor">
            {/* Very abstract map outlines */}
             <path d="M200,150 Q250,120 300,160 T400,140" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M450,200 Q500,180 550,220 T650,200" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M700,180 Q750,150 800,190 T900,170" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M250,300 Q300,350 350,310 T450,330" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             <path d="M500,350 Q550,320 600,360 T700,340" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Connection Lines */}
            <motion.path
              d="M300,160 Q450,100 650,200"
              stroke="url(#gradient-line)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
             <motion.path
              d="M450,330 Q600,250 800,190"
              stroke="url(#gradient-line)"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
            />
            <motion.path
              d="M300,160 Q350,250 450,330"
              stroke="url(#gradient-line)"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }}
            />

            <defs>
              <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#007AFF" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Nodes */}
            <circle cx="300" cy="160" r="4" fill="#007AFF" />
            <circle cx="650" cy="200" r="4" fill="#38BDF8" />
            <circle cx="450" cy="330" r="4" fill="#67E8F9" />
            <circle cx="800" cy="190" r="4" fill="#007AFF" />

             {/* Pulsing Nodes */}
             <motion.circle
              cx="300" cy="160" r="12" fill="#007AFF" opacity="0.2"
              animate={{ scale: [1, 2, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
             <motion.circle
              cx="650" cy="200" r="12" fill="#38BDF8" opacity="0.2"
              animate={{ scale: [1, 2, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </svg>
        </div>
      </div>
    </section>
  )
}

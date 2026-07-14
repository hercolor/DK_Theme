import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Apple, Laptop } from 'lucide-react'
import { getClientVersionCatalog, type ClientVersionPlatform } from '@/lib/api/services/client-version'

type DownloadDevice = {
  name: string
  platform?: ClientVersionPlatform
  icon: typeof Monitor
  delay: number
}

const devices: DownloadDevice[] = [
  { name: 'Windows', platform: 'windows', icon: Monitor, delay: 0 },
  { name: 'macOS', platform: 'macos', icon: Apple, delay: 0.1 },
  { name: 'iOS', icon: Smartphone, delay: 0.2 },
  { name: 'Android', platform: 'android', icon: Smartphone, delay: 0.3 },
  { name: 'Linux', icon: Laptop, delay: 0.4 },
]

export function DownloadSection() {
  const clientVersionQuery = useQuery({
    queryKey: ['client-version-catalog'],
    queryFn: getClientVersionCatalog,
    staleTime: 5 * 60 * 1000,
  })

  const catalog = clientVersionQuery.data

  return (
    <section id="download" className="py-24 bg-white relative overflow-hidden">
      <div className="container px-6 mx-auto lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-4">
            任何设备，<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-[#38BDF8]">随时随地</span>
          </h2>
          <p className="text-gray-500 text-lg font-light">
            下载后台配置的最新版客户端，一键连接，全端同步。
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto h-[400px] flex items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-tr from-blue-50 to-blue-50 border border-white shadow-[0_0_60px_rgba(96,165,250,0.15)] flex items-center justify-center z-20">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#007AFF] to-[#38BDF8] blur-[2px]" />
          </div>

          {devices.map((device, i) => {
            const angle = (i * (360 / devices.length)) * (Math.PI / 180)
            const radius = 160
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            const versionInfo = device.platform ? catalog?.platforms[device.platform] : undefined
            const href = versionInfo?.download_url?.trim() ?? ''
            const versionLabel = versionInfo?.version ? `v${versionInfo.version}` : href ? '最新版' : '待配置'
            const disabled = href === ''

            return (
              <motion.div
                key={device.name}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                whileInView={{ opacity: 1, scale: 1, x, y }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: device.delay, type: 'spring', stiffness: 50 }}
                className="absolute top-1/2 left-1/2 -ml-12 -mt-12 z-30"
              >
                <motion.a
                  href={disabled ? undefined : href}
                  target={disabled ? undefined : '_blank'}
                  rel={disabled ? undefined : 'noreferrer'}
                  aria-disabled={disabled}
                  onClick={(event) => {
                    if (disabled) event.preventDefault()
                  }}
                  whileHover={disabled ? undefined : { scale: 1.1, y: -5 }}
                  className={`w-24 h-24 rounded-2xl bg-white border border-gray-100 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center gap-1 group transition-colors ${disabled ? 'cursor-not-allowed opacity-55' : 'hover:border-blue-100'}`}
                >
                  <device.icon className="w-6 h-6 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  <span className="text-xs font-medium text-gray-600">{device.name}</span>
                  <span className="text-[10px] text-gray-400">{versionLabel}</span>
                </motion.a>
              </motion.div>
            )
          })}

          <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" viewBox="0 0 1000 400">
            <circle cx="500" cy="200" r="160" fill="none" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </section>
  )
}

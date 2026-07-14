import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/auth-context'

export function Navbar() {
  const { token } = useAuth()
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 50], [0, 0.7])
  const blur = useTransform(scrollY, [0, 50], [0, 16])
  const borderColor = useTransform(scrollY, [0, 50], ['rgba(229, 231, 235, 0)', 'rgba(229, 231, 235, 0.5)']) // gray-200

  const backgroundColor = useMotionTemplate`rgba(255, 255, 255, ${bgOpacity})`
  const backdropFilter = useMotionTemplate`blur(${blur}px)`

  return (
    <header className='fixed top-0 inset-x-0 z-[100] h-20 px-6 lg:px-12 flex items-center justify-between'>
      <motion.div
        className='absolute inset-0 border-b'
        style={{ backgroundColor, backdropFilter, borderColor }}
      />

      <div className='relative z-10 flex items-center gap-3'>
        {/* Abstract Butterfly Logo */}
        <div className='flex items-center justify-center size-8 rounded-xl bg-gradient-to-tr from-[#007AFF] to-[#38BDF8] shadow-[0_4px_20px_-4px_rgba(0,122,255,0.5)]'>
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C12 2 10 6 7 6C4 6 2 8 2 11C2 14 6 15 6 15C6 15 4 18 6 20C8 22 11 20 12 18C13 20 16 22 18 20C20 18 18 15 18 15C18 15 22 14 22 11C22 8 20 6 17 6C14 6 12 2 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className='text-xl font-bold tracking-tight text-gray-900'>蝴蝶加速</span>
      </div>

      <nav className='relative z-10 hidden md:flex items-center gap-8'>
        {[
          { label: '服务状态', href: '#status' },
          { label: '全球网络', href: '#network' },
          { label: '安全协议', href: '#protocols' },
          { label: '订阅方案', href: '#pricing' }
        ].map(item => (
          <a key={item.label} href={item.href} className='text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors tracking-wide'>
            {item.label}
          </a>
        ))}
      </nav>

      <div className='relative z-10 flex items-center gap-4'>
        <Link
          to={token ? '/dashboard' : '/login'}
          className='text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors'
        >
          {token ? '控制台' : '登录'}
        </Link>
        <Link
          to={token ? '/dashboard' : '/register'}
          className='text-sm font-medium bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5'
        >
          {token ? '进入控制台' : '免费开始'}
        </Link>
      </div>
    </header>
  )
}

import { Link } from 'react-router-dom'

export function FooterSection() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container px-6 mx-auto lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2 pr-8">
             <div className='flex items-center gap-3 mb-6'>
              <div className='flex items-center justify-center size-8 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#60A5FA]'>
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C12 2 10 6 7 6C4 6 2 8 2 11C2 14 6 15 6 15C6 15 4 18 6 20C8 22 11 20 12 18C13 20 16 22 18 20C20 18 18 15 18 15C18 15 22 14 22 11C22 8 20 6 17 6C14 6 12 2 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className='text-lg font-bold tracking-tight text-gray-900'>蝴蝶VPN</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light max-w-xs">
              致力于为全球用户提供稳定、安全、高速的无边界网络访问体验。像蝴蝶一样，自由穿梭于数字世界。
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-6 tracking-wide text-sm">产品</h4>
            <ul className="space-y-4">
              <li><a href="#pricing" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">订阅方案</a></li>
              <li><Link to="/download" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">客户端下载</Link></li>
              <li><a href="#network" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">全球节点</a></li>
              <li><a href="#protocols" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">支持协议</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-6 tracking-wide text-sm">支持</h4>
            <ul className="space-y-4">
              <li><Link to="/knowledge" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">帮助中心</Link></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">配置教程</a></li>
              <li><Link to="/tickets" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">提交工单</Link></li>
              <li><Link to="/node-status" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">服务状态</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-6 tracking-wide text-sm">关于</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">服务条款</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">隐私政策</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">退款政策</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-500 text-sm transition-colors">联系我们</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs font-light">
            &copy; {new Date().getFullYear()} 蝴蝶VPN. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-gray-500 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Navbar } from '@/components/home-butterfly/navbar'
import { DownloadSection } from '@/components/home-butterfly/download-section'
import { FooterSection } from '@/components/home-butterfly/footer-section'
import { useEffect } from 'react'

export function DownloadPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className='min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden font-sans flex flex-col'>
      <Navbar />
      <main className="flex-1 pt-20 flex flex-col justify-center bg-[#FAFAFA]">
        <DownloadSection />
      </main>
      <FooterSection />
    </div>
  )
}

import { Navbar } from '@/components/home-butterfly/navbar'
import { HeroSection } from '@/components/home-butterfly/hero-section'
import { NodeStatusSection } from '@/components/home-butterfly/node-status-section'
import { GlobalMapSection } from '@/components/home-butterfly/global-map-section'
import { ProtocolSection } from '@/components/home-butterfly/protocol-section'
import { PricingSection } from '@/components/home-butterfly/pricing-section'
import { DownloadSection } from '@/components/home-butterfly/download-section'
import { FooterSection } from '@/components/home-butterfly/footer-section'

export function HomePage() {
  return (
    <div className='min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden font-sans'>
      <Navbar />
      <main>
        <HeroSection />
        <NodeStatusSection />
        <GlobalMapSection />
        <ProtocolSection />
        <PricingSection />
        <DownloadSection />
      </main>
      <FooterSection />
    </div>
  )
}

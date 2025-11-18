'use client'

import { useState } from 'react'
import { WalletProvider } from '@/components/providers/WalletProvider'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { MintSection } from '@/components/sections/MintSection'
import { Features } from '@/components/sections/Features'
import { Analytics } from '@/components/sections/Analytics'
import { Footer } from '@/components/layout/Footer'
import { WalletDetection } from '@/components/ui/WalletDetection'

export default function Home() {
  return (
    <WalletProvider>
      <main className="min-h-screen gradient-bg">
        <Header />
        <Hero />
        <MintSection />
        <Features />
        <Analytics />
        <Footer />
        <WalletDetection />
      </main>
    </WalletProvider>
  )
}
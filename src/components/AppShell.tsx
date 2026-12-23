'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { UIStateProvider } from '@/context/UIStateContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { OpeningSplash } from './OpeningSplash';

const WhatsAppWidget = dynamic(
  () => import('./WhatsAppWidget').then((m) => m.WhatsAppWidget),
  { ssr: false }
);

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <UIStateProvider>
          <div className="min-h-screen flex flex-col bg-[#f4f4ec] text-[#090909]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#FF957A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090909]"
            >
              Skip to main content
            </a>

            <Header />
            <OpeningSplash />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <Footer />
            <WhatsAppWidget />
          </div>
        </UIStateProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

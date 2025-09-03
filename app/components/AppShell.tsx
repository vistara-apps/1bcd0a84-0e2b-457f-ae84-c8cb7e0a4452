'use client';

import React from 'react';
import { cn } from '@/app/lib/utils';
import { Button } from './ui/Button';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'compact';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={cn(
        'glass-effect glass-border',
        'sticky top-0 z-50 border-b backdrop-blur-md',
        variant === 'compact' ? 'py-2' : 'py-4'
      )}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <span className="text-heading font-bold text-white">BaseCrafter</span>
            </div>

            {/* Navigation Items */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Overview
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Building
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Analytics
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Domain
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">
                Forum
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-white">
                Frame Preview
              </Button>
              <Button variant="gradient" size="sm">
                Deploy frame
              </Button>
              <ConnectWallet />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-none px-4 py-8">
        {children}
      </main>
    </div>
  );
}

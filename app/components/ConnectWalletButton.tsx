'use client';

import React from 'react';
import { Button } from './ui/Button';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/app/lib/utils';

const walletButtonVariants = cva(
  'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white hover:bg-primary/90',
        loading: 'bg-gray-400 text-white cursor-not-allowed',
        connected: 'bg-green-600 text-white hover:bg-green-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface ConnectWalletButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof walletButtonVariants> {}

export function ConnectWalletButton({ 
  className, 
  variant,
  ...props 
}: ConnectWalletButtonProps) {
  const { address, isConnected, isConnecting } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  if (isConnecting) {
    return (
      <Button
        className={cn(walletButtonVariants({ variant: 'loading', className }))}
        disabled
        {...props}
      >
        Connecting...
      </Button>
    );
  }

  if (isConnected) {
    return (
      <Button
        className={cn(walletButtonVariants({ variant: 'connected', className }))}
        onClick={() => disconnect()}
        {...props}
      >
        {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Connected'}
      </Button>
    );
  }

  return (
    <Button
      className={cn(walletButtonVariants({ variant, className }))}
      onClick={handleConnect}
      {...props}
    >
      Connect Wallet
    </Button>
  );
}

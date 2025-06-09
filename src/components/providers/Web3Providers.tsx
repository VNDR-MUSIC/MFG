
'use client';

import '@rainbow-me/rainbowkit/styles.css';
import { RainbowKitProvider, getDefaultConfig, darkTheme } from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { mainnet, arbitrum, sepolia } from 'wagmi/chains';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';

const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

if (!walletConnectProjectId) {
  console.warn(
    "Web3Providers: NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set. " +
    "Please get a project ID from https://cloud.walletconnect.com/ and add it to your .env file. " +
    "Web3 functionality will be limited."
  );
}

export const wagmiConfig = getDefaultConfig({
  appName: 'SongSmith Analytics',
  projectId: walletConnectProjectId || "YOUR_WALLETCONNECT_PROJECT_ID_FALLBACK", // Fallback to avoid breaking if not set during build
  chains: [mainnet, arbitrum, sepolia],
  ssr: true, // Important for Next.js App Router
});

const queryClient = new QueryClient();

export function Web3Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: 'hsl(var(--primary))',
            accentColorForeground: 'hsl(var(--primary-foreground))',
            borderRadius: 'medium',
            fontStack: 'system',
            overlayBlur: 'small',
          })}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

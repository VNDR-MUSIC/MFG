'use client';

// import '@rainbow-me/rainbowkit/styles.css';
// import { RainbowKitProvider, getDefaultConfig, darkTheme, Theme } from '@rainbow-me/rainbowkit';
// import { WagmiProvider } from 'wagmi';
// import { mainnet, arbitrum, sepolia } from 'wagmi/chains';
// import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
// import merge from 'lodash.merge';

// const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

// if (!walletConnectProjectId) {
//   console.warn(
//     "Web3Providers: NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set. " +
//     "Please get a project ID from https://cloud.walletconnect.com/ and add it to your .env file. " +
//     "Web3 functionality will be limited."
//   );
// }

// export const wagmiConfig = getDefaultConfig({
//   appName: 'MusicFocus.Group',
//   projectId: walletConnectProjectId || "YOUR_WALLETCONNECT_PROJECT_ID_FALLBACK", // Fallback to avoid breaking if not set during build
//   chains: [mainnet, arbitrum, sepolia],
//   ssr: true, // Important for Next.js App Router
// });

// const queryClient = new QueryClient();

// const customTheme = merge(darkTheme(), {
//   colors: {
//     accentColor: 'hsl(var(--primary))',
//     accentColorForeground: 'hsl(var(--primary-foreground))',
//     connectButtonBackground: 'hsl(var(--background))',
//     connectButtonText: 'hsl(var(--foreground))',
//     connectButtonInnerBackground: 'linear-gradient(to right, hsl(var(--primary) / 0.1), hsl(var(--accent) / 0.1))',
//     modalBackground: 'hsl(var(--background))',
//     modalText: 'hsl(var(--foreground))',
//     modalTextSecondary: 'hsl(var(--muted-foreground))',
//   },
//   shadows: {
//       connectButton: '0 0 10px hsl(var(--primary) / 0.5)',
//       dialog: '0 0 15px hsl(var(--accent) / 0.3)',
//   },
//   radii: {
//       connectButton: 'var(--radius)',
//       modal: 'var(--radius)',
//       menuButton: 'calc(var(--radius) - 2px)',
//   }
// } as Theme);


export function Web3Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
    </>
    // <WagmiProvider config={wagmiConfig}>
    //   <QueryClientProvider client={queryClient}>
    //     <RainbowKitProvider theme={customTheme}>
    //       {children}
    //     </RainbowKitProvider>
    //   </QueryClientProvider>
    // </WagmiProvider>
  );
}

"use client";
import { useEffect } from "react";
import { Wallet } from "@coinbase/onchainkit/wallet";
import { Swap } from "@coinbase/onchainkit/swap";
import type { Token } from "@coinbase/onchainkit/token";
import { useMiniKit } from "@coinbase/onchainkit/minikit";
// import { useQuickAuth } from "@coinbase/onchainkit/minikit";
import styles from "./page.module.css";

// Popular tokens on Base network (chainId: 8453)
const BASE_TOKENS: Record<string, Token> = {
  ETH: {
    name: "Ethereum",
    address: "",
    symbol: "ETH",
    decimals: 18,
    image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    chainId: 8453,
  },
  USDC: {
    name: "USD Coin",
    address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    symbol: "USDC",
    decimals: 6,
    image: "https://assets.coingecko.com/coins/images/6319/large/usdc.png",
    chainId: 8453,
  },
  WETH: {
    name: "Wrapped Ethereum",
    address: "0x4200000000000000000000000000000000000006",
    symbol: "WETH",
    decimals: 18,
    image: "https://assets.coingecko.com/coins/images/2518/large/weth.png",
    chainId: 8453,
  },
  DAI: {
    name: "Dai Stablecoin",
    address: "0x50c5725949A6F0c72E6C4a641F24049A917E0eB6",
    symbol: "DAI",
    decimals: 18,
    image: "https://assets.coingecko.com/coins/images/9956/large/Badge_Dai.png",
    chainId: 8453,
  },
  cbETH: {
    name: "Coinbase Wrapped Staked ETH",
    address: "0x2Ae3F1Ec7F1F5012CFEab0185bfc7aa3cf0DEc22",
    symbol: "cbETH",
    decimals: 18,
    image: "https://assets.coingecko.com/coins/images/27008/large/cbeth.png",
    chainId: 8453,
  },
};

function MyFirstMiniSwap() {
  return (
    <Swap
      from={[BASE_TOKENS.ETH, BASE_TOKENS.WETH, BASE_TOKENS.cbETH]}
      to={[BASE_TOKENS.USDC, BASE_TOKENS.DAI]}
    />
  );
}

export default function Home() {
  // If you need to verify the user's identity, you can use the useQuickAuth hook.
  // This hook will verify the user's signature and return the user's FID. You can update
  // this to meet your needs. See the /app/api/auth/route.ts file for more details.
  // Note: If you don't need to verify the user's identity, you can get their FID and other user data
  // via `useMiniKit().context?.user`.
  // const { data, isLoading, error } = useQuickAuth<{
  //   userFid: string;
  // }>("/api/auth");

  const { setMiniAppReady, isMiniAppReady } = useMiniKit();

  useEffect(() => {
    if (!isMiniAppReady) {
      setMiniAppReady();
    }
  }, [setMiniAppReady, isMiniAppReady]);

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <Wallet />
      </header>

      <div className={styles.content}>
        <h1 className={styles.title}>Workshops Poland</h1>
        <MyFirstMiniSwap />

        <p>
          Get started by editing <code>app/page.tsx</code>
        </p>

        <h2 className={styles.componentsTitle}>Explore Components</h2>

        <ul className={styles.components}>
          {[
            {
              name: "Transaction",
              url: "https://docs.base.org/onchainkit/transaction/transaction",
            },
            {
              name: "Swap",
              url: "https://docs.base.org/onchainkit/swap/swap",
            },
            {
              name: "Checkout",
              url: "https://docs.base.org/onchainkit/checkout/checkout",
            },
            {
              name: "Wallet",
              url: "https://docs.base.org/onchainkit/wallet/wallet",
            },
            {
              name: "Identity",
              url: "https://docs.base.org/onchainkit/identity/identity",
            },
          ].map((component) => (
            <li key={component.name}>
              <a target="_blank" rel="noreferrer" href={component.url}>
                {component.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

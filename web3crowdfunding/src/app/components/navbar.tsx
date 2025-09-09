'use client';
import { client } from "@/app/client";
import Link from "next/link";
import { ConnectButton, lightTheme, useActiveAccount } from "thirdweb/react";
import Image from 'next/image';
import thirdwebIcon from "@public/thirdweb.svg";
import { megaEthTestnet } from "../constants/chainlink";
import {
  createWallet,
  walletConnect,
} from "thirdweb/wallets";

const Navbar = () => {
    const account = useActiveAccount();

    return (
        <nav
          className="sticky top-0 z-50
          bg-gradient-to-r from-black via-gray-800 to-green-800 
          bg-[length:200%_200%] animate-gradient-x
          border-b border-white/10 backdrop-blur-md shadow-md"
        >
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between">
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        <button type="button" className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
                        <span className="absolute -inset-0.5"></span>
                        <span className="sr-only">Open main menu</span>
                        <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                        <svg className="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        </button>
                    </div>
                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex flex-shrink-0 items-center">
  <Image 
      src="/logo.png" 
      alt="Crypto Icon" 
      width={32} 
      height={32} 
      style={{
          filter: "drop-shadow(0px 0px 24px #00ff88)", // subtle green glow
      }}
  />
</div>
                        <div className="hidden sm:ml-6 sm:block">
                            <div className="flex space-x-4">
                                <Link href={'/'}>
                                    <p className="rounded-md px-3 py-2 text-sm font-medium text-white hover:text-green-400 transition-colors">
                                      Campaigns
                                    </p>
                                </Link>
                                {account && (
                                    <Link href={`/dashboard/${account?.address}`}>
                                        <p className="rounded-md px-3 py-2 text-sm font-medium text-white hover:text-green-400 transition-colors">
                                          Dashboard
                                        </p>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
  <ConnectButton
    client={client}
    chain={megaEthTestnet}
    wallets={[
      createWallet("io.metamask"),
      walletConnect(),
      createWallet("com.coinbase.wallet"),
    ]}
    theme={lightTheme({
      colors: {
        primary: "#10B981", // fallback green
        primaryText: "#000000", // text in button
      },
      borderRadius: "0.75rem",
      fontFamily: "'Poppins', sans-serif",
    })}
    connectButtonProps={{
      style: {
        background: "linear-gradient(90deg, #000000, #4B5563, #10B981)",
        backgroundSize: "200% 200%",
        animation: "gradient-x 6s ease infinite",
        color: "#000000", // button text black
        fontWeight: "600",
        borderRadius: "0.75rem",
        boxShadow: "0 0 10px rgba(16, 185, 129, 0.6)",
        border: "none", // remove white border
      },
    }}
    detailsButton={{
      style: {
        maxHeight: "50px",
        background: "linear-gradient(90deg, #000000, #4B5563, #10B981)",
        backgroundSize: "200% 200%",
        animation: "gradient-x 6s ease infinite",
        color: "#000000", // dropdown texts black
        fontWeight: "600",
        boxShadow: "0 0 10px rgba(16, 185, 129, 0.6)",
        border: "none", // remove border
      },
    }}
  />
</div>


                </div>
            </div>
        </nav>
    )
};

export default Navbar;

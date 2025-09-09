import { defineChain } from "thirdweb";

export const megaEthTestnet = defineChain({
  id: 6342,
  rpc: "https://6342.rpc.thirdweb.com",
  nativeCurrency: {
    name: "MegaETH Testnet Ether",
    symbol: "ETH",
    decimals: 18,
  },
  blockExplorers: [
    { name: "MegaExplorer", url: "https://megaexplorer.xyz" },
  ],
  slug: "megaeth-testnet",  // optional but useful
});


export const testnets = {
  MegaETH: megaEthTestnet,
};
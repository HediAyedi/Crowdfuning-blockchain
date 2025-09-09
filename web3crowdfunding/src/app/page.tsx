'use client';
import { useReadContract } from "thirdweb/react";
import { client } from "./client";
import { getContract } from "thirdweb";
import { CampaignCard } from "./components/CampaignCard";
import { CROWDFUNDING_FACTORY } from "./constants/contracts";
import { megaEthTestnet } from "./constants/chainlink";

export default function Home() {
  // Get CrowdfundingFactory contract
  const contract = getContract({
    client: client,
    chain: megaEthTestnet,
    address: CROWDFUNDING_FACTORY,
  });

  // Get all campaigns deployed with CrowdfundingFactory
  const {
    data: campaigns,
    isLoading: isLoadingCampaigns,
    refetch: refetchCampaigns,
  } = useReadContract({
    contract: contract,
    method:
      "function getAllCampaigns() view returns ((address campaignAddress, address owner, string name)[])",
    params: [],
  });

  return (
    <main
      className="min-h-screen 
      bg-gradient-to-br from-black via-gray-900 to-green-800
      text-white mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="py-10">
  <h1
  className="text-7xl md:text-8xl font-extrabold mb-12 text-center
    text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-500 to-green-600
    bg-[length:200%_200%] animate-gradient-x drop-shadow-xl z-10 pb-6 "
  style={{ fontFamily: "'Poppins', sans-serif" }}
>
  Campaigns
</h1>



        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {!isLoadingCampaigns && campaigns && (
            campaigns.length > 0 ? (
              campaigns.map((campaign) => (
                <CampaignCard
                  key={campaign.campaignAddress}
                  campaignAddress={campaign.campaignAddress}
                />
              ))
            ) : (
              <p>No Campaigns</p>
            )
          )}
        </div>
      </div>
    </main>
  );
}

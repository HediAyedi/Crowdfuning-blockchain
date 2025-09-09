'use client';
import { client } from "@/app/client";
import { CROWDFUNDING_FACTORY } from "@/app/constants/contracts";
import { MyCampaignCard } from "@/app/components/MyCampaignCard";
import { useState } from "react";
import { getContract } from "thirdweb";
import { deployPublishedContract } from "thirdweb/deploys";
import { useActiveAccount, useReadContract } from "thirdweb/react";
import { megaEthTestnet } from "@/app/constants/chainlink";

export default function DashboardPage() {
  const account = useActiveAccount();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const contract = getContract({
    client: client,
    chain: megaEthTestnet,
    address: CROWDFUNDING_FACTORY,
  });

  const { data: myCampaigns, isLoading: isLoadingMyCampaigns, refetch } =
    useReadContract({
      contract: contract,
      method:
        "function getUserCampaigns(address _user) view returns ((address campaignAddress, address owner, string name, uint256 creationTime)[])",
      params: [account?.address as string],
    });

  return (
    <div className="mx-auto  px-4 pt-3 sm:px-6 lg:px-8 bg-gradient-to-r from-black via-gray-900 to-green-900 text-white min-h-dvh">
      {/* Header */}
      <div className="flex flex-row justify-between items-center mb-8">
        <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-500 to-green-600 drop-shadow-lg">
          Dashboard
        </p>
        <button
          className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-black via-gray-700 to-green-600
            shadow-lg hover:shadow-green-400/50 transition-transform transform hover:scale-105 animate-gradient-x"
          onClick={() => setIsModalOpen(true)}
        >
          + Create Campaign
        </button>
      </div>

      {/* My Campaigns */}
      <p className="text-2xl font-semibold text-slate-300 mb-4">My Campaigns:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {!isLoadingMyCampaigns &&
          (myCampaigns && myCampaigns.length > 0 ? (
            myCampaigns.map((campaign, index) => (
              <MyCampaignCard
                key={index}
                contractAddress={campaign.campaignAddress}
              />
            ))
          ) : (
            <p className="text-slate-400 italic">No campaigns yet.</p>
          ))}
      </div>

      {isModalOpen && (
        <CreateCampaignModal setIsModalOpen={setIsModalOpen} refetch={refetch} />
      )}
    </div>
  );
}

type CreateCampaignModalProps = {
  setIsModalOpen: (value: boolean) => void;
  refetch: () => void;
};

const CreateCampaignModal = ({
  setIsModalOpen,
  refetch,
}: CreateCampaignModalProps) => {
  const account = useActiveAccount();
  const [isDeployingContract, setIsDeployingContract] =
    useState<boolean>(false);
  const [campaignName, setCampaignName] = useState<string>("");
  const [campaignDescription, setCampaignDescription] = useState<string>("");
  const [campaignGoal, setCampaignGoal] = useState<number>(1);
  const [campaignDeadline, setCampaignDeadline] = useState<number>(1);

  const handleDeployContract = async () => {
    setIsDeployingContract(true);
    try {
      const contractAddress = await deployPublishedContract({
        client: client,
        chain: megaEthTestnet,
        account: account!,
        contractId: "Crowdfunding",
        contractParams: {
          name: campaignName,
          description: campaignDescription,
          goal: campaignGoal,
          deadline: campaignDeadline,
        },
        publisher: "0xEe29620D0c544F00385032dfCd3Da3f99Affb8B2",
        version: "1.0.6",
      });
      alert("Contract deployed successfully!");
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeployingContract(false);
      setIsModalOpen(false);
      refetch();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center backdrop-blur-lg z-50">
      <div className="relative w-full max-w-lg p-8 rounded-2xl shadow-2xl
        bg-gradient-to-br from-black via-gray-900 to-green-800 border border-white/10">
        
        {/* Glow border */}
        <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-black via-gray-700 to-green-500 animate-gradient-x blur-sm opacity-50 -z-10"></div>

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
            Create a Campaign
          </p>
          <button
            className="px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-gray-700 to-gray-500 hover:opacity-80"
            onClick={() => setIsModalOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col space-y-4">
          <input
            type="text"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            placeholder="Campaign Name"
            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            value={campaignDescription}
            onChange={(e) => setCampaignDescription(e.target.value)}
            placeholder="Campaign Description"
            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="number"
            value={campaignGoal}
            onChange={(e) => setCampaignGoal(Math.max(1, parseInt(e.target.value)))}
            placeholder="Campaign Goal"
            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="number"
            value={campaignDeadline}
            onChange={(e) => setCampaignDeadline(Math.max(1, parseInt(e.target.value)))}
            placeholder="Campaign Length (Days)"
            className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            className="mt-4 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-black via-gray-700 to-green-600 shadow-lg hover:shadow-green-400/50 transition-transform transform hover:scale-105 animate-gradient-x"
            onClick={handleDeployContract}
          >
            {isDeployingContract ? "Creating Campaign..." : "Create Campaign"}
          </button>
        </div>
      </div>
    </div>
  );
};

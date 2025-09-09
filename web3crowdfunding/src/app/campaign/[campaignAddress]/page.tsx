'use client';
import { client } from "@/app/client";
import { TierCard } from "@/app/components/tierCard";
import { megaEthTestnet } from "@/app/constants/chainlink";
import { useParams } from "next/navigation";
import { useState } from "react";
import { getContract, prepareContractCall, ThirdwebContract } from "thirdweb";
import { lightTheme, TransactionButton, useActiveAccount, useReadContract } from "thirdweb/react";

export default function CampaignPage() {
  const account = useActiveAccount();
  const { campaignAddress } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const contract = getContract({
    client,
    chain: megaEthTestnet,
    address: campaignAddress as string,
  });

  // Contract reads
  const { data: name, isLoading: isLoadingName } = useReadContract({
    contract,
    method: "function name() view returns (string)",
    params: [],
  });
  const { data: description } = useReadContract({ contract, method: "function description() view returns (string)", params: [] });
  const { data: deadline } = useReadContract({ contract, method: "function deadline() view returns (uint256)", params: [] });
  const { data: goal } = useReadContract({ contract, method: "function goal() view returns (uint256)", params: [] });
  const { data: balance } = useReadContract({ contract, method: "function getContractBalance() view returns (uint256)", params: [] });
  const { data: tiers, isLoading: isLoadingTiers } = useReadContract({ contract, method: "function getTiers() view returns ((string name, uint256 amount, uint256 backers)[])", params: [] });
  const { data: owner } = useReadContract({ contract, method: "function owner() view returns (address)", params: [] });
  const { data: status } = useReadContract({ contract, method: "function state() view returns (uint8)", params: [] });

  // Deadline logic
  const deadlineDate = deadline ? new Date(Number(deadline) * 1000) : null;

  // Goal progress
  const totalBalance = balance ? Number(balance) : 0;
  const totalGoal = goal ? Number(goal) : 1;
  let balancePercentage = Math.min((totalBalance / totalGoal) * 100, 100);

  return (
    <div className="mx-auto min-h-dvh px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-r from-black via-gray-900 to-green-900 text-white">
      {/* Campaign Header */}
      <div className="flex flex-row justify-between items-center mb-8">
        {!isLoadingName && (
          <h1 className="text-5xl font-extrabold 
            text-transparent bg-clip-text 
            bg-gradient-to-r from-black via-gray-400 to-green-600 
            animate-gradient-x
          ">
            {name}
          </h1>
        )}
        {owner === account?.address && (
          <div className="flex flex-row space-x-3">
            {isEditing && (
              <p className="px-4 py-2 rounded-lg bg-gradient-to-r from-gray-800 to-green-700 text-white shadow-md">
                Status:
                {status === 0 ? " Active" :
                 status === 1 ? " Successful" :
                 status === 2 ? " Failed" : "Unknown"}
              </p>
            )}
            <button
              className="px-5 py-2 rounded-lg font-semibold 
                bg-gradient-to-r from-black via-gray-700 to-green-600 
                text-white shadow-md hover:scale-105 transition"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "Done" : "Edit"}
            </button>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Description</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      {/* Deadline */}
      {deadlineDate && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Deadline</h2>
          <p className="text-gray-600">{deadlineDate.toDateString()}</p>
        </div>
      )}

      {/* Goal & Progress */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Campaign Goal</h2>
        <div className="relative w-full h-6 rounded-full bg-gray-300 overflow-hidden">
          <div
            className="h-6 rounded-full bg-gradient-to-r from-black via-gray-600 to-green-500 text-right flex items-center justify-end pr-2 text-xs font-bold text-white transition-all"
            style={{ width: `${balancePercentage}%` }}
          >
            ${totalBalance}
          </div>
        </div>
        <p className="mt-2 text-gray-600 text-sm">
          Goal: ${totalGoal} ({balancePercentage.toFixed(1)}%)
        </p>
      </div>

      {/* Tiers */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Tiers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoadingTiers ? (
            <p className="text-gray-500">Loading...</p>
          ) : tiers && tiers.length > 0 ? (
            tiers.map((tier, index) => (
              <TierCard
                key={index}
                tier={tier}
                index={index}
                contract={contract}
                isEditing={isEditing}
              />
            ))
          ) : (
            !isEditing && <p className="text-gray-500">No tiers available</p>
          )}
          {isEditing && (
            <button
              className="flex flex-col items-center justify-center p-6 rounded-lg 
                bg-gradient-to-r from-black via-gray-700 to-green-600 
                text-white font-semibold shadow-md hover:scale-105 transition"
              onClick={() => setIsModalOpen(true)}
            >
              + Add Tier
            </button>
          )}
        </div>
      </div>

      {isModalOpen && (
        <CreateCampaignModal
          setIsModalOpen={setIsModalOpen}
          contract={contract}
        />
      )}
    </div>
  );
}

type CreateTierModalProps = {
  setIsModalOpen: (value: boolean) => void;
  contract: ThirdwebContract;
};

const CreateCampaignModal = ({ setIsModalOpen, contract }: CreateTierModalProps) => {
  const [tierName, setTierName] = useState("");
  const [tierAmount, setTierAmount] = useState<bigint>(1n);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center backdrop-blur-md z-50">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Create a Funding Tier</h3>
          <button
            className="px-3 py-1 rounded-md bg-gradient-to-r from-black via-gray-700 to-green-600 text-white"
            onClick={() => setIsModalOpen(false)}
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col space-y-4">
          <label className="font-semibold">Tier Name</label>
          <input
            type="text"
            value={tierName}
            onChange={(e) => setTierName(e.target.value)}
            placeholder="Tier Name"
            className="px-4 py-2 rounded-md bg-gray-100 focus:ring-2 focus:ring-green-500 outline-none"
          />
          <label className="font-semibold">Tier Cost</label>
          <input
            type="number"
            value={Number(tierAmount)}
            onChange={(e) => setTierAmount(BigInt(e.target.value))}
            className="px-4 py-2 rounded-md bg-gray-100 focus:ring-2 focus:ring-green-500 outline-none"
          />
          <TransactionButton
            transaction={() =>
              prepareContractCall({
                contract,
                method: "function addTier(string _name, uint256 _amount)",
                params: [tierName, tierAmount],
              })
            }
            onTransactionConfirmed={() => {
              alert("Tier added successfully!");
              setIsModalOpen(false);
            }}
            onError={(error) => alert(`Error: ${error.message}`)}
            theme={lightTheme()}
          >
            Add Tier
          </TransactionButton>
        </div>
      </div>
    </div>
  );
};

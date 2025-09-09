import { client } from "@/app/client";
import Link from "next/link";
import { getContract } from "thirdweb";
import { useReadContract } from "thirdweb/react";
import { megaEthTestnet } from "../constants/chainlink";

type CampaignCardProps = {
  campaignAddress: string;
};

export const CampaignCard: React.FC<CampaignCardProps> = ({
  campaignAddress,
}) => {
  const contract = getContract({
    client: client,
    chain: megaEthTestnet,
    address: campaignAddress,
  });

  const { data: campaignName } = useReadContract({
    contract,
    method: "function name() view returns (string)",
    params: [],
  });

  const { data: campaignDescription } = useReadContract({
    contract,
    method: "function description() view returns (string)",
    params: [],
  });

  const { data: goal } = useReadContract({
    contract,
    method: "function goal() view returns (uint256)",
    params: [],
  });

  const { data: balance } = useReadContract({
    contract,
    method: "function getContractBalance() view returns (uint256)",
    params: [],
  });

  const totalBalance = balance?.toString();
  const totalGoal = goal?.toString();
  let balancePercentage =
    (parseInt(totalBalance as string) / parseInt(totalGoal as string)) * 100;

  if (balancePercentage >= 100) {
    balancePercentage = 100;
  }

  return (
    <div
      className="relative flex flex-col justify-between max-w-sm p-6 rounded-2xl shadow-xl overflow-hidden
      bg-gradient-to-r from-black via-gray-800 to-green-800 
      bg-[length:200%_200%] animate-gradient-x
      border border-white/10 backdrop-blur-md transition-transform transform hover:scale-105 hover:shadow-2xl"
    >
      {/* Animated glowing border */}
      <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-black via-gray-700 to-green-500 
        bg-[length:200%_200%] animate-gradient-x blur-[2px] opacity-50 -z-10">
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="relative w-full h-6 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-6 bg-gradient-to-r from-black via-gray-700 to-green-500 text-right flex items-center justify-end px-2 text-xs font-bold text-white shadow-inner"
            style={{ width: `${balancePercentage?.toString()}%` }}
          >
            ${balance?.toString()}
          </div>
          {balancePercentage < 100 && (
            <p className="absolute top-0 right-2 text-xs text-white/80">
              {balancePercentage.toFixed(1)}%
            </p>
          )}
        </div>
      </div>

      {/* Campaign Title */}
      <h5
        className="mb-2 text-2xl font-extrabold tracking-tight text-transparent bg-clip-text
        bg-gradient-to-r from-green-400 via-green-500 to-green-600 drop-shadow-lg"
      >
        {campaignName}
      </h5>

      {/* Description */}
      <p className="mb-4 text-sm font-medium text-slate-200">
        {campaignDescription}
      </p>

      {/* Button */}
      <Link href={`/campaign/${campaignAddress}`} passHref>
        <p
          className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white rounded-lg 
          bg-gradient-to-r from-black via-gray-700 to-green-500 
          hover:from-gray-800 hover:to-green-600 
          transition-all duration-300 shadow-lg"
        >
          View Campaign
          <svg
            className="rtl:rotate-180 w-3.5 h-3.5 ml-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </p>
      </Link>
    </div>
  );
};

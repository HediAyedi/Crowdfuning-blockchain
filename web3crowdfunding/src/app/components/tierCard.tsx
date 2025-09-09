import { prepareContractCall, ThirdwebContract } from "thirdweb";
import { TransactionButton } from "thirdweb/react";

type Tier = {
    name: string;
    amount: bigint;
    backers: bigint;
};

type TierCardProps = {
    tier: Tier;
    index: number;
    contract: ThirdwebContract
    isEditing: boolean;
}

export const TierCard: React.FC<TierCardProps> = ({ tier, index, contract, isEditing }) => {
    return (
        <div
            className="relative flex flex-col justify-between max-w-sm p-6 rounded-2xl shadow-xl overflow-hidden
            bg-gradient-to-br from-black via-gray-800 to-green-800
            border border-white/10 backdrop-blur-md transition-transform transform hover:scale-105 hover:shadow-2xl"
        >
            {/* Animated glowing border */}
            <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-black via-gray-700 to-green-500 animate-gradient-x blur-[2px] opacity-50 -z-10"></div>

            <div>
                <div className="flex flex-row justify-between items-center mb-4">
                    <p className="text-2xl font-extrabold text-transparent bg-clip-text 
                        bg-gradient-to-r from-green-400 via-green-500 to-green-600 drop-shadow-lg">
                        {tier.name}
                    </p>
                    <p className="text-2xl font-semibold text-green-400">
                        ${tier.amount.toString()}
                    </p>
                </div>
            </div>

            <div className="flex flex-row justify-between items-end">
                <p className="text-xs font-semibold text-gray-300">
                    Total Backers: {tier.backers.toString()}
                </p>
                <TransactionButton
                    transaction={() =>
                        prepareContractCall({
                            contract: contract,
                            method: "function fund(uint256 _tierIndex) payable",
                            params: [BigInt(index)],
                            value: tier.amount,
                        })
                    }
                    onError={(error) => alert(`Error: ${error.message}`)}
                    onTransactionConfirmed={async () => alert("Funded successfully!")}
                    style={{
                        marginTop: "1rem",
                        background: "linear-gradient(90deg, #000000, #4B5563, #10B981)",
                        backgroundSize: "200% 200%",
                        animation: "gradient-x 6s ease infinite",
                        color: "white",
                        padding: "0.5rem 1rem",
                        borderRadius: "0.75rem",
                        cursor: "pointer",
                        boxShadow: "0 0 10px rgba(16,185,129,0.6)",
                        border: "none",
                    }}
                >
                    Select
                </TransactionButton>
            </div>

            {isEditing && (
                <TransactionButton
                    transaction={() =>
                        prepareContractCall({
                            contract: contract,
                            method: "function removeTier(uint256 _index)",
                            params: [BigInt(index)],
                        })
                    }
                    onError={(error) => alert(`Error: ${error.message}`)}
                    onTransactionConfirmed={async () => alert("Removed successfully!")}
                    style={{
                        marginTop: "1rem",
                        background: "linear-gradient(90deg, #7f1d1d, #b91c1c, #ef4444)",
                        backgroundSize: "200% 200%",
                        animation: "gradient-x 6s ease infinite",
                        color: "white",
                        padding: "0.5rem 1rem",
                        borderRadius: "0.75rem",
                        cursor: "pointer",
                        boxShadow: "0 0 10px rgba(239,68,68,0.6)",
                        border: "none",
                    }}
                >
                    Remove
                </TransactionButton>
            )}
        </div>
    );
};

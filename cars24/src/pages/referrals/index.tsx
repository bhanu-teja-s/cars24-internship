import React, { useEffect, useState } from "react";

const ReferralPage = () => {
  const userId = "testuser";

  const [referral, setReferral] = useState<any>(null);
  const [wallet, setWallet] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);

  const loadData = async () => {
    const referralRes = await fetch(
      `http://cars24-api-ba7k.onrender.com/api/referral/${userId}`
    );

    const walletRes = await fetch(
      `http://cars24-api-ba7k.onrender.com/api/referral/wallet/${userId}`
    );

    const transactionRes = await fetch(
      `http://cars24-api-ba7k.onrender.com/api/referral/transactions/${userId}`
    );

    setReferral(await referralRes.json());
    setWallet(await walletRes.json());
    setTransactions(await transactionRes.json());
  };

  useEffect(() => {
    loadData();
  }, []);

  const simulateReward = async () => {
    await fetch(
      `http://cars24-api-ba7k.onrender.com/api/referral/reward/${userId}`,
      {
        method: "POST",
      }
    );

    loadData();
  };

  const redeemPoints = async () => {
    await fetch(
      `http://cars24-api-ba7k.onrender.com/api/referral/redeem/${userId}/50`,
      {
        method: "POST",
      }
    );

    loadData();
  };

  return (
    <div className="max-w-4xl mx-auto p-8 text-black">
      <h1 className="text-3xl font-bold mb-6">
        Referral Rewards & Wallet
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="font-semibold mb-2">
            Referral Code
          </h2>

          <p className="text-2xl font-bold text-blue-600">
            {referral?.referralCode}
          </p>

          <button
            onClick={() =>
              navigator.clipboard.writeText(
                referral?.referralCode || ""
              )
            }
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          >
            Copy Referral Code
          </button>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="font-semibold mb-2">
            Wallet Balance
          </h2>

          <p className="text-3xl font-bold text-green-600">
            {wallet?.balance ?? 0} Points
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={simulateReward}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Simulate Referral Reward (+100)
        </button>

        <button
          onClick={redeemPoints}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Redeem 50 Points
        </button>
      </div>

      <div className="bg-white shadow rounded-lg p-6 mt-8">
        <h2 className="font-semibold mb-4">
          Transaction History
        </h2>

        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          transactions.map((transaction, index) => (
            <div
              key={index}
              className="border-b py-2"
            >
              <p>{transaction.description}</p>

              <p className="text-sm text-gray-500">
                {transaction.points} Points
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReferralPage;
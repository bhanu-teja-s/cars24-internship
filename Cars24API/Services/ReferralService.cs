using Cars24API.Models;

namespace Cars24API.Services;

public class ReferralService
{
    private static readonly Dictionary<string, Wallet> Wallets = new();

    private static readonly Dictionary<string, Referral> Referrals = new();

    private static readonly List<WalletTransaction> Transactions = new();

    public Referral GetReferral(string userId)
    {
        if (!Referrals.ContainsKey(userId))
        {
            Referrals[userId] = new Referral
            {
                UserId = userId,
                ReferralCode = $"REF{userId[..4].ToUpper()}"
            };
        }

        return Referrals[userId];
    }

    public Wallet GetWallet(string userId)
    {
        if (!Wallets.ContainsKey(userId))
        {
            Wallets[userId] = new Wallet
            {
                UserId = userId,
                Balance = 0
            };
        }

        return Wallets[userId];
    }

    public List<WalletTransaction> GetTransactions(string userId)
    {
        return Transactions
            .Where(t => t.UserId == userId)
            .ToList();
    }

    public void AddReferralReward(string userId)
    {
        var wallet = GetWallet(userId);

        wallet.Balance += 100;

        Transactions.Add(
            new WalletTransaction
            {
                UserId = userId,
                Description = "Referral Bonus",
                Points = 100
            }
        );
    }

    public bool RedeemPoints(string userId, int points)
    {
        var wallet = GetWallet(userId);

        if (wallet.Balance < points)
            return false;

        wallet.Balance -= points;

        Transactions.Add(
            new WalletTransaction
            {
                UserId = userId,
                Description = "Points Redeemed",
                Points = -points
            }
        );

        return true;
    }
}
namespace Cars24API.Models;

public class Referral
{
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public string UserId { get; set; } = string.Empty;

    public string ReferralCode { get; set; } = string.Empty;

    public int TotalReferrals { get; set; }

    public int PointsEarned { get; set; }
}
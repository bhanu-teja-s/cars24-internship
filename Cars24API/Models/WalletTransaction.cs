namespace Cars24API.Models;

public class WalletTransaction
{
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public string UserId { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public int Points { get; set; }

    public DateTime Date { get; set; } = DateTime.UtcNow;
}
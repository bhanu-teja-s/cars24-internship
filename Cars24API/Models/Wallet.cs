namespace Cars24API.Models;

public class Wallet
{
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public string UserId { get; set; } = string.Empty;

    public int Balance { get; set; }
}
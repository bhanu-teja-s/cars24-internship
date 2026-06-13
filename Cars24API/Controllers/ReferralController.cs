using Microsoft.AspNetCore.Mvc;
using Cars24API.Services;

namespace Cars24API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReferralController : ControllerBase
{
    private readonly ReferralService _referralService;

    public ReferralController(ReferralService referralService)
    {
        _referralService = referralService;
    }

    [HttpGet("{userId}")]
    public IActionResult GetReferral(string userId)
    {
        return Ok(_referralService.GetReferral(userId));
    }

    [HttpGet("wallet/{userId}")]
    public IActionResult GetWallet(string userId)
    {
        return Ok(_referralService.GetWallet(userId));
    }

    [HttpGet("transactions/{userId}")]
    public IActionResult GetTransactions(string userId)
    {
        return Ok(_referralService.GetTransactions(userId));
    }

    [HttpPost("reward/{userId}")]
    public IActionResult AddReward(string userId)
    {
        _referralService.AddReferralReward(userId);

        return Ok(new
        {
            message = "Referral reward added"
        });
    }

    [HttpPost("redeem/{userId}/{points}")]
    public IActionResult Redeem(string userId, int points)
    {
        var success =
            _referralService.RedeemPoints(userId, points);

        if (!success)
        {
            return BadRequest("Insufficient points");
        }

        return Ok(new
        {
            message = "Points redeemed successfully"
        });
    }
}
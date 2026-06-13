using Microsoft.AspNetCore.Mvc;
using Cars24API.Models;
using Cars24API.Services;

namespace Cars24API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PricingController : ControllerBase
{
    private readonly PricingService _pricingService;

    public PricingController(
        PricingService pricingService)
    {
        _pricingService = pricingService;
    }

    [HttpPost("recommend")]
    public ActionResult<PricingResponse> Recommend(
        PricingRequest request)
    {
        return Ok(
            _pricingService.Calculate(request)
        );
    }

    [HttpGet("test")]
    public IActionResult Test()
    {
        return Ok("Pricing Controller Working");
    }
}
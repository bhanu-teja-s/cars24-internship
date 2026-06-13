using Cars24API.Models;
using Cars24API.Services;
using Microsoft.AspNetCore.Mvc;

namespace Cars24API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MaintenanceController : ControllerBase
    {
        private readonly MaintenanceService _service;

        public MaintenanceController(MaintenanceService service)
        {
            _service = service;
        }

        [HttpGet("test")]
        public IActionResult Test()
        {
            return Ok("Maintenance Controller Working");
        }

        [HttpPost("estimate")]
        public ActionResult<MaintenanceEstimate> Estimate(
            [FromBody] MaintenanceRequest request)
        {
            if (request == null)
            {
                return BadRequest("Request data is required");
            }

            var result = _service.Calculate(request);

            return Ok(result);
        }
    }
}
using Microsoft.AspNetCore.Mvc;
using Server.Models;
using Server.Services;

namespace Server.Controller;

[Route("api/auth")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IUserService _userService;

    public AuthController(IUserService userService)
    {
        _userService = userService;
    }

    // POST api/auth/register
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        try
        {
            var response = await _userService.Register(request);
            return Ok(response);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Registration failed: " + ex.Message });
        }
    }

    // POST api/auth/login
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        try
        {
            var response = await _userService.Login(request);
            if (response == null)
                return Unauthorized(new { message = "Invalid email, password, or role." });
            return Ok(response);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Login failed: " + ex.Message });
        }
    }

    // GET api/auth/user/{id}
    [HttpGet("user/{id}")]
    public async Task<IActionResult> GetUser(string id)
    {
        var user = await _userService.GetById(id);
        if (user == null)
            return NotFound(new { message = "User not found." });

        return Ok(new
        {
            id          = user.Id,
            name        = user.Name,
            email       = user.Email,
            role        = user.Role,
            phone       = user.Phone,
            location    = user.Location,
            industry    = user.Industry,
            website     = user.Website,
            companySize = user.CompanySize
        });
    }

    // POST api/auth/forgot-password
    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email))
            return BadRequest(new { message = "Email is required." });

        var code = await _userService.RequestPasswordReset(request.Email, request.Role);
        if (code == null)
            return NotFound(new { message = "No account found with this email and role." });

        return Ok(new
        {
            message = "Verification code generated.",
            resetCode = code
        });
    }

    // POST api/auth/reset-password
    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) ||
            string.IsNullOrWhiteSpace(request.Code) ||
            string.IsNullOrWhiteSpace(request.NewPassword))
        {
            return BadRequest(new { message = "Email, verification code, and new password are required." });
        }

        if (request.NewPassword.Length < 6)
            return BadRequest(new { message = "Password must be at least 6 characters." });

        var success = await _userService.ResetPassword(
            request.Email, request.Role, request.Code, request.NewPassword);

        if (!success)
            return BadRequest(new { message = "Invalid or expired verification code." });

        return Ok(new { message = "Password updated successfully. You can now sign in." });
    }
}

public class ForgotPasswordRequest
{
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = "seeker";
}

public class ResetPasswordRequest
{
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = "seeker";
    public string Code { get; set; } = string.Empty;
    public string NewPassword { get; set; } = string.Empty;
}

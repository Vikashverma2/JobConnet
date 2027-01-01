using System.ComponentModel.DataAnnotations;

namespace Server.Models;

public class RegisterRequest
{
    [Required]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;

    /// <summary>"seeker" or "company"</summary>
    public string Role { get; set; } = "seeker";

    public string? Phone { get; set; }
    public string? Location { get; set; }
    public string? Industry { get; set; }
    public string? Website { get; set; }
    public string? CompanySize { get; set; }
}

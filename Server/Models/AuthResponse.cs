namespace Server.Models;

public class AuthResponse
{
    public string Token   { get; set; } = string.Empty;
    public string Id      { get; set; } = string.Empty;
    public string Name    { get; set; } = string.Empty;
    public string Email   { get; set; } = string.Empty;
    public string Role        { get; set; } = string.Empty;
    public string? Phone      { get; set; }
    public string? Location   { get; set; }
    public string? Industry   { get; set; }
    public string? Website    { get; set; }
    public string? CompanySize { get; set; }
    public string Message     { get; set; } = string.Empty;
}

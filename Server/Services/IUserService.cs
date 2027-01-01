using Server.Models;

namespace Server.Services;

public interface IUserService
{
    Task<AuthResponse> Register(RegisterRequest request);
    Task<AuthResponse?> Login(LoginRequest request);
    Task<User?> GetById(string id);
    Task<string?> RequestPasswordReset(string email, string role);
    Task<bool> ResetPassword(string email, string role, string code, string newPassword);
}

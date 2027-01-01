using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Server.Models
{
    public class User
    {
        [BsonId] 
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [BsonElement("name")]
        public string Name { get; set; } = string.Empty;

        [BsonElement("email")]
        public string Email { get; set; } = string.Empty;

        [BsonElement("password")]
        public string Password { get; set; } = string.Empty; // Plain text for testing only

        [BsonElement("role")]
        public string Role { get; set; } = "seeker";

        [BsonElement("phone")]
        public string? Phone { get; set; }

        [BsonElement("location")]
        public string? Location { get; set; }

        [BsonElement("industry")]
        public string? Industry { get; set; }

        [BsonElement("website")]
        public string? Website { get; set; }

        [BsonElement("companySize")]
        public string? CompanySize { get; set; }

        [BsonElement("resetCode")]
        public string? ResetCode { get; set; }

        [BsonElement("resetCodeExpiry")]
        public DateTime? ResetCodeExpiry { get; set; }
    }
}

using Microsoft.AspNetCore.Identity;
using RS1_2024_25.API.Data.Models.Domain;
public class UserDto
{
    public int UserID { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
    public int RoleID { get; set; }
    public string PhoneNumber { get; set; }
    public bool Status { get; set; }
    public int LocationID { get; set; }

    public static UserDto ToDTO(User user)
    {
        return new UserDto
        {
            UserID = user.UserID,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            RoleID = user.RoleID,
            PhoneNumber = user.PhoneNumber,
            Status = user.Status,
            LocationID = user.LocationID,
        };
    }

    public User ToDomain()
    {
        return new User
        {
            UserID = this.UserID,
            FirstName = this.FirstName,
            LastName = this.LastName,
            Email = this.Email,
            RoleID = this.RoleID,
            PhoneNumber = this.PhoneNumber,
            Status = this.Status,
            LocationID = this.LocationID
        };
    }
}




namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CustomerDto
    {
        public int CustomerID { get; set; }
        public int UserID { get; set; }
        public string CompanyName { get; set; }
        public string CustomerIdNumber { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; }
        public int LocationID { get; set; }
    }
    public class EditCustomerDto
    {
        public string CompanyName { get; set; }
        public string CustomerIdNumber { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    
    }


    public class GetAllCustomersDto
    {
        public int Id { get; set; }
        public string CompanyName { get; set; }
        public string CustomerIdNumber { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    }
}

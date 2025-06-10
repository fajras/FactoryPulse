namespace RS1_2024_25.API.Data.Models.DTO
{
    public class SupplierDto
    {
        public int SupplierID { get; set; }
        public int UserID { get; set; }
        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; }
        public int LocationID { get; set; }
    }

    public class EditSupplierDto
    {
        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    }
    public class GetAllSuppliersDto
    {   public int Id { get; set; }
        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    }
    public class SupplierNameDto
    {
        public int SupplierID { get; set; }
        public string SupplierName { get; set; }
    }


}

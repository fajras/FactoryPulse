namespace RS1_2024_25.API.Data.Models.DTO
{
    public class CreateSupplierDto : CreateUserDto
    {
        public string SupplierName { get; set; }
        public string SupplierIdNumber { get; set; }
    }
}


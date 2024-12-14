namespace RS1_2024_25.API.Data.Models.DTO
{
    public class MaterialCreateDTO
    {
        public string MaterialName { get; set; }
        public string UnitOfMeasure { get; set; }
        public decimal QuantityAvailable { get; set; }
        public decimal ReorderLevel { get; set; }
    }

    public class MaterialUpdateDTO
    {
        public decimal QuantityAvailable { get; set; }
    }

    public class MaterialReadDTO
    {
        public int MaterialID { get; set; }
        public string MaterialName { get; set; }
        public string UnitOfMeasure { get; set; }
        public decimal QuantityAvailable { get; set; }
        public decimal ReorderLevel { get; set; }
        public bool Status { get; set; }
    }
}

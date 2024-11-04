namespace FIT_Api_Example.Data.Models
{
    public class Product
    {
        public int ProductID { get; set; } // PK
        public string ProductName { get; set; }
        public string ProductDescription { get; set; }
        public List<string> ProductImages { get; set; } // List<string> to store multiple image URLs
        public decimal UnitPrice { get; set; }
        public string Process { get; set; }
        public string Category { get; set; }

    }
}

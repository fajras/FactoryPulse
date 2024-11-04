namespace FIT_Api_Example.Data.Models
{
    public class Documents
    {
        public int ID { get; set; } // General ID
        public string DocumentID { get; set; } // ID for document type
        public string DocumentType { get; set; }
        public string Content { get; set; }
        public DateTime CreatedDate { get; set; }
        public int User { get; set; } // FK (UserID)
        public bool Status { get; set; } // Boolean

    }
}

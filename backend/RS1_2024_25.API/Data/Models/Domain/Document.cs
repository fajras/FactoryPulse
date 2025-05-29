using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Document
    {
        [Key]
        public int ID { get; set; } 
        public string DocumentName { get; set; } 
        public string DocumentType { get; set; }
        public byte[] Content { get; set; }
        public DateTime CreatedDate { get; set; }
        [ForeignKey(nameof(User))]
        public string UserID { get; set; }
        public bool Status { get; set; } 
        public string Role { get; set; }
        public string UserName { get; set; }
    }
}

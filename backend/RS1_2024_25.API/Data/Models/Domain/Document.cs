using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Document
    {
        [Key]
        public int ID { get; set; } // General ID
        public string DocumentName { get; set; } // ID for document type

        public string DocumentType { get; set; }
        public byte[] Content { get; set; }
        public DateTime CreatedDate { get; set; }

        [ForeignKey(nameof(User))]
        public int? UserID { get; set; }
        [ForeignKey(nameof(Cooperator))]// FK (UserID)
        public int? CooperatorID { get; set; }

        public bool Status { get; set; } // Boolean



    }
}

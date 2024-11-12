using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.Domain
{
    public class Documents
    {
        public int ID { get; set; } // General ID
        public string DocumentID { get; set; } // ID for document type

        public string DocumentType { get; set; }
        public string Content { get; set; }
        public DateTime CreatedDate { get; set; }

        [ForeignKey(nameof(User))]
        public int? UserID { get; set; }
        [ForeignKey(nameof(Cooperator))]// FK (UserID)
        public int? CooperatorID { get; set; }

        public bool Status { get; set; } // Boolean

    }
}

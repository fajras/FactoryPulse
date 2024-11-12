using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FIT_Api_Example.Data.Models
{
    public class Document
    {
        public int ID { get; set; } // General ID
        public string DocumentID { get; set; } // ID for document type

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

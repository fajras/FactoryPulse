using RS1_2024_25.API.Data.Models.Domain;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class DocumentDto
    {
        public class DocumentRequest
        {
            public string DocumentName { get; set; } 
            public string DocumentType { get; set; }
            public string Content { get; set; }
            public DateTime CreatedDate { get; set; }
            public int? UserID { get; set; }
            public int? CooperatorID { get; set; }
            public bool Status { get; set; } // Boolean
        }
        public class DocumentResponse
        {
            public int ID { get; set; } 
            public string DocumentName { get; set; } // ID for document type
            public string DocumentType { get; set; }
            public string Content { get; set; }
            public DateTime CreatedDate { get; set; }
            public int? UserID { get; set; }
            public int? CooperatorID { get; set; }
            public bool Status { get; set; } // Boolean
        }
    }
}

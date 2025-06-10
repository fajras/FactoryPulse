using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Helper;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class DocumentDto
    {
        public class DocumentRequest
        {
            [Required]
            public string DocumentName { get; set; }
            [Required]
            public string DocumentType { get; set; }
            [Required]
            public string Content { get; set; }
            [Required]
            public DateTime CreatedDate { get; set; }
            [Required]
            [MinLength(0)]
            public string UserID { get; set; }
            [Required]
            public bool Status { get; set; } // Boolean
            [Required]
            public string Role { get; set; }
            [Required]
            public string UserName { get; set; }
        }
        public class DocumentResponse
        {
            public int ID { get; set; } 
            public string documentName { get; set; } // ID for document type
            public string documentType { get; set; }
            public string content { get; set; }
            public DateTime createdDate { get; set; }
            public string userID { get; set; }
            public bool status { get; set; } // Boolean
            public string role { get; set; }
            public string userName { get; set; }
        }

        public class DocumentGetAllRequest : MyPagedRequest
        {
            public string Role { get; set; }
        }
    }
}

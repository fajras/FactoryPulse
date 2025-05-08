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
            [Required(ErrorMessage ="Document name is required!")]
            public string DocumentName { get; set; }
            [Required(ErrorMessage = "Document type is required!")]
            public string DocumentType { get; set; }
            [Required(ErrorMessage = "Content is required!")]
            public string Content { get; set; }
            [Required(ErrorMessage = "Document creation date is required!")]
            public DateTime CreatedDate { get; set; }
            [Required(ErrorMessage = "UserID is required!")]
            [MinLength(0)]
            public string UserID { get; set; }
            [Required(ErrorMessage = "Document status is required!")]
            public bool Status { get; set; } // Boolean
            [Required(ErrorMessage = "User role is required!")]
            public string Role { get; set; }
            [Required(ErrorMessage = "User name is required!")]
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

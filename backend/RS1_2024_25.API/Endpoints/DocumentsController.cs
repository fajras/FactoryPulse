using FIT_Api_Example.Data;
using FIT_Api_Example.Data.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using System.Collections;
using System.ComponentModel.DataAnnotations.Schema;


namespace FIT_Api_Example.Endpoints
{

    [Route("api/[controller]")]
    [ApiController]
    public class DocumentController(ApplicationDbContext _db) : ControllerBase
    {
        public readonly ApplicationDbContext db = _db;

        public class DocumentRequest
        {
            public string DocumentID { get; set; } // BrojDokumenta koji se unosi
            public string DocumentType { get; set; } 
            public byte[] Content { get; set; }
            public DateTime CreatedDate { get; set; }
            public int? UserID { get; set; }
            public int? CooperatorID { get; set; }
            public bool Status { get; set; } // Boolean
        }
        public class DocumentResponse
        {
            public int ID { get; set; } // General ID
            public string DocumentID { get; set; } // BrojDokumenta koji se unosi
            public string DocumentType { get; set; }
            public byte[] Content { get; set; }
            public DateTime CreatedDate { get; set; }
            public int? UserID { get; set; }
            public int? CooperatorID { get; set; }
            public bool Status { get; set; } // Boolean
        }

        [HttpGet]
        public ActionResult<DocumentResponse[]> GetDocuments()
        {
            var locations = _db.Documents
                            .Select(c => new DocumentResponse
                            {
                                ID=c.ID,
                                DocumentType=c.DocumentType,
                                Content=c.Content,  
                                CreatedDate=c.CreatedDate,
                                CooperatorID=c.CooperatorID,
                                Status=c.Status,
                                DocumentID=c.DocumentID,
                                UserID=c.UserID
                            })
                            .ToArray();

            return locations;
        }

        [HttpPost]
        public ActionResult<DocumentResponse> PostDocument(DocumentRequest request)
        {
            var document = new Document
            {
                Content = request.Content,
                CreatedDate = request.CreatedDate,  
                CooperatorID = request.CooperatorID,
                Status = request.Status,
                DocumentID=request.DocumentID,
                UserID=request.UserID,
                DocumentType = request.DocumentType
            };

            _db.Documents.Add(document);
            _db.SaveChanges();

            var response = new DocumentResponse
            {
               Content= document.Content,
               CreatedDate=document.CreatedDate,
               DocumentType=document.DocumentType,
               Status=document.Status,
               CooperatorID=document.CooperatorID,
               UserID=document.UserID,
               DocumentID=document.DocumentID
            };

            return Ok(response);
        }

        //// PUT: api/City/5
        [HttpPut("{id}")]
        public ActionResult<string> PutCity(int id, DocumentRequest request)
        {
            var document = _db.Documents.Find(id) ?? throw new KeyNotFoundException("Document not found");

            document.Status = request.Status;
            document.CooperatorID = request.CooperatorID;
            document.UserID = request.UserID;   
            document.DocumentID = request.DocumentID;
            document.DocumentType = request.DocumentType;
            document.Status = request.Status;
            _db.SaveChanges();

            return Ok("Document updated successfully");
        }

        // DELETE: api/City/5
        [HttpDelete("{id}")]
        public ActionResult<string> DeleteDocument(int id)
        {
            var document = _db.Documents.Find(id) ?? throw new KeyNotFoundException("Document not found");

            _db.Documents.Remove(document);
            _db.SaveChanges();

            return Ok("Document deleted successfully");
        }
    }
}



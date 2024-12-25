using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Validations;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using System.Collections;
using System.ComponentModel.DataAnnotations.Schema;
using static RS1_2024_25.API.Data.Models.DTO.DocumentDto;


namespace FIT_Api_Example.Endpoints
{

    [Route("api/[controller]")]
    [ApiController]
    public class DocumentController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpGet("{pageNumber}/{pageSize}")]
        public ActionResult<DocumentResponse[]> GetDocuments(int pageNumber=1,int pageSize=10)
        {
            var query=_db.Documents.AsQueryable();

            var totalDocuments = query.Count();
                
            var documents = query
                .Skip((pageNumber-1)*pageSize)
                .Take(pageSize)
                .ToArray();
            //var documents = _db.Documents
            //                .Select(c => new DocumentResponse
            //                {
            //                    ID=c.ID,
            //                    DocumentType=c.DocumentType,
            //                    Content=Convert.ToBase64String(c.Content),  
            //                    CreatedDate=c.CreatedDate,
            //                    CooperatorID=c.CooperatorID,
            //                    Status=c.Status,
            //                    DocumentName=c.DocumentName,
            //                    UserID=c.UserID
            //                })
            //                .ToArray();

            return Ok(new {
                documents,
                totalDocuments
                }
                );
        }

        [HttpPost]
        public ActionResult<DocumentResponse> PostDocument(DocumentRequest request)
        {
            var document = new Document
            {
                Content = Convert.FromBase64String(request.Content.ToString()),
                CreatedDate = request.CreatedDate,
                CooperatorID = request.CooperatorID,
                Status = request.Status,
                DocumentName = request.DocumentName,
                UserID = request.UserID,
                DocumentType = request.DocumentType
            };

            _db.Documents.Add(document);
            _db.SaveChanges();

            var response = new DocumentResponse
            {
                ID=document.ID,
               Content= Convert.ToBase64String(document.Content),
               CreatedDate=document.CreatedDate,
               DocumentType=document.DocumentType,
               Status=document.Status,
               CooperatorID=document.CooperatorID,
               UserID=document.UserID,
               DocumentName=document.DocumentName
            };

            return Ok(response);
        }

        [HttpGet("{id}")]
        public ActionResult<string> GetDocumentById(int id)
        {
            var document = _db.Documents.Find(id) ?? throw new KeyNotFoundException("Document not found");
            return Ok(document);
        }

        //// PUT: api/City/5
        [HttpPut("{id}")]
        public ActionResult<string> PutCity(int id ,DocumentRequest request)
        {
            var document = _db.Documents.Find(id) ?? throw new KeyNotFoundException("Document not found");

            document.Status = request.Status;
            document.CooperatorID = request.CooperatorID;
            document.UserID = request.UserID;   
            document.DocumentName = request.DocumentName;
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



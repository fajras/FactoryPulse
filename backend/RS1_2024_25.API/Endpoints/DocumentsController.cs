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
        public async Task<ActionResult<DocumentResponse[]>> GetDocuments(int pageNumber=1,int pageSize=10)
        {
            var query=_db.Documents.AsQueryable();

            var totalDocuments = await query.CountAsync();
                
            var documents = await query
                .Skip((pageNumber-1)*pageSize)
                .Take(pageSize)
                .ToArrayAsync();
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
        public async Task<ActionResult<DocumentResponse>> PostDocument(DocumentRequest request)
        {
            var document = new Document
            {
                Content = Convert.FromBase64String(request.Content.ToString()),
                CreatedDate = request.CreatedDate,
                Status = request.Status,
                DocumentName = request.DocumentName,
                UserID = request.UserID,
                DocumentType = request.DocumentType
            };
            
            var duplicated = await _db.Documents.Where(doc => doc.DocumentName==request.DocumentName).ToArrayAsync();
            if(duplicated.Length > 0)
            {
                string errText="";
                foreach (var doc in duplicated)
                {
                    errText += doc.DocumentName + "\n";
                }
                return BadRequest(errText);
            }

            await _db.Documents.AddAsync(document);
            _db.SaveChanges();

            var response = new DocumentResponse
            {
                ID=document.ID,
               Content= Convert.ToBase64String(document.Content),
               CreatedDate=document.CreatedDate,
               DocumentType=document.DocumentType,
               Status=document.Status,
               UserID=document.UserID,
               DocumentName=document.DocumentName
            };

            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<string>> GetDocumentById(int id)
        {
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");
            return Ok(document);
        }

        //// PUT: api/City/5
        [HttpPut("{id}")]
        public async Task<ActionResult<string>> PutDocument(int id ,DocumentRequest request)
        {
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            document.Status = request.Status;
            document.UserID = request.UserID;   
            document.DocumentName = request.DocumentName;
            document.DocumentType = request.DocumentType;
            document.Status = request.Status;
            _db.SaveChanges();

            return Ok(document);
        }

        // DELETE: api/City/5
        [HttpDelete("{id}")]
        public async Task<ActionResult<string>> DeleteDocument(int id)
        {
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            _db.Documents.Remove(document);
            _db.SaveChanges();

            return Ok(document);
        }
    }
}



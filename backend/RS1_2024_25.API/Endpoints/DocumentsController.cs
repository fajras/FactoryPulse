using Azure;
using Azure.Core;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Validations;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Helper;
using RS1_2024_25.API.Helper.FirebaseNotification;
using System.Collections;
using System.ComponentModel.DataAnnotations.Schema;
using System.Reflection.Metadata;
using System.Xml.Linq;
using static RS1_2024_25.API.Data.Models.DTO.DocumentDto;


namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class DocumentController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpGet("{pageNumber}/{pageSize}/{role}")]
        public async Task<ActionResult<DocumentResponse[]>> GetDocuments(int pageNumber=1,int pageSize=10, string role="")
        {
            if (String.IsNullOrEmpty(role))
                throw new ArgumentException("Role not set!");

            int totalDocuments = 0;
            RS1_2024_25.API.Data.Models.Domain.Document[] documents = { };

            var query=_db.Documents.AsQueryable();

            if (role != "Admin")
            {
                 totalDocuments = await query.Where(doc => doc.Role == role).CountAsync();

                 documents = await query
                    .Where(doc => doc.Role == role)
                    .Skip((pageNumber - 1) * pageSize)
                    .Take(pageSize)
                    .ToArrayAsync();
            }
            else
            {
                 totalDocuments = await query.CountAsync();

                 documents = await query
                    .Skip((pageNumber - 1) * pageSize)
                    .Take(pageSize)
                    .ToArrayAsync();
            }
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

            DocumentResponse[] documentArray = new DocumentResponse[documents.Length];
           for(int i=0;i<documents.Length;i++)
            {
                documentArray[i] = new DocumentResponse
                {
                    ID = documents[i].ID,
                    Content = DocumentEncryption.EncryptContent(Convert.ToBase64String(documents[i].Content)),
                    CreatedDate = documents[i].CreatedDate,
                    DocumentType = documents[i].DocumentType,
                    Status = documents[i].Status,
                    UserID = documents[i].UserID,
                    DocumentName = documents[i].DocumentName,
                    Role = documents[i].Role,
                    UserName = documents[i].UserName,
                };
            }

            return Ok(new {
                documentArray,
                totalDocuments
                }
                );
        }

        [HttpPost]
        public async Task<ActionResult<DocumentResponse>> PostDocument(DocumentRequest request)
        {
            var document = new RS1_2024_25.API.Data.Models.Domain.Document
            {
                Content = Convert.FromBase64String(request.Content.ToString()),
                CreatedDate = request.CreatedDate,
                Status = request.Status,
                DocumentName = request.DocumentName,
                UserID = request.UserID,
                UserName = request.UserName,
                DocumentType = request.DocumentType,
                Role = request.Role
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

             var validExtensions = new[] { ".pdf", ".docx", ".jpg", ".jpeg", ".png", ".xlsx" };
            if (validExtensions.Any(ext => document.DocumentName.EndsWith(ext, StringComparison.OrdinalIgnoreCase)))
            {
                await _db.Documents.AddAsync(document);
                _db.SaveChanges();

                var response = new DocumentResponse
                {
                    ID = document.ID,
                    Content = Convert.ToBase64String(document.Content),
                    CreatedDate = document.CreatedDate,
                    DocumentType = document.DocumentType,
                    Status = document.Status,
                    UserID = document.UserID,
                    UserName = document.UserName,
                    DocumentName = document.DocumentName,
                    Role=document.Role
                };
                string title = "New document has been uploaded ->" + response.DocumentName;
                string body = "User: " + response.UserName + " created new document on the system!\nDocument name: " + response.DocumentName + "\nDocument Type: " + response.DocumentType;
               
                FirebaseNotificationSender.topic = response.Role;
              await FirebaseNotificationSender.SendNotificationAsync(title, body);

                if (response.Role != "Admin")
                {
                    FirebaseNotificationSender.topic = "Admin";
                    await FirebaseNotificationSender.SendNotificationAsync(title, body);
                }
                return Ok(response);
            }
            else
            {
                throw new ArgumentException("The file extension is not supported.");
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<string>> GetDocumentById(int id)
        {
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            var response = new DocumentResponse
            {
                ID = document.ID,
                Content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content)),
                CreatedDate = document.CreatedDate,
                DocumentType = document.DocumentType,
                Status = document.Status,
                UserID = document.UserID,
                DocumentName = document.DocumentName,
                Role = document.Role,
                UserName = document.UserName,
            };
            return Ok(response);
        }

        
        [HttpPut("{id}")]
        public async Task<ActionResult<string>> PutDocument(int id ,DocumentRequest request)
        {
            if(id==0) 
            {
                throw new ArgumentException("Invalid ID for Document");
            }
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            document.Status = request.Status;
            document.UserID = request.UserID;   
            document.DocumentName = request.DocumentName;
            document.DocumentType = request.DocumentType;
            document.Status = request.Status;
            document.UserName=request.UserName;
            document.Role = request.Role;
            _db.SaveChanges();

            string title = "New document has been uploaded ->" + document.DocumentName;
            string body = "User: " + document.UserName + " created new document on the system!\nDocument name: " + document.DocumentName + "\nDocument Type: " + document.DocumentType;
            FirebaseNotificationSender.topic = document.Role;
            await FirebaseNotificationSender.SendNotificationAsync(title, body);

            if (document.Role != "Admin")
            {
                FirebaseNotificationSender.topic = "Admin";
                await FirebaseNotificationSender.SendNotificationAsync(title, body);
            }

            return Ok(document);
        }

  
        [HttpDelete("{id}")]
        public async Task<ActionResult<string>> DeleteDocument(int id)
        {
            if (id == 0)
            {
                throw new ArgumentException("Invalid ID for Document");
            }

            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            _db.Documents.Remove(document);
            _db.SaveChanges();

            return Ok(document);
        }
    }
}



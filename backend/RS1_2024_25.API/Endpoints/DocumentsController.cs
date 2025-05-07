using Azure;
using Azure.Core;
using Microsoft.AspNetCore.Authorization;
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
        [Authorize(Roles = "Admin")]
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

            DocumentResponse[] documentArray = new DocumentResponse[documents.Length];
           for(int i=0;i<documents.Length;i++)
            {
                documentArray[i] = new DocumentResponse
                {
                    ID = documents[i].ID,
                    content = DocumentEncryption.EncryptContent(Convert.ToBase64String(documents[i].Content)),
                    createdDate = documents[i].CreatedDate,
                    documentType = documents[i].DocumentType,
                    status = documents[i].Status,
                    userID = documents[i].UserID,
                    documentName = documents[i].DocumentName,
                    role = documents[i].Role,
                    userName = documents[i].UserName,
                };
            }

            return Ok(new {
                documentArray,
                totalDocuments
                }
                );
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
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
                    content = Convert.ToBase64String(document.Content),
                    createdDate = document.CreatedDate,
                    documentType = document.DocumentType,
                    status = document.Status,
                    userID = document.UserID,
                    userName = document.UserName,
                    documentName = document.DocumentName,
                    role=document.Role
                };
                string title = "New document has been uploaded ->" + response.documentName;
                string body = "User: " + response.userName + " created new document on the system!\nDocument name: " + response.documentName + "\nDocument Type: " + response.documentType;
               
                FirebaseNotificationSender.topic = response.role;
              await FirebaseNotificationSender.SendNotificationAsync(title, body);

                if (response.role != "Admin")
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
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<string>> GetDocumentById(int id)
        {
            var document = await _db.Documents.FindAsync(id) ?? throw new KeyNotFoundException("Document not found");

            var response = new DocumentResponse
            {
                ID = document.ID,
                content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content)),
                createdDate = document.CreatedDate,
                documentType = document.DocumentType,
                status = document.Status,
                userID = document.UserID,
                documentName = document.DocumentName,
                role = document.Role,
                userName = document.UserName,
            };
            return Ok(response);
        }

        
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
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
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<string>> DeleteDocument([FromRoute] int id)
        {
            if (id == 0)
            {
                throw new ArgumentException("Invalid ID for Document");
            }


            var document = await _db.Documents.FindAsync(id);
            if (document == null) 
                throw new KeyNotFoundException("Document not found");

            var response = new DocumentResponse()
            {
                ID = document.ID,
                content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content)),
                createdDate = document.CreatedDate,
                documentType = document.DocumentType,
                status = document.Status,
                userID = document.UserID,
                documentName = document.DocumentName,
                role = document.Role,
                userName = document.UserName,
            };

            _db.Documents.Remove(document);
            _db.SaveChanges();

            return Ok(response);
        }
    }
}



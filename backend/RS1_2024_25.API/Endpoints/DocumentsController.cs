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
using static RS1_2024_25.API.Data.Models.DTO.ProductDto;


namespace FIT_Api_Example.Endpoints
{
    [Route("api/[controller]")]
    [ApiController]
    public class DocumentController(ApplicationDbContext _db) : ControllerBase
    {
        [HttpGet]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<MyPagedList<DocumentResponse>>> GetDocuments([FromQuery]DocumentGetAllRequest request, CancellationToken cancellationToken)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest("Request is invalid, field validation failed!");
                }

                var query = _db.Documents.AsQueryable();

                var documents = query.Select(d => new DocumentResponse
                 {
                  ID = d.ID,
                  content = DocumentEncryption.EncryptContent(Convert.ToBase64String(d.Content), d.UserID),
                  createdDate = d.CreatedDate,
                  documentType = d.DocumentType,
                  status = d.Status,
                  userID = d.UserID,
                  documentName = d.DocumentName,
                  role = d.Role,
                  userName = d.UserName,
                });

                documents = request.Role != "Admin" ? documents.Where(d => d.role == request.Role) : documents;
                var response = await MyPagedList<DocumentResponse>.CreateAsync(documents,request,cancellationToken);

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<DocumentResponse>> PostDocument([FromBody]DocumentRequest request,CancellationToken cancellationToken)
        {
            try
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

                var duplicated = await _db.Documents.Where(doc => doc.DocumentName == request.DocumentName).ToArrayAsync(cancellationToken);
                if (duplicated.Length > 0)
                {
                    string errText = "";
                    foreach (var doc in duplicated)
                    {
                        errText += doc.DocumentName + "\n";
                    }
                    return BadRequest(errText);
                }

                var validExtensions = new[] { ".pdf", ".docx", ".jpg", ".jpeg", ".png", ".xlsx", ".doc",".xls" };
                if (validExtensions.Any(ext => document.DocumentName.EndsWith(ext, StringComparison.OrdinalIgnoreCase)))
                {
                    await _db.Documents.AddAsync(document,cancellationToken);
                    await _db.SaveChangesAsync(cancellationToken);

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
                        role = document.Role
                    };
                    string title = "New document has been uploaded ->" + response.documentName;
                    string body = "User: " + response.userName + " created new document on the system!\nDocument name: " + response.documentName + "\nDocument Type: " + response.documentType;

                    await FirebaseNotificationSender.SendNotificationAsync(document.Role,title, body);

                    if (response.role != "Admin")
                    {
                        await FirebaseNotificationSender.SendNotificationAsync("Admin",title, body);
                    }
                    return Ok(response);
                }
                else
                {
                    throw new ArgumentException("The file extension is not supported.");
                }
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<string>> GetDocumentById([FromRoute] int id,CancellationToken cancellationToken)
        {
            try
            {
                var document = await _db.Documents.FindAsync(id,cancellationToken) ?? throw new KeyNotFoundException("Document not found");

                var response = new DocumentResponse
                {
                    ID = document.ID,
                    content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content), document.UserID),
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
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<string>> PutDocument([FromRoute] int id ,[FromBody] DocumentRequest request,CancellationToken cancellationToken)
        {
            try 
            { 
                if(id==0) 
                {
                    throw new ArgumentException("Invalid ID for Document");
                }
                var document = await _db.Documents.FindAsync(id,cancellationToken) ?? throw new KeyNotFoundException("Document not found");

                document.Status = request.Status;
                document.UserID = request.UserID;   
                document.DocumentName = request.DocumentName;
                document.DocumentType = request.DocumentType;
                document.Status = request.Status;
                document.UserName=request.UserName;
                document.Role = request.Role;

                await _db.SaveChangesAsync(cancellationToken);

                string title = "Document has beeen modified ->" + document.DocumentName;
                string body = "User: " + document.UserName + " modified document on the system!\nDocument name: " + document.DocumentName + "\nDocument Type: " + document.DocumentType;
                await FirebaseNotificationSender.SendNotificationAsync(document.Role,title, body);

                if (document.Role != "Admin")
                {
                    await FirebaseNotificationSender.SendNotificationAsync("Admin",title, body);
                }

                var response = new DocumentResponse()
                {
                    ID = document.ID,
                    content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content),document.UserID),
                    createdDate = document.CreatedDate,
                    documentType = document.DocumentType,
                    status = document.Status,
                    userID = document.UserID,
                    userName = document.UserName,
                    documentName = document.DocumentName,
                    role = document.Role
                };

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

  
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Cooperator")]
        public async Task<ActionResult<string>> DeleteDocument([FromRoute] int id,CancellationToken cancellationToken)
        {
            try
            { 
                if (id == 0)
                {
                    throw new ArgumentException("Invalid ID for Document");
                }


                var document = await _db.Documents.FindAsync(id,cancellationToken);
                if (document == null) 
                    throw new KeyNotFoundException("Document not found");

                var response = new DocumentResponse()
                {
                    ID = document.ID,
                    content = DocumentEncryption.EncryptContent(Convert.ToBase64String(document.Content), document.UserID),
                    createdDate = document.CreatedDate,
                    documentType = document.DocumentType,
                    status = document.Status,
                    userID = document.UserID,
                    documentName = document.DocumentName,
                    role = document.Role,
                    userName = document.UserName,
                };

                _db.Documents.Remove(document);
                await _db.SaveChangesAsync(cancellationToken);

                return Ok(response);
            }
            catch (OperationCanceledException)
            {
                return StatusCode(499, "Request was cancelled by the client");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}



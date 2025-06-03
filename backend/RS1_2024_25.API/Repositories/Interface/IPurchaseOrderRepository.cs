using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;

namespace RS1_2024_25.API.Repositories.Interface
{
    public interface IPurchaseOrderRepository
    {
        Task<List<PurchaseOrderGetDto>> GetAllAsync();
        Task<PurchaseOrderGetDto?> GetByIdAsync(int id);
        Task<PurchaseOrderGetDto> CreateAsync(CreatePurchaseOrderDto dto);
        Task<bool> UpdateAsync(int id, CreatePurchaseOrderDto dto);
        Task<bool> DeleteAsync(int id);
        Task<bool> AcceptOrderAsync(int id);
        Task<bool> UpdateStatusAsync(int id, string newStatus);
        Task<bool> DeleteDetailAsync(int detailId);
    }
}

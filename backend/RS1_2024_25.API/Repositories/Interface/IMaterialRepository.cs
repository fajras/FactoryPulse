using RS1_2024_25.API.Data.Models.Domain;

namespace RS1_2024_25.API.Repositories.Interface
{
  
        public interface IMaterialRepository
        {
            IQueryable<Material> GetAllAsync();
            Task<Material> GetByIdAsync(int id);
            Task<Material> AddAsync(Material material);
            Task<Material> UpdateQuantityAsync(int id, decimal quantityAvailable);
            Task<bool> DeleteAsync(int id);
        Task<List<Material>> GetLowStockMaterialsAsync();
    }
    
}

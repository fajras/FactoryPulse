using Microsoft.EntityFrameworkCore;
using RS1_2024_25.API.Data;
using RS1_2024_25.API.Data.Models.Domain;
using RS1_2024_25.API.Data.Models.DTO;
using RS1_2024_25.API.Repositories.Interface;

public class PurchaseOrderRepository : IPurchaseOrderRepository
{
    private readonly ApplicationDbContext _context;

    public PurchaseOrderRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<PurchaseOrderGetDto>> GetAllAsync()
    {
        return await _context.PurchaseOrders
            .Include(po => po.OrderDetails)
            .Include(po => po.Supplier) 
            .Select(po => new PurchaseOrderGetDto
            {
                PurchaseOrderID = po.PurchaseOrderID,
                SupplierID = po.SupplierID,
                SupplierName = po.Supplier.SupplierName, 
                OrderDate = po.OrderDate,
                ExpectedDeliveryDate = po.ExpectedDeliveryDate,
                Status = po.Status,
                OrderDetails = po.OrderDetails.Select(d => new PurchaseOrderDetailDto
                {
                    MaterialName = d.MaterialName,
                    Quantity = d.Quantity,
                    UnitPrice = d.UnitPrice
                }).ToList()
            }).ToListAsync();
    }


    public async Task<PurchaseOrderGetDto?> GetByIdAsync(int id)
    {
        var po = await _context.PurchaseOrders
            .Include(x => x.OrderDetails)
            .Include(x => x.Supplier) 
            .FirstOrDefaultAsync(x => x.PurchaseOrderID == id);

        if (po == null) return null;

        return new PurchaseOrderGetDto
        {
            PurchaseOrderID = po.PurchaseOrderID,
            SupplierID = po.SupplierID,
            SupplierName = po.Supplier.SupplierName, 
            OrderDate = po.OrderDate,
            ExpectedDeliveryDate = po.ExpectedDeliveryDate,
            Status = po.Status,
            OrderDetails = po.OrderDetails.Select(d => new PurchaseOrderDetailDto
            {
                MaterialName = d.MaterialName,
                Quantity = d.Quantity,
                UnitPrice = d.UnitPrice
            }).ToList()
        };
    }


    public async Task<PurchaseOrderGetDto> CreateAsync(CreatePurchaseOrderDto dto)
    {
        var po = new PurchaseOrder
        {
            SupplierID = dto.SupplierID,
            OrderDate = dto.OrderDate,
            ExpectedDeliveryDate = dto.ExpectedDeliveryDate,
            Status = dto.Status,
            OrderDetails = dto.OrderDetails.Select(d => new PurchaseOrderDetails
            {
                MaterialName = d.MaterialName,
                Quantity = d.Quantity,
                UnitPrice = d.UnitPrice
            }).ToList()
        };

        _context.PurchaseOrders.Add(po);
        await _context.SaveChangesAsync();

        return await GetByIdAsync(po.PurchaseOrderID);
    }

    public async Task<bool> UpdateAsync(int id, CreatePurchaseOrderDto dto)
    {
        var existing = await _context.PurchaseOrders.Include(x => x.OrderDetails).FirstOrDefaultAsync(x => x.PurchaseOrderID == id);
        if (existing == null) return false;

        existing.SupplierID = dto.SupplierID;
        existing.OrderDate = dto.OrderDate;
        existing.ExpectedDeliveryDate = dto.ExpectedDeliveryDate;
        existing.Status = dto.Status;

        _context.PurchaseOrderDetails.RemoveRange(existing.OrderDetails);
        existing.OrderDetails = dto.OrderDetails.Select(d => new PurchaseOrderDetails
        {
            PurchaseOrderID = id,
            MaterialName = d.MaterialName,
            Quantity = d.Quantity,
            UnitPrice = d.UnitPrice
        }).ToList();

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var po = await _context.PurchaseOrders.Include(x => x.OrderDetails).FirstOrDefaultAsync(x => x.PurchaseOrderID == id);
        if (po == null) return false;

        _context.PurchaseOrderDetails.RemoveRange(po.OrderDetails);
        _context.PurchaseOrders.Remove(po);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteDetailAsync(int detailId)
    {
        var detail = await _context.PurchaseOrderDetails.FindAsync(detailId);
        if (detail == null) return false;

        _context.PurchaseOrderDetails.Remove(detail);
        await _context.SaveChangesAsync();
        return true;
    }
    public async Task<bool> AcceptOrderAsync(int id)
    {
        var order = await _context.PurchaseOrders.FindAsync(id);
        if (order == null) return false;

        order.Status = "accepted";
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<SupplierNameDto?> GetByUserIdAsync(string userId)
    {
        if (!int.TryParse(userId, out int userIdInt))
            return null;

        var supplier = await _context.Suppliers
            .FirstOrDefaultAsync(s => s.UserID == userIdInt);

        if (supplier == null) return null;

        return new SupplierNameDto
        {
            SupplierID = supplier.SupplierID,
            SupplierName = supplier.SupplierName
        };
    }

    public async Task<bool> UpdateStatusAsync(int id, string newStatus)
    {
        var order = await _context.PurchaseOrders.FindAsync(id);
        if (order == null)
            return false;

        if (order.Status == "declined" || order.Status == "done")
            return false;

        if (order.Status == "created" && newStatus != "approved" && newStatus != "declined")
            return false;

        if (order.Status == "approved" && newStatus != "done")
            return false;

        order.Status = newStatus;
        await _context.SaveChangesAsync();
        return true;
    }

}

namespace RS1_2024_25.API.Data.Models.DTO
{
    public class WorkerDto
    {
        public int WorkerID { get; set; }
        public int UserID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public bool Status { get; set; }
        public int LocationID { get; set; }
        public string Position { get; set; }
    }

    public class EditWorkerDto
    {
        public string Position { get; set; }

        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }

    }


    public class GetAllWorkersDto
    {
        public int WorkerID { get; set; }
        public int UserID { get; set; }
        public string Position { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
    }
}

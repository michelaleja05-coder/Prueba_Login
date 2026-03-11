using Microsoft.EntityFrameworkCore;
using PortalUsuariosApi.Models;

namespace PortalUsuariosApi.Context
{
    public class AppDbContext:DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options): base(options) { 
        
        }

        public DbSet<Usuarios> usuarios { get; set; }
    }
}

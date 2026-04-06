using DietTracker.API.Models;
using Microsoft.EntityFrameworkCore;

namespace DietTracker.API.Data
{
    public class DietContext : DbContext
    {
        public DietContext(DbContextOptions<DietContext> options) : base(options) { }

        public DbSet<DailyLog> DailyLogs { get; set; }
        public DbSet<MealEntry> MealEntries { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                optionsBuilder.UseSqlite("Data Source=LocalDiet.db");
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<DailyLog>()
                .HasIndex(d => d.LogDate)
                .IsUnique();

            modelBuilder.Entity<DailyLog>()
                .HasMany(d => d.MealEntries)
                .WithOne(m => m.DailyLog)
                .HasForeignKey(m => m.DailyLogId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}

using DietTracker.API.Data;
using DietTracker.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DietTracker.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DietController : ControllerBase
    {
        private readonly DietContext _context;

        public DietController(DietContext context)
        {
            _context = context;
        }

        [HttpGet("today")]
        public async Task<IActionResult> GetTodayLog()
        {
            var targetDate = DateTime.Today;
            var log = await _context.DailyLogs
                .Include(d => d.MealEntries)
                .FirstOrDefaultAsync(d => d.LogDate.Date == targetDate);

            // 若今日無紀錄則自動建立並回傳
            if (log == null)
            {
                log = new DailyLog
                {
                    LogDate = targetDate,
                    TargetCalories = 2000 // 預設目標熱量
                };
                _context.DailyLogs.Add(log);
                await _context.SaveChangesAsync();
            }

            return Ok(log);
        }

        [HttpPost("entry")]
        public async Task<IActionResult> AddMealEntry([FromBody] MealEntry entry)
        {
            var targetDate = entry.Timestamp.Date;
            var log = await _context.DailyLogs.FirstOrDefaultAsync(d => d.LogDate.Date == targetDate);

            if (log == null)
            {
                log = new DailyLog
                {
                    LogDate = targetDate,
                    TargetCalories = 2000
                };
                _context.DailyLogs.Add(log);
                await _context.SaveChangesAsync();
            }

            entry.DailyLogId = log.Id;
            _context.MealEntries.Add(entry);
            await _context.SaveChangesAsync();

            return Ok(entry);
        }

        [HttpPut("entry/{id}")]
        public async Task<IActionResult> UpdateMealEntry(int id, [FromBody] MealEntry entry)
        {
            var existing = await _context.MealEntries.FindAsync(id);
            if (existing == null) return NotFound();

            existing.FoodName = entry.FoodName;
            existing.Calories = entry.Calories;
            existing.Protein = entry.Protein;
            existing.Carbs = entry.Carbs;
            existing.Fat = entry.Fat;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpGet("all")]
        public async Task<IActionResult> GetAllLogs()
        {
            var logs = await _context.DailyLogs
                .Include(d => d.MealEntries)
                .OrderByDescending(d => d.LogDate)
                .ToListAsync();

            return Ok(logs);
        }
    }
}

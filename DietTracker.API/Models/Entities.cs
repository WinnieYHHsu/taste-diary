using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace DietTracker.API.Models
{
    public enum MealType
    {
        Breakfast,
        Lunch,
        Dinner,
        Snack,
        MidnightSnack
    }

    public class DailyLog
    {
        public int Id { get; set; }
        public DateTime LogDate { get; set; }
        public int TargetCalories { get; set; }
        
        public ICollection<MealEntry> MealEntries { get; set; } = new List<MealEntry>();
    }

    public class MealEntry
    {
        public int Id { get; set; }
        public int DailyLogId { get; set; }
        public MealType MealType { get; set; }
        public string FoodName { get; set; } = string.Empty;
        public float Calories { get; set; }
        public float Protein { get; set; }
        public float Carbs { get; set; }
        public float Fat { get; set; }
        public DateTime Timestamp { get; set; }
        
        [JsonIgnore]
        public DailyLog? DailyLog { get; set; }
    }
}

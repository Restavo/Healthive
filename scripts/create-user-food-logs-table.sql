-- Create user_food_logs table untuk tracking makanan harian
CREATE TABLE IF NOT EXISTS user_food_logs (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  food_name VARCHAR(255) NOT NULL,
  portion_grams DECIMAL(8,2) NOT NULL,
  calories DECIMAL(10,2) NOT NULL,
  protein DECIMAL(8,2),
  carbs DECIMAL(8,2),
  fat DECIMAL(8,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT food_log_date_check CHECK (date <= CURRENT_DATE)
);

-- Create foods table if not exists
CREATE TABLE IF NOT EXISTS foods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  calories_per_gram DECIMAL(10, 2) NOT NULL,
  protein_per_gram DECIMAL(10, 2) NOT NULL,
  carbs_per_gram DECIMAL(10, 2) NOT NULL,
  fat_per_gram DECIMAL(10, 2) NOT NULL,
  standard_portion INT DEFAULT 100,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert food data (per 100g)
INSERT INTO foods (name, category, calories_per_gram, protein_per_gram, carbs_per_gram, fat_per_gram, description) VALUES
-- Protein
('Ayam Dada', 'protein', 1.65, 0.31, 0, 0.036, 'Tinggi protein, rendah lemak'),
('Ikan Salmon', 'protein', 2.08, 0.20, 0, 0.13, 'Kaya omega-3'),
('Telur Ayam', 'protein', 1.55, 0.13, 0.011, 0.11, 'Protein lengkap'),
('Tempe', 'protein', 1.93, 0.20, 0.09, 0.08, 'Sumber protein nabati'),
('Tahu', 'protein', 0.76, 0.08, 0.019, 0.048, 'Protein nabati rendah kalori'),
('Ikan Tuna', 'protein', 1.32, 0.28, 0, 0.013, 'Tinggi protein, sangat rendah lemak'),
-- Carbs
('Nasi Putih', 'carbs', 1.30, 0.027, 0.28, 0.003, 'Karbohidrat utama'),
('Nasi Merah', 'carbs', 1.11, 0.026, 0.23, 0.009, 'Lebih tinggi serat'),
('Kentang', 'carbs', 0.77, 0.02, 0.17, 0.001, 'Karbohidrat kompleks'),
('Ubi Jalar', 'carbs', 0.86, 0.016, 0.20, 0.001, 'Kaya vitamin A'),
('Roti Gandum', 'carbs', 2.47, 0.13, 0.41, 0.034, 'Tinggi serat'),
('Oatmeal', 'carbs', 3.89, 0.17, 0.66, 0.07, 'Karbohidrat sehat'),
('Pasta Gandum', 'carbs', 1.57, 0.058, 0.30, 0.009, 'Karbohidrat kompleks'),
-- Vegetables
('Brokoli', 'vegetables', 0.34, 0.028, 0.07, 0.004, 'Kaya vitamin C'),
('Bayam', 'vegetables', 0.23, 0.029, 0.036, 0.004, 'Tinggi zat besi'),
('Wortel', 'vegetables', 0.41, 0.009, 0.10, 0.002, 'Kaya beta-karoten'),
('Tomat', 'vegetables', 0.18, 0.009, 0.039, 0.002, 'Kaya likopen'),
('Paprika', 'vegetables', 0.31, 0.01, 0.06, 0.003, 'Kaya vitamin C'),
-- Fruits
('Pisang', 'fruits', 0.89, 0.011, 0.23, 0.003, 'Energi cepat'),
('Apel', 'fruits', 0.52, 0.003, 0.14, 0.002, 'Tinggi serat'),
('Alpukat', 'fruits', 1.60, 0.02, 0.09, 0.15, 'Lemak sehat'),
('Jeruk', 'fruits', 0.47, 0.009, 0.12, 0.001, 'Kaya vitamin C'),
('Mangga', 'fruits', 0.60, 0.008, 0.15, 0.004, 'Kaya vitamin A'),
-- Fats
('Kacang Almond', 'fats', 5.79, 0.21, 0.22, 0.50, 'Lemak sehat'),
('Kacang Mete', 'fats', 5.53, 0.18, 0.30, 0.44, 'Kaya magnesium'),
('Minyak Zaitun', 'fats', 8.84, 0, 0, 1.00, 'Lemak tak jenuh'),
-- Dairy
('Susu', 'dairy', 0.42, 0.034, 0.05, 0.01, 'Kaya kalsium'),
('Yogurt Greek', 'dairy', 0.59, 0.10, 0.036, 0.004, 'Tinggi protein'),
('Keju Cottage', 'dairy', 0.98, 0.11, 0.034, 0.043, 'Protein tinggi');

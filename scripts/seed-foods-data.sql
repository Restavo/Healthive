-- Insert data makanan lengkap ke tabel foods
INSERT INTO foods (name, category, calories_per_gram, protein_per_gram, carbs_per_gram, fat_per_gram, description) VALUES
-- Protein Sources
('Ayam Dada', 'Protein', 1.65, 0.31, 0, 0.04, 'Daging ayam tanpa kulit'),
('Ikan Salmon', 'Protein', 2.08, 0.25, 0, 0.13, 'Ikan berlemak tinggi omega-3'),
('Telur Ayam', 'Protein', 1.55, 0.13, 0.11, 0.11, 'Sumber protein lengkap'),
('Daging Sapi Tanpa Lemak', 'Protein', 1.80, 0.26, 0, 0.08, 'Daging merah berkualitas tinggi'),
('Tahu', 'Protein', 0.76, 0.08, 0.02, 0.05, 'Protein nabati dari kacang kedelai'),
('Tempe', 'Protein', 1.92, 0.19, 0.08, 0.11, 'Produk olahan kacang kedelai'),
('Yogurt Yunani', 'Protein', 0.59, 0.1, 0.035, 0.01, 'Yogurt tinggi protein'),
('Susu Rendah Lemak', 'Protein', 0.61, 0.033, 0.047, 0.015, 'Susu sapi 1% lemak'),
('Dada Ayam Panggang', 'Protein', 1.65, 0.31, 0, 0.04, 'Ayam yang sudah dimasak'),
('Kacang Almon', 'Protein', 5.79, 0.21, 0.22, 0.50, 'Kacang berprotein tinggi'),

-- Carbohydrates
('Nasi Putih', 'Karbo', 1.30, 0.027, 0.28, 0.003, 'Nasi putih standar'),
('Nasi Merah', 'Karbo', 1.11, 0.026, 0.23, 0.009, 'Nasi dengan serat lebih tinggi'),
('Roti Gandum', 'Karbo', 2.65, 0.09, 0.49, 0.04, 'Roti dari gandum utuh'),
('Oat', 'Karbo', 3.89, 0.17, 0.66, 0.07, 'Sereal gandum yang kaya serat'),
('Kentang Rebus', 'Karbo', 0.77, 0.018, 0.17, 0.001, 'Umbi-umbian bergizi'),
('Ubi Jalar', 'Karbo', 0.86, 0.016, 0.20, 0.003, 'Umbi kaya serat dan antioksidan'),
('Pasta Gandum', 'Karbo', 3.71, 0.13, 0.75, 0.011, 'Pasta dari biji-bijian'),
('Roti Putih', 'Karbo', 2.65, 0.09, 0.49, 0.04, 'Roti komersial standar'),
('Beras Merah Kering', 'Karbo', 3.62, 0.08, 0.77, 0.027, 'Beras merah kering'),
('Jagung Rebus', 'Karbo', 0.86, 0.034, 0.19, 0.011, 'Jagung yang dimasak'),

-- Vegetables
('Brokoli', 'Sayuran', 0.34, 0.029, 0.07, 0.004, 'Sayuran hijau kaya vitamin'),
('Wortel', 'Sayuran', 0.41, 0.009, 0.10, 0.002, 'Sayuran kaya beta-carotene'),
('Bayam', 'Sayuran', 0.23, 0.029, 0.039, 0.004, 'Daun hijau kaya zat besi'),
('Tomat', 'Sayuran', 0.18, 0.009, 0.039, 0.002, 'Buah sayuran kaya likopen'),
('Paprika Merah', 'Sayuran', 0.31, 0.01, 0.069, 0.003, 'Sayuran manis kaya vitamin C'),
('Bawang Putih', 'Sayuran', 1.49, 0.065, 0.33, 0.005, 'Rempah-rempah dengan manfaat kesehatan'),
('Bawang Bombay', 'Sayuran', 0.40, 0.013, 0.089, 0.001, 'Sayuran dasar masakan'),
('Mentimun', 'Sayuran', 0.16, 0.007, 0.036, 0.001, 'Sayuran rendah kalori'),
('Kale', 'Sayuran', 0.49, 0.043, 0.089, 0.009, 'Sayuran super kaya nutrisi'),
('Kubis Ungu', 'Sayuran', 0.31, 0.019, 0.069, 0.003, 'Sayuran kaya antosianin'),

-- Fruits
('Pisang', 'Buah', 0.89, 0.011, 0.23, 0.003, 'Buah kaya potassium'),
('Apel', 'Buah', 0.52, 0.003, 0.14, 0.002, 'Buah dengan serat tinggi'),
('Jeruk', 'Buah', 0.47, 0.009, 0.12, 0.003, 'Buah kaya vitamin C'),
('Stroberi', 'Buah', 0.32, 0.007, 0.076, 0.003, 'Buah kaya antioksidan'),
('Blueberry', 'Buah', 0.57, 0.007, 0.14, 0.003, 'Superfood kaya antosianin'),
('Mangga', 'Buah', 0.60, 0.008, 0.15, 0.004, 'Buah tropis manis'),
('Papaya', 'Buah', 0.43, 0.006, 0.11, 0.003, 'Buah kaya enzim pencernaan'),
('Kiwi', 'Buah', 0.61, 0.010, 0.15, 0.005, 'Buah kaya vitamin C dan serat'),
('Anggur', 'Buah', 0.67, 0.007, 0.17, 0.002, 'Buah kaya resveratrol'),
('Nanas', 'Buah', 0.50, 0.005, 0.13, 0.001, 'Buah tropis kaya bromelain'),

-- Healthy Fats
('Minyak Zaitun', 'Lemak', 8.84, 0, 0, 1, 'Minyak nabati untuk masakan'),
('Kacang Tanah', 'Lemak', 5.67, 0.26, 0.20, 0.50, 'Kacang berlemak sehat'),
('Alpukat', 'Lemak', 1.60, 0.025, 0.087, 0.15, 'Buah kaya lemak sehat'),
('Kelapa', 'Lemak', 3.54, 0.035, 0.097, 0.35, 'Kelapa dengan MCT'),
('Biji Bunga Matahari', 'Lemak', 5.84, 0.20, 0.20, 0.51, 'Biji kaya vitamin E'),
('Chia', 'Lemak', 4.86, 0.17, 0.42, 0.31, 'Biji super dengan omega-3'),
('Flax', 'Lemak', 5.34, 0.20, 0.29, 0.41, 'Biji linen kaya lignan'),
('Kacang Panjang', 'Lemak', 3.99, 0.24, 0.17, 0.14, 'Kacang dengan lemak sehat'),
('Tahini', 'Lemak', 5.95, 0.20, 0.20, 0.53, 'Pasta wijen bernutrisi'),
('Biji Labu', 'Lemak', 4.46, 0.19, 0.15, 0.45, 'Biji kaya mineral');

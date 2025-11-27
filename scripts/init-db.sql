-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  description TEXT,
  isbn VARCHAR(20) UNIQUE,
  category VARCHAR(100),
  publisher VARCHAR(255),
  year_published INT,
  total_copies INT DEFAULT 1,
  available_copies INT DEFAULT 1,
  cover_image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create borrowings table
CREATE TABLE IF NOT EXISTS borrowings (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id INT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  borrower_name VARCHAR(255) NOT NULL,
  borrower_email VARCHAR(255) NOT NULL,
  borrower_phone VARCHAR(20),
  borrow_date DATE NOT NULL,
  due_date DATE NOT NULL,
  return_date DATE,
  status VARCHAR(50) DEFAULT 'borrowed',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_borrowings_user_id ON borrowings(user_id);
CREATE INDEX IF NOT EXISTS idx_borrowings_book_id ON borrowings(book_id);
CREATE INDEX IF NOT EXISTS idx_borrowings_status ON borrowings(status);
CREATE INDEX IF NOT EXISTS idx_books_category ON books(category);

-- Insert default admin user (password: syauza hashed)
INSERT INTO users (email, password_hash, role) VALUES 
  ('admin@libaz.com', '$2a$10$nOUIs5kJ7naTuTFkWK1Be.7G6Pfu9Z5ezQvzghAkqGT8PZምማ6o6', 'admin')
ON CONFLICT DO NOTHING;

-- Insert sample books
INSERT INTO books (title, author, description, isbn, category, publisher, year_published, total_copies, available_copies, cover_image_url) VALUES
  ('The Silent Patient', 'Alex Michaelides', 'Psychological thriller about a woman who stops speaking after committing murder', '9781250301697', 'Thriller', 'Celadon Books', 2019, 3, 3, '/placeholder.svg?height=300&width=200'),
  ('Educated', 'Tara Westover', 'A memoir about a woman who leaves her survivalist family and gets educated', '9780399590504', 'Memoir', 'Random House', 2018, 2, 2, '/placeholder.svg?height=300&width=200'),
  ('The Midnight Library', 'Matt Haig', 'A novel about infinite possibilities and second chances', '9780525555023', 'Fiction', 'Viking', 2020, 3, 3, '/placeholder.svg?height=300&width=200'),
  ('Atomic Habits', 'James Clear', 'How tiny changes can lead to remarkable results', '9780735211292', 'Self-Help', 'Avery', 2018, 2, 2, '/placeholder.svg?height=300&width=200'),
  ('The Song of Achilles', 'Madeline Miller', 'A retelling of the Iliad from a new perspective', '9780062060625', 'Fiction', 'Ecco', 2011, 2, 2, '/placeholder.svg?height=300&width=200');

-- The password for admin@libaz.com is "syauza" when hashed with bcrypt

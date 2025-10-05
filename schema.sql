CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  roll_no VARCHAR(50) UNIQUE,
  dob DATE,
  email VARCHAR(150),
  phone VARCHAR(20),
  marks_math INT,
  marks_science INT,
  marks_english INT,
  total INT GENERATED ALWAYS AS (marks_math + marks_science + marks_english) VIRTUAL,
  grade VARCHAR(3),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

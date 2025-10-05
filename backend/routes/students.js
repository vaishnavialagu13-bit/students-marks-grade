const express = require('express');
const router = express.Router();
const pool = require('../db');

function calcGrade(total) {
  const perc = (total / 300) * 100;
  if (perc >= 90) return 'A+';
  if (perc >= 80) return 'A';
  if (perc >= 70) return 'B+';
  if (perc >= 60) return 'B';
  if (perc >= 50) return 'C';
  return 'F';
}

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const {name, roll_no, marks_math=0, marks_science=0, marks_english=0} = req.body;
  const total = marks_math + marks_science + marks_english;
  const grade = calcGrade(total);
  await pool.query(
    'INSERT INTO students (name, roll_no, marks_math, marks_science, marks_english, grade) VALUES (?,?,?,?,?,?)',
    [name, roll_no, marks_math, marks_science, marks_english, grade]
  );
  res.json({message:"Student added"});
});

router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const {name, roll_no, marks_math=0, marks_science=0, marks_english=0} = req.body;
  const total = marks_math + marks_science + marks_english;
  const grade = calcGrade(total);
  await pool.query(
    'UPDATE students SET name=?, roll_no=?, marks_math=?, marks_science=?, marks_english=?, grade=? WHERE id=?',
    [name, roll_no, marks_math, marks_science, marks_english, grade, id]
  );
  res.json({message:"Student updated"});
});

router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  await pool.query('DELETE FROM students WHERE id=?', [id]);
  res.json({message:"Student deleted"});
});

module.exports = router;

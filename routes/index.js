var express = require('express');
var router = express.Router();
const pool = require('../lib/db');

router.get('/', async function(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.render('index', { tasks: rows });
  } catch (err) {
    next(err);
  }
});

router.post('/add', async function(req, res, next) {
  const task = req.body.task;
  try {
    await pool.query('INSERT INTO tasks (task) VALUES (?)', [task]);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

router.post('/delete/:id', async function(req, res, next) {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

module.exports = router;

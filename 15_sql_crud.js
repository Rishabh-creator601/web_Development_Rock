import mysql from 'mysql2/promise';

async function run() {
  // 1. Connect to MySQL
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password', // replace with your MySQL password
    database: 'mydb',
    port: 3306
  });

  try {
    // CREATE: Insert a new row
    const [created] = await connection.execute(
      'INSERT INTO users (name, age) VALUES (?, ?)',
      ['Rishabh', 19]
    );
    console.log('Created ID:', created.insertId);

    // READ: Fetch all rows
    const [rows] = await connection.execute('SELECT * FROM users');
    console.log('Read:', rows);

    // UPDATE: Update a row by ID
    const [updated] = await connection.execute(
      'UPDATE users SET age = ? WHERE id = ?',
      [20, created.insertId]
    );
    console.log('Updated rows:', updated.affectedRows);

    // DELETE: Delete a row by ID
    const [deleted] = await connection.execute(
      'DELETE FROM users WHERE id = ?',
      [created.insertId]
    );
    console.log('Deleted rows:', deleted.affectedRows);
  } finally {
    await connection.end();
  }
}

run().catch(console.error);

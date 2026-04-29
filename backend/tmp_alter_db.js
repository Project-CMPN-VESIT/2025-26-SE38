const mysql = require('mysql2/promise');
require('dotenv').config();

async function alterDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'swachhsetu',
      port: process.env.DB_PORT || 3307,
    });

    console.log("Adding status column to drives...");
    try {
      await connection.query(`ALTER TABLE drives ADD COLUMN status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending';`);
      console.log("Column 'status' added successfully to drives.");
    } catch (e) {
      console.log("Column already exists or error: " + e.message);
    }
    
    console.log("Modifying registrations table...");
    try {
      await connection.query(`ALTER TABLE registrations MODIFY full_name VARCHAR(255) NULL;`);
      console.log("Modifications to registrations applied.");
    } catch (e) {
      console.log("Error modifying registrations: " + e.message);
    }

    process.exit(0);
  } catch (error) {
    console.error("Error connecting to database:", error);
    process.exit(1);
  }
}

alterDB();

const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3307,
    });

    const dbName = process.env.DB_NAME || 'swachhsetu';
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database '${dbName}' created or already exists.`);
    
    await connection.query(`USE \`${dbName}\`;`);

    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        role ENUM('individual', 'ngo', 'organization', 'admin') DEFAULT 'individual',
        full_name VARCHAR(255),
        organization_name VARCHAR(255),
        contact_person_name VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone_number VARCHAR(50),
        unique_id VARCHAR(100),
        address TEXT,
        website VARCHAR(255),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);
    console.log("Table 'users' initialized.");

    // Create drives table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS drives (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        type_of_location VARCHAR(100),
        city VARCHAR(100),
        exact_address TEXT,
        location TEXT,
        date DATE,
        start_time TIME,
        end_time TIME,
        expected_volunteers INT,
        current_volunteers INT DEFAULT 0,
        materials JSON,
        permission_status VARCHAR(50),
        waste_disposal_plan TEXT,
        description TEXT,
        special_instructions TEXT,
        image VARCHAR(255),
        status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
        ngo_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (ngo_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB;
    `);
    console.log("Table 'drives' initialized.");

    // Create registrations table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS registrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        drive_id INT,
        user_id INT NULL,
        full_name VARCHAR(255) NOT NULL,
        age INT,
        contact_number VARCHAR(50),
        email VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (drive_id) REFERENCES drives(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB;
    `);
    console.log("Table 'registrations' initialized.");

    console.log("Database schema initialized successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Error initializing database schema:", error);
    process.exit(1);
  }
}

initializeDB();

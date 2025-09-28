const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function createTestUser() {
  console.log('🔑 Створення тестового користувача...');

  try {
    // Хешуємо пароль
    const password = 'password123';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Створюємо користувача
    await pool.query(`
      INSERT INTO users (
        username, email, password_hash, 
        first_name, last_name,
        is_premium, is_admin, is_active, email_verified
      ) VALUES (
        'testuser', 'test@example.com', $1,
        'Test', 'User',
        true, false, true, true
      )
      ON CONFLICT (email) DO UPDATE SET
        password_hash = $1,
        is_active = true,
        email_verified = true
    `, [hashedPassword]);

    console.log('✅ Тестовий користувач створений!');
    console.log('   Email: test@example.com');
    console.log('   Пароль: password123');
    
  } catch (error) {
    console.error('Помилка:', error.message);
  } finally {
    await pool.end();
  }
}

createTestUser();
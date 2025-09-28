const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function resetAndSetup() {
  console.log('🚀 Повне перестворення бази даних...');
  
  if (!process.env.DATABASE_URL) {
    console.log('❌ DATABASE_URL не знайдено в .env файлі');
    return;
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    // Тест підключення
    console.log('🔍 Тестування підключення...');
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Підключення успішне:', result.rows[0].now);

    // Очищуємо базу даних
    console.log('🧹 Очищення бази даних...');
    await pool.query(`
      DROP SCHEMA public CASCADE;
      CREATE SCHEMA public;
      GRANT ALL ON SCHEMA public TO neondb_owner;
      GRANT ALL ON SCHEMA public TO public;
    `);
    console.log('✅ База даних очищена');

    // Читаємо схему
    console.log('📖 Читання схеми...');
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schemaSQL = fs.readFileSync(schemaPath, 'utf-8');

    // Створюємо таблиці
    console.log('🏗️ Створення таблиць...');
    await pool.query(schemaSQL);
    console.log('✅ Таблиці створені');

    // Читаємо дані
    console.log('📖 Читання тестових даних...');
    const seedPath = path.join(__dirname, '../database/seed.sql');
    const seedSQL = fs.readFileSync(seedPath, 'utf-8');

    // Вставляємо дані
    console.log('🌱 Додавання тестових даних...');
    await pool.query(seedSQL);
    console.log('✅ Тестові дані додані');

    // Перевіряємо результат
    const counts = await Promise.all([
      pool.query('SELECT COUNT(*) FROM anime'),
      pool.query('SELECT COUNT(*) FROM episodes'),
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query('SELECT COUNT(*) FROM genres')
    ]);

    console.log('\n📊 Результат:');
    console.log(`   Аніме: ${counts[0].rows[0].count}`);
    console.log(`   Епізоди: ${counts[1].rows[0].count}`);
    console.log(`   Користувачі: ${counts[2].rows[0].count}`);
    console.log(`   Жанри: ${counts[3].rows[0].count}`);

    console.log('\n🎉 База даних готова!');
    console.log('\n👤 Тестові користувачі (пароль: password123):');
    console.log('   admin@anime-site.com - Адміністратор');
    console.log('   viewer1@test.com - Звичайний користувач');
    console.log('   viewer2@test.com - Звичайний користувач');
    console.log('   premium@test.com - Преміум користувач');

    console.log('\n🚀 Тепер можеш запустити сервер:');
    console.log('   npm run dev');

  } catch (error) {
    console.error('❌ Помилка:', error.message);
  } finally {
    await pool.end();
  }
}

resetAndSetup();
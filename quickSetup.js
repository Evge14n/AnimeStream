const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function quickSetup() {
  console.log('🚀 Швидке налаштування бази даних...');
  
  if (!process.env.DATABASE_URL) {
    console.log('❌ DATABASE_URL не знайдено в .env файлі');
    console.log('💡 Додай connection string з Neon в файл .env');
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

    // Читаємо схему - виправлений шлях
    console.log('📖 Читання схеми...');
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    console.log('Шукаємо схему в:', schemaPath);
    
    if (!fs.existsSync(schemaPath)) {
      console.log('❌ Файл schema.sql не знайдено в:', schemaPath);
      console.log('💡 Перевір чи існує файл database/schema.sql');
      return;
    }
    
    const schemaSQL = fs.readFileSync(schemaPath, 'utf-8');

    // Створюємо таблиці
    console.log('🏗️ Створення таблиць...');
    await pool.query(schemaSQL);
    console.log('✅ Таблиці створені');

    // Читаємо дані - виправлений шлях
    console.log('📖 Читання тестових даних...');
    const seedPath = path.join(__dirname, '../database/seed.sql');
    console.log('Шукаємо дані в:', seedPath);
    
    if (!fs.existsSync(seedPath)) {
      console.log('❌ Файл seed.sql не знайдено в:', seedPath);
      console.log('💡 Перевір чи існує файл database/seed.sql');
      return;
    }
    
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

  } catch (error) {
    console.error('❌ Помилка:', error.message);
    
    if (error.message.includes('does not exist')) {
      console.log('💡 База даних не знайдена. Перевір connection string в .env');
    }
    if (error.message.includes('authentication')) {
      console.log('💡 Помилка авторизації. Перевір логін/пароль в connection string');
    }
  } finally {
    await pool.end();
  }
}

quickSetup();
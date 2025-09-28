const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function runMigrations() {
  console.log('🔄 Запуск міграцій...');

  try {
    // Читаємо файл міграції
    const migrationPath = path.join(__dirname, 'migrations', '002_video_system.sql');
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8');

    // Виконуємо міграцію
    await pool.query(migrationSQL);
    console.log('✅ Міграція виконана успішно!');

    // Додаємо тестові дані для відео
    console.log('📹 Додаємо тестові відео...');
    
    // Отримуємо ID серверів та озвучок
    const servers = await pool.query('SELECT id FROM video_servers LIMIT 3');
    const voices = await pool.query('SELECT id, language FROM voice_studios');
    const episodes = await pool.query('SELECT id FROM episodes LIMIT 10');

    // Додаємо відео для кожного епізоду
    for (const episode of episodes.rows) {
      for (const server of servers.rows) {
        for (const voice of voices.rows) {
          await pool.query(`
            INSERT INTO episode_videos (
              episode_id, server_id, voice_studio_id,
              quality, video_url, language, is_primary
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)
            ON CONFLICT DO NOTHING
          `, [
            episode.id,
            server.id,
            voice.id,
            '1080p',
            'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            voice.language,
            voice.language === 'uk'
          ]);
        }
      }
    }

    // Додаємо Shorts
    console.log('📱 Додаємо Shorts...');
    const animeList = await pool.query('SELECT id, title FROM anime LIMIT 5');
    
    for (const anime of animeList.rows) {
      for (let i = 1; i <= 3; i++) {
        await pool.query(`
          INSERT INTO anime_shorts (
            anime_id, title, video_url, thumbnail_url,
            duration, views, likes
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT DO NOTHING
        `, [
          anime.id,
          `${anime.title} - Moment ${i}`,
          'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
          'https://via.placeholder.com/400x700',
          30 + Math.floor(Math.random() * 30),
          Math.floor(Math.random() * 100000),
          Math.floor(Math.random() * 10000)
        ]);
      }
    }

    console.log('✅ Всі дані додані успішно!');
    
  } catch (error) {
    console.error('❌ Помилка міграції:', error);
  } finally {
    await pool.end();
  }
}

runMigrations();
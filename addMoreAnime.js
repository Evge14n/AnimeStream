const { Pool } = require('pg');
require('dotenv').config();

async function addMoreAnime() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  console.log('📺 Додавання більше аніме...');

  try {
    // Перевіряємо чи існують аніме
    const checkAnime = await pool.query(`
      SELECT title FROM anime WHERE title IN ('Shingeki no Kyojin', 'Kimetsu no Yaiba', 'One Piece')
    `);
    
    if (checkAnime.rows.length > 0) {
      console.log('ℹ️ Аніме вже існують в базі даних:');
      checkAnime.rows.forEach(anime => console.log(`   - ${anime.title}`));
      return;
    }

    // Додаємо Attack on Titan
    await pool.query(`
    WITH anime_insert AS (
      INSERT INTO anime (
        title, title_english, title_japanese,
        synopsis, description,
        type, status, source,
        start_date, total_episodes, episode_duration,
        rating_internal, age_rating,
        is_published, is_featured
      ) VALUES (
        'Shingeki no Kyojin',
        'Attack on Titan',
        '進撃の巨人',
        'Humanity fights for survival against giant humanoid Titans.',
        'Set in a world where humanity lives inside cities surrounded by enormous walls due to the Titans, gigantic humanoid beings who devour humans seemingly without reason. The story follows Eren Yeager, who vows to exterminate the Titans after a Titan brings about the destruction of his hometown.',
        'TV', 'Completed', 'Manga',
        DATE '2013-04-07', 25, 24,
        9.0, 'R',
        true, true
      ) RETURNING id
    )
    INSERT INTO episodes (anime_id, episode_number, title, synopsis, duration, air_date, is_published, views)
    SELECT id, 1, 'To You, in 2000 Years', 'Eren Yeager lives in Shiganshina District with his parents.', 1440, DATE '2013-04-07', true, 25000 FROM anime_insert
    UNION ALL
    SELECT id, 2, 'That Day', 'The Colossal Titan appears and breaks through Wall Maria.', 1440, DATE '2013-04-14', true, 23000 FROM anime_insert
    UNION ALL  
    SELECT id, 3, 'A Dim Light Amid Despair', 'Eren begins his training as a soldier.', 1440, DATE '2013-04-21', true, 22000 FROM anime_insert
    `);

    // Додаємо Demon Slayer
    await pool.query(`
    WITH anime_insert AS (
      INSERT INTO anime (
        title, title_english, title_japanese,
        synopsis, description,
        type, status, source,
        start_date, total_episodes, episode_duration,
        rating_internal, age_rating,
        is_published, is_featured
      ) VALUES (
        'Kimetsu no Yaiba',
        'Demon Slayer',
        '鬼滅の刃',
        'A young boy becomes a demon slayer to cure his sister.',
        'Tanjiro Kamado, a kind-hearted and intelligent boy who lives with his family, making money by selling charcoal. Everything changes when his family is attacked and slaughtered by demons. Tanjiro and his sister Nezuko are the sole survivors, but she has been transformed into a demon.',
        'TV', 'Completed', 'Manga',
        DATE '2019-04-06', 26, 23,
        8.7, 'PG-13',
        true, true
      ) RETURNING id
    )
    INSERT INTO episodes (anime_id, episode_number, title, synopsis, duration, air_date, is_published, views)
    SELECT id, 1, 'Cruelty', 'Tanjiro finds his family slaughtered by demons.', 1380, DATE '2019-04-06', true, 30000 FROM anime_insert
    UNION ALL
    SELECT id, 2, 'Trainer Sakonji Urokodaki', 'Tanjiro meets his trainer in the mountains.', 1380, DATE '2019-04-13', true, 28000 FROM anime_insert
    `);

    // Додаємо One Piece
    await pool.query(`
    WITH anime_insert AS (
      INSERT INTO anime (
        title, title_english, title_japanese,
        synopsis, description,
        type, status, source,
        start_date, total_episodes, episode_duration,
        rating_internal, age_rating,
        is_published, is_featured
      ) VALUES (
        'One Piece',
        'One Piece',
        'ワンピース',
        'Monkey D. Luffy explores the Grand Line to find the legendary treasure One Piece.',
        'Follows the adventures of Monkey D. Luffy, a boy whose body gained the properties of rubber after unintentionally eating a Devil Fruit. With his crew of pirates, named the Straw Hat Pirates, Luffy explores the Grand Line in search of the worlds ultimate treasure known as "One Piece".',
        'TV', 'Ongoing', 'Manga',
        DATE '1999-10-20', 1000, 23,
        9.1, 'PG-13',
        true, true
      ) RETURNING id
    )
    INSERT INTO episodes (anime_id, episode_number, title, synopsis, duration, air_date, is_published, views)
    SELECT id, 1, 'Im Luffy! The Man Who Will Become Pirate King!', 'Luffy begins his journey to become Pirate King.', 1380, DATE '1999-10-20', true, 40000 FROM anime_insert
    UNION ALL
    SELECT id, 2, 'The Great Swordsman Appears!', 'Luffy meets Roronoa Zoro.', 1380, DATE '1999-11-17', true, 38000 FROM anime_insert
    `);

    // Додаємо жанри до нових аніме з перевіркою на існування
    await pool.query(`
    -- Attack on Titan жанри
    INSERT INTO anime_genres (anime_id, genre_id)
    SELECT DISTINCT a.id, g.id
    FROM anime a
    CROSS JOIN genres g
    WHERE a.title = 'Shingeki no Kyojin' AND g.name IN ('Action', 'Drama', 'Fantasy')
    ON CONFLICT (anime_id, genre_id) DO NOTHING;

    -- Demon Slayer жанри
    INSERT INTO anime_genres (anime_id, genre_id)
    SELECT DISTINCT a.id, g.id
    FROM anime a
    CROSS JOIN genres g
    WHERE a.title = 'Kimetsu no Yaiba' AND g.name IN ('Action', 'Adventure', 'Supernatural')
    ON CONFLICT (anime_id, genre_id) DO NOTHING;

    -- One Piece жанри
    INSERT INTO anime_genres (anime_id, genre_id)
    SELECT DISTINCT a.id, g.id
    FROM anime a
    CROSS JOIN genres g
    WHERE a.title = 'One Piece' AND g.name IN ('Action', 'Adventure', 'Comedy')
    ON CONFLICT (anime_id, genre_id) DO NOTHING;
    `);

    // Додаємо студії з перевіркою на існування
    await pool.query(`
    -- Attack on Titan - Madhouse
    INSERT INTO anime_studios (anime_id, studio_id, role)
    SELECT DISTINCT a.id, s.id, 'Producer'
    FROM anime a
    CROSS JOIN studios s
    WHERE a.title = 'Shingeki no Kyojin' AND s.name = 'Madhouse'
    ON CONFLICT (anime_id, studio_id) DO NOTHING;

    -- Demon Slayer - Bones
    INSERT INTO anime_studios (anime_id, studio_id, role)
    SELECT DISTINCT a.id, s.id, 'Producer'
    FROM anime a
    CROSS JOIN studios s
    WHERE a.title = 'Kimetsu no Yaiba' AND s.name = 'Bones'
    ON CONFLICT (anime_id, studio_id) DO NOTHING;

    -- One Piece - Toei Animation
    INSERT INTO anime_studios (anime_id, studio_id, role)
    SELECT DISTINCT a.id, s.id, 'Producer'
    FROM anime a
    CROSS JOIN studios s
    WHERE a.title = 'One Piece' AND s.name = 'Toei Animation'
    ON CONFLICT (anime_id, studio_id) DO NOTHING;
    `);

    // Оновлюємо статистики
    await pool.query(`
    UPDATE anime 
    SET 
      total_views = (SELECT COALESCE(SUM(views), 0) FROM episodes WHERE anime_id = anime.id),
      popularity_score = (SELECT COALESCE(SUM(views), 0) FROM episodes WHERE anime_id = anime.id) / 1000
    WHERE title IN ('Shingeki no Kyojin', 'Kimetsu no Yaiba', 'One Piece');
    `);

    console.log('✅ Додано 3 нових аніме:');
    console.log('   - Attack on Titan (25 епізодів)');
    console.log('   - Demon Slayer (26 епізодів)');
    console.log('   - One Piece (1000+ епізодів)');

  } catch (error) {
    console.error('❌ Помилка додавання аніме:', error);
  } finally {
    await pool.end();
  }
}

addMoreAnime();
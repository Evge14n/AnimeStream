const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function seedDatabase() {
  console.log('🌱 Заповнення бази даних...');

  try {
    // Очищаємо існуючі дані
    await pool.query('DELETE FROM anime_genres');
    await pool.query('DELETE FROM episodes');
    await pool.query('DELETE FROM anime');
    
    // Додаємо популярні аніме з реальними зображеннями
    const animeData = [
      {
        title: 'Shingeki no Kyojin',
        title_english: 'Attack on Titan',
        title_japanese: '進撃の巨人',
        synopsis: 'Людство бореться за виживання проти гігантських гуманоїдних Титанів.',
        description: 'У світі, де людство живе всередині міст, оточених величезними стінами через Титанів, гігантських гуманоїдних істот, які пожирають людей, здавалося б, без причини. Історія слідує за Ереном Єгером, який клянеться знищити Титанів після того, як Титан приносить руйнування його рідному місту.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
        trailer_url: 'https://www.youtube.com/embed/MGRm4IzK1SQ',
        type: 'TV',
        status: 'Completed',
        source: 'Manga',
        total_episodes: 87,
        episode_duration: 24,
        rating_internal: 9.0,
        age_rating: 'R-17',
        total_views: 5000000,
        popularity_score: 95
      },
      {
        title: 'Kimetsu no Yaiba',
        title_english: 'Demon Slayer',
        title_japanese: '鬼滅の刃',
        synopsis: 'Молодий хлопець стає мисливцем на демонів, щоб вилікувати свою сестру.',
        description: 'Танджіро Камадо - добросердний та розумний хлопець, який живе зі своєю сім\'єю, заробляючи гроші продажем вугілля. Все змінюється, коли його родина атакована та вбита демонами. Танджіро та його сестра Незуко - єдині, хто вижили, але вона була перетворена на демона.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
        trailer_url: 'https://www.youtube.com/embed/6vMuWuWlW4I',
        type: 'TV',
        status: 'Ongoing',
        source: 'Manga',
        total_episodes: 55,
        episode_duration: 23,
        rating_internal: 8.7,
        age_rating: 'PG-13',
        total_views: 4500000,
        popularity_score: 92
      },
      {
        title: 'One Piece',
        title_english: 'One Piece',
        title_japanese: 'ワンピース',
        synopsis: 'Monkey D. Luffy досліджує Гранд Лайн, щоб знайти легендарний скарб One Piece.',
        description: 'Слідує за пригодами Monkey D. Luffy, хлопця, чиє тіло набуло властивостей гуми після ненавмисного з\'їдання Диявольського Фрукта. Зі своєю командою піратів, названих Піратами Солом\'яного Капелюха, Луффі досліджує Гранд Лайн у пошуках найвищого скарбу світу, відомого як "One Piece".',
        poster_url: 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg',
        trailer_url: 'https://www.youtube.com/embed/l_98K4_6UQ0',
        type: 'TV',
        status: 'Ongoing',
        source: 'Manga',
        total_episodes: 1089,
        episode_duration: 24,
        rating_internal: 9.1,
        age_rating: 'PG-13',
        total_views: 10000000,
        popularity_score: 100
      },
      {
        title: 'Jujutsu Kaisen',
        title_english: 'Jujutsu Kaisen',
        title_japanese: '呪術廻戦',
        synopsis: 'Старшокласник приєднується до таємної організації чаклунів.',
        description: 'Юджі Ітадорі - старшокласник з неприродною фізичною силою. Одного дня, щоб врятувати друзів, які були атаковані прокляттями, він з\'їдає палець Рьомена Сукуни, беручи прокляття в своє власне тіло.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
        trailer_url: 'https://www.youtube.com/embed/4A_X-Dvl0ws',
        type: 'TV',
        status: 'Ongoing',
        source: 'Manga',
        total_episodes: 47,
        episode_duration: 24,
        rating_internal: 8.5,
        age_rating: 'PG-13',
        total_views: 3500000,
        popularity_score: 88
      },
      {
        title: 'Spy x Family',
        title_english: 'Spy x Family',
        title_japanese: 'スパイファミリー',
        synopsis: 'Шпигун повинен створити фальшиву сім\'ю для виконання місії.',
        description: 'Щоб зберегти мир між Остані та Вестіалісом, майстерний шпигун на кодове ім\'я "Twilight" повинен маскуватися під сімейну людину. Він усиновлює дівчинку-телепата та одружується з жінкою-вбивцею, не знаючи про їхні справжні особистості.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/1441/122795l.jpg',
        trailer_url: 'https://www.youtube.com/embed/ofXigq9aIpo',
        type: 'TV',
        status: 'Ongoing',
        source: 'Manga',
        total_episodes: 37,
        episode_duration: 24,
        rating_internal: 8.8,
        age_rating: 'PG-13',
        total_views: 2800000,
        popularity_score: 85
      },
      {
        title: 'Death Note',
        title_english: 'Death Note',
        title_japanese: 'デスノート',
        synopsis: 'Геніальний студент знаходить зошит, який вбиває людей, чиї імена в ньому написані.',
        description: 'Light Yagami - талановитий старшокласник, який знаходить містичний зошит "Death Note", який належить шінігамі Рюку. Зошит дає можливість вбити будь-кого, просто написавши ім\'я жертви, поки пишучий знає обличчя жертви.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/9/9453l.jpg',
        trailer_url: 'https://www.youtube.com/embed/NlJZ-YgAt-c',
        type: 'TV',
        status: 'Completed',
        source: 'Manga',
        total_episodes: 37,
        episode_duration: 23,
        rating_internal: 9.0,
        age_rating: 'R-17',
        total_views: 7000000,
        popularity_score: 98
      },
      {
        title: 'Chainsaw Man',
        title_english: 'Chainsaw Man',
        title_japanese: 'チェンソーマン',
        synopsis: 'Денджі об\'єднується з демоном бензопили, щоб погасити борги свого батька.',
        description: 'Денджі - молодий чоловік, який живе в бідності та працює мисливцем на дияволів. Після того, як його зраджують і вбивають, його домашній диявол Почита об\'єднується з його трупом, перетворюючи його на гібрида людини та диявола.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/1806/126216l.jpg',
        trailer_url: 'https://www.youtube.com/embed/l96zmDlWCBk',
        type: 'TV',
        status: 'Completed',
        source: 'Manga',
        total_episodes: 12,
        episode_duration: 24,
        rating_internal: 8.6,
        age_rating: 'R-17',
        total_views: 2000000,
        popularity_score: 82
      },
      {
        title: 'Naruto',
        title_english: 'Naruto',
        title_japanese: 'ナルト',
        synopsis: 'Молодий ніндзя прагне стати лідером свого села.',
        description: 'Наруто Узумакі - молодий ніндзя з села Прихованого Листя. Він стає господарем Дев\'ятихвостого Демона Лиса, який напав на село і вбив багатьох людей. Наруто прагне стати Хокаге, лідером свого села.',
        poster_url: 'https://cdn.myanimelist.net/images/anime/13/17405l.jpg',
        trailer_url: 'https://www.youtube.com/embed/j2hiC9BmJlQ',
        type: 'TV',
        status: 'Completed',
        source: 'Manga',
        total_episodes: 720,
        episode_duration: 23,
        rating_internal: 8.3,
        age_rating: 'PG-13',
        total_views: 9000000,
        popularity_score: 97
      }
    ];

    // Додаємо аніме
    for (const anime of animeData) {
      const result = await pool.query(`
        INSERT INTO anime (
          title, title_english, title_japanese,
          synopsis, description, poster_url, trailer_url,
          type, status, source,
          start_date, total_episodes, episode_duration,
          rating_internal, age_rating, total_views, popularity_score,
          is_published, is_featured
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
          CURRENT_DATE, $11, $12, $13, $14, $15, $16, true, true
        ) RETURNING id
      `, [
        anime.title, anime.title_english, anime.title_japanese,
        anime.synopsis, anime.description, anime.poster_url, anime.trailer_url,
        anime.type, anime.status, anime.source,
        anime.total_episodes, anime.episode_duration,
        anime.rating_internal, anime.age_rating,
        anime.total_views, anime.popularity_score
      ]);

      const animeId = result.rows[0].id;

      // Додаємо по 3 епізоди для кожного аніме
      for (let i = 1; i <= 3; i++) {
        await pool.query(`
          INSERT INTO episodes (
            anime_id, episode_number, title, synopsis, duration,
            air_date, is_published, views
          ) VALUES (
            $1, $2, $3, $4, $5, CURRENT_DATE - INTERVAL '${i} week', true, $6
          )
        `, [
          animeId,
          i,
          `Епізод ${i}`,
          `Опис епізоду ${i} аніме ${anime.title_english}`,
          anime.episode_duration * 60,
          Math.floor(Math.random() * 100000) + 10000
        ]);
      }

      // Додаємо жанри (якщо вони існують)
      const genres = await pool.query('SELECT id FROM genres LIMIT 3');
      for (const genre of genres.rows) {
        await pool.query(`
          INSERT INTO anime_genres (anime_id, genre_id)
          VALUES ($1, $2)
          ON CONFLICT DO NOTHING
        `, [animeId, genre.id]);
      }
    }

    console.log('✅ База даних успішно заповнена!');
    console.log(`   - Додано ${animeData.length} аніме`);
    console.log(`   - Додано ${animeData.length * 3} епізодів`);
    
  } catch (error) {
    console.error('❌ Помилка заповнення бази даних:', error);
  } finally {
    await pool.end();
  }
}

seedDatabase();

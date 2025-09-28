require('dotenv').config();

console.log('🔍 Перевірка .env файлу...');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Встановлено' : 'НЕ ВСТАНОВЛЕНО');

if (process.env.DATABASE_URL) {
  if (process.env.DATABASE_URL.startsWith('postgresql://')) {
    console.log('✅ Connection string виглядає правильно');
    
    // Парсимо URL для перевірки компонентів
    try {
      const url = new URL(process.env.DATABASE_URL);
      console.log('🔗 Хост:', url.hostname);
      console.log('🔗 Порт:', url.port || '5432');
      console.log('🔗 База даних:', url.pathname.slice(1));
      console.log('🔗 SSL:', url.searchParams.get('sslmode') || 'не встановлено');
    } catch (error) {
      console.log('❌ Неправильний формат URL:', error.message);
    }
  } else {
    console.log('❌ Connection string не починається з postgresql://');
    console.log('Поточне значення:', process.env.DATABASE_URL.substring(0, 50) + '...');
  }
} else {
  console.log('❌ DATABASE_URL не знайдено в .env файлі');
}
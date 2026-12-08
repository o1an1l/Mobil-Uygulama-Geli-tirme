
// FreeToGame API adresini tek bir yerde tutuyoruz.
const API_URL = 'https://www.freetogame.com/api/games?category=shooter';

// API üzerinden nişancı oyunlarını getiren fonksiyon.
export async function getShooterGames() {
  // API adresine istek gönderiyoruz.
  const response = await fetch(API_URL);

  // İstek başarılı değilse hata oluşturuyoruz.
  if (!response.ok) {
    throw new Error('Oyunlar alınırken bir sorun oluştu.');
  }

  // API'den gelen JSON verisini JavaScript verisine dönüştürüyoruz.
  const games = await response.json();

  // Gelen oyun listesini çağıran yere geri döndürüyoruz.
  return games;
}

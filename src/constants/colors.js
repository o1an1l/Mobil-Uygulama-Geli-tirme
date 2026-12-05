
// Uygulamada kullanacağımız renkleri tek yerde tutuyoruz.
// Böylece bir rengi değiştirmek istediğimizde her dosyayı ayrı ayrı düzenlememize gerek kalmıyor.

const colors = {
  background: '#121212',
  surface: '#1E1E1E',
  primary: '#8B5CF6',
  text: '#FFFFFF',
  secondaryText: '#AAAAAA',
  border: '#333333',
};

// Diğer dosyalarda da bu renkleri kullanabilmek için dışarı aktarıyoruz.
export default colors;

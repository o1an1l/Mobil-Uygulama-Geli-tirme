
// Uygulamada kullanacağımız yazı boyutlarını ve kalınlıklarını burada topluyoruz.
// Böylece bütün ekranlarda aynı yazı düzenini kullanabiliriz.

const typography = {
  sizes: {
    title: 32,
    heading: 24,
    subtitle: 16,
    body: 14,
    small: 12,
  },

  weights: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
};

// Yazı ayarlarını diğer dosyalarda kullanabilmek için dışarı aktarıyoruz.
export default typography;

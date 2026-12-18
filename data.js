/**
 * UNIVERSAL RESTAURANT & SALES TEMPLATE — Standart Şablon Konfiqurasiyası
 * Müştəriyə təhvil zamanı məhsullar, sifarişlər və müştəri məlumatları tam boşdur.
 */

window.TEMPLATE_DEFAULTS = {
  brand: {
    restaurantName: 'RESTORANINIZ',
    tagline: 'Premium Mətbəx & Onlayn Sifariş',
    logoImage: '',
    heroEyebrow: 'Onlayn Menyu & Sürətli Sifariş Şablonu',
    heroTitle: 'Dadın yeni ünvanı',
    heroSubtitle:
      'Özəl təamlar, müasir vitrin və rahat sifariş təcrübəsi. Restoran adı, loqo, əlaqə məlumatları və məhsulları Admin Paneldən idarə edin.',
    phone: '',
    email: '',
    address: '',
    workingHours: '',
    freeDeliveryThreshold: 50,
    deliveryFee: 4
  },

  categories: [
    { id: 'all', name: 'Hamısı', icon: '✦' },
    { id: 'hot', name: 'İsti Yeməklər', icon: '🍲' },
    { id: 'grill', name: 'Qril & Steyk', icon: '🔥' },
    { id: 'burger', name: 'Burgerlər', icon: '🍔' },
    { id: 'pasta', name: 'Pasta & Pizza', icon: '🍝' },
    { id: 'salad', name: 'Salatlar', icon: '🥗' },
    { id: 'dessert', name: 'Şirniyyatlar', icon: '🍰' },
    { id: 'drink', name: 'İçkilər', icon: '🥤' }
  ],

  // Təhvil zamanı məhsullar, promokodlar və sifarişlər tam boşdur
  products: [],
  promoCodes: {}
};

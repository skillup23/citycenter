import { categories } from './butik-routes';

const labels = {
  womenClothing: 'Женская одежда', manClothing: 'Мужская одежда',
  children: 'Для детей', underwear: 'Купальники и нижнее бельё',
  clocks: 'Ювелирные изделия и часы', shoesAndBags: 'Обувь и сумки',
  cosmetics: 'Косметика и парфюмерия', interior: 'Интерьер',
  gifts: 'Подарки', glasses: 'Очки и аксессуары',
  kafeAndRestoran: 'Рестораны и кафе', gameCategory: 'Развлечения',
  services: 'Сервисы',
};

export function tenantSeo(item) {
  const category = labels[item.primaryCategory || categories(item)[0]];
  return {
    seoTitle: item.seoTitle?.trim() || `${item.name} в ТРК «Сити Центр», Краснодар — ${category}`,
    description: item.seoDescription?.trim() ||
      `${item.name} в ТРК «Сити Центр», Краснодар. Раздел «${category}», ${item.floor}. Фотографии и информация для посетителей. Ул. Индустриальная, 2.`,
  };
}

export function categorySeo(category, items, overrides = {}) {
  const names = (items || []).filter(item => categories(item).includes(category))
    .slice(0, 3).map(item => item.name);
  return {
    seoTitle: overrides.seoTitle?.trim() || `${labels[category]} в ТРК «Сити Центр», Краснодар`,
    description: overrides.seoDescription?.trim() ||
      `${labels[category]} в ТРК «Сити Центр» на Индустриальной, 2 в Краснодаре. ${names.join(', ')}. Смотрите фотографии и расположение по этажам.`,
  };
}

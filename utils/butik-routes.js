const categoryRoutes = {
  womenClothing: '/butiks/women_clothing',
  manClothing: '/butiks/men_clothing',
  children: '/butiks/children',
  underwear: '/butiks/underwear',
  clocks: '/butiks/clocks',
  shoesAndBags: '/butiks/shoes_and_bags',
  cosmetics: '/butiks/cosmetics',
  interior: '/butiks/interior',
  gifts: '/butiks/gifts',
  glasses: '/butiks/glasses',
  kafeAndRestoran: '/butiks/kafe',
  gameCategory: '/butiks/game',
  services: '/services',
};

function categories(item) {
  return item.category.trim().split(/\s+/);
}

function getButikHref(item) {
  const category = item.primaryCategory || categories(item)[0];
  const base = categoryRoutes[category];
  const slug = item.slug || item.url;
  if (!base || !slug || !categories(item).includes(category)) {
    throw new Error(`Проверьте адрес и категории арендатора №${item.id}`);
  }
  return `${base}/${slug}`;
}

module.exports = { categoryRoutes, categories, getButikHref };

export function newsHref(item) {
  return item.slug ? '/news/' + item.slug : '/news#new' + item.id;
}

export function expired(item, now) {
  return Boolean(item.expires && Date.parse(item.expires) <= now);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Moscow',
  });
}

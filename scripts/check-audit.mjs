// Проверки по аудиту сайта: запускать против работающего `next start`.
// BASE=http://localhost:3100 npm run check
const BASE = process.env.BASE || 'http://localhost:3000';

const results = [];
const cache = new Map();

async function get(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch(BASE + path, { redirect: 'manual' });
  const page = { status: res.status, headers: res.headers, html: await res.text() };
  cache.set(path, page);
  return page;
}

function check(name, fn) {
  results.push({ name, fn });
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

// ---------------------------------------------------------------- проверки

check('главная отвечает 200', async () => {
  const { status } = await get('/');
  assert(status === 200, `статус ${status}`);
});

// #2: Метрика грузится только после согласия — в серверном HTML её нет
check('#2 в HTML нет загрузчика Метрики', async () => {
  const { html } = await get('/');
  assert(!html.includes('mc.yandex.ru'), 'найден mc.yandex.ru');
});

// #5
check('#5 lang="ru"', async () => {
  const { html } = await get('/');
  assert(/<html[^>]*lang="ru"/.test(html), 'нет <html lang="ru">');
});

// #3, #4: первый экран — слайдер: тизер и два баннера
const heroHtml = async () => {
  const { html } = await get('/');
  return html.match(/<section[^>]*data-hero-slider[^]*?<\/section>/)?.[0] ?? '';
};

check('#4 первый слайд — тизер с постером, без звука', async () => {
  const hero = await heroHtml();
  const video = hero.match(/<video[^>]*poster="\/video\/teaser-poster\.jpg"[^>]*>/)?.[0];
  assert(video, 'в слайдере нет <video poster="/video/teaser-poster.jpg">');
  for (const attr of ['muted', 'playsinline']) {
    assert(new RegExp(`\\s${attr}[\\s=>]`, 'i').test(video), `у видео нет ${attr}`);
  }
  // по кругу крутится слайдер, а не видео: иначе тизер не закончится
  assert(!/\sloop[\s=>]/i.test(video), 'у тизера стоит loop');
});

check('#4 в слайдере оба баннера 16:9', async () => {
  const hero = await heroHtml();
  for (const banner of ['banner-1_16x9.webp', 'banner-2_16x9.webp']) {
    assert(hero.includes(banner), `нет баннера ${banner}`);
  }
});

check('#4 полной версии ролика нет', async () => {
  const { html } = await get('/');
  assert(!html.includes('Смотреть ролик'), 'осталась кнопка «Смотреть ролик»');
  assert(!html.includes('promo-1080'), 'осталась ссылка на promo-1080.mp4');
});

// #8–#11: SEO-теги на основных страницах
const PAGES = [
  '/', '/contacts', '/parking', '/rent', '/marketing', '/showroom', '/services',
  '/events', '/event_city', '/news', '/documents', '/butiks/children',
];
const SITE = 'https://www.citycenter.ru';
const meta = (html, attr, name) =>
  html.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`))?.[1];

check('#8 description есть и не повторяется', async () => {
  const seen = new Map();
  for (const p of PAGES) {
    const d = meta((await get(p)).html, 'name', 'description');
    assert(d, `${p}: нет description`);
    assert(!seen.has(d), `${p}: description как у ${seen.get(d)}`);
    seen.set(d, p);
  }
});

check('#10 og:image с абсолютным адресом', async () => {
  for (const p of PAGES) {
    const img = meta((await get(p)).html, 'property', 'og:image');
    assert(img?.startsWith('https://'), `${p}: og:image = ${img}`);
  }
});

check('#10 canonical совпадает с адресом страницы', async () => {
  for (const p of PAGES) {
    const c = (await get(p)).html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];
    const want = p === '/' ? `${SITE}/` : SITE + p;
    assert(c === want, `${p}: canonical = ${c}`);
  }
});

check('#9 ровно один JSON-LD ShoppingCenter', async () => {
  for (const p of PAGES) {
    const blocks = [...(await get(p)).html.matchAll(/<script type="application\/ld\+json"[^>]*>([^<]*)<\/script>/g)];
    const centers = blocks.filter((match) => JSON.parse(match[1])['@type'] === 'ShoppingCenter');
    assert(centers.length === 1, p + ': блоков ShoppingCenter ' + centers.length);

  }
});

check('#11 в title нет старого написания', async () => {
  for (const p of PAGES) {
    const t = (await get(p)).html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
    assert(!t.includes('&quot;СИТИ ЦЕНТР&quot;'), `${p}: ${t}`);
  }
});

// #7
check('#7 ровно один H1 на странице', async () => {
  for (const p of PAGES) {
    const n = ((await get(p)).html.match(/<h1[\s>]/g) || []).length;
    assert(n === 1, `${p}: H1 — ${n}`);
  }
});

// #6: robots.txt и полная карта сайта
check('#6 robots.txt ссылается на sitemap', async () => {
  const { html } = await get('/robots.txt');
  assert(html.includes('Sitemap: https://www.citycenter.ru/sitemap.xml'), 'нет строки Sitemap:');
});

check('#6 в sitemap не меньше 50 адресов, все отвечают 200', async () => {
  const { html } = await get('/sitemap.xml');
  const locs = [...html.matchAll(/<loc>https:\/\/www\.citycenter\.ru([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert(locs.length >= 50, `адресов ${locs.length}`);
  const bad = [];
  for (const p of locs) {
    const { status } = await get(p || '/');
    if (status !== 200) bad.push(`${p} ${status}`);
  }
  assert(!bad.length, bad.join(', '));
});

check('несуществующий бутик — 404, а не 500', async () => {
  const { status } = await get('/butiks/clocks/99999');
  assert(status === 404, `статус ${status}`);
});

// #15, #16, #21, #22: навигация
const titleOf = (html) => html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';

check('#15 /events — «Кинотеатр», /event_city — «События»', async () => {
  assert(titleOf((await get('/events')).html).startsWith('Кинотеатр'), '/events: ' + titleOf((await get('/events')).html));
  assert(titleOf((await get('/event_city')).html).startsWith('События'), '/event_city: ' + titleOf((await get('/event_city')).html));
});

check('#16 якорь #butiki, старый #bitiki работает', async () => {
  const { html } = await get('/');
  assert(!html.includes('href="/#bitiki"'), 'ссылки ведут на /#bitiki');
  assert(html.includes('id="butiki"'), 'нет id="butiki"');
  assert(html.includes('id="bitiki"'), 'нет id="bitiki"');
});

check('#21 ссылка «Все новости и акции»', async () => {
  const { html } = await get('/');
  assert(/<a[^>]*href="\/news"[^>]*>[^<]*Все новости и акции/.test(html), 'нет ссылки на /news');
});

check('#22 нет ссылок по http://', async () => {
  const { html } = await get('/');
  assert(!html.includes('href="http://'), 'найдена ссылка http://');
});

// #14: служебные заголовки и кэш
check('#14 нет X-Powered-By', async () => {
  const { headers } = await get('/');
  assert(!headers.get('x-powered-by'), `X-Powered-By: ${headers.get('x-powered-by')}`);
});

check('#14 видео кэшируется надолго', async () => {
  const res = await fetch(BASE + '/video/teaser-poster.jpg', { method: 'HEAD' });
  const maxAge = Number((res.headers.get('cache-control') || '').match(/max-age=(\d+)/)?.[1] ?? 0);
  assert(maxAge >= 86400, `Cache-Control: ${res.headers.get('cache-control')}`);
});

// #13: sizes="100%" браузер не понимает и грузит картинку на ширину экрана (до 3840 px)
check('#13 на главной нет sizes="100%"', async () => {
  const n = ((await get('/')).html.match(/sizes="100%"/g) || []).length;
  assert(n === 0, `sizes="100%" — ${n} шт.`);
});

check('карточки, категории и sitemap используют один основной URL', async () => {
  const { loadButiks } = await import('./load-butiks.cjs');
  const { categories, categoryRoutes, getButikHref } = await import('../utils/butik-routes.js');
  const butiks = await loadButiks();
  const xml = (await get('/sitemap.xml')).html;
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert(new Set(locs).size === locs.length, 'повтор URL в sitemap');
  assert(!xml.includes('gifts_and_books'), 'устаревший раздел в sitemap');
  const urls = new Set();
  for (const item of butiks) {
    const path = getButikHref(item);
    assert(!urls.has(path), 'два арендатора по адресу ' + path);
    urls.add(path);
    assert(locs.includes(SITE + path), 'нет в sitemap: ' + path);
    const page = await get(path);
    assert(page.status === 200, path + ': ' + page.status);
    const canonical = [...page.html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    assert(canonical.length === 1 && canonical[0][1] === SITE + path, 'canonical: ' + path);
    for (const category of categories(item)) {
      const section = categoryRoutes[category];
      const listing = await get(section);
      assert(listing.html.includes('href="' + path + '"'), section + ': нет ссылки ' + path);
      for (const alias of [section + '/' + item.id, section + '/' + item.slug]) {
        if (alias === path) continue;
        assert(!locs.includes(SITE + alias), 'дубль в sitemap: ' + alias);
        const res = await get(alias);
        assert(res.status === 308 && res.headers.get('location') === path, alias + ' → ' + res.headers.get('location'));
      }
    }
  }
});

check('старые адреса и ошибочные категории ведут на карточку за один переход', async () => {
  const { default: config } = await import('../next.config.js');
  const rules = await config.redirects();
  const examples = [
    ['/butiks/gifts_and_books', '/butiks/gifts'],
    ['/butiks/gifts_and_books/23', '/butiks/kafe/french-kiss'],
    ['/butiks/gifts_and_books/branche', '/butiks/gifts/branche'],
    ['/butiks/branche', '/butiks/gifts/branche'],
    ['/butiks/clocks/branche', '/butiks/gifts/branche'],
    ['/butiks/game/25', '/services/igratoriya'],
    ['/butiks/game/40', '/butiks/children/deti-v-city'],
    ['/butiks/clocks/45', '/butiks/clocks/zotty'],
  ];
  for (const { source, destination } of rules) examples.push([source, destination]);
  for (const [source, destination] of examples) {
    const res = await get(source);
    assert(res.status === 308 && res.headers.get('location') === destination, source + ' → ' + res.headers.get('location'));
    assert((await get(destination)).status === 200, 'цепочка или ошибка: ' + destination);
  }
});

check('Аудит №2: снятые страницы не подменены другими арендаторами', async () => {
  for (const path of ['/butiks/books', '/butiks/kafe/45']) {
    assert((await get(path)).status === 404, path);
  }
  assert((await get('/butiks/clocks/45')).headers.get('location') === '/butiks/clocks/zotty', 'ZOTTY');
});

check('Аудит №2: основные категории и параметры кампании', async () => {
  for (const [source, target] of [
    ['women_clothing/bogner', 'men_clothing/bogner'],
    ['men_clothing/xo', 'underwear/xo'],
    ['underwear/laperila', 'women_clothing/laperila'],
    ['underwear/marc-andre', 'women_clothing/marc-andre'],
  ]) {
    const suffix = '?utm_source=test&campaign=2';
    const redirect = await get('/butiks/' + source + suffix);
    assert(redirect.status === 308 && redirect.headers.get('location') === '/butiks/' + target + suffix, source);
  }
});

check('Аудит №2: пилот Togas и прежний якорь', async () => {
  const path = '/news/togas-december-2026';
  const page = await get(path);
  const feed = await get('/news');
  assert(page.status === 200 && page.html.includes('href="/butiks/interior/togas"'), path);
  assert(feed.html.includes('id="new2"') && feed.html.includes('href="' + path + '"'), 'Лента');
  assert((await get('/sitemap.xml')).html.includes(path + '</loc>'), 'Нет новости в карте');
});

check('Аудит №2: подписи, этажи и сохранение ручных метаданных', async () => {
  for (const [path, name] of [
    ['/butiks/women_clothing', 'COSMO STORE'],
    ['/butiks/kafe', 'Don Bazilio'],
    ['/services', 'Перекресток'],
  ]) {
    const { html } = await get(path);
    assert(html.includes('>' + name + '</span>') && html.includes('этаж</span>'), path);
  }
  const shop = await get('/services/perekrestok');
  assert(titleOf(shop.html).includes('круглосуточно'), 'Перекрёсток: title');
  assert(meta(shop.html, 'name', 'description').includes('Свежие продукты'), 'Перекрёсток: description');
});

// ---------------------------------------------------------------- запуск

check('Переключатель событий и спецпроектов выделяет текущую страницу', async () => {
  for (const path of ['/event_city', '/projects']) {
    const { html, status } = await get(path);
    const nav = html.match(/<nav aria-label="События и спецпроекты"[^]*?<\/nav>/)?.[0] || '';
    const links = nav.match(/<a [^>]+>/g) || [];
    assert(status === 200 && links.length === 2, path);
    assert(links[0].includes('href="/event_city"') && links[1].includes('href="/projects"'), path);
    const current = links.filter(a => a.includes('aria-current="page"'));
    assert(current.length === 1 && current[0].includes('href="' + path + '"'), path);
  }
});

check('Шапка без нового пункта, в мобильном меню и подвале ссылка после событий', async () => {
  const { html } = await get('/');
  const header = html.match(/<header[^]*?<\/header>/)?.[0] || '';
  const desktop = header.match(/<nav[^]*?<\/nav>/)?.[0] || '';
  const footer = html.match(/<footer[^]*?<\/footer>/)?.[0] || '';
  assert(desktop.includes('href="/services"') && !desktop.includes('href="/projects"'), 'Шапка');
  for (const part of [header.replace(desktop, ''), footer]) {
    const paths = [...part.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    const n = paths.indexOf('/projects');
    assert(n > 0 && paths[n-1] === '/event_city' && paths[n+1] === '/showroom' &&
      n === paths.lastIndexOf('/projects') && paths.includes('/documents'), 'Порядок ссылок');
  }
});

let failed = 0;
for (const { name, fn } of results) {
  try {
    await fn();
    console.log(`PASS  ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}: ${e.message}`);
  }
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exitCode = failed ? 1 : 0;

export { get, assert };

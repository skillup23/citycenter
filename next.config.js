// /** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // experimental: {
  //   scrollRestoration: true,
  // },
  images: {
    domains: [
      'bit.ly',
      'disk.yandex.ru',
      'downloader.disk.yandex.ru',
      'nextcloud900.myvnc.com',
      'cloud.mail.ru',
      'thumb.cloud.mail.ru',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'disk.yandex.ru',
        port: '',
        pathname: '/d/dns2FAWwmw680w/7%20марта/**',
      },
    ],
  },
  async headers() {
    return [
      {
        // Видео тяжёлые и меняются редко: браузер держит их 30 дней.
        // Чтобы новая версия ролика показалась сразу, дайте файлу новое имя.
        source: '/video/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
      {
        source: '/rent_img/prezentRent.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/marketing_img/KatalogMarketing.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/marketing_img/KatalogMarketingOld.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    const { loadButiks } = require('./scripts/load-butiks.cjs');
    const { categories, categoryRoutes, getButikHref } = require('./utils/butik-routes');
    const butiks = await loadButiks();
    const redirects = new Map([
      ['/index.html', '/'],
      ['/index.php', '/'],
      ['/restoran', '/butiks/kafe'],
      ['/butiks/gifts_and_books', '/butiks/gifts'],
    ]);

    // Исторические адреса, которые не выводятся из текущих категорий.
    const legacy = {
      40: ['/butiks/women_clothing/deti-v-city'],
      45: ['/butiks/men_clothing/45', '/butiks/women_clothing/zotty'],
      16: ['/butiks/branche'],
      23: ['/butiks/french-kiss'],
    };
    for (const item of butiks) {
      const destination = getButikHref(item);
      const slug = item.slug || item.url;
      const routes = categories(item).map(category => categoryRoutes[category]);
      if (routes.includes('/butiks/gifts')) routes.push('/butiks/gifts_and_books');
      for (const route of routes) {
        if (!route) throw new Error(`Неизвестная категория у арендатора №${item.id}`);
        redirects.set(`${route}/${item.id}`, destination);
        const alias = `${route}/${slug}`;
        if (alias !== destination) redirects.set(alias, destination);
      }
      for (const path of legacy[item.id] || []) redirects.set(path, destination);
    }
    return Array.from(redirects, ([source, destination]) => ({
      source, destination, permanent: true,
    }));
  },
};

module.exports = nextConfig;

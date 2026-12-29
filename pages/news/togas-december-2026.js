import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { arrayNews } from '@/public/data/news';
import { butiks } from '@/public/data/butiks';
import { getButikHref } from '@/utils/butik-routes';
import { expired, formatDate } from '@/utils/news';

const item = arrayNews.find(news => news.slug === 'togas-december-2026');
const shop = butiks.find(tenant => tenant.slug === item.tenant);

export function getServerSideProps() {
  return { props: { ended: expired(item, Date.now()) } };
}

export default function TogasOffer({ ended }) {
  const title = 'Скидки до 35% в Togas в декабре 2026 года';
  return (
    <Layout title={title} image={item.img1.src}
      description="Акция Togas в Сити Центре Краснодара до 31 декабря 2026 года. Условия скидки на текстиль, аксессуары и товары для сна.">
      <article className="max-w-6xl mx-auto grid md:grid-cols-2 items-start gap-8 px-5 my-12">
        <Image src={item.img1} alt="Новогодняя коллекция Togas" priority
          sizes="(max-width: 768px) 100vw, 550px" className="w-full h-auto" />
        <div>
          <h1 className="text-4xl sm:text-6xl leading-tight">{title}</h1>
          <div className="font-classic text-lg space-y-5 mt-6">
            <time dateTime={item.published}>{formatDate(item.published)}</time>
            <p className="border-y border-neutral-500 py-3 font-bold">
              {ended ? 'Акция завершена' : 'До 31 декабря 2026 года включительно'}
            </p>
            {item.text.slice(1).map(line => <p key={line}>{line}</p>)}
            <Link className="inline-block underline underline-offset-4" href={getButikHref(shop)}>
              Бутик Togas · {shop.floor}
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
}

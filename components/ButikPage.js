import Layout from '@/components/Layout';
import { tenantSeo } from '@/utils/catalog-seo';
import Butik from '@/components/Butik';
import { butiks } from '@/public/data/butiks';
import { getButikHref } from '@/utils/butik-routes';

export function butikPageProps({ params, resolvedUrl }) {
  // Номер закрытого ресторана позже занял ZOTTY в другой категории.
  if (resolvedUrl.split('?')[0] === '/butiks/kafe/45') return { notFound: true };

  const item = butiks.find(
    (b) => b.slug === params.slug || b.url === params.slug || String(b.id) === params.slug,
  );
  if (!item) return { notFound: true };

  // В старой версии любая категория открывала карточку по её slug.
  const destination = getButikHref(item);
  const [path] = resolvedUrl.split('?');
  if (path !== destination) {
    return { redirect: { destination: destination + resolvedUrl.slice(path.length), permanent: true } };
  }
  return { props: { butik: item } };
}

export default function ButikPage({ butik }) {
  return (
    <Layout title={butik.name || butik.slug} {...tenantSeo(butik)}>
      <Butik butik={butik} />
    </Layout>
  );
}

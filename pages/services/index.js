import Layout from '@/components/Layout';
import ListButiks from '@/components/ListButiks';
import { butiks } from '@/public/data/butiks';
import { categorySeo } from '@/utils/catalog-seo';

export default function Services() {
  return (
    <Layout title="Сервисы" {...categorySeo('services', butiks)}>
      <section className="mt-10 relative">
        <div className="lg:container mx-auto">
          <h1 className="title_main mt-10">СЕРВИСЫ</h1>
          <ListButiks category="services" butiks={butiks} noBrend />
        </div>
      </section>
    </Layout>
  );
}

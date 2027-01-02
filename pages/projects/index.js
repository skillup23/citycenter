import Layout from '@/components/Layout';
import SectionLinks from '@/components/SectionLinks';
import Projects, { afterSix } from '@/components/Projects';

export default function ProjectIndex() {
  return (
    <Layout title="Спецпроекты Сити Центра в Краснодаре" image={afterSix.cover}
      description="Совместные проекты Сити Центра с брендами и авторами Краснодара. Истории горожан, подборки образов и идеи для встреч в городе.">
      <section>
        <SectionLinks current="/projects" title="Спецпроекты" />
        <div className="container mx-auto px-5 sm:px-0 mt-2 mb-12">
          <p className="font-classic text-base lg:text-lg xl:text-xl max-w-3xl mb-8">Вместе с брендами и авторами Краснодара собираем истории о городе и делимся идеями для встреч в Сити Центре.</p>
          <Projects />
        </div>
      </section>
    </Layout>
  );
}

import { categorySeo } from '@/utils/catalog-seo';
import React from 'react';
import Layout from '@/components/Layout';
import ListButiks from '@/components/ListButiks';
import { butiks as allButiks } from '@/public/data/butiks';
// import ImageLink from '@/components/ImageLink';
// import restoran1 from '@/public/site_img/1-дон-базилио.png';
// import restoran2 from '@/public/site_img/3-френч-кис.png';

//получаем данные бутиков из public/data/butiks.js
export const getServerSideProps = async () => {
  try {
    const data = allButiks;

    if (!data) {
      return {
        notFound: true,
      };
    }

    return {
      props: { butiks: data },
    };
  } catch {
    return {
      props: { butiks: null },
    };
  }
};

const Perfumery = ({ butiks }) => {
  return (
    <Layout title="РЕСТОРАНЫ И КАФЕ" {...categorySeo('kafeAndRestoran', butiks, {
      seoTitle: 'Рестораны и кафе ТРК «Сити Центр» в Краснодаре',
      seoDescription: 'Где поесть в ТРК «Сити Центр» на Индустриальной, 2. Выберите Don Bazilio, СИТИ Кафе или French Kiss и посмотрите, на каком этаже находится заведение.',
    })}>
      <section className="mt-10 relative overflow-hidden min-h-[60vh]">
        <div className="lg:container mx-auto">
          <h1 className="title_main mt-10">РЕСТОРАНЫ И КАФЕ</h1>
          {/* Передаем данные бутиков и категорию для фильтра в компонент */}
          <ListButiks
            butiks={butiks}
            category={'kafeAndRestoran'}
          >
            {/* <ImageLink
              href="https://frenchkiss.ru/stores/"
              src={restoran2}
              target="_blank"
              alt="French kiss"
            /> */}
          </ListButiks>
        </div>
      </section>
    </Layout>
  );
};

export default Perfumery;

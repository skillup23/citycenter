import Projects from '@/components/Projects';
import Layout from '@/components/Layout';
import OneNews from '@/components/OneNews';
import { arrayNews } from '@/public/data/news';

export async function getStaticProps() {
  const ids = arrayNews.map(item => item.id);
  if (ids.some((id, i) => !id || ids.indexOf(id) !== i)) throw new Error('В новостях повторяется id');
  return { props: { now: Date.now() }, revalidate: 60 };
}

function News({ now }) {
  return (
    <Layout
      description="Новости и акции ТРК «Сити Центр» в Краснодаре: открытия бутиков, новые коллекции, выставки и праздничные программы."
      title="НОВОСТИ"
    >
      <section className="mt-10 relative">
        <div className="lg:container mx-auto">
          <h1 className="title_main mt-10 sm:mb-0">НОВОСТИ</h1>

          <Projects preview />
          {arrayNews.map(
            ({ id, img1, img2, img3, img4, img5, text, url, urltext, slug, expires }) => (
              <OneNews
                key={id}
                id={id}
                img1={img1}
                img2={img2}
                img3={img3}
                img4={img4}
                img5={img5}
                text={text}
                slug={slug}
                expires={expires}
                now={now}
                url={url}
                urltext={urltext}
              />
            ),
          )}
        </div>
      </section>
    </Layout>
  );
}

export default News;

import Layout from '@/components/Layout';
import SectionLinks from '@/components/SectionLinks';
import Projects, { afterSix } from '@/components/Projects';
import styles from '@/styles/Projects.module.css';

export default function ProjectIndex() {
  return (
    <Layout title="Спецпроекты Сити Центра в Краснодаре" image={afterSix.cover}
      description="Совместные проекты Сити Центра с брендами и авторами Краснодара. Истории горожан, подборки образов и идеи для встреч в городе.">
      <div className={styles.intro}>
        <h1>Спецпроекты</h1>
        <SectionLinks current="/projects" />
        <p>Вместе с брендами и авторами Краснодара собираем истории о городе и делимся идеями для встреч в Сити Центре.</p>
      </div>
      <Projects />
    </Layout>
  );
}

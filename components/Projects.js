import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/Projects.module.css';

export const afterSix = {
  href: '/projects/posle-shesti',
  title: 'После шести',
  cover: '/butiks/kafe/DonBazilio/4.jpg',
  alt: 'Ужин на двоих в Don Bazilio',
  summary: 'Куда сходить на свидание в Краснодаре? Примеряем образы из журнала, ужинаем в Don Bazilio и выбираем места в кино.',
};

// Новые выпуски добавляем в начало списка.
const projects = [afterSix];

export default function Projects({ preview = false }) {
  return (
    <div className={preview ? styles.wrap : styles.list}>
      {preview && <Link className={styles.all} href="/projects">Спецпроекты Сити Центра ↗</Link>}
      {(preview ? projects.slice(0, 1) : projects).map(project => (
        <Link key={project.href} href={project.href} className={styles.cover}>
          <div className={styles.photo}>
            <Image src={project.cover} fill sizes="(max-width: 720px) 100vw, 50vw" alt={project.alt} />
          </div>
          <div className={styles.copy}>
            <h2>{project.title}</h2>
            <p className={preview ? undefined : 'font-classic text-base lg:text-lg xl:text-xl'}>{project.summary}</p>
            <span className={styles.action}>Читать выпуск →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

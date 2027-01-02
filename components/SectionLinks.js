import Link from 'next/link';
import { fullMenu } from '@/public/data/data';
import styles from '@/styles/SectionLinks.module.css';

const sections = fullMenu.filter(item => ['/event_city', '/projects'].includes(item.link));

export default function SectionLinks({ current, title }) {
  return (
    <div className="container mx-auto px-5 sm:px-0 mt-10">
      <h1 className={`title_main ${styles.heading}`}>{title}</h1>
      <nav aria-label="События и спецпроекты" className={styles.links}>
        {sections.map(({ link, name }) => (
          <Link key={link} href={link} scroll={false} aria-current={current === link ? 'page' : undefined}>
            {name}
          </Link>
        ))}
      </nav>
    </div>
  );
}

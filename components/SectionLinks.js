import Link from 'next/link';
import { fullMenu } from '@/public/data/data';
import styles from '@/styles/SectionLinks.module.css';

const sections = fullMenu.filter(item => ['/event_city', '/projects'].includes(item.link));

export default function SectionLinks({ current }) {
  return (
    <nav aria-label="События и спецпроекты" className={styles.links}>
      {sections.map(({ link, name }) => (
        <Link key={link} href={link} aria-current={current === link ? 'page' : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}

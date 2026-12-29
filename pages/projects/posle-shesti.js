import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { butiks } from '@/public/data/butiks';
import { getButikHref } from '@/utils/butik-routes';
import { afterSix } from '@/components/Projects';
import { reachGoal } from '@/utils/metrika';
import styles from '@/styles/Projects.module.css';

function tenantLink(slug) {
  return getButikHref(butiks.find(item => item.slug === slug));
}

export default function AfterSix() {
  return (
    <Layout title="Куда сходить на свидание в Краснодаре — После шести"
      description="Вечер вдвоём в Сити Центре на Индустриальной, 2. Где поужинать перед сеансом, как заказать еду в кинозал и что надеть на свидание."
      image={afterSix.cover}>
      <article className={styles.story}>
        <header className={styles.cover}>
          <div className={styles.photo}>
            <Image src={afterSix.cover} alt={afterSix.alt} fill priority sizes="(max-width: 720px) 100vw, 50vw" />
          </div>
          <div className={styles.copy}>
            <span className={styles.label}>Сити Центр × {afterSix.title}</span>
            <h1>Куда сходить на свидание в Краснодаре?</h1>
            <p>Встречаемся после шести на Индустриальной, 2. Начнём с ужина, а закончится вечер в последнем ряду кинотеатра.</p>
          </div>
        </header>
        <div className={styles.lead}>
          <p>В журнале «После шести» Алина Вильямсон рассказывает, как для предложения руки и сердца арендовали целый кинозал в Сити Центре. А каким может быть вечер для двоих в обычную пятницу?</p>
          <a className={styles.action} href="https://aftersix.tilda.ws/" target="_blank" rel="noopener noreferrer"
            onClick={() => reachGoal('cc_after_six_magazine_click')}>Открыть журнал «После шести» ↗</a>
        </div>
        <section className={styles.step}>
          <div>
            <span className={styles.label}>01 / Перед встречей</span>
            <h2>Что надеть?</h2>
            <p>В подборке журнала нам приглянулись два варианта. Для ужина сразу после работы загляните в <Link href={tenantLink('weekend-max-mara')}>Weekend Max Mara</Link> за жакетом свободного кроя. Если в планах ещё и прогулка, присмотритесь к тёплым вещам <Link href={tenantLink('bogner')}>Bogner</Link>. Мягкий трикотаж пригодится и в прохладном кинозале.</p>
          </div>
          <Image width={720} height={540} src="/butiks/womenClothing/WeekendMaxMara/4.jpg" alt="Верхняя одежда и сумки в бутике Weekend Max Mara" />
        </section>
        <section className={styles.step}>
          <div>
            <span className={styles.label}>02 / Ужин</span>
            <h2>Столик на двоих</h2>
            <p>Если хочется поболтать до фильма, оставьте на ужин час с небольшим. В <Link href={tenantLink('don-bazilio')}>Don Bazilio</Link> на третьем этаже можно разделить неаполитанскую пиццу из дровяной печи или взять две разные пасты и обменяться тарелками на полпути.</p>
            <p>Выбрали ранний сеанс? Закажите блюда из ресторана прямо в кинозал. Официант принесёт их к вашим креслам.</p>
          </div>
          <Image width={720} height={540} src="/butiks/kafe/DonBazilio/3.jpg" alt="Блюда итальянской кухни в Don Bazilio" />
        </section>
        <section className={styles.step}>
          <div>
            <span className={styles.label}>03 / Кино</span>
            <h2>Последний ряд</h2>
            <p>Кинотеатр <Link href={tenantLink('cinema')}>«МОНИТОР Сити de Luxe»</Link> на том же этаже. Для долгого фильма советуем последний ряд. Здесь кресла с подставками для ног раскладываются горизонтально. Если любите сидеть ближе к экрану, столики для ужина есть и в остальных рядах.</p>
            <a className={styles.action} href="https://kinomonitor.ru/cinemas/111/seances" target="_blank" rel="noopener noreferrer"
              onClick={() => reachGoal('cc_cinema_schedule_click')}>Выбрать сеанс ↗</a>
          </div>
          <Image width={720} height={540} src="/butiks/gameCategory/cinema/4.jpg" alt="Экран и ряды кресел в кинотеатре Сити Центра" />
        </section>
        <footer className={styles.links}>
          <Link href="/projects">← Все спецпроекты</Link>
          <Link href="/contacts">Как добраться ↗</Link>
          <Link href="/parking">Парковка ↗</Link>
        </footer>
      </article>
    </Layout>
  );
}

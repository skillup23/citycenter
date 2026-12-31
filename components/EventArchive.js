import { Fragment } from 'react';
import ImageLink from '@/components/ImageLink';
import Layout from '@/components/Layout';
import { eventArray } from '@/public/data/data';
import eventText from '@/public/event_city/смотреть-фотоотчет.png';
import Image from 'next/image';
import Link from 'next/link';
import SectionLinks from '@/components/SectionLinks';

// Включить только после согласования дат и состава архива.
export const archiveEnabled = process.env.NEXT_PUBLIC_EVENT_ARCHIVE === '1';
const reports = [
  ...eventArray,
  { id: 'champion', link: '/event_city/champion', text: 'Как воспитать чемпиона' },
  { id: 'other_cinema', link: '/event_city/other_cinema', text: 'Другое кино' },
].sort((a, b) => (b.year || 0) - (a.year || 0));
const pageSize = 12;
export const pageCount = Math.ceil(reports.length / pageSize);

function reportUrl(link) {
  return link.startsWith('/') ? link.replace(/\/$/, '') : link;
}

function EventCity({ page = 1 }) {
  const title = page === 1 ? 'События' : `Архив событий — страница ${page}`;
  const items = archiveEnabled ? reports.slice((page - 1) * pageSize, page * pageSize) : eventArray;

  return (
    <Layout
      description={page > 1 ? `Фотоотчёты ТРК «Сити Центр» в Краснодаре, страница ${page}. Мероприятия и встречи в комплексе.` : "События и мероприятия ТРК «Сити Центр» в Краснодаре: выставки, показы мод, концерты, детские праздники и дни рождения комплекса."}
      title={title}>
      <section className="mt-10">
        <div className="lg:container mx-auto">
          <h1 className="title_main mt-10">{title}</h1>
          <SectionLinks current="/event_city" />

          <div className="flex mt-2 flex-wrap gap-y-6 sm:gap-y-14">
            {items.map((item, index) => (
              <Fragment key={item.id}>
                {archiveEnabled && (!index || item.year !== items[index - 1].year) && (
                  <h2 className="w-full text-4xl px-4">{item.year || 'Другие события'}</h2>
                )}
                <div
                  className="w-full sm:w-1/2 md:w-1/3 px-1 md:px-10 flex flex-col items-center mt-10 sm:mt-0"
                >
                  {item.img && <ImageLink
                    href={reportUrl(item.link)}
                    src={item.img}
                    width="128"
                    alt={item.text}
                    cssClass=""
                    target={item.target}
                  />}

                  <h4 className="max-w-[432px] text-center text-3xl md:text-4xl mt-3 sm:mt-6 overflow-hidden whitespace-nowrap text-ellipsis">
                    {item.text}
                  </h4>
                  <Link href={reportUrl(item.link)} target={item.target}>
                    <Image
                      src={eventText}
                      alt={`Смотреть фотоотчёт — ${item.text}`}
                      width={300}
                      sizes="100%"
                      className="m-auto mt-3 sm:mt-6 hover:scale-95 ease-in duration-200"
                    />
                  </Link>
                </div>
              </Fragment>
            ))}
          </div>
          {archiveEnabled && (
            <nav aria-label="Страницы событий" className="flex justify-center gap-6 py-10 text-2xl">
              {Array.from({ length: pageCount }, (_, index) => (
                <Link key={index} aria-current={page === index + 1 ? 'page' : undefined}
                  className={page === index + 1 ? 'underline' : ''}
                  href={index ? '/event_city/page-' + (index + 1) : '/event_city'}>
                  {index + 1}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default EventCity;

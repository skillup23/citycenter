import Image from 'next/image';
import Link from 'next/link';
import { expired, newsHref } from '@/utils/news';

function OneNews({ id, img1, img2, img3, img4, img5, text, url, urltext, slug, expires, now }) {
  return (
    <div
      className="w-full flex flex-col items-start sm:flex-row gap-8 py-8 sm:py-10 flex-wrap border-b-2 scroll-mt-20"
      id={`new${id}`}
    >
      {!img1 ? (
        ''
      ) : (
        <Image
          src={img1}
          alt="Новость"
          width={420}
          sizes="100%"
          priority
          className="w-full sm:w-[30%]"
        />
      )}
      {!img2 ? (
        ''
      ) : (
        <Image
          src={img2}
          alt="Новость"
          width={420}
          sizes="100%"
          priority
          className="w-full sm:w-[30%]"
        />
      )}
      {!img3 ? (
        ''
      ) : (
        <Image
          src={img3}
          alt="Новость"
          width={420}
          sizes="100%"
          priority
          className="w-full sm:w-[30%]"
        />
      )}
      {!img4 ? (
        ''
      ) : (
        <Image
          src={img4}
          alt="Новость"
          width={420}
          sizes="100%"
          priority
          className="w-full sm:w-[30%]"
        />
      )}
      {!img5 ? (
        ''
      ) : (
        <Image
          src={img5}
          alt="Новость"
          width={420}
          sizes="100%"
          priority
          className="w-full sm:w-[30%]"
        />
      )}
      <div className="w-full sm:w-[60%] font-classic text-base lg:text-lg xl:text-xl flex flex-col justify-between gap-12 p-4 sm:p-0">
        <div className="flex flex-col gap-4 text-center sm:text-left">
          {slug && expired({ expires }, now) && <p>Акция завершена</p>}
          {(slug ? text.slice(0, 2) : text).map((item, index) => (
            <p key={index}>{item}</p>
          ))}

          {slug && (
            <Link href={newsHref({ slug })} className="underline underline-offset-4">
              Условия акции
            </Link>
          )}
          {!url ? (
            ''
          ) : (
            <Link href={url} className="mt-2 " target="_blank">
              <p className="underline text-xl text-center sm:text-left text-red-500 hover:text-white">
                {urltext}
              </p>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default OneNews;

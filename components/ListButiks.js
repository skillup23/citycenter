import { categories, getButikHref } from '@/utils/butik-routes';
// components/ListButiks.js
import Link from 'next/link';
import Image from 'next/image';
import text from '../public/butiks/Бренды.png';

const ListButiks = ({ butiks, category, noBrend, children }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 justify-between items-start justify-items-center my-12 md:my-24 mx-5 lg:mr-32 lg:ml-5">
      {butiks &&
        butiks
          .filter((item) => categories(item).includes(category))
          .map((item) => (
            <Link key={item.id} href={getButikHref(item)}
              className="group flex flex-col items-center text-center min-w-0 w-full max-w-[224px]">
              <span className="relative block w-full aspect-[2/1] mb-3">
                <Image src={item.logo} fill alt="" sizes="(max-width: 500px) 44vw, 224px"
                  className="object-contain transition-transform group-hover:scale-105" />
              </span>
              <span className="font-classic text-base sm:text-lg leading-snug break-words max-w-full group-hover:underline">
                {item.name}
              </span>
              <span className="font-classic text-sm text-zinc-300 mt-1">{item.floor}</span>
            </Link>
          ))}
      {!noBrend && (
        <Image
          src={text}
          alt="Бренды"
          width={0}
          height={0}
          sizes="100%"
          className="absolute top-[10%] -right-5 w-1/12 hidden lg:block"
        />
      )}
      {children}
    </div>
  );
};

export default ListButiks;

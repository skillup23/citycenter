import { categories, getButikHref } from '@/utils/butik-routes';
// components/ListButiks.js
import ImageLink from '@/components/ImageLink';
import Image from 'next/image';
import text from '../public/butiks/Бренды.png';

const ListButiks = ({ butiks, category, noBrend, children }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 justify-between items-center justify-items-center lg:justify-items-start my-12 md:my-24 mx-5 lg:mr-32 lg:ml-5">
      {butiks &&
        butiks
          .filter((item) => categories(item).includes(category))
          .map((item) => (
            <ImageLink
              key={item.id}
              href={getButikHref(item)}
              src={item.logo}
              alt={item.name || item.slug || item.url}
            />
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

import EventArchive, { archiveEnabled, pageCount } from '@/components/EventArchive';

export function getStaticPaths() {
  const paths = archiveEnabled ? Array.from({ length: pageCount - 1 }, (_, index) => ({
    params: { archivePage: 'page-' + (index + 2) },
  })) : [];
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { page: Number(params.archivePage.slice(5)) } };
}

export default EventArchive;

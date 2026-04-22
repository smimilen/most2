import { getCatalogByCategory } from '@/data/staticData';
import loadDynamic from 'next/dynamic';

const CatalogSection = loadDynamic(() => import('@/shared/Catalog'));

export const generateMetadata = () => ({
  title: 'Спецтехника из Китая — Каталог',
  description: 'Современная спецтехника из Китая напрямую от заводов-производителей. Доставка по России и СНГ. Гарантия и сопровождение сделки.',
  openGraph: {
    title: 'Спецтехника из Китая — Каталог',
    description: 'Современная спецтехника из Китая напрямую от заводов-производителей. Доставка по России и СНГ.',
    images: [{ url: '/images/technique/concrete.jpg', width: 1200, height: 630, alt: 'Спецтехника из Китая' }],
    type: 'website',
    siteName: 'Оборудование из Китая',
    locale: 'ru_RU',
    url: 'https://kamchatka-china-bridge.ru/technique',
  },
});

const TechniquePage = async () => {
  const items = getCatalogByCategory(3);
  return <CatalogSection data={items} slug='technique' />;
};

export default TechniquePage;

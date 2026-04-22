import { getCatalogByCategory } from '@/data/staticData';
import loadDynamic from 'next/dynamic';

const CatalogSection = loadDynamic(() => import('@/shared/Catalog'));

export const generateMetadata = () => ({
  title: 'Производственные линии из Китая — Каталог',
  description: 'Каталог производственных линий из Китая. Прямые поставки оборудования от производителей, индивидуальный подбор, гарантия.',
  openGraph: {
    title: 'Производственные линии из Китая',
    description: 'Поставки производственных линий из Китая под ключ. Надежный поставщик. Гарантия.',
    url: 'https://kamchatka-china-bridge.ru/lines',
    images: [{ url: '/images/lines/alum.png', width: 1200, height: 630, alt: 'Производственные линии из Китая' }],
    type: 'website',
    siteName: 'Оборудование из Китая',
    locale: 'ru_RU',
  },
});

const LinesPage = async () => {
  const items = getCatalogByCategory(1);
  return <CatalogSection data={items} slug='lines' />;
};

export default LinesPage;

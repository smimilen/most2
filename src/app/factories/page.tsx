import { getCatalogByCategory } from '@/data/staticData';
import loadDynamic from 'next/dynamic';

const CatalogSection = loadDynamic(() => import('@/shared/Catalog'));

export const generateMetadata = () => ({
  title: 'Заводы и мини-заводы из Китая — Поставка, оформление, доставка',
  description: 'Прямые поставки заводов и мини-заводов из Китая. Оформление, доставка, гарантия. Найдём оптимальное решение под ваши задачи. Вся Россия и СНГ.',
  openGraph: {
    title: 'Заводы и мини-заводы из Китая — Поставка, оформление, доставка',
    description: 'Компания "Китайско-Российский Золотой Мост" осуществляет поставки заводов и мини-заводов из Китая.',
    url: 'https://kamchatka-china-bridge.ru/factories',
    images: [{ url: '/images/factories/asphalt.jpg', width: 1200, height: 630, alt: 'Заводы из Китая' }],
    type: 'website',
    siteName: 'Оборудование из Китая',
    locale: 'ru_RU',
  },
});

const FactoriesPage = async () => {
  const items = getCatalogByCategory(2);
  return <CatalogSection data={items} slug='factories' />;
};

export default FactoriesPage;

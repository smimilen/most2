import loadDynamic from 'next/dynamic';
import { getTypes } from '@/data/staticData';

const HeroSection = loadDynamic(() => import('@/shared/Hero'));
const FormSection = loadDynamic(() => import('@/shared/Form'));
const CatalogSection = loadDynamic(() => import('@/shared/Main'));

export const generateMetadata = () => ({
  title: 'Каталог оборудования из Китая',
  description: 'Купить оборудование из Китая напрямую от производителей. Импорт, доставка, гарантия.',
  openGraph: {
    title: 'Каталог оборудования из Китая',
    description: 'Каталог китайского оборудования. Поставка, доставка, гарантия.',
    url: 'https://kamchatka-china-bridge.ru/catalog',
    siteName: 'Китайский мост',
    locale: 'ru_RU',
    type: 'website',
  },
});

const CatalogPage = async () => {
  const catalog = getTypes();

  return (
    <>
      <HeroSection
        title='Каталог оборудования из Китая'
        capture='Компания &lsquo;Китайско-Российский Золотой Мост&rsquo; представляет каталог китайского оборудования. Для&nbsp;удобства вы&nbsp;можете воспользоваться поиском по&nbsp;каталогу. Если вы&nbsp;не&nbsp;нашли желаемого оборудования, то&nbsp;свяжитесь с&nbsp;нами прямо сейчас и&nbsp;мы&nbsp;подберем для вас желаемое оборудование в&nbsp;Китае.'
      />
      <main className='container'>
        <CatalogSection data={catalog} />
        <FormSection
          title='Нужна помощь с&nbsp;выбором?'
          capture='Свяжитесь с&nbsp;нашими специалистами, они предоставят вам бесплатную консультацию и&nbsp;помогут сделать правильный выбор'
        />
      </main>
    </>
  );
};

export default CatalogPage;

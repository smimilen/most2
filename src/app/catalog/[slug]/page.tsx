import CatalogSection from '@/shared/Catalog';
import { getCatalogByTypeSlug, getTypeBySlug } from '@/data/staticData';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const type = getTypeBySlug(slug);

  if (!type) {
    return {
      title: 'Каталог оборудования из Китая',
      description: 'Каталог китайского оборудования. Поставка, доставка, гарантия.',
    };
  }

  return {
    title: `${type.name} — Оборудование из Китая | Каталог`,
    description: `Купить ${type.name} напрямую от китайских производителей. Официальная поставка, доставка по России и СНГ, гарантия.`,
    openGraph: {
      title: `${type.name} — Оборудование из Китая | Каталог`,
      description: `Купить ${type.name} напрямую от производителей. Официальная поставка и доставка по России.`,
      url: `https://kamchatka-china-bridge.ru/catalog/${slug}`,
      type: 'website',
    },
  };
};

const ItemSection = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const items = getCatalogByTypeSlug(slug);

  return <CatalogSection data={items} slug={slug} />;
};

export default ItemSection;

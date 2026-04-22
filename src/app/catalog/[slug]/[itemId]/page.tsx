import { getItemById } from '@/data/staticData';
import CardSection from '@/shared/Card';
import { itemSchema } from '@/shared/schemas/item.schema';
import { notFound } from 'next/navigation';

type Params = { slug: string; itemId: string };

export const generateMetadata = async ({
  params,
}: {
  params: Promise<Params>;
}) => {
  const { itemId } = await params;
  const id = Number(itemId);
  const item = getItemById(id);

  if (!item) {
    return { title: 'Оборудование не найдено', description: 'Страница не найдена' };
  }

  const cleanDesc = item.description
    ? item.description
        .replace(/(<([^>]+)>)/gi, '')
        .replace(/&[a-z]+;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 140)
    : `Купить ${item.name} из Китая с гарантией.`;

  return {
    title: `${item.name} — Оборудование из Китая`,
    description: cleanDesc,
    openGraph: {
      images: item.image ? [{ url: item.image, alt: item.name }] : [],
    },
  };
};

const CardPage = async ({ params }: { params: Promise<Params> }) => {
  const { itemId } = await params;
  const id = Number(itemId);

  if (Number.isNaN(id)) notFound();

  const raw = getItemById(id);
  if (!raw) notFound();

  const parsed = itemSchema.safeParse(raw);
  if (!parsed.success) notFound();

  return <CardSection item={parsed.data} />;
};

export default CardPage;

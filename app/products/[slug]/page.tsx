import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCT_CATEGORIES, PRODUCT_DETAILS } from "@/app/lib/content";
import Reveal from "@/app/components/motion/Reveal";
import ProductItemList from "@/app/components/ProductItemList";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({ slug: category.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = PRODUCT_DETAILS[slug];
  if (!detail) return {};

  return {
    title: `${detail.title} | Mavio Global`,
    description: detail.intro,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const detail = PRODUCT_DETAILS[slug];

  if (!detail) {
    notFound();
  }

  return (
    <>
      <section className="relative h-[50vh] min-h-[22rem] overflow-hidden">
        <Image
          src={detail.image}
          alt={detail.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim/95 via-scrim/40 to-scrim/20" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-12 pt-36 lg:px-8">
          <Reveal>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-scrim-gold hover:text-scrim-gold-bright"
            >
              ← All products
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-scrim-foreground sm:text-5xl">
              {detail.title}
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <Reveal>
          <p className="max-w-3xl text-lg leading-relaxed text-slate">
            {detail.intro}
          </p>
        </Reveal>

        {detail.items.length > 0 && <ProductItemList items={detail.items} />}
      </section>

      <section className="border-t border-gold/10 py-16">
        <Reveal>
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
              Sourcing for your next shipment?
            </h2>
            <Link
              href="mailto:contact@mavioglobal.com"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-bright via-gold to-gold-dark px-6 py-3 text-sm font-semibold text-scrim transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
            >
              Request a Quote
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

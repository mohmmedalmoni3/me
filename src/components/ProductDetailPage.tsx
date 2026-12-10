import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactLinks, type Dict } from '../data/content';
import { useLang } from '../context/LangContext';

type PaidProduct = Dict['paidProducts']['items'][number];

export default function ProductDetailPage({ product }: { product: PaidProduct }) {
  const { dict, isRtl, lang, toggle } = useLang();
  const copy = dict.paidProducts;
  const message = copy.whatsappMessage.replace('{product}', product.title);
  const whatsappHref = `${contactLinks.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`min-h-screen bg-bg text-ink ${isRtl ? 'font-arabic' : 'font-display'}`}>
      <div className="container mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <a href="/#work" className="inline-flex items-center gap-2 text-sm text-ink/65 transition-colors hover:text-ink">
            {isRtl ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}
            {copy.backToProducts}
          </a>
          <button type="button" onClick={toggle} className="rounded-full border border-line px-4 py-2 text-sm text-ink/70 transition-colors hover:border-line-hi hover:text-ink">
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>

        <motion.main
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          <div className="overflow-hidden rounded-3xl border border-line bg-panel">
            {product.image ? (
              <img src={product.image} alt={product.title} className="aspect-[4/3] w-full object-cover" />
            ) : (
              <div role="img" aria-label={product.title} className="flex aspect-[4/3] items-center justify-center bg-[radial-gradient(ellipse_at_center,_rgba(147,51,234,0.24),_transparent_58%),linear-gradient(135deg,_#171329,_#090912)]">
                <span className="text-6xl text-violet-300/80">✦</span>
              </div>
            )}
          </div>

          <div className="pt-1">
            <span className="inline-flex rounded-full border border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-mist">{product.category}</span>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">{product.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-ink/70">{product.hint}</p>

            <div className="mt-6 inline-flex rounded-2xl border border-line bg-panel px-5 py-3 text-3xl font-bold tracking-wide text-ink">{product.price}</div>

            <section className="mt-9">
              <h2 className="text-xl font-bold">{copy.detailsHeading}</h2>
              <div className="mt-4 whitespace-pre-line text-[0.95rem] leading-8 text-ink/75">{product.desc}</div>
            </section>

            <section className="mt-8">
              <h2 className="text-xl font-bold">{copy.featuresHeading}</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.features.map((feature) => (
                  <span key={feature} className="rounded-full border border-line px-3 py-2 text-xs text-ink/70">{feature}</span>
                ))}
              </div>
            </section>

            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-4 text-base font-bold text-white transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:w-auto">
              <MessageCircle size={20} />
              {copy.contactWhatsApp}
            </a>
          </div>
        </motion.main>
      </div>
    </div>
  );
}

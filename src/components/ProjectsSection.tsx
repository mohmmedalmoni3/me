import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useLang } from '../context/LangContext';

function ProjectThumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="h-40 md:h-52 w-full"
        style={{ background: 'linear-gradient(135deg, rgba(215,226,234,0.10), rgba(215,226,234,0.02))' }}
      />
    );
  }

  return (
    <div className="h-40 md:h-52 w-full overflow-hidden bg-black/30">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </div>
  );
}

export default function ProjectsSection() {
  const { dict, isRtl } = useLang();

  return (
    <section id="work" className="relative z-10 bg-bg py-28 md:py-32 border-t border-line">
      <div className="container mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <div className="font-display text-xs uppercase tracking-[0.24em] text-mist">{dict.projects.label}</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-ink">{dict.projects.title}</h2>
          <p className="mt-4 text-[0.95rem] text-ink/60 leading-relaxed">{dict.projects.sub}</p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
          {dict.projects.items.map((p, i) => (
            <motion.article
              key={p.title}
              data-cursor={p.link ? 'project' : undefined}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-200 hover:border-line-hi ${
                p.featured ? 'md:col-span-2' : ''
              }`}
            >
              <ProjectThumb src={p.image} alt={p.title} />
              <div className="p-6 md:p-7">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-display text-[10px] uppercase tracking-[0.08em] text-mist border border-line rounded-full px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-xl md:text-2xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/55">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="font-display text-[10px] uppercase tracking-[0.08em] text-ink/50">
                      {t}
                      {t !== p.stack[p.stack.length - 1] && <span className="mx-1.5 text-mist">/</span>}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-medium text-ink transition-opacity duration-200 hover:opacity-70"
                  >
                    {dict.projects.viewLive} <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-24 border-t border-line pt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <div className="font-display text-xs uppercase tracking-[0.24em] text-mist">{dict.paidProducts.label}</div>
            <h3 className="mt-4 font-display text-3xl md:text-4xl font-bold text-ink">{dict.paidProducts.title}</h3>
            <p className="mt-4 text-[0.95rem] text-ink/60 leading-relaxed">{dict.paidProducts.sub}</p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {dict.paidProducts.items.map((product, i) => (
              <motion.a
                key={product.slug}
                href={`/?product=${product.slug}`}
                aria-label={`${product.title}. ${dict.paidProducts.viewDetails}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative block overflow-hidden rounded-2xl border border-line bg-panel p-6 md:p-8 transition-all duration-200 hover:border-line-hi hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${dict.paidProducts.items.length === 1 ? 'md:col-span-2' : ''}`}
              >
                <div className="mb-5">
                  {product.image ? (
                    <img src={product.image} alt={product.title} loading="lazy" className="aspect-[16/9] w-full rounded-xl bg-black/20 object-cover" />
                  ) : (
                    <div
                      role="img"
                      aria-label={product.title}
                      className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_center,_rgba(147,51,234,0.24),_transparent_58%),linear-gradient(135deg,_#171329,_#090912)]"
                    >
                      <ShieldCheck aria-hidden="true" className="h-14 w-14 text-violet-300/80 drop-shadow-[0_0_24px_rgba(168,85,247,0.45)]" />
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-display text-[10px] uppercase tracking-[0.08em] text-mist border border-line rounded-full px-2.5 py-1">{product.category}</span>
                    <span className="font-display text-2xl md:text-3xl font-bold tracking-wide text-ink">{product.price}</span>
                  </div>
                </div>
                <h4 className="mt-6 font-display text-xl md:text-2xl font-bold text-ink">{product.title}</h4>
                <p className="mt-3 min-h-12 text-[0.9rem] leading-relaxed text-ink/65">{product.hint}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors group-hover:text-violet-200">
                  {dict.paidProducts.viewDetails}
                  {dict.paidProducts.items.length > 0 && (isRtl ? <ArrowLeft size={16} /> : <ArrowUpRight size={16} />)}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

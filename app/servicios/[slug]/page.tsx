import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadAloud from "@/components/ReadAloud";
import ServiceIcon from "@/components/ServiceIcon";
import { getAllPosts } from "@/lib/posts";
import { getService, services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: { absolute: `${service.title} | Alexander Atarama` },
    description: service.description,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { type: "website", title: service.title, description: service.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const url = `${site.url}/servicios/${service.slug}`;
  const related = getAllPosts().filter((p) => service.related.includes(p.slug));
  const others = services.filter((s) => s.slug !== service.slug);
  const contact = whatsappLink(service.whatsappText);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        serviceType: service.name,
        description: service.description,
        url,
        provider: { "@type": "ProfessionalService", "@id": `${site.url}/#business`, name: "SoftHard México" },
        areaServed: [{ "@type": "Country", name: "México" }, { "@type": "Place", name: "Todo el mundo (servicio remoto)" }],
        availableLanguage: ["es", "en"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: site.url },
          { "@type": "ListItem", position: 2, name: "Servicios", item: `${site.url}/#servicios` },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/#servicios" className={styles.back}>
        <span aria-hidden>←</span> Inicio
      </Link>
      <main id="main" className={styles.page}>
        <div id="service-body">
          <header className={styles.hero}>
            <p className={styles.kicker} data-no-read>
              <ServiceIcon icon={service.icon} size={20} /> {service.name}
            </p>
            <h1 className={styles.title}>{service.title}</h1>
            <p className={styles.lead}>{service.lead}</p>
            <div className={styles.actions} data-no-read>
              <a className={styles.primary} href={contact} target="_blank" rel="noopener noreferrer">
                Cotiza por WhatsApp <span aria-hidden>↗</span>
              </a>
              <span className={styles.note}>Sin compromiso · Respuesta directa conmigo</span>
            </div>
            <div className={styles.listen}><ReadAloud targetId="service-body" /></div>
          </header>

          <section className={styles.block} aria-labelledby="para-quien">
            <h2 id="para-quien">¿Para quién es?</h2>
            <ul className={styles.checks}>
              {service.forWho.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          <section className={styles.block} aria-labelledby="incluye">
            <h2 id="incluye">Qué incluye</h2>
            <div className={styles.grid}>
              {service.includes.map((i) => (
                <div key={i.title} className={styles.card}>
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.block} aria-labelledby="como-trabajo">
            <h2 id="como-trabajo">Cómo trabajo</h2>
            <ol className={styles.steps}>
              {service.process.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.block} aria-labelledby="preguntas">
            <h2 id="preguntas">Preguntas frecuentes</h2>
            {service.faqs.map((f) => (
              <details key={f.q} className={styles.faq}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        </div>

        {related.length > 0 && (
          <section className={styles.block} aria-labelledby="lecturas" data-no-read>
            <h2 id="lecturas">Lecturas recomendadas</h2>
            <ul className={styles.links}>
              {related.map((p) => (
                <li key={p.slug}><Link href={`/${p.slug}`}>{p.title} <span aria-hidden>→</span></Link></li>
              ))}
            </ul>
          </section>
        )}

        <aside className={styles.cta} data-no-read aria-labelledby="cta-title">
          <p id="cta-title" className={styles.ctaTitle}>Cuéntame tu proyecto</p>
          <p className={styles.ctaText}>
            Te respondo personalmente y te digo, sin compromiso, cómo lo resolvería y cuánto costaría.
          </p>
          <a className={styles.ctaButton} href={contact} target="_blank" rel="noopener noreferrer">
            Escríbeme por WhatsApp <span aria-hidden>↗</span>
          </a>
          <p className={styles.ctaNote}>Atiendo en todo México y el mundo, de forma remota</p>
        </aside>

        <nav className={styles.others} aria-label="Otros servicios" data-no-read>
          <p>Otros servicios</p>
          <ul>
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className={styles.other}>
                  <ServiceIcon icon={s.icon} size={22} /> {s.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}

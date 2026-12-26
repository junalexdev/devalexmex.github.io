import Image from "next/image";
import { Fragment } from "react";
import StickyNav from "@/components/StickyNav";
import Section from "@/components/Section";
import SectionBlog from "@/components/SectionBlog";
import SectionMedia from "@/components/SectionMedia";
import AppLink from "@/components/AppLink";
import ReadAloud from "@/components/ReadAloud";
import SocialIcon from "@/components/SocialIcon";
import VideoIntro from "@/components/VideoIntro";
import BookSection from "@/components/BookSection";
import { getAllPosts } from "@/lib/posts";
import { hasBook, hasVideo, navItems, site } from "@/lib/site";
import styles from "./page.module.css";

export const revalidate = 300; // ISR: la portada se regenera como máximo cada 5 min

/** Convierte [texto](url) en enlaces dentro de un párrafo. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <a key={i} href={m[2]} className={styles.inlineLink} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

export default function Home() {
  const posts = getAllPosts();
  const { about, talk, projects, experience, certifications, bio, media, research } = site;
  const { video } = site;
  // Sin video, la sección solo aparece en desarrollo para ver el espacio reservado.
  const showVideo = hasVideo() || process.env.NODE_ENV !== "production";
  const videoPoster = video.poster || (video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg` : `${site.url}${about.photo}`);
  const { book } = site;
  const showBook = hasBook() || process.env.NODE_ENV !== "production";
  const initials = site.name.split(" ").filter((w) => !w.endsWith(".")).map((w) => w[0]).join("").slice(0, 2);

  // Datos estructurados para Google: quién eres, qué ofreces y dónde.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: "Alexander Atarama",
        honorificPrefix: "Ing.",
        jobTitle: about.headline,
        url: site.url,
        image: about.photo ? `${site.url}${about.photo}` : undefined,
        knowsAbout: ["Desarrollo web", "Desarrollo de software", "Ciberseguridad", "Desarrollo seguro", "Soporte técnico", "Soporte de sistemas en hotelería", "Oracle OPERA PMS", "Oracle MICROS POS"],
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: c.issuer },
          dateCreated: c.date,
        })),
        worksFor: { "@id": `${site.url}/#business` },
        sameAs: about.socials.filter((s) => s.kind !== "whatsapp").map((s) => s.href),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#business`,
        name: "SoftHard México",
        description: site.description,
        logo: `${site.url}/images/logo.jpg`,
        url: site.url,
        image: about.photo ? `${site.url}${about.photo}` : undefined,
        telephone: "+529986547219",
        founder: { "@id": `${site.url}/#person` },
        address: { "@type": "PostalAddress", addressRegion: "Quintana Roo", addressCountry: "MX" },
        areaServed: [{ "@type": "Country", name: "México" }, { "@type": "Place", name: "Todo el mundo (servicio remoto)" }],
        knowsAbout: ["Desarrollo web", "Software a medida", "Ciberseguridad", "Soporte técnico"],
      },
      // Video de presentación (aparece en los resultados de video de Google)
      ...(hasVideo() && video.uploadDate
        ? [{
            "@type": "VideoObject",
            name: video.title,
            description: video.description,
            thumbnailUrl: videoPoster.startsWith("http") ? videoPoster : `${site.url}${videoPoster}`,
            uploadDate: video.uploadDate,
            inLanguage: "es-MX",
            ...(video.isoDuration ? { duration: video.isoDuration } : {}),
            ...(video.youtubeId
              ? { embedUrl: `https://www.youtube.com/embed/${video.youtubeId}` }
              : { contentUrl: `${site.url}${video.src}` }),
            author: { "@id": `${site.url}/#person` },
          }]
        : []),
      // Libro
      ...(hasBook()
        ? [{
            "@type": "Book",
            name: book.title,
            ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
            description: book.paragraphs[0],
            author: { "@id": `${site.url}/#person` },
            inLanguage: book.details.language,
            url: `${site.url}/#libro`,
            ...(book.cover ? { image: `${site.url}${book.cover}` } : {}),
            ...(book.details.isbn ? { isbn: book.details.isbn } : {}),
            ...(book.details.pages ? { numberOfPages: book.details.pages } : {}),
            ...(book.details.published ? { datePublished: book.details.published } : {}),
            ...(book.details.formats.length ? { bookFormat: book.details.formats.map((f) => /kindle|digital|ebook|pdf/i.test(f) ? "https://schema.org/EBook" : /audio/i.test(f) ? "https://schema.org/AudiobookFormat" : "https://schema.org/Paperback") } : {}),
          }]
        : []),
      // Proyectos de software propios (los que tienen repositorio de código)
      ...projects
        .filter((p) => p.kind.includes("Código abierto"))
        .map((p) => ({
          "@type": "SoftwareApplication",
          name: p.title,
          description: p.description,
          applicationCategory: "SecurityApplication",
          operatingSystem: "Windows, Linux, macOS",
          license: "https://opensource.org/licenses/MIT",
          offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
          image: p.image ? `${site.url}${p.image}` : undefined,
          url: p.ctas[0]?.href,
          author: { "@id": `${site.url}/#person` },
        })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <StickyNav items={navItems()} />
      <main id="main" className={styles.page}>
        {/* Sobre mí */}
        <Section id="about" padded={false} className={styles.aboutSection}>
          <div className={styles.aboutGrid}>
            <div id="about-text" className={styles.aboutCopy}>
              <p className={styles.availability} data-no-read>
                <span className={styles.pulse} aria-hidden />
                {about.availability}
              </p>
              <h1 className={styles.name}>{site.name}</h1>
              <p className={styles.headline}>{about.headline}</p>
              <p className={styles.statement}>
                {about.statement.split(/\*([^*]+)\*/g).map((part, i) =>
                  i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
                )}
              </p>
              <p className={styles.aboutIntro}>{about.intro}</p>
              <ul className={styles.skills} aria-label="Servicios y tecnologías" data-no-read>
                {about.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <div className={styles.heroActions} data-no-read>
                {about.ctas.map((c, i) => {
                  const external = /^https?:/.test(c.href);
                  return (
                    <a
                      key={c.label}
                      href={c.href}
                      className={i === 0 ? styles.buttonPrimary : styles.buttonSecondary}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.label} <span aria-hidden>{external ? "↗" : "↓"}</span>
                    </a>
                  );
                })}
              </div>
              <div className={styles.listen}><ReadAloud targetId="about-text" /></div>
            </div>
            <div className={styles.photoColumn}>
            <div className={styles.photoWrap}>
              <div className={styles.imageContainer}>
                {about.photo ? (
                  <Image src={about.photo} alt={`${site.name}, ${about.headline.toLowerCase()} en México`} fill priority sizes="(max-width: 768px) 220px, 340px" className={styles.aboutImage} />
                ) : (
                  <span className={styles.initials} aria-hidden>{initials}</span>
                )}
              </div>
              <span className={styles.shieldBadge} title="Desarrollo seguro" aria-hidden>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
            </div>
              <ul className={styles.socialsContainer} data-no-read>
                {about.socials.map((s) => (
                  <li key={s.kind}>
                    <a className={styles.socialLink} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.kind}>
                      <SocialIcon kind={s.kind} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Video de presentación */}
        {showVideo && (
          <Section id="conoceme">
            <h2>Conóceme en un minuto</h2>
            <p className={styles.intro}>{video.description}</p>
            <VideoIntro
              title={video.title}
              youtubeId={video.youtubeId || undefined}
              src={video.src || undefined}
              poster={video.poster || undefined}
              duration={video.duration || undefined}
            />
          </Section>
        )}

        {/* Escritos */}
        <Section id="writing">
          <h2>Escritos</h2>
          <p className={styles.intro}>{site.writing.intro}</p>
          <SectionBlog posts={posts.slice(0, site.writing.homeLimit)} search={false} />
          {posts.length > site.writing.homeLimit && (
            <AppLink href="/escritos" label={`Ver todos los artículos (${posts.length})`} />
          )}
        </Section>

        {/* Charla */}
        {talk && (
          <Section id="talk">
            <h2>{talk.title}</h2>
            <ReadAloud targetId="talk" />
            <p>{talk.text}</p>
            <AppLink href={talk.cta.href} label={talk.cta.label} />
          </Section>
        )}

        {/* Proyectos */}
        {projects.length > 0 && (
          <Section id="proyectos">
            <h2>Proyectos</h2>
            <p className={styles.intro}>
              Software y sitios web que he desarrollado, con la seguridad como parte del diseño.
            </p>
            <div className={styles.projectGrid}>
              {projects.map((p) => (
                <article key={p.title} className={styles.projectCard}>
                  {p.image && (
                    <div className={styles.projectImage}>
                      <Image src={p.image} alt={`${p.title}: ${p.kind.toLowerCase()}`} fill sizes="(max-width: 768px) 100vw, 480px" />
                    </div>
                  )}
                  <div className={styles.projectBody}>
                    <p className={styles.projectKind}>{p.kind}</p>
                    <h3 className={styles.projectTitle}>{p.title}</h3>
                    <p className={styles.projectText}>{p.description}</p>
                    <ul className={styles.projectTags} aria-label="Tecnologías">
                      {p.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <div className={styles.projectLinks}>
                      {p.ctas.map((c) => (
                        <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                          {c.label} <span aria-hidden>↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        {/* Experiencia */}
        {experience.length > 0 && (
          <Section id="experiencia">
            <h2>Experiencia</h2>
            <p className={styles.intro}>
              Soporte de sistemas en hotelería, soporte técnico y desarrollo web, con certificaciones en redes y ciberseguridad.
            </p>
            <ol className={styles.timeline}>
              {experience.map((e) => (
                <li key={e.company + e.start} className={styles.timelineItem}>
                  <p className={styles.projectKind}>
                    <time dateTime={e.start}>{e.period}</time> · {e.place}
                  </p>
                  <h3 className={styles.projectTitle}>{e.role}</h3>
                  <p className={styles.timelineCompany}>{e.company}</p>
                  <p className={styles.projectText}>{e.summary}</p>
                  <ul className={styles.timelineList}>
                    {e.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  <ul className={styles.projectTags} aria-label="Herramientas">
                    {e.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
            {certifications.length > 0 && (
              <>
                <h3 className={styles.certTitle}>Certificaciones</h3>
                <ul className={styles.certList}>
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <strong>{c.name}</strong> · {c.issuer} · <time dateTime={c.date}>{c.date.split("-").reverse().join("/")}</time>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Section>
        )}

        {/* Libro */}
        {showBook && (
          <Section id="libro">
            <h2>Mi libro</h2>
            <BookSection book={book} author="Alexander Atarama" />
          </Section>
        )}

        {/* Biografía */}
        {bio.length > 0 && (
          <Section id="bio">
            <h2>Biografía</h2>
            <ReadAloud targetId="bio" />
            {bio.map((p, i) => <p key={i}><RichText text={p} /></p>)}
          </Section>
        )}

        {/* Medios */}
        {media.items.length > 0 && (
          <Section id="media">
            <h2>Medios</h2>
            <p className={styles.intro}>{media.intro}</p>
            <SectionMedia items={media.items} />
          </Section>
        )}

        {/* Investigación */}
        {research && (
          <Section id="research">
            <h2>Investigación</h2>
            <p>{research.text}</p>
            <AppLink href={research.cta.href} label={research.cta.label} />
          </Section>
        )}
      </main>
    </>
  );
}

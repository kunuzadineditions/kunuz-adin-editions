import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { chapters, EDITION_PATH, EDITION_ISBN, chapterHref, referencesHref } from "@/lib/les-sources-ramadan";

// This route is an editorial preview. Do not merge until the public material
// has been approved and the production URLs tested. No paid material is bundled here.
export const metadata: Metadata = {
  title: "LES SOURCES — Ramadan",
  description: "Le compagnon numérique du livret Ramadan — L’école du croyant.",
  robots: { index: false, follow: false },
};
type Props = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["ramadan"] },
    ...chapters.map(({ id }) => ({ slug: ["ramadan", id] })),
    { slug: ["ramadan", "references"] },
  ];
}

const linkStyle = "inline-flex min-h-11 items-center gap-2 text-gold hover:text-gold-light underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";
const cardStyle = "group flex flex-col gap-3 bg-card border border-border rounded-sm p-5 sm:p-6 hover:border-gold/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";

function PreviewNotice() {
  return <aside className="mb-8 border border-gold/30 bg-card px-4 py-3 text-sm text-text-secondary" role="status">
    Prévisualisation éditoriale. Les textes détaillés, les références complètes et les ressources du Pack sont en cours de validation. Aucun achat ni compte n’est nécessaire pour consulter cette prévisualisation.
  </aside>;
}

function Title({ children, description }: { children: React.ReactNode; description: string }) {
  return <div className="mb-8 sm:mb-12">
    <p className="font-display text-xl text-gold mb-3">LES SOURCES</p>
    <h1 className="font-display text-4xl sm:text-6xl leading-tight mb-4">{children}</h1>
    <p className="text-text-secondary max-w-2xl leading-relaxed">{description}</p>
  </div>;
}

export default async function SourcesPage({ params }: Props) {
  const { slug = [] } = await params;
  if (slug.length > 2 || (slug.length && !["ramadan", "ramadan-1448"].includes(slug[0]))) notFound();
  const sub = slug[1];
  const chapter = chapters.find((item) => item.id === sub);
  if (sub && sub !== "references" && !chapter) notFound();
  // Preserve any links to the initial development path without advertising a year.
  if (slug[0] === "ramadan-1448") permanentRedirect(sub ? `${EDITION_PATH}/${sub}` : EDITION_PATH);

  return <section className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
    {slug.length === 0 ? <>
      <Title description="Retrouve les parcours numériques associés aux ouvrages de Kunuz Adin Éditions.">Les compagnons de lecture</Title>
      <PreviewNotice />
      <Link href={EDITION_PATH} className={cardStyle}>
        <p className="text-gold text-sm">Ramadan</p>
        <h2 className="font-display text-3xl">L’école du croyant</h2>
        <p className="text-text-secondary">Les 14 chapitres du livret, leurs références et leurs prolongements.</p>
        <span className="text-gold group-hover:text-gold-light">Accéder au parcours →</span>
      </Link>
      <Link href="/aux-sources" className={linkStyle + " mt-6"}>Aux sources de la chaîne du savoir</Link>
    </> : !sub ? <>
      <Link href="/les-sources" className={linkStyle + " mb-5"}>← Tous les parcours</Link>
      <Title description="Sélectionne le chapitre que tu lis pour retrouver ses références et ses compléments.">Ramadan — L’école du croyant</Title>
      <PreviewNotice />
      <ol className="grid gap-3 sm:grid-cols-2" aria-label="Les 14 chapitres">
        {chapters.map((item) => <li key={item.id}>
          <Link href={chapterHref(item.id)} className={cardStyle + " h-full"}>
            <div className="flex items-start gap-4">
              <span className="tabular-nums text-gold pt-1 text-sm">{item.id}</span>
              <div><h2 className="font-display text-2xl leading-snug">{item.title}</h2>
              <p className="text-text-secondary text-sm leading-relaxed mt-2">{item.theme}</p></div>
            </div>
            <span className="text-gold ml-8 text-sm">Ouvrir le chapitre →</span>
          </Link>
        </li>)}
      </ol>
      <Link href={referencesHref} className={linkStyle + " mt-8"}>Consulter les références</Link>
      <p className="text-xs text-text-secondary mt-6">Livret : ISBN {EDITION_ISBN}</p>
    </> : sub === "references" ? <>
      <Link href={EDITION_PATH} className={linkStyle + " mb-5"}>← Sommaire</Link>
      <Title description="Repères bibliographiques du parcours, en attente de la vérification éditoriale complète.">Références</Title>
      <PreviewNotice />
      <ol className="divide-y divide-border border-y border-border">
        {chapters.map((item) => <li key={item.id} className="py-4">
          <Link href={chapterHref(item.id)} className={linkStyle}>{item.id} · {item.title}</Link>
          <p className="text-sm text-text-secondary mt-1">{item.reference}</p>
        </li>)}
      </ol>
    </> : chapter ? <>
      <Link href={EDITION_PATH} className={linkStyle + " mb-5"}>← Sommaire</Link>
      <Title description={chapter.theme}>{chapter.id} · {chapter.title}</Title>
      <PreviewNotice />
      <div className="border border-border bg-card p-5 sm:p-8 rounded-sm">
        <h2 className="font-display text-2xl mb-3">Repère bibliographique</h2>
        <p className="text-text-secondary">{chapter.reference}</p>
        <Link href={referencesHref} className={linkStyle + " mt-4"}>Toutes les références</Link>
      </div>
      <nav className="mt-8 flex justify-between gap-4 flex-wrap" aria-label="Navigation entre chapitres">
        {Number(chapter.id) > 1 ? <Link className={linkStyle} href={chapterHref(chapters[Number(chapter.id)-2].id)}>← Chapitre précédent</Link> : <span />}
        {Number(chapter.id) < chapters.length ? <Link className={linkStyle} href={chapterHref(chapters[Number(chapter.id)].id)}>Chapitre suivant →</Link> : <Link className={linkStyle} href={EDITION_PATH}>Retour au sommaire →</Link>}
      </nav>
    </> : null}
  </section>;
}

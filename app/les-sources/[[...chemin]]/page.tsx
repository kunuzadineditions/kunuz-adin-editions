import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { sourcesAccess } from "@/lib/les-sources-preview";

export const dynamic = "force-dynamic";

const ROOT = "/les-sources";
const RAMADAN = ROOT + "/ramadan-1448";
const modules = [
  ["01", "Pourquoi Allāh nous a-t-Il prescrit le jeûne ?", "La taqwā et le sens du jeûne.", "Comprendre la finalité du jeûne et les preuves.", "Audio et mise en situation"],
  ["02", "Une terre qui sait recevoir", "Préparer son cœur à recevoir le savoir.", "La parabole des trois terres et son explication.", "Film pédagogique et activité familiale"],
  ["03", "Pour qui accomplis-tu tes œuvres ?", "La sincérité dans les actes d’adoration.", "L’intention, la discrétion et les différentes formes de ṣadaqa.", "Atelier sur la sincérité"],
  ["04", "Le jeûne est un bouclier", "Préserver sa langue et les droits des autres.", "Le comportement du jeûneur et les preuves.", "Situations pratiques et quiz"],
  ["05", "Ne désespère jamais de la miséricorde d’Allāh", "Revenir sincèrement vers Allāh.", "Les conditions du repentir et les droits d’autrui.", "Audio et fiche personnelle"],
  ["06", "La Salât, avant toute œuvre surérogatoire", "Donner la priorité aux obligations.", "La place de la Salât et les situations à clarifier.", "Support pédagogique sur les habitudes de Salât"],
  ["07", "Le Qur’ān, un guide pour ta vie", "Apprendre, comprendre et mettre en pratique.", "La récitation, la connaissance et les explications reconnues.", "Parcours d’étude et quiz"],
  ["08", "La patience, bien au-delà de la faim", "La patience dans toutes les situations.", "Les trois formes de patience.", "Audio et exemples pratiques"],
  ["09", "Le dhikr et les douʿāʾ", "Évoquer et invoquer Allāh.", "Les évocations, leur sens et les invocations authentiques.", "Parcours de mémorisation"],
  ["10", "Les œuvres que personne ne voit", "Donner sans attendre de reconnaissance.", "La ṣadaqa, la constance et le bon comportement.", "Atelier familial de générosité"],
  ["11", "Lorsque Ramadan approche de sa fin", "Profiter des dix dernières nuits.", "Les dix dernières nuits, l’iʿtikāf et les dispenses.", "Planificateur et film d’explication"],
  ["12", "Une nuit meilleure que mille mois", "Rechercher Laylat al-Qadr.", "Les enseignements de la sourate Al-Qadr et les douʿāʾ.", "Audio et fiche de révision"],
  ["13", "Terminer Ramadan dans la reconnaissance", "Remercier Allāh et préserver ses acquis.", "La zakāt al-fiṭr, le pardon et Shawwāl.", "Liste pratique et vidéo"],
  ["14", "Et maintenant ?", "Poursuivre les bonnes habitudes après Ramadan.", "La constance et les enseignements à appliquer toute l’année.", "Suivi privé et imprimable"],
] as const;

type PageProps = { params: Promise<{ chemin?: string[] }> };

export const metadata: Metadata = {
  title: "LES SOURCES — Ramadan",
  description: "Le compagnon numérique du livret Ramadan — L’école du croyant.",
  robots: { index: false, follow: false },
};

const linkStyle = "inline-flex min-h-11 items-center gap-2 text-gold hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";

function PreviewNotice() {
  return <p role="status" className="mb-8 rounded border border-gold/30 bg-card px-4 py-3 text-sm text-text-secondary">Version de préparation. Les enseignements, références et ressources seront proposés après validation éditoriale ; aucun accès Pack n’est encore activé.</p>;
}

export default async function SourcesPage({ params }: PageProps) {
  const authorization = (await headers()).get("authorization");
  const access = sourcesAccess(authorization, process.env);
  if (access !== "public" && access !== "preview") notFound();
  const { chemin = [] } = await params;
  if (chemin.length > 2 || (chemin.length > 0 && chemin[0] !== "ramadan-1448")) notFound();
  const id = chemin[1];
  const index = modules.findIndex((m) => m[0] === id);
  if (id && id !== "references" && index < 0) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
      <nav aria-label="Fil d’Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-text-secondary">
        <Link href={ROOT} className={linkStyle}>Les Sources</Link>
        {chemin.length > 0 && <><span aria-hidden="true">/</span><Link href={RAMADAN} className={linkStyle}>Ramadan</Link></>}
      </nav>
      <PreviewNotice />
      {chemin.length === 0 ? (
        <section>
          <h1 className="font-display text-5xl text-gold sm:text-6xl">Les Sources</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-text-secondary">Prolonge les enseignements de nos ouvrages, à ton rythme.</p>
          <Link href={RAMADAN} className="mt-8 block rounded-lg border border-border bg-card p-6 hover:border-gold focus-visible:outline focus-visible:outline-gold">
            <h2 className="font-display text-3xl text-text">Ramadan — L’école du croyant</h2>
            <p className="mt-2 text-text-secondary">14 modules pour apprendre, comprendre et mettre en pratique.</p>
            <span className="mt-5 inline-block text-gold">Découvrir le parcours →</span>
          </Link>
          <Link href="/aux-sources" className={linkStyle + " mt-6"}>Découvrir les savants qui inspirent nos publications</Link>
        </section>
      ) : !id ? (
        <section>
          <h1 className="font-display text-4xl text-text sm:text-5xl">Ramadan — L’école du croyant</h1>
          <p className="mt-3 text-text-secondary leading-relaxed">Un mois pour apprendre. Toute une vie pour avancer.</p>
          <div className="my-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded border border-border p-4"><h2 className="font-semibold text-text">Accessible à tous</h2><p className="mt-2 text-sm leading-relaxed text-text-secondary">Preuves, références et explications nécessaires à la compréhension du livret, sans inscription.</p></div>
            <div className="rounded border border-border p-4"><h2 className="font-semibold text-text">Inclus dans le Pack Cœur Vivant</h2><p className="mt-2 text-sm leading-relaxed text-text-secondary">Audios, films pédagogiques, quiz et ressources complémentaires, sans abonnement.</p></div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {modules.map(([number, title, description]) => (
              <li key={number}><Link href={RAMADAN + "/" + number} className="group flex h-full gap-4 rounded-lg border border-border bg-card p-5 hover:border-gold/60 focus-visible:outline focus-visible:outline-gold">
                <span className="font-display text-3xl text-gold">{number}</span>
                <div><h2 className="font-display text-2xl leading-tight text-text group-hover:text-gold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-text-secondary">{description}</p></div>
              </Link></li>
            ))}
          </ol>
          <Link href={RAMADAN + "/references"} className={linkStyle + " mt-8"}>Sources et références →</Link>
        </section>
      ) : id === "references" ? (
        <section>
          <h1 className="font-display text-4xl text-text">Sources et références</h1>
          <p className="mt-4 max-w-xl text-text-secondary leading-relaxed">Cette page accueillera les références détaillées par module, les éditions utilisées et les explications savantes vérifiées.</p>
          <p className="mt-5 text-text-secondary">Traduction du sens des āyāt : Muhammad Hamidullah (édition de référence à confirmer).</p>
          <Link href={RAMADAN} className={linkStyle + " mt-8"}>← Retour aux modules</Link>
        </section>
      ) : (
        <article>
          <p className="text-sm text-gold">Module {modules[index][0]} sur 14</p>
          <h1 className="mt-3 font-display text-4xl text-text sm:text-5xl">{modules[index][1]}</h1>
          <p className="mt-4 text-text-secondary">{modules[index][2]}</p>
          <section className="mt-8 rounded-lg border border-border bg-card p-6">
            <h2 className="font-display text-3xl text-text">Comprendre</h2>
            <p className="mt-3 text-text-secondary">{modules[index][3]}</p>
            <p className="mt-4 text-sm text-text-secondary">Les preuves, leurs références et leur explication seront accessibles ici sans compte après validation.</p>
          </section>
          <section className="mt-4 rounded-lg border border-border p-6">
            <h2 className="font-display text-3xl text-text">Approfondir avec le Pack Cœur Vivant</h2>
            <p className="mt-3 text-text-secondary">{modules[index][4]}</p>
            <p className="mt-4 text-sm text-text-secondary">Ressource en préparation. L’activation individuelle sera disponible après intégration du système d’accès.</p>
          </section>
          <nav aria-label="Navigation entre les modules" className="mt-8 flex flex-wrap items-center justify-between gap-4">
            {index > 0 ? <Link href={RAMADAN + "/" + modules[index-1][0]} className={linkStyle}>← Précédent</Link> : <Link href={RAMADAN} className={linkStyle}>← Sommaire</Link>}
            {index < modules.length-1 ? <Link href={RAMADAN + "/" + modules[index+1][0]} className={linkStyle}>Suivant →</Link> : <Link href={RAMADAN} className={linkStyle}>Retour au sommaire →</Link>}
          </nav>
        </article>
      )}
    </div>
  );
}

import type { ReactNode } from 'react'
import {
  Sidebar,
  ArrowRightIcon,
  SearchIcon,
  PlusIcon,
} from '@/components/layout'
import programmeData from '@/data/programme.json'

// ─── Derive data from programme ───────────────────────────────────────────────

const yearData = programmeData.years.find((y) => y.id === programmeData.activeYear)!
const currentUnit = yearData.units.find((u) => 'current' in u && u.current)!
const currentUnitIndex = yearData.units.indexOf(currentUnit)
const doneCount = currentUnitIndex
const totalUnits = yearData.units.length

// ─── Resource card ───────────────────────────────────────────────────────────

type ResourceType = 'fiche' | 'evaluation' | 'video' | 'sequence'

const typeLabels: Record<ResourceType, string> = {
  fiche: 'Fiche',
  evaluation: 'Évaluation',
  video: 'Vidéo',
  sequence: 'Séquence',
}

function ResourceCard({ type, title, meta }: { type: ResourceType; title: ReactNode; meta: ReactNode }) {
  return (
    <a
      href="#"
      className="flex flex-col gap-1.5 bg-card p-[14px_16px] min-h-[84px] transition-colors duration-150 hover:bg-muted text-inherit no-underline cursor-pointer"
    >
      <div className="inline-flex items-center text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        {typeLabels[type]}
      </div>
      <div className="text-[14.5px] font-medium leading-[1.35] text-foreground">{title}</div>
      <div className="mt-auto text-[12px] text-muted-foreground">{meta}</div>
    </a>
  )
}

// ─── Section header ──────────────────────────────────────────────────────────

function SectionHeader({ title, link }: { title: string; link?: { label: string; href: string } }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2
        className="m-0 font-serif text-[17px] font-medium text-foreground"
        style={{ letterSpacing: '-0.005em' }}
      >
        {title}
      </h2>
      {link && (
        <a
          href={link.href}
          className="text-[12px] text-muted-foreground hover:text-foreground transition-colors duration-150"
        >
          {link.label}
        </a>
      )}
    </div>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div
      className="grid h-screen overflow-hidden bg-muted gap-4 p-4"
      style={{ gridTemplateColumns: '264px 1fr', gridTemplateRows: '1fr' }}
    >
      <Sidebar activeId="accueil" />

      <div className="bg-card rounded-2xl overflow-y-auto overflow-x-hidden">
        <main
          className="max-[1100px]:px-7 max-[1100px]:pt-8 max-[1100px]:pb-10"
          style={{ padding: '36px 48px 48px', maxWidth: '1180px' }}
        >
          {/* ── Greeting ── */}
          <header className="flex items-center justify-between gap-6 pb-6 mb-7">
            <div>
              <div className="text-[11.5px] text-muted-foreground uppercase tracking-[0.08em]">
                Jeudi 1<sup>er</sup> mai
              </div>
              <h1
                className="font-medium leading-tight mt-1"
                style={{ fontSize: '26px', letterSpacing: '-0.015em' }}
              >
                Bonjour, Mme Lefèvre.
              </h1>
            </div>
            <div className="relative w-56 flex-shrink-0">
              <SearchIcon className="absolute left-[9px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                className="w-full h-[34px] bg-muted border border-border rounded-lg text-[13px] text-foreground outline-none placeholder:text-muted-foreground transition-[border-color] duration-150 focus:border-ring"
                style={{ padding: '0 0.75rem 0 1.875rem' }}
                placeholder="Rechercher…"
              />
            </div>
          </header>

          <div className="flex flex-col gap-8">

            {/* ── Continuer ── */}
            <section>
              <SectionHeader title="Continuer" link={{ label: 'Voir tout le programme →', href: '/programme' }} />

              <a
                href={`/programme/${currentUnit.uaa}`}
                className="flex flex-col gap-5 bg-muted border border-border rounded-xl transition-colors duration-150 hover:bg-accent text-inherit no-underline cursor-pointer"
                style={{ padding: '24px 28px' }}
              >
                {/* Top row: year label + UAA ref */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium uppercase text-muted-foreground" style={{ letterSpacing: '0.1em' }}>
                      {yearData.label} · Unité {currentUnit.n}
                    </span>
                  </div>
                  <span className="text-[11.5px] text-muted-foreground">
                    {yearData.section}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <div className="text-[10.5px] font-medium uppercase mb-1.5" style={{ letterSpacing: '0.08em', color: 'var(--primary)' }}>
                    En cours
                  </div>
                  <div className="font-medium leading-[1.2]" style={{ fontSize: '24px', letterSpacing: '-0.01em' }}>
                    {currentUnit.title}
                  </div>
                  <div className="flex flex-col gap-1 mt-3">
                    {currentUnit.competences.map((c, i) => (
                      <div key={i} className="flex items-start gap-2 text-[12.5px] text-muted-foreground leading-[1.4]">
                        <span className="flex-shrink-0 mt-[4px] w-3 h-3 rounded-full border border-border flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </span>
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom row: progress + concepts */}
                <div className="flex items-end justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] text-muted-foreground">
                        Progression de l'année
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono">
                        {doneCount}/{totalUnits} unités
                      </span>
                    </div>
                    <div className="h-1.5 bg-card rounded-full overflow-hidden border border-border">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(doneCount / totalUnits) * 100}%`, background: 'var(--primary)' }}
                      />
                    </div>
                    <div className="flex gap-1.5 mt-2.5 flex-wrap">
                      {currentUnit.concepts.slice(0, 4).map((c) => (
                        <span key={c} className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] text-muted-foreground bg-card">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[13.5px] font-medium whitespace-nowrap flex-shrink-0" style={{ color: 'var(--primary)' }}>
                    Ouvrir
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            </section>

            {/* ── Prochaines unités ── */}
            <section>
              <SectionHeader title="Prochaines unités" />
              <div className="flex flex-col gap-2">
                {yearData.units.slice(currentUnitIndex + 1).map((u) => (
                  <a
                    key={u.n}
                    href={`/programme/${u.uaa}`}
                    className="grid items-center gap-4 bg-muted border border-border rounded-lg transition-colors duration-150 hover:bg-accent text-inherit no-underline"
                    style={{ gridTemplateColumns: '36px 1fr auto', padding: '14px 18px' }}
                  >
                    <div
                      className="font-medium text-[22px] leading-none"
                      style={{ color: 'var(--muted-foreground)', letterSpacing: '-0.02em' }}
                    >
                      {u.n}
                    </div>
                    <div>
                      <div className="text-[13.5px] font-medium leading-tight">{u.title}</div>
                    </div>
                    <ArrowRightIcon className="w-3.5 h-3.5 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </section>

            {/* ── Ressources récentes ── */}
            <section>
              <SectionHeader title="Ressources récentes" link={{ label: 'Bibliothèque →', href: '/ressources' }} />
              <div
                className="grid border border-border rounded-lg overflow-hidden max-[1100px]:grid-cols-1"
                style={{ gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--border)' }}
              >
                <ResourceCard
                  type="fiche"
                  title="Violence et humanisation — synthèse"
                  meta="Ajoutée hier · 4 pages"
                />
                <ResourceCard
                  type="evaluation"
                  title="Évaluation formative — sujet/objet"
                  meta={<>28 avr. · 4<sup>e</sup> · 30 min</>}
                />
                <ResourceCard
                  type="video"
                  title="DUDH expliquée aux élèves — ONU"
                  meta="18 min · 24 avr."
                />
                <ResourceCard
                  type="fiche"
                  title="Médias et information — fiche concepts"
                  meta="3 pages · 20 avr."
                />
              </div>
            </section>

          </div>
        </main>
      </div>
    </div>
  )
}

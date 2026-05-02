import { notFound } from 'next/navigation'
import { Sidebar, ArrowRightIcon, ChatIcon, DownloadIcon } from '@/components/layout'
import programmeData from '@/data/programme.json'

// ─── Unit extended content ─────────────────────────────────────────────────

const unitExtended: Record<string, {
  periode: string
  intro: string[]
  filConducteur: { step: string; desc: string }[]
  savoirFaire: string[]
  attitudes: string[]
  ressources: { type: 'fiche' | 'texte' | 'vidéo' | 'exo' | 'éval' | 'lien'; title: string }[]
}> = {
  '03': {
    periode: 'en cours · janvier — mars',
    intro: [
      "Cette unité interroge la tension fondamentale entre violence et processus d'humanisation. Elle s'ouvre sur l'observation des violences ordinaires et institutionnelles, avant d'examiner comment les sociétés humaines tentent — par la socialisation, le droit et l'éducation — de canaliser et de sublimer la violence.",
      "La compétence centrale est la distinction entre les situations où l'être humain est traité comme un sujet (fin en soi) et celles où il est réduit à un objet (moyen). La Déclaration Universelle des Droits de l'Homme sert de fil rouge pour ancrer la réflexion dans l'histoire contemporaine.",
    ],
    filConducteur: [
      { step: 'Étonnement', desc: "Observer et recenser des formes de violence dans le quotidien et l'actualité" },
      { step: 'Conceptualisation', desc: 'Distinguer violence, déshumanisation et humanisation — construire les définitions en partant d\'exemples' },
      { step: 'Confrontation', desc: 'La DUDH comme réponse historique aux violences de masse — lecture et analyse de documents sources' },
      { step: 'Position', desc: 'Sujet ou objet ? Identifier et justifier une prise de position éthique argumentée face à un cas concret' },
    ],
    savoirFaire: ['Questionner', 'Conceptualiser', 'Problématiser', 'Prendre position de manière argumentée'],
    attitudes: ['Adopter une posture critique', 'Se décentrer'],
    ressources: [
      { type: 'fiche', title: 'Violence et humanisation — synthèse de cours' },
      { type: 'texte', title: 'Déclaration Universelle des Droits de l\'Homme (1948)' },
      { type: 'vidéo', title: 'DUDH expliquée — ONU, 18 min' },
      { type: 'exo', title: 'Cas pratique : sujet ou objet ?' },
      { type: 'éval', title: 'Évaluation formative — argumentaire éthique' },
      { type: 'lien', title: 'Mémorial de la Shoah — dossier pédagogique' },
    ],
  },
}

// ─── Type colors ──────────────────────────────────────────────────────────────

const typeStyle: Record<string, string> = {
  fiche:  'text-blue-600  bg-blue-50  dark:text-blue-400  dark:bg-blue-950/40',
  texte:  'text-stone-600 bg-stone-100 dark:text-stone-400 dark:bg-stone-800/40',
  vidéo:  'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40',
  exo:    'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40',
  éval:   'text-rose-600  bg-rose-50   dark:text-rose-400  dark:bg-rose-950/40',
  lien:   'text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-violet-950/40',
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function UnitPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params

  // n est le code UAA (ex: "2.2.3") — unique à travers toutes les années
  let yearData = programmeData.years.find((y) => y.units.some((u) => u.uaa === n))
  if (!yearData) notFound()
  const unit = yearData.units.find((u) => u.uaa === n)!

  // Derive degree for sidebar
  const degreData = programmeData.degres.find((d) => d.yearIds.includes(yearData!.id))
  const activeDegreId = degreData?.id

  const ext = unitExtended[unit.n]
  const unitIndex = yearData.units.indexOf(unit)
  const prevUnit = unitIndex > 0 ? yearData.units[unitIndex - 1] : null
  const nextUnit = unitIndex < yearData.units.length - 1 ? yearData.units[unitIndex + 1] : null
  const isCurrent = 'current' in unit && unit.current

  return (
    <div
      className="grid h-screen overflow-hidden bg-muted gap-4 p-4"
      style={{ gridTemplateColumns: '264px 1fr', gridTemplateRows: '1fr' }}
    >
      <Sidebar activeId="programme" activeUnitN={n} activeDegreId={activeDegreId} activeYearId={yearData.id} />

      <div className="bg-card rounded-2xl overflow-y-auto overflow-x-hidden">
        <main style={{ padding: '32px 48px 72px' }}>

          {/* ── Breadcrumb ── */}
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground mb-8">
            <a href="/programme" className="hover:text-foreground transition-colors duration-150">Programme</a>
            <span className="opacity-40">/</span>
            <a href={`/programme?degre=${activeDegreId}`} className="hover:text-foreground transition-colors duration-150">{degreData?.label}</a>
            <span className="opacity-40">/</span>
            <span className="hover:text-foreground transition-colors duration-150">{yearData.section.split('·').slice(1).join('·').trim()}</span>
            <span className="opacity-40">/</span>
            <span className="text-foreground">Unité {unit.n}</span>
          </div>

          {/* ── Carnet — 3 columns ── */}
          <div
            className="grid"
            style={{ gridTemplateColumns: '172px 1fr 188px', gap: '48px', alignItems: 'start' }}
          >

            {/* ╔══════════════╗
                ║  LEFT MARGIN ║  compétences + savoir-faire + attitudes
                ╚══════════════╝ */}
            <aside className="flex flex-col gap-6 sticky top-0">

              {/* Compétences */}
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                  Compétences
                </div>
                <div className="flex flex-col gap-2">
                  {unit.competences.map((c, i) => (
                    <div
                      key={i}
                      className="text-[12px] leading-[1.45] text-foreground bg-muted border border-border rounded-lg px-3 py-2"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>

              {/* Savoir-faire */}
              {ext && (
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                    Savoir-faire
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {ext.savoirFaire.map((s) => (
                      <div key={s} className="text-[12px] text-muted-foreground flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Attitudes */}
              {ext && (
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                    Attitudes
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {ext.attitudes.map((a) => (
                      <div key={a} className="text-[12px] text-muted-foreground flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notions-clés */}
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                  Notions-clés
                </div>
                <div className="flex flex-col gap-1 text-[12px] text-muted-foreground leading-relaxed">
                  {unit.concepts.map((c) => (
                    <span key={c} className="border-b border-dashed border-border pb-1">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* ╔══════════════════╗
                ║  CENTER — carnet ║
                ╚══════════════════╝ */}
            <article className="min-w-0">

              {/* État */}
              {isCurrent && (
                <div className="mb-3">
                  <span
                    className="text-[10.5px] font-medium uppercase tracking-[0.08em]"
                    style={{ color: 'var(--primary)' }}
                  >
                    {ext?.periode ?? 'En cours'}
                  </span>
                </div>
              )}

              {/* Big title */}
              <h1
                className="font-serif font-bold leading-[1.05] m-0"
                style={{ fontSize: '52px', letterSpacing: '-0.02em' }}
              >
                {unit.title}
              </h1>

              {/* Decorative rule */}
              <div className="mt-4 mb-6 h-px bg-border" />

              {/* Intro paragraphs */}
              {ext ? (
                <div className="flex flex-col gap-4">
                  {ext.intro.map((p, i) => (
                    <p
                      key={i}
                      className="m-0 text-[15px] leading-[1.75] text-foreground"
                      dangerouslySetInnerHTML={{
                        __html: p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
                      }}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-[15px] leading-[1.75] text-muted-foreground italic">
                  Contenu en cours de rédaction.
                </p>
              )}

              {/* Fil conducteur */}
              {ext && (
                <div className="mt-8">
                  <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-4">
                    Fil conducteur
                  </div>
                  <ol className="m-0 p-0 list-none flex flex-col gap-0">
                    {ext.filConducteur.map((fc, i) => (
                      <li key={i} className="flex gap-4 relative">
                        {/* Step line */}
                        <div className="flex flex-col items-center flex-shrink-0">
                          <div
                            className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-mono font-semibold flex-shrink-0"
                            style={{
                              borderColor: i === 2 ? 'var(--primary)' : 'var(--border)',
                              color: i === 2 ? 'var(--primary)' : 'var(--muted-foreground)',
                              background: i < 2 ? 'var(--primary)' : 'transparent',
                            }}
                          >
                            {i < 2 ? (
                              <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                            ) : (
                              i + 1
                            )}
                          </div>
                          {i < ext.filConducteur.length - 1 && (
                            <div className="w-px flex-1 my-1" style={{ background: 'var(--border)', minHeight: '20px' }} />
                          )}
                        </div>
                        <div className="pb-5 min-w-0">
                          <div
                            className="text-[13.5px] font-semibold leading-tight"
                            style={{ color: i === 2 ? 'var(--primary)' : 'var(--foreground)' }}
                          >
                            {fc.step}
                          </div>
                          <div className="mt-0.5 text-[13px] text-muted-foreground leading-[1.5]">
                            {fc.desc}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* CTA buttons */}
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-border">
                <a
                  href="#"
                  className="flex items-center gap-2 text-[13px] font-medium border border-border rounded-lg hover:bg-muted transition-colors duration-150 no-underline text-foreground"
                  style={{ padding: '9px 16px' }}
                >
                  Plan de séances
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/chatbot"
                  className="flex items-center gap-2 text-[13px] font-medium rounded-lg hover:opacity-90 transition-opacity duration-150 no-underline"
                  style={{ padding: '9px 16px', background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  <ChatIcon className="w-3.5 h-3.5" />
                  Poser une question au chatbot
                </a>
                <a
                  href="#"
                  className="ml-auto flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150 no-underline"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  PDF
                </a>
              </div>
            </article>

            {/* ╔═══════════════╗
                ║  RIGHT MARGIN ║  ressources
                ╚═══════════════╝ */}
            <aside className="flex flex-col gap-6 sticky top-0">

              {/* Ressources */}
              {ext && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">
                      Ressources
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground">{ext.ressources.length}</span>
                  </div>
                  <div className="flex flex-col">
                    {ext.ressources.map((r, i) => (
                      <a
                        key={i}
                        href="#"
                        className="flex flex-col gap-1 py-2.5 border-b border-dashed border-border last:border-b-0 hover:bg-muted -mx-2.5 px-2.5 rounded transition-colors duration-150 no-underline group"
                      >
                        <span
                          className={[
                            'text-[10px] font-mono uppercase tracking-[0.08em] font-medium px-1.5 py-px rounded self-start',
                            typeStyle[r.type] ?? 'text-muted-foreground bg-muted',
                          ].join(' ')}
                        >
                          {r.type}
                        </span>
                        <span className="text-[12.5px] text-foreground leading-[1.35] group-hover:text-foreground">
                          {r.title}
                        </span>
                      </a>
                    ))}
                    <a
                      href="/ressources"
                      className="mt-3 text-[12px] font-medium no-underline flex items-center gap-1"
                      style={{ color: 'var(--primary)' }}
                    >
                      Voir toutes les ressources
                      <ArrowRightIcon className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {/* Référentiel */}
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                  Dans le référentiel
                </div>
                <div className="text-[12px] text-muted-foreground leading-relaxed flex flex-col gap-1">
                  <span>{yearData.label}</span>
                  <span className="text-foreground text-[11px]">{yearData.section}</span>
                </div>
              </div>

              {/* Unités de l'année */}
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                  Unités de l'année
                </div>
                <div className="flex flex-col gap-px">
                  {yearData.units.map((u) => {
                    const isThis = u.uaa === n
                    return (
                      <a
                        key={u.uaa}
                        href={`/programme/${u.uaa}`}
                        className={[
                          'flex items-center gap-2 px-2 py-1.5 rounded text-[12px] no-underline transition-colors duration-150',
                          isThis
                            ? 'text-foreground font-semibold bg-muted'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted',
                        ].join(' ')}
                      >
                        <span
                          className="font-mono text-[10px] flex-shrink-0 w-5"
                          style={{ color: isThis ? 'var(--primary)' : 'inherit' }}
                        >
                          {u.n}
                        </span>
                        <span className="truncate">{u.title}</span>
                      </a>
                    )
                  })}
                </div>
              </div>

            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}

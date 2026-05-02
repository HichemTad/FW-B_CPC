import { Sidebar, MobileMenuButton, SearchIcon, ArrowRightIcon, DownloadIcon } from '@/components/layout'
import programmeData from '@/data/programme.json'

// ─── Types ────────────────────────────────────────────────────────────────────

type YearData = typeof programmeData.years[number]
type Unit     = YearData['units'][number]
type Status   = 'current' | 'done' | 'upcoming'

function getStatus(unit: Unit): Status {
  if ('current' in unit && unit.current) return 'current'
  if ('done'    in unit && unit.done)    return 'done'
  return 'upcoming'
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionLabel({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span
        className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
      >
        {label}
      </span>
      <span className="text-[11px] text-muted-foreground bg-muted px-1.5 py-px rounded-full">
        {count}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  )
}

// ─── Unit card ────────────────────────────────────────────────────────────────

function UnitCard({ unit, status }: { unit: Unit; status: Status }) {
  const isCurrent  = status === 'current'
  const isDone     = status === 'done'

  return (
    <a
      href={`/programme/${unit.uaa}`}
      className={[
        'flex items-start gap-4 border border-border rounded-lg transition-colors duration-150 text-inherit no-underline cursor-pointer',
        isCurrent ? 'bg-muted hover:bg-accent'
        : isDone   ? 'bg-card hover:bg-muted opacity-60 hover:opacity-100'
        :            'bg-card hover:bg-muted',
      ].join(' ')}
      style={{ padding: '16px 20px' }}
    >
      {/* Status indicator */}
      <div className="flex-shrink-0 mt-[3px]">
        {isCurrent ? (
          <span
            className="flex w-2 h-2 rounded-full"
            style={{ background: 'var(--primary)' }}
          />
        ) : isDone ? (
          <svg className="w-4 h-4 text-muted-foreground" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8l3.5 3.5L13 4.5" />
          </svg>
        ) : (
          <span className="flex w-2 h-2 rounded-full border border-border" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {isCurrent && (
          <div className="text-[10px] font-semibold uppercase mb-1" style={{ letterSpacing: '0.08em', color: 'var(--primary)' }}>
            En cours
          </div>
        )}
        <div
          className="font-medium leading-[1.3]"
          style={{
            fontSize: '15px',
            color: isDone ? 'var(--muted-foreground)' : 'var(--foreground)',
          }}
        >
          {unit.title}
        </div>
        <div className="flex flex-col gap-1 mt-2">
          {unit.competences.map((c, i) => (
            <div key={i} className="flex items-start gap-1.5 text-[12px] text-muted-foreground leading-[1.4]">
              <span className="flex-shrink-0 mt-[4px] w-1 h-1 rounded-full bg-muted-foreground opacity-50" />
              <span>{c}</span>
            </div>
          ))}
        </div>
        {!isDone && (
          <div className="hidden min-[820px]:flex flex-wrap gap-1 mt-2.5">
            {unit.concepts.slice(0, 4).map((c) => (
              <span
                key={c}
                className={`inline-flex items-center px-1.5 py-px rounded-full text-[10.5px] text-muted-foreground ${isCurrent ? 'bg-card' : 'bg-muted'}`}
              >
                {c}
              </span>
            ))}
            {unit.concepts.length > 4 && (
              <span className={`inline-flex items-center px-1.5 py-px rounded-full text-[10.5px] text-muted-foreground ${isCurrent ? 'bg-card' : 'bg-muted'}`}>
                +{unit.concepts.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      <ArrowRightIcon
        className={[
          'w-4 h-4 flex-shrink-0 mt-0.5',
          isCurrent ? 'text-primary' : 'text-muted-foreground',
        ].join(' ')}
      />
    </a>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProgrammePage({
  searchParams,
}: {
  searchParams: Promise<{ degre?: string }>
}) {
  const { degre } = await searchParams

  const degreData =
    programmeData.degres.find((d) => d.id === degre) ??
    programmeData.degres.find((d) => d.id === programmeData.activeDegre)!

  const units = programmeData.years
    .filter((y) => degreData.yearIds.includes(y.id))
    .flatMap((y) => y.units)

  // Répartir par statut
  const currentUnits  = units.filter((u) => getStatus(u) === 'current')
  const upcomingUnits = units.filter((u) => getStatus(u) === 'upcoming')
  const doneUnits     = units.filter((u) => getStatus(u) === 'done')

  const totalComp = units.reduce((s, u) => s + u.competences.length, 0)

  return (
    <div
      className="grid h-screen overflow-hidden min-[820px]:bg-muted min-[820px]:gap-4 min-[820px]:p-4 grid-cols-1 min-[820px]:grid-cols-[264px_1fr]"
    >
      <Sidebar activeId="programme" activeDegreId={degreData.id} />

      <div className="bg-card min-[820px]:rounded-2xl overflow-y-auto overflow-x-hidden">
        <main className="px-4 pt-5 pb-8 min-[820px]:px-7 min-[820px]:pt-8 min-[820px]:pb-10 min-[1100px]:px-12 min-[1100px]:pt-9 min-[1100px]:pb-14">

          {/* ── Mobile top bar ── */}
          <div className="flex items-center justify-between mb-5 min-[820px]:hidden">
            <MobileMenuButton />
            <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-muted transition-colors duration-150" aria-label="Rechercher">
              <SearchIcon className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* ── Degree tabs ── */}
          <div className="flex items-center gap-1 mb-8 border-b border-border pb-4">
            {programmeData.degres.map((d) => {
              const isActive = d.id === degreData.id
              return (
                <a
                  key={d.id}
                  href={`/programme?degre=${d.id}`}
                  className={[
                    'px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-150 no-underline',
                    isActive
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  ].join(' ')}
                >
                  {d.label}
                </a>
              )
            })}
          </div>

          {/* ── Title block ── */}
          <div className="pb-6 border-b border-border mb-8">
            {degreData.section && (
              <div
                className="text-[11px] font-medium uppercase text-muted-foreground mb-2"
                style={{ letterSpacing: '0.1em' }}
              >
                {degreData.section}
              </div>
            )}
            <h1
              className="font-medium leading-[1.15] m-0"
              style={{ fontSize: '26px', letterSpacing: '-0.02em' }}
            >
              {degreData.pageTitle}
            </h1>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {[
                `${units.length} unités`,
                `${doneUnits.length} traitées`,
                `${totalComp} compétences`,
              ].map((t) => (
                <span key={t} className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] text-muted-foreground bg-muted">
                  {t}
                </span>
              ))}
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted hover:text-foreground transition-colors duration-150 no-underline mt-4"
              style={{ padding: '8px 14px' }}
            >
              <DownloadIcon className="w-3.5 h-3.5" />
              Télécharger PDF
            </a>
          </div>

          {/* ── Sections ── */}
          <div className="flex flex-col gap-8">

            {/* EN COURS */}
            {currentUnits.length > 0 && (
              <section>
                <SectionLabel label="En cours" count={currentUnits.length} />
                <div className="flex flex-col gap-2">
                  {currentUnits.map((u) => (
                    <UnitCard key={u.n} unit={u} status="current" />
                  ))}
                </div>
              </section>
            )}

            {/* À VENIR */}
            {upcomingUnits.length > 0 && (
              <section>
                <SectionLabel label="À venir" count={upcomingUnits.length} />
                <div className="flex flex-col gap-2">
                  {upcomingUnits.map((u) => (
                    <UnitCard key={u.n} unit={u} status="upcoming" />
                  ))}
                </div>
              </section>
            )}

            {/* PASSÉES */}
            {doneUnits.length > 0 && (
              <section>
                <SectionLabel label="Passées" count={doneUnits.length} />
                <div className="flex flex-col gap-2">
                  {doneUnits.map((u) => (
                    <UnitCard key={u.n} unit={u} status="done" />
                  ))}
                </div>
              </section>
            )}

          </div>

        </main>
      </div>
    </div>
  )
}

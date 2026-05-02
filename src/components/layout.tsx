'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { ThemeToggle } from './theme-toggle'
import programmeData from '@/data/programme.json'

// ─── Icons ───────────────────────────────────────────────────────────────────

export function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12l9-9 9 9" /><path d="M5 10v10h14V10" />
    </svg>
  )
}

export function ProgramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5a2 2 0 0 1 2-2h11l3 3v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M8 8h7M8 12h9M8 16h6" />
    </svg>
  )
}

export function PresentationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="1.5" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

export function TestIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l2 2 4-4" />
      <path d="M5 4h14a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    </svg>
  )
}

export function LibraryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h6v16H4zM14 4h6v16h-6z" />
    </svg>
  )
}

export function ChatIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
    </svg>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  )
}

export function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v13M7 11l5 5 5-5" /><path d="M5 20h14" />
    </svg>
  )
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  )
}

function ChevronIcon({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg
      className={[
        'w-3 h-3 flex-shrink-0 transition-transform duration-150',
        open ? 'rotate-180' : '',
        className ?? '',
      ].join(' ')}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

// ─── Badge ───────────────────────────────────────────────────────────────────

export function BadgeNew({ dim = false }: { dim?: boolean }) {
  if (dim) {
    return (
      <span
        className="inline-block text-[8px] font-semibold uppercase tracking-[0.04em] px-1.5 py-[2px] rounded-full"
        style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)', background: 'transparent' }}
      >
        Phase 2
      </span>
    )
  }
  return (
    <span
      className="inline-block text-[8px] font-semibold uppercase tracking-[0.04em] px-1.5 py-[2px] rounded-full"
      style={{ color: 'var(--primary)', background: 'var(--accent)' }}
    >
      Nouv.
    </span>
  )
}

// ─── Programme data ───────────────────────────────────────────────────────────

const programmeYears = programmeData.years.map((y) => ({
  id: y.id,
  label: y.label,
  units: y.units.map((u) => ({ n: u.n, uaa: u.uaa, title: u.title, current: 'current' in u ? u.current : false, done: 'done' in u ? u.done : false })),
}))

const activeYear = programmeData.activeYear
const activeUnit = programmeData.activeUnit

const degreGroups = [
  { id: '2e-degre', label: '2e degré', yearIds: ['3e', '4e'] },
  { id: '3e-degre', label: '3e degré', yearIds: ['5e', '6e'] },
]

function getDegreForYear(yearId?: string): string {
  if (yearId && ['5e', '6e'].includes(yearId)) return '3e-degre'
  return '2e-degre'
}

// ─── Nav data ─────────────────────────────────────────────────────────────────

export const navSections = [
  {
    label: 'Principal',
    items: [
      { id: 'accueil', label: 'Accueil', Icon: HomeIcon, href: '/' },
      { id: 'programme', label: 'Programme', Icon: ProgramIcon, href: '/programme' },
    ],
  },
  {
    label: 'Outils prof',
    items: [
      { id: 'presentation', label: 'Mode présentation', Icon: PresentationIcon, href: '#', badge: true },
      { id: 'tests', label: 'Préparer un test', Icon: TestIcon, href: '#', badge: true },
    ],
  },
  {
    label: 'Contenu',
    items: [
      { id: 'ressources', label: 'Bibliothèque', Icon: LibraryIcon, href: '/ressources' },
      { id: 'chatbot', label: 'Chatbot', Icon: ChatIcon, href: '/chatbot' },
    ],
  },
]

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export function MobileMenuButton() {
  return (
    <button
      className="max-[820px]:flex hidden w-9 h-9 items-center justify-center rounded-lg hover:bg-muted transition-colors duration-150 flex-shrink-0"
      onClick={() => window.dispatchEvent(new CustomEvent('toggle-mobile-nav'))}
      aria-label="Ouvrir le menu"
    >
      <MenuIcon className="w-4 h-4 text-foreground" />
    </button>
  )
}

export function Sidebar({
  activeId = 'accueil',
  activeUnitN,
  activeDegreId,
  activeYearId,
}: {
  activeId?: string
  activeUnitN?: string
  activeDegreId?: string
  activeYearId?: string
}) {
  const router = useRouter()
  const onProgrammePage = activeId === 'programme'
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setMobileOpen(v => !v)
    window.addEventListener('toggle-mobile-nav', handler)
    return () => window.removeEventListener('toggle-mobile-nav', handler)
  }, [])

  // Résoudre le degré actif (priorité : prop explicite > dérivé de l'année > défaut)
  const resolvedDegre = activeDegreId ?? getDegreForYear(activeYearId)

  // ── State ──────────────────────────────────────────────────────
  const [progOpen, setProgOpen] = useState(onProgrammePage)
  const [openDegre, setOpenDegre] = useState<string | null>(
    onProgrammePage ? resolvedDegre : null
  )
  const [selected, setSelected] = useState<string>(() => {
    if (!onProgrammePage) return activeId
    if (activeUnitN && activeYearId) return `unit:${activeYearId}:${activeUnitN}`
    return `degre:${resolvedDegre}`
  })

  // ── Handlers ──────────────────────────────────────────────────
  function toggleProgramme() {
    const next = !progOpen
    setProgOpen(next)
    if (!next) {
      setOpenDegre(null)
      setSelected('programme')
    } else if (!selected.startsWith('unit:') && !selected.startsWith('degre:')) {
      setSelected('programme')
    }
  }

  function toggleDegre(degreId: string) {
    if (openDegre === degreId) {
      setOpenDegre(null)
      setSelected('programme')
    } else {
      setOpenDegre(degreId)
      setSelected(`degre:${degreId}`)
      router.push(`/programme?degre=${degreId}`)
    }
  }

  // ── Helpers ───────────────────────────────────────────────────
  const navItemClass = (isSelected: boolean) =>
    [
      'flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg text-[12px] border border-transparent transition-[background-color,color] duration-150 w-full text-left',
      isSelected
        ? 'bg-accent text-foreground font-semibold'
        : 'text-foreground hover:bg-accent',
    ].join(' ')

  return (
    <>
      {/* ── Backdrop ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 min-[820px]:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

    <aside
      className={[
        'h-full flex flex-col gap-[18px] bg-muted overflow-hidden',
        'min-[820px]:relative min-[820px]:translate-x-0',
        'max-[820px]:fixed max-[820px]:top-0 max-[820px]:left-0 max-[820px]:bottom-0 max-[820px]:z-50 max-[820px]:h-screen',
        'transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : 'max-[820px]:-translate-x-full',
      ].join(' ')}
      style={{ padding: '22px 14px 16px' }}
    >
      {/* Close button — mobile only */}
      <button
        className="max-[820px]:flex hidden absolute top-3 right-3 w-8 h-8 items-center justify-center rounded-lg hover:bg-accent transition-colors duration-150"
        onClick={() => setMobileOpen(false)}
        aria-label="Fermer le menu"
      >
        <XIcon className="w-4 h-4 text-foreground" />
      </button>
      {/* Brand */}
      <div className="px-2.5 pt-1.5 pb-2.5 border-b border-border">
        <div className="font-extrabold text-[17px] leading-none text-foreground">
          Philo &amp; Citoyenneté
        </div>
        <div className="mt-1 text-[11px] text-muted-foreground uppercase tracking-[0.04em]">
          support de cours
        </div>
      </div>

      {/* Nav */}
      <nav
        className="sidebar-nav flex flex-col gap-[14px] flex-1 min-h-0 overflow-y-auto tracking-[0.01em]"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'var(--muted-foreground) transparent' }}
      >
        {navSections.map((section) => (
          <div key={section.label}>
            <div className="px-2.5 mb-1 text-[10.5px] font-medium text-muted-foreground uppercase tracking-[0.1em]">
              {section.label}
            </div>
            <div className="flex flex-col gap-px">
              {section.items.map((item) => {

                // ── Programme — liste plate avec filtre de degré ──
                if (item.id === 'programme') {
                  const isProgSelected = selected === 'programme'
                  return (
                    <div key="programme">
                      <button
                        onClick={toggleProgramme}
                        className={navItemClass(isProgSelected)}
                      >
                        <ProgramIcon
                          className={['w-4 h-4 flex-shrink-0', isProgSelected ? 'opacity-100 text-primary' : 'opacity-60'].join(' ')}
                        />
                        <span className="flex-1">{item.label}</span>
                        {'badge' in item && item.badge && <BadgeNew />}
                        <ChevronIcon open={progOpen} className="text-foreground opacity-50" />
                      </button>

                      {progOpen && (
                        <div className="mt-1 flex flex-col gap-px">
                          {degreGroups.map((degre) => {
                            const isDegreSelected = selected === `degre:${degre.id}`
                            const isDegreOpen = openDegre === degre.id
                            const units = programmeYears
                              .filter((y) => degre.yearIds.includes(y.id))
                              .flatMap((y) => y.units)
                            return (
                              <div key={degre.id}>

                                {/* ── Degré button ── */}
                                <button
                                  onClick={() => toggleDegre(degre.id)}
                                  className={[
                                    'flex items-center gap-2 pl-[26px] pr-2.5 py-[5px] rounded-lg text-[12.5px] transition-colors duration-150 w-full text-left',
                                    isDegreSelected
                                      ? 'bg-accent text-foreground font-semibold'
                                      : 'text-foreground hover:bg-accent',
                                  ].join(' ')}
                                >
                                  <span className="flex-1">{degre.label}</span>
                                  <ChevronIcon open={isDegreOpen} className="text-foreground opacity-50" />
                                </button>

                                {/* ── Unités du degré (en cours + à venir uniquement) ── */}
                                {isDegreOpen && (() => {
                                  // Inclure yearId pour des clés de sélection uniques
                                  const unitsWithYear = programmeYears
                                    .filter((y) => degre.yearIds.includes(y.id))
                                    .flatMap((y) => y.units.map((u) => ({ ...u, yearId: y.id })))
                                  const currentU = unitsWithYear.find((u) => u.current)
                                  const upcoming = unitsWithYear.filter((u) => !u.current && !u.done)
                                  const visible  = [...(currentU ? [currentU] : []), ...upcoming]

                                  return (
                                    <div className="flex flex-col gap-px mt-px mb-1">
                                      {visible.map((unit) => {
                                        const isCurrent      = unit.current
                                        const unitKey        = `unit:${unit.yearId}:${unit.uaa}`
                                        const isUnitSelected = selected === unitKey
                                        return (
                                          <a
                                            key={unitKey}
                                            href={`/programme/${unit.uaa}`}
                                            onClick={() => setSelected(unitKey)}
                                            className={[
                                              'flex items-center gap-2 px-2 py-[5px] rounded-lg text-[12px] transition-colors duration-150 no-underline ml-[16px]',
                                              isUnitSelected
                                                ? 'bg-accent text-foreground font-semibold'
                                                : 'text-foreground hover:bg-accent',
                                            ].join(' ')}
                                          >
                                            <span className="truncate flex-1">{unit.title}</span>
                                            {isCurrent && (
                                              <span
                                                className="flex-shrink-0 text-[8px] font-semibold uppercase tracking-[0.04em] px-1.5 py-[2px] rounded-full"
                                                style={{ color: 'var(--primary)', background: 'var(--accent)' }}
                                              >
                                                En cours
                                              </span>
                                            )}
                                          </a>
                                        )
                                      })}
                                    </div>
                                  )
                                })()}

                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                }

                // ── Autres items — liens simples ──
                const isSelected = selected === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setSelected(item.id)}
                    className={navItemClass(isSelected)}
                  >
                    <item.Icon
                      className={['w-4 h-4 flex-shrink-0', isSelected ? 'opacity-100 text-primary' : 'opacity-80'].join(' ')}
                    />
                    <span className="flex-1">{item.label}</span>
                    {'badge' in item && item.badge && <BadgeNew />}
                  </a>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile footer */}
      <div className="pt-3.5 border-t border-border flex-shrink-0">
        <div className="flex items-center gap-2.5 px-2.5 py-2 bg-card border border-border rounded-lg">
          <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[13px] font-semibold flex-shrink-0">
            M
          </div>
          <div>
            <div className="text-[13px] font-semibold leading-tight">Mme Lefèvre</div>
            <div className="mt-px text-[11px] text-muted-foreground">Profil professeur</div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
    </>
  )
}

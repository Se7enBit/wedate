import { Check, ExternalLink } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { btnPrimary, btnSecondary } from '../components/styles.ts'
import { strings } from '../strings.ts'

/** True when WeDate runs from the home screen instead of a browser tab. */
function isInstalled(): boolean {
  // `navigator.standalone` only exists on iOS.
  const installedOnIos = (navigator as Navigator & { standalone?: boolean }).standalone === true
  return installedOnIos || window.matchMedia('(display-mode: standalone)').matches
}

function Card({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={`help-${id}`}
      aria-labelledby={`help-${id}-title`}
      className="flex scroll-mt-[calc(env(safe-area-inset-top)+1rem)] flex-col gap-3 rounded-card border border-border bg-surface p-4"
    >
      <h2 id={`help-${id}-title`} className="font-display text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  )
}

const bullets = 'flex list-disc flex-col gap-2 pl-5 marker:text-gold'

/** Setup and troubleshooting. `/help?section=ai` (or install, free, problems, privacy) opens at that card. */
export default function Help() {
  const h = strings.help
  const [params] = useSearchParams()
  const section = params.get('section')

  useEffect(() => {
    if (section) document.getElementById(`help-${section}`)?.scrollIntoView()
  }, [section])

  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display text-3xl font-semibold">{h.title}</h1>
      <p className="text-text-muted">{h.intro}</p>

      <Card id="install" title={h.install.title}>
        {isInstalled() ? (
          <p className="inline-flex items-center gap-2 text-success">
            <Check size={18} aria-hidden />
            {h.install.installed}
          </p>
        ) : (
          <>
            <ul className={bullets}>
              <li>{h.install.iphone}</li>
              <li>{h.install.android}</li>
            </ul>
            <p className="text-sm text-text-muted">{h.install.tip}</p>
          </>
        )}
      </Card>

      <Card id="free" title={h.free.title}>
        <ul className={bullets}>
          {h.free.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card id="ai" title={h.ai.title}>
        <p className="text-sm text-text-muted">{h.ai.hint}</p>
        <ol className="flex list-decimal flex-col gap-2 pl-5 marker:font-semibold marker:text-gold">
          {h.ai.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" className={btnPrimary}>
            {h.ai.getKey}
            <ExternalLink size={14} aria-hidden />
          </a>
          <Link to="/settings" className={btnSecondary}>
            {h.ai.openSettings}
          </Link>
        </div>
      </Card>

      <Card id="problems" title={h.problems.title}>
        <dl className="flex flex-col gap-3">
          {h.problems.items.map((item) => (
            <div key={item.title} className="flex flex-col gap-0.5">
              <dt className="font-semibold">{item.title}</dt>
              <dd className="text-sm text-text-muted">{item.fix}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card id="privacy" title={h.privacy.title}>
        <ul className={bullets}>
          {h.privacy.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </section>
  )
}

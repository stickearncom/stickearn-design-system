import * as React from "react"

/** Small layout helpers shared by the Foundations pages. Tokens only, no hardcoded values. */

export function PageHeading({ children }: { children: React.ReactNode }) {
  return <h1 className="text-h1 font-extrabold text-ink-heading">{children}</h1>
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="max-w-3xl text-body-lg text-foreground">{children}</p>
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-10 mb-2 text-h2 font-bold text-ink-heading">
      {children}
    </h2>
  )
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="max-w-3xl text-body-sm text-muted-foreground">{children}</p>
}

export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-caption text-foreground">
      {children}
    </code>
  )
}

export function Table({
  head,
  children,
}: {
  head: string[]
  children: React.ReactNode
}) {
  return (
    <div className="overflow-x-auto rounded-lg border-(length:--ds-border-width) border-border bg-card">
      <table className="w-full border-collapse text-left text-body-sm">
        <thead className="bg-muted">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2 text-caption font-semibold text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:border-t-(length:--ds-border-width) [&_td]:border-border [&_td]:px-4 [&_td]:py-2 [&_td]:align-middle">
          {children}
        </tbody>
      </table>
    </div>
  )
}

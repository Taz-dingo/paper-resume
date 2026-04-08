interface SectionHeadingProps {
  title: string
  description?: string
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <header className="border-b border-border pb-1">
      <h2 className="text-[11px] font-semibold tracking-[0.14em] text-foreground uppercase">
        {title}
      </h2>
      {description ? (
        <p className="mt-0.5 text-[11px] leading-5 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </header>
  )
}

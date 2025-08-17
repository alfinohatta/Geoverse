import { cn } from "@/lib/utils"

type SectionTitleProps = {
  title: string
  subtitle: string
  className?: string
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={cn("text-center mb-12 lg:mb-16", className)}>
      <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-primary">{title}</h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{subtitle}</p>
    </div>
  )
}

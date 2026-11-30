import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { FileText, Github } from "lucide-react"

export function CVPreviewCTA() {
  return (
    <Card className="overflow-hidden border-2 border-border bg-background/80">
      <CardHeader className="border-b border-border bg-secondary/50 p-4">
        <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-yellow-400" />
          <span className="size-2.5 rounded-full bg-green-400" />
        </div>
        <CardTitle className="font-pixel text-sm uppercase text-muted-foreground">Curriculum Vitae</CardTitle>
        <CardDescription className="text-xs text-foreground/70">CV preview</CardDescription>
      </CardHeader>
      <iframe
        src="https://drive.google.com/file/d/1az8SbvONbrvXOcPdgMx998wrLaqoYp4G/preview"
        title="Felix Joshua Paulus CV preview from Google Drive"
        className="h-[480px] w-full bg-background"
        loading="lazy"
        allow="autoplay"
      />
      <CardFooter className="border-t border-border p-3">
        <Button asChild variant="outline" className="w-full">
          <a
            href="https://drive.google.com/file/d/1az8SbvONbrvXOcPdgMx998wrLaqoYp4G/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText aria-hidden="true" className="mr-2 h-4 w-4" />
            Open CV in Google Drive
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

export function ProjectsCTA() {
  return (
    <Card className="border-2 border-border bg-background/80">
      <CardHeader>
        <CardTitle className="font-pixel text-sm uppercase text-muted-foreground">GitHub</CardTitle>
        <CardDescription className="font-pixel text-lg text-foreground">
          Check out my projects on GitHub
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <a href="https://github.com/felixjoshua" target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" />
            View on GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

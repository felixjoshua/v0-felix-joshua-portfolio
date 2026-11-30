import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Github } from "lucide-react"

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

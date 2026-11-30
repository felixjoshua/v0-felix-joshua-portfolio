import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { BookOpen } from "lucide-react"

export function ArticlesCTA() {
  return (
    <Card className="border-2 border-border bg-background/80">
      <CardHeader>
        <CardTitle className="font-pixel text-sm uppercase text-muted-foreground">Medium</CardTitle>
        <CardDescription className="font-pixel text-lg text-foreground">Read my articles</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <a href="https://medium.com/@felix.joshua1678" target="_blank" rel="noopener noreferrer">
            <BookOpen className="mr-2 h-4 w-4" />
            View on Medium
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, GraduationCap, MapPin } from "lucide-react"

export default function Tutors() {
  const dummyTutors = [
    { name: "Bima Arya", uni: "Universitas Indonesia", major: "Teknik Fisika", subject: "Fisika SMA", price: "Rp 50.000", rating: 4.9, initial: "BA" },
    { name: "Sarah N.", uni: "ITB", major: "Matematika", subject: "Matematika", price: "Rp 60.000", rating: 5.0, initial: "SN" },
    { name: "Fauzan R.", uni: "UGM", major: "Kedokteran", subject: "Biologi", price: "Rp 75.000", rating: 4.8, initial: "FR" },
    { name: "Michelle W.", uni: "Unair", major: "Akuntansi", subject: "Ekonomi", price: "Rp 55.000", rating: 4.9, initial: "MW" },
  ]

  const filters = ["Semua", "SD", "SMP", "SMA", "Kuliah"]

  return (
    <section id="tutor" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">Temukan Tutor Terbaikmu</h2>
          <p className="mt-4 text-lg text-muted-foreground">Gunakan filter untuk menemukan tutor yang paling sesuai dengan kebutuhanmu.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter, i) => (
            <Button 
              key={filter} 
              variant={i === 0 ? "default" : "outline"}
              className={`${i !== 0 ? "text-foreground border-border hover:border-primary/50" : "font-bold shadow-md shadow-primary/20"} rounded-full px-6`}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Tutors Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {dummyTutors.map((tutor, i) => (
            <Card key={i} className="border-border/50 shadow-sm hover:shadow-lg transition-shadow overflow-hidden bg-card flex flex-col">
              <CardContent className="p-6 pb-4 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <Avatar className="h-16 w-16 border-2 border-background shadow-sm">
                    <AvatarFallback className="bg-primary/10 text-primary font-heading font-bold text-lg">{tutor.initial}</AvatarFallback>
                  </Avatar>
                  <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-sm font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {tutor.rating}
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-1">{tutor.name}</h3>
                <div className="flex items-center text-sm text-muted-foreground gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{tutor.uni}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground gap-1.5 mb-4">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{tutor.major}</span>
                </div>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary border-none px-3 py-1">
                  {tutor.subject}
                </Badge>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex items-center justify-between border-t border-border/50 bg-secondary/30 mt-4 rounded-b-xl">
                <div className="flex flex-col mt-4">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mulai dari</span>
                  <span className="font-bold text-primary">{tutor.price}<span className="text-sm font-normal text-muted-foreground">/jam</span></span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Users, Star, MapPin, Languages, Search, Filter, Phone } from "lucide-react"

export type Guide = {
  id: string
  name: string
  rating: number
  reviews: number
  yearsExperience: number
  languages: string[]
  specialties: string[]
  city: string
  pricePerHour: number
  verified: boolean
  avatar?: string
}

const ALL_GUIDES: Guide[] = [
  { id: "g1", name: "Rajesh Kumar", rating: 4.8, reviews: 127, yearsExperience: 6, languages: ["Hindi", "Telugu", "English"], specialties: ["Heritage", "Food Tours", "Photography"], city: "Hyderabad", pricePerHour: 600, verified: true },
  { id: "g2", name: "Ananya Sharma", rating: 4.9, reviews: 201, yearsExperience: 7, languages: ["Hindi", "English"], specialties: ["Cultural", "Shopping"], city: "Delhi", pricePerHour: 750, verified: true },
  { id: "g3", name: "Vikram Iyer", rating: 4.6, reviews: 98, yearsExperience: 5, languages: ["Tamil", "English"], specialties: ["Temples", "Food"], city: "Chennai", pricePerHour: 550, verified: true },
  { id: "g4", name: "Sneha Patil", rating: 4.7, reviews: 142, yearsExperience: 6, languages: ["Marathi", "Hindi", "English"], specialties: ["Historic Walks", "Street Food"], city: "Mumbai", pricePerHour: 700, verified: true },
  { id: "g5", name: "Rahul Verma", rating: 4.5, reviews: 76, yearsExperience: 4, languages: ["Hindi", "English"], specialties: ["Adventure", "Wildlife"], city: "Rishikesh", pricePerHour: 500, verified: false },
  { id: "g6", name: "Priya Nair", rating: 4.8, reviews: 153, yearsExperience: 8, languages: ["Malayalam", "English"], specialties: ["Backwaters", "Ayurveda"], city: "Kochi", pricePerHour: 800, verified: true },
  { id: "g7", name: "Arjun Reddy", rating: 4.4, reviews: 65, yearsExperience: 3, languages: ["Telugu", "English"], specialties: ["Film City", "Street Food"], city: "Hyderabad", pricePerHour: 450, verified: false },
  { id: "g8", name: "Meera Das", rating: 4.7, reviews: 110, yearsExperience: 5, languages: ["Bengali", "Hindi", "English"], specialties: ["Art", "Markets"], city: "Kolkata", pricePerHour: 650, verified: true },
  { id: "g9", name: "Karthik Rao", rating: 4.6, reviews: 89, yearsExperience: 5, languages: ["Kannada", "English", "Hindi"], specialties: ["Tech Tours", "Breweries"], city: "Bengaluru", pricePerHour: 700, verified: true },
  { id: "g10", name: "Aisha Khan", rating: 4.9, reviews: 214, yearsExperience: 9, languages: ["Urdu", "Hindi", "English"], specialties: ["Cuisine", "Heritage"], city: "Lucknow", pricePerHour: 850, verified: true },
  { id: "g11", name: "Harpreet Singh", rating: 4.5, reviews: 72, yearsExperience: 4, languages: ["Punjabi", "Hindi", "English"], specialties: ["Golden Temple", "History"], city: "Amritsar", pricePerHour: 550, verified: false },
  { id: "g12", name: "Divya Iyer", rating: 4.8, reviews: 130, yearsExperience: 7, languages: ["Tamil", "Malayalam", "English"], specialties: ["Temple Trails", "Nature"], city: "Madurai", pricePerHour: 720, verified: true },
  { id: "g13", name: "Rohit Mehta", rating: 4.8, reviews: 165, yearsExperience: 8, languages: ["Hindi", "English"], specialties: ["Forts", "Palaces", "Culture"], city: "Jaipur", pricePerHour: 700, verified: true },
  { id: "g14", name: "Pooja Agarwal", rating: 4.7, reviews: 120, yearsExperience: 6, languages: ["Hindi", "English"], specialties: ["Taj Mahal", "Heritage Walks"], city: "Agra", pricePerHour: 650, verified: true },
  { id: "g15", name: "Sameer Naik", rating: 4.6, reviews: 98, yearsExperience: 5, languages: ["Konkani", "Hindi", "English"], specialties: ["Beaches", "Food", "Nightlife"], city: "Goa", pricePerHour: 600, verified: true },
  { id: "g16", name: "Neha Rathore", rating: 4.9, reviews: 210, yearsExperience: 9, languages: ["Hindi", "English"], specialties: ["Lakes", "Heritage", "Photography"], city: "Udaipur", pricePerHour: 800, verified: true },
  { id: "g17", name: "Shruthi H R", rating: 4.7, reviews: 105, yearsExperience: 6, languages: ["Kannada", "Hindi", "English"], specialties: ["Palaces", "Wildlife"], city: "Mysuru", pricePerHour: 650, verified: true },
  { id: "g18", name: "Tashi Lepcha", rating: 4.5, reviews: 74, yearsExperience: 4, languages: ["Nepali", "Bengali", "English"], specialties: ["Tea Gardens", "Himalayan Views"], city: "Darjeeling", pricePerHour: 550, verified: false },
  { id: "g19", name: "Auro Ramasamy", rating: 4.6, reviews: 90, yearsExperience: 5, languages: ["Tamil", "French", "English"], specialties: ["Auroville", "Beaches", "Cafes"], city: "Puducherry", pricePerHour: 700, verified: true },
  { id: "g20", name: "Karan Malhotra", rating: 4.7, reviews: 132, yearsExperience: 7, languages: ["Hindi", "English"], specialties: ["Toy Train", "Colonial Walks"], city: "Shimla", pricePerHour: 680, verified: true },
  { id: "g21", name: "Sathish Kumar", rating: 4.6, reviews: 88, yearsExperience: 5, languages: ["Tamil", "English"], specialties: ["Forts", "Temples"], city: "Vellore", pricePerHour: 550, verified: true },
  { id: "g22", name: "Lakshmi Narayanan", rating: 4.5, reviews: 73, yearsExperience: 4, languages: ["Tamil", "English"], specialties: ["Local Eats", "Hidden Gems"], city: "Katpadi", pricePerHour: 500, verified: false },
]

export function LocalGuides() {
  const [query, setQuery] = useState("")
  const [city, setCity] = useState<string>("all")
  const [language, setLanguage] = useState<string>("all")
  const [minRating, setMinRating] = useState<string>("0")
  const [sortBy, setSortBy] = useState<string>("top")
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false)
  const [contactGuide, setContactGuide] = useState<Guide | null>(null)
  const [requesting, setRequesting] = useState(false)
  const [requestSuccess, setRequestSuccess] = useState(false)
  const [contactName, setContactName] = useState("")
  const [contactInfo, setContactInfo] = useState("")
  const [contactDate, setContactDate] = useState("")

  // Reset form when guide changes or modal closes
  useEffect(() => {
    if (!contactGuide) {
      setRequesting(false)
      setRequestSuccess(false)
      setContactName("")
      setContactInfo("")
      setContactDate("")
    }
  }, [contactGuide])

  const cities = useMemo(() => ["all", ...Array.from(new Set(ALL_GUIDES.map(g => g.city)))], [])
  const languages = useMemo(() => ["all", ...Array.from(new Set(ALL_GUIDES.flatMap(g => g.languages)))], [])

  const filteredGuides = useMemo(() => {
    let list = ALL_GUIDES.filter(g =>
      (!verifiedOnly || g.verified) &&
      (city === "all" || g.city === city) &&
      (language === "all" || g.languages.includes(language)) &&
      (g.rating >= Number(minRating)) &&
      (
        query.trim().length === 0 ||
        g.name.toLowerCase().includes(query.toLowerCase()) ||
        g.specialties.some(s => s.toLowerCase().includes(query.toLowerCase())) ||
        g.city.toLowerCase().includes(query.toLowerCase())
      )
    )

    switch (sortBy) {
      case "exp": list = list.sort((a,b) => b.yearsExperience - a.yearsExperience); break
      case "price": list = list.sort((a,b) => a.pricePerHour - b.pricePerHour); break
      default: list = list.sort((a,b) => b.rating - a.rating || b.reviews - a.reviews); break
    }

    return list
  }, [query, city, language, minRating, sortBy, verifiedOnly])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span>Find Verified Local Guides</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="col-span-2 flex items-center gap-2">
              <Search className="w-4 h-4 text-gray-500" />
              <Input placeholder="Search by name, specialty, city" value={query} onChange={e => setQuery(e.target.value)} />
            </div>
            <div>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger>
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map(c => (
                    <SelectItem key={c} value={c}>{c === "all" ? "All cities" : c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map(l => (
                    <SelectItem key={l} value={l}>{l === "all" ? "All languages" : l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <Select value={minRating} onValueChange={setMinRating}>
                <SelectTrigger>
                  <SelectValue placeholder="Min rating" />
                </SelectTrigger>
                <SelectContent>
                  {["0","4.0","4.5","4.7","4.8","4.9"].map(r => (
                    <SelectItem key={r} value={r}>{r === "0" ? "Any rating" : `${r}+`}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant={verifiedOnly ? "default" : "outline"} size="sm" onClick={() => setVerifiedOnly(v => !v)}>
              ✓ Verified only
            </Button>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="top">Top rated</SelectItem>
                <SelectItem value="exp">Most experienced</SelectItem>
                <SelectItem value="price">Price: Low to High</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-600 ml-auto">{filteredGuides.length} guides found</div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGuides.map(guide => (
          <Card key={guide.id} className="border-2 border-blue-100">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={guide.avatar || "/placeholder-user.jpg"} />
                  <AvatarFallback className="bg-blue-100">{guide.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{guide.name}</h4>
                    {guide.verified && <Badge variant="secondary" className="bg-green-100 text-green-800">Verified</Badge>}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 gap-3">
                    <span className="flex items-center"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" /> {guide.rating} ({guide.reviews})</span>
                    <span>{guide.yearsExperience}+ yrs</span>
                    <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {guide.city}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3">
                Specialties: {guide.specialties.join(", ")}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {guide.languages.map(l => (
                  <Badge key={l} variant="outline" className="text-xs flex items-center space-x-1">
                    <Languages className="w-3 h-3" />
                    <span>{l}</span>
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="text-lg font-bold text-green-700">₹{guide.pricePerHour}/hr</div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setContactGuide(guide)}>Contact</Button>
                  <Button size="sm" variant="outline">View Profile</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!contactGuide} onOpenChange={() => setContactGuide(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Phone className="w-4 h-4" /> Contact {contactGuide?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {requestSuccess ? (
              <div className="p-4 rounded-md bg-green-50 border border-green-200 text-sm text-green-800">
                ✅ Callback request sent. {contactGuide?.name.split(" ")[0]} typically responds within 2–4 hours.
              </div>
            ) : (
              <>
                <Input placeholder="Your name" value={contactName} onChange={e => setContactName(e.target.value)} />
                <Input placeholder="Phone or Email" value={contactInfo} onChange={e => setContactInfo(e.target.value)} />
                <Input placeholder="Preferred date (optional)" value={contactDate} onChange={e => setContactDate(e.target.value)} />
                <Button
                  className="w-full"
                  disabled={requesting || !contactName.trim() || !contactInfo.trim()}
                  onClick={() => {
                    setRequesting(true)
                    // Spoof a network request
                    setTimeout(() => {
                      setRequesting(false)
                      setRequestSuccess(true)
                    }, 1200)
                  }}
                >
                  {requesting ? 'Sending...' : 'Request Callback'}
                </Button>
                <div className="text-xs text-gray-500">
                  This is a demo – no real message is sent.
                </div>
              </>
            )}
            {requestSuccess && (
              <Button variant="outline" className="w-full mt-2" onClick={() => setContactGuide(null)}>Close</Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default LocalGuides

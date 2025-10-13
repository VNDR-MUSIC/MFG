
import { Badge } from "@/components/ui/badge";
import FacultyCard from "@/components/faculty/FacultyCard";

const facultyMembers = [
  {
    name: "Jeronelle \"J.R.\" Robinson",
    title: "Chancellor & Founder",
    expertise: "Artist Management & Music Business Strategy",
    bio: "With over 20 years in the trenches of the music industry, J.R. has guided the careers of platinum-selling artists and independent powerhouses alike. His mission is to deconstruct the system and give artists the keys to ownership.",
    imageUrl: "https://picsum.photos/seed/jr-robinson/500/500",
    imageHint: "male founder headshot",
    social: {
      twitter: "#",
      linkedin: "#",
      website: "#",
    }
  },
  {
    name: "Dr. Alani \"A.V.\" Vance",
    title: "Lead Instructor, Publishing & Copyright",
    expertise: "Intellectual Property Law & Music Publishing",
    bio: "A Ph.D. in Musicology and a J.D. from a top law school, Dr. Vance is one of the industry's fiercest advocates for artist rights. She specializes in contract negotiation and royalty recovery.",
    imageUrl: "https://picsum.photos/seed/alani-vance/500/500",
    imageHint: "female professor headshot",
    social: {
      linkedin: "#",
    }
  },
  {
    name: "Ken 'K-Roc' Washington",
    title: "Mentor, Digital Marketing & Branding",
    expertise: "Viral Marketing & Fanbase Monetization",
    bio: "K-Roc built a seven-figure brand from his bedroom studio using nothing but a laptop and raw social media savvy. He teaches artists how to build cult-like followings and convert engagement into revenue.",
    imageUrl: "https://picsum.photos/seed/k-roc/500/500",
    imageHint: "male artist headshot",
    social: {
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Jasmine Chen",
    title: "Mentor, Songwriting & A&R",
    expertise: "Vocal Production & Artist Development",
    bio: "A Grammy-nominated songwriter, Jasmine has penned hits for major label stars. She now focuses on developing the next generation of talent, helping them refine their sound and prepare for the studio.",
    imageUrl: "https://picsum.photos/seed/jasmine-chen/500/500",
    imageHint: "female singer headshot",
    social: {
        instagram: "#",
    }
  },
    {
    name: "Alex 'Glitch' Rivera",
    title: "Mentor, Production & Sound Design",
    expertise: "Electronic Music Production & Mixing",
    bio: "Known for his innovative sound design and chart-topping electronic tracks, Glitch is a technical wizard who helps artists master their DAWs and create professional-quality mixes from home studios.",
    imageUrl: "https://picsum.photos/seed/alex-rivera/500/500",
    imageHint: "male producer headshot",
    social: {
        twitter: "#",
    }
  },
  {
    name: "Maria Garcia",
    title: "Admissions Advisor & Student Success",
    expertise: "Career Coaching & Artist Development",
    bio: "With a background in talent management and career counseling, Maria is the first point of contact for new students, helping them map their curriculum to their career goals and ensuring they have the resources to succeed.",
    imageUrl: "https://picsum.photos/seed/maria-garcia/500/500",
    imageHint: "female advisor headshot",
    social: {
        linkedin: "#",
    }
  }
];


export default function FacultyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <Badge variant="accent" className="mb-4">THE INTELLECTUAL POWERHOUSE</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4">
          Our Faculty & Mentors
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Learn from the architects of the modern music industry. Our instructors are not academics; they are veterans, innovators, and leaders who have built successful careers and are now sharing the blueprint.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facultyMembers.map((member) => (
          <FacultyCard key={member.name} {...member} />
        ))}
      </div>
    </div>
  );
}

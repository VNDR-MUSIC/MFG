import {
  ShieldCheck,
  CircleDollarSign,
  FileText,
  Waypoints,
  Radio,
  Package,
  KeyRound,
  AlertTriangle,
  PenSquare, // Using SquarePen as PenSquare
  Truck,
  Network,
  Archive,
  Link as LinkIcon,
  BookUser,
} from "lucide-react";
import type { Course } from "./types";
import { publishersGambitModules } from "./course-content/publishers-gambit";
import { paperTrailModules } from "./course-content/paper-trail";
import { monetizeTheShadowsModules } from "./course-content/monetize-the-shadows";
import { algorithmOverrideModules } from "./course-content/algorithm-override";
import { streamingsDirtySecretsModules } from "./course-content/streamings-dirty-secrets";
import { directAccessModules } from "./course-content/direct-access";
import { theGhostKeyModules } from "./course-content/the-ghost-key";
import { theScamBibleModules } from "./course-content/the-scam-bible";
import { theNegotiatorsArtModules } from "./course-content/the-negotiators-art";
import { tourOfDutyModules } from "./course-content/tour-of-duty";
import { theRevenueHydraModules } from "./course-content/the-revenue-hydra";
import { legacyCodeModules } from "./course-content/legacy-code";
import { blockchainBanditModules } from "./course-content/blockchain-bandit";
import { artistsCodeModules } from "./course-content/the-artists-code";
import { PlaceHolderImages } from "./placeholder-images";

const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        return {
            image: "https://picsum.photos/seed/placeholder/600/400",
            imageHint: "placeholder image"
        }
    }
    return {
        image: imageData.imageUrl,
        imageHint: imageData.imageHint
    }
}

export const courses: Course[] = [
  {
    id: "the-artists-code",
    quarter: 1,
    title: "Operation: The Artist's Code",
    duration: "4 weeks",
    purpose: "Master the foundational pillars of a successful modern music career, from self-discipline and financial literacy to branding and digital strategy.",
    keyLearnings: [
      "Build unshakable discipline and a growth mindset to handle industry pressures.",
      "Master financial literacy, including budgeting, royalties, and revenue streams.",
      "Develop a powerful personal brand and learn to network effectively.",
      "Control your digital presence and leverage data to grow your audience."
    ],
    toolsUsed: ["Career Map Planner", "Budgeting Template", "Brand Guide Creator"],
    deliverables: ["1-Year and 5-Year Career Map", "Artist Financial Plan", "Personal Brand Guide"],
    icon: BookUser,
    ...getImageData("course-artists-code"),
    modules: artistsCodeModules,
  },
  {
    id: "paper-trail",
    quarter: 1,
    title: "Operation: Paper Trail",
    duration: "2 weeks",
    purpose: "Destroy the illusion that copyright registration is the only form of IP protection.",
    keyLearnings: [
      "Master the \"poor man's copyright\" with timestamps, chain of custody, and blockchain registration.",
      "Understand when to register and when to protect in silence.",
      "Set up your secure vault using VNDR Music’s file-sharing system.",
    ],
    toolsUsed: ["VNDR Music Share", "Document Timestamping Toolkit"],
    deliverables: ["Custom IP Protection Plan", "Artist Ownership Checklist"],
    icon: ShieldCheck,
    ...getImageData("course-paper-trail"),
    modules: paperTrailModules,
  },
  {
    id: "monetize-the-shadows",
    quarter: 1,
    title: "Operation: Monetize the Shadows",
    duration: "2.5 weeks",
    purpose: "Learn hidden monetization techniques without the middleman.",
    keyLearnings: [
      "Direct sync licensing without gatekeepers.",
      "YouTube monetization through bounty strategies.",
      "Use SoundKlix to bypass standard DSPs.",
    ],
    toolsUsed: ["IVTV Sync Finder", "SoundKlix Licensing Portal"],
    deliverables: ["Independent Royalty Flowchart", "Direct Licensing Scripts"],
    icon: CircleDollarSign,
    ...getImageData("course-monetize-shadows"),
    modules: monetizeTheShadowsModules,
  },
   {
    id: "blockchain-bandit",
    quarter: 1,
    title: "Operation: Blockchain Bandit",
    duration: "2 weeks",
    purpose: "Demystify crypto and blockchain to reclaim ownership and create new revenue streams.",
    keyLearnings: [
      "Understand what blockchain is in simple terms for artists.",
      "Learn how Web3 tokens can be used for community building.",
      "Explore real-world use cases for NFTs, DAOs, and smart contracts in music.",
    ],
    toolsUsed: ["VSD Token Wallet", "NFT Minting Starter Kit"],
    deliverables: ["Personal Web3 Strategy", "Beginner's Guide to Crypto for Musicians"],
    icon: LinkIcon,
    ...getImageData("course-blockchain-bandit"),
    modules: blockchainBanditModules,
  },
  {
    id: "the-publishers-gambit",
    quarter: 1,
    title: "Operation: The Publisher's Gambit",
    duration: "3 weeks",
    purpose: "Arm yourself with a deep understanding of publishing structure and how to maintain control.",
    keyLearnings: [
      "Break down publishing splits, admin deals, and co-publishing traps.",
      "Learn when it’s strategic to partner or go solo.",
      "Analyze real-world contracts used in the industry.",
    ],
    toolsUsed: ["Contract Templates", "Admin Deal Calculators", "Indie Artist Network Dashboard"],
    deliverables: ["Publish or Perish Decision Matrix", "Custom Contract Analyzer"],
    icon: FileText,
    ...getImageData("course-publishers-gambit"),
    modules: publishersGambitModules,
  },
  {
    id: "algorithm-override",
    quarter: 2,
    title: "Operation: Algorithm Override",
    duration: "2 weeks",
    purpose: "Outwit the algorithm using raw content strategies and viral engineering.",
    keyLearnings: [
      "Shadow tactics for Instagram & TikTok exposure.",
      "Repurpose content across channels like a media syndicate.",
      "Build independent followings using IMG Social and Newsletter Studio.",
    ],
    toolsUsed: ["IMG Social Hacking Panel", "Newsletter Studio"],
    deliverables: ["Viral Content Calendar", "Platform Algorithm Blueprint"],
    icon: Waypoints,
    ...getImageData("course-algorithm-override"),
    modules: algorithmOverrideModules,
  },
  {
    id: "streamings-dirty-secrets",
    quarter: 2,
    title: "Operation: Streaming's Dirty Secrets",
    duration: "1.5 weeks",
    purpose: "Learn how to thrive on streaming platforms without playlist dependency.",
    keyLearnings: [
      "Decode Spotify and Apple payout algorithms.",
      "Focus on high-LTV superfans, not inflated streams.",
      "Use SoundKlix to receive fair artist-first payments.",
    ],
    toolsUsed: ["Streaming Income Tracker", "ND Radio Curator Access"],
    deliverables: ["Streaming Optimization Toolkit", "Supporter Segmentation List"],
    icon: Radio,
    ...getImageData("course-streaming-secrets"),
    modules: streamingsDirtySecretsModules,
  },
  {
    id: "direct-access",
    quarter: 2,
    title: "Operation: Direct Access",
    duration: "2 weeks",
    purpose: "Remove unnecessary third-party distribution and go full D2C (Direct to Consumer).",
    keyLearnings: [
      "Create your own e-commerce funnel for beats, merch, and music.",
      "Rebuild your Bandcamp-style hub using IMG architecture.",
      "Maximize sales through exclusive drops and upsells.",
    ],
    toolsUsed: ["VNDR Sales Toolkit", "IndieStore Framework"],
    deliverables: ["Direct Distribution Plan", "Platform Ownership Map"],
    icon: Package,
    ...getImageData("course-direct-access"),
    modules: directAccessModules,
  },
  {
    id: "the-ghost-key",
    quarter: 3,
    title: "Operation: The Ghost Key",
    duration: "2 weeks",
    purpose: "Slip into the inner circle without credentials.",
    keyLearnings: [
      "Gain access to hidden showcases and listening events.",
      "Leverage ND Radio and podcast interviews as social proof.",
      "Use intelligence platforms like Music Industry Today for leads.",
    ],
    toolsUsed: ["VNDR Cipher Invite Codes", "ND Radio Backstage Network"],
    deliverables: ["Event Infiltration Strategy", "Industry Pro Contact List"],
    icon: KeyRound,
    ...getImageData("course-ghost-key"),
    modules: theGhostKeyModules,
  },
  {
    id: "the-scam-bible",
    quarter: 3,
    title: "Operation: The Scam Bible",
    duration: "1.5 weeks",
    purpose: "Identify and dismantle financial traps masked as opportunities.",
    keyLearnings: [
      "Spot scam playlists and fake influencer schemes.",
      "Expose illegitimate award shows and PR mills.",
      "Learn what real promotion costs vs. hustle culture scams.",
    ],
    toolsUsed: ["Scam Spotter Toolkit", "Verified Services Directory"],
    deliverables: ["Fake vs. Real Promo Comparison Guide", "Artist Protection Protocol"],
    icon: AlertTriangle,
    ...getImageData("course-scam-bible"),
    modules: theScamBibleModules,
  },
  {
    id: "the-negotiators-art",
    quarter: 3,
    title: "Operation: The Negotiator's Art",
    duration: "3 weeks",
    purpose: "Speak the language of leverage in every deal and interaction.",
    keyLearnings: [
      "Write emails that command respect from A&Rs and execs.",
      "Build contracts that scare off bad actors.",
      "Negotiate sync deals like a pro without a lawyer.",
    ],
    toolsUsed: ["Project Manager Blueprint Generator", "Industry Email Templates"],
    deliverables: ["Power Script Packet", "Negotiation Mind Map"],
    icon: PenSquare,
    ...getImageData("course-negotiators-art"),
    modules: theNegotiatorsArtModules,
  },
  {
    id: "tour-of-duty",
    quarter: 4,
    title: "Operation: Tour of Duty",
    duration: "2.5 weeks",
    purpose: "Craft tour plans that profit – even for underground artists.",
    keyLearnings: [
      "Secure community sponsorships and underground venues.",
      "Manage tour expenses using lean operations.",
      "Build recurring tour circuits via the Indie Artist Network.",
    ],
    toolsUsed: ["IMG Tour Budget Planner", "Local Plug Database"],
    deliverables: ["Smart Tour Blueprint", "Sponsorship Outreach Kit"],
    icon: Truck,
    ...getImageData("course-tour-of-duty"),
    modules: tourOfDutyModules,
  },
  {
    id: "the-revenue-hydra",
    quarter: 4,
    title: "Operation: The Revenue Hydra",
    duration: "2 weeks",
    purpose: "Turn your artistry into a multi-pronged business.",
    keyLearnings: [
      "Launch courses, books, and digital products.",
      "Sell secret sauce knowledge via paid seminars.",
      "Bundle services for elite client offerings.",
    ],
    toolsUsed: ["VNDR Seminar Builder", "IMG Membership Hub"],
    deliverables: ["Income Stream Mapping Template", "Revenue Diversification Strategy"],
    icon: Network,
    ...getImageData("course-revenue-hydra"),
    modules: theRevenueHydraModules,
  },
  {
    id: "legacy-code",
    quarter: 4,
    title: "Operation: Legacy Code",
    duration: "3 weeks",
    purpose: "Prepare for retirement or acquisition without losing your rights.",
    keyLearnings: [
      "How and when to sell your masters (and for how much).",
      "Archive your art like a museum collection.",
      "Protect your estate, IP, and heirs.",
    ],
    toolsUsed: ["Legacy Builder Toolkit", "Master Valuation Calculator"],
    deliverables: ["Exit Strategy Roadmap", "IP Archive Plan"],
    icon: Archive,
    ...getImageData("course-legacy-code"),
    modules: legacyCodeModules,
  },
];

    
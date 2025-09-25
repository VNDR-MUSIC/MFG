
import { courses } from "@/lib/courses";
import { Badge } from "@/components/ui/badge";

// This page is a hidden knowledge base for a customer service chatbot.
// It contains a comprehensive overview of the Music Industry University application.

const AppKnowledgeBase = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', lineHeight: '1.6' }}>
      <header>
        <h1>Music Industry University (MIU) Knowledge Base</h1>
        <p><strong>Owned By:</strong> Independent Media Group (IMG)</p>
        <p><strong>Primary Goal:</strong> To empower independent artists with the knowledge, tools, and network to build a sustainable and profitable career, moving them from "pawn" to "empire builder."</p>
      </header>

      <section style={{ marginTop: '2rem' }}>
        <h2>Core Philosophy & Transformation (The Roadmap)</h2>
        <p>MIU aims to transform an artist's career from a state of dependence to one of ownership and control.</p>
        <div>
            <h3>From: The Artist as a Pawn</h3>
            <ul>
                <li><strong>The Dependent:</strong> Relies on labels/distributors, giving away ownership.</li>
                <li><strong>The Unseen:</strong> Struggles for visibility, dependent on algorithms.</li>
                <li><strong>The Short-Sighted:</strong> Chases vanity metrics without long-term strategy.</li>
                <li><strong>The Commodity:</strong> Sees art only as songs, not as assets.</li>
            </ul>
        </div>
        <div>
            <h3>To: The Artist as a King</h3>
            <ul>
                <li><strong>The Owner:</strong> Controls IP, distribution, and revenue.</li>
                <li><strong>The Visionary:</strong> Builds a direct, loyal fanbase.</li>
                <li><strong>The Empire Builder:</strong> Executes a long-term plan for legacy and wealth.</li>
                <li><strong>The Mogul:</strong> Leverages art into a multi-faceted business.</li>
            </ul>
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>The 12-Month Success Syllabus</h2>
        <p>A year-long, actionable blueprint broken into four quarters, covering every aspect of an artist's career.</p>
        <ul>
            <li><strong>Quarter 1 (Months 1-3): Foundational Control.</strong> Focuses on Discipline, Mindset, Communication, IP Protection (Paper Trail), and initial monetization (Monetize the Shadows, Blockchain Bandit, Publisher's Gambit).</li>
            <li><strong>Quarter 2 (Months 4-6): Audience & Revenue.</strong> Focuses on Financial Literacy, Branding, Digital Mastery (Algorithm Override), understanding Streaming, and Direct-to-Consumer sales (Direct Access).</li>
            <li><strong>Quarter 3 (Months 7-9): Industry Navigation.</strong> Focuses on advanced Creativity, Health, Cultural Leadership, Networking (The Ghost Key), avoiding scams (The Scam Bible), and Negotiation (The Negotiator's Art).</li>
            <li><strong>Quarter 4 (Months 10-12): Empire Building.</strong> Focuses on Lifelong Learning, Career Expansion (Tour of Duty, The Revenue Hydra), and long-term legacy planning (Legacy Code).</li>
        </ul>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Full Curriculum: "Operation" Courses</h2>
        <p>Each course is a specialized "Operation" designed to give artists a tactical advantage.</p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
            {courses.map(course => (
                <li key={course.id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
                    <h4 style={{ marginTop: 0 }}>{course.title} <Badge variant="secondary">Q{course.quarter}</Badge></h4>
                    <p><strong>Purpose:</strong> {course.purpose}</p>
                    <p><strong>Key Learnings:</strong> {course.keyLearnings.join(', ')}</p>
                    <p><strong>Tools Used:</strong> {course.toolsUsed.join(', ')}</p>
                </li>
            ))}
        </ul>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>AI & Intelligence Tools</h2>
        <p>MIU provides proprietary tools to give artists an analytical edge.</p>
        <ul>
          <li>
            <strong>Contract Analyzer:</strong> An AI tool that deconstructs legal contracts, highlights predatory clauses, explains complex terms in plain English, and provides negotiation suggestions.
          </li>
          <li>
            <strong>Social Media Impact Analyzer:</strong> An AI tool that analyzes a social media post against an artist's defined persona. It predicts the post's impact (positive, negative, neutral), checks for brand alignment, forecasts audience engagement, identifies risks, and offers recommendations for improvement.
          </li>
          <li>
            <strong>API Bridge:</strong> A developer tool for interacting with the backend course hosting platform to list courses and enroll students programmatically. This is used by Genkit AI tools.
          </li>
        </ul>
      </section>

        <section style={{ marginTop: '2rem' }}>
        <h2>Genkit AI Flows and Tools</h2>
        <p>The application uses Genkit to power its AI capabilities. These are server-side flows.</p>
        <ul>
          <li>
            <strong>analyzeContract:</strong> The flow that powers the Contract Analyzer tool. It takes contract text and returns a structured analysis of risks, terms, and a summary.
          </li>
          <li>
            <strong>analyzeSocialMediaPost:</strong> The flow that powers the Social Media Impact Analyzer. It takes post content and an artist persona to return a detailed impact report.
          </li>
          <li>
            <strong>generateImage:</strong> A flow that uses Imagen to generate images from a text prompt. This is used in the `/image-reference` tool to replace placeholder images.
          </li>
          <li>
            <strong>listCoursesTool:</strong> A Genkit tool for the AI to list all available courses by calling the course-service.
          </li>
           <li>
            <strong>enrollStudentTool:</strong> A Genkit tool for the AI to enroll a student in a course by calling the course-service.
          </li>
        </ul>
      </section>
      
      <section style={{ marginTop: '2rem' }}>
        <h2>Membership & Enrollment</h2>
        <p>Access to MIU is selective and based on an application process. This ensures a dedicated student body. There are two tiers:</p>
        <ul>
            <li><strong>Annual Plan ($1499/year):</strong> Includes full access to the 12-month syllabus, all courses, VSD tokens, a SoundKlix membership, guaranteed interviews/airplay, lifetime distribution, and partner network access.</li>
            <li><strong>Biannual Plan ($2499/two years):</strong> Includes all annual perks plus two 1-on-1 mentorship sessions per year and priority access to instructors.</li>
        </ul>
        <p>The enrollment process is handled through the `/login` page, which has an "Apply Now" tab for new user sign-ups.</p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>User & Admin Features</h2>
        <ul>
            <li><strong>User Dashboard:</strong> A personalized space for enrolled students to view their courses, track progress, manage achievements (certificates), and take notes.</li>
            <li><strong>My Notes:</strong> A feature within the dashboard for users to create, edit, and delete personal notes, which can be linked to specific courses. This data is intended to be stored in Firebase Firestore.</li>
            <li><strong>Achievements & Certificates:</strong> Upon completing a course, users can view and print/download an official Certificate of Completion.</li>
            <li><strong>Admin Panel:</strong> A separate dashboard for administrators (defined by email in `src/lib/admins.ts`). Admins can view platform stats (students, revenue, courses) and manage users.</li>
        </ul>
      </section>
      
       <section style={{ marginTop: '2rem' }}>
        <h2>Technical Stack & Architecture</h2>
        <ul>
            <li><strong>Framework:</strong> Next.js with App Router</li>
            <li><strong>Styling:</strong> Tailwind CSS with shadcn/ui components. Theme is defined in `src/app/globals.css`.</li>
            <li><strong>Authentication:</strong> Firebase Authentication (Email/Password).</li>
            <li><strong>Database:</strong> Firebase Firestore is intended for user data like notes.</li>
            <li><strong>Generative AI:</strong> Google AI with Genkit for flows, tools, and model access (Gemini, Imagen).</li>
             <li><strong>External Services:</strong> Interacts with an online course hosting platform via an API defined in `src/lib/services/course-service.ts`.</li>
        </ul>
      </section>

    </div>
  );
};

export default AppKnowledgeBase;

import { AppLayout } from "@/components/layout/AppLayout";

export default function RoadmapPage() {
  return (
    <AppLayout>
      <div className="space-y-12">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Roadmap</h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Here's a look at where we're heading with the Music Focus Group (MFG) service.
          </p>
        </section>

        <section className="space-y-8">
          <h2 className="font-headline text-2xl font-bold text-primary">Future Enhancements</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Admin Newsletter Functionality: An internal tool for admins to create and send email newsletters to all registered users.</li>
            <li>Advanced Sentiment Analysis: Develop more nuanced sentiment analysis that can identify subtle emotional responses and specific points in the song that elicit strong reactions.</li>
            <li>Genre-Specific Feedback Metrics: Tailor the feedback criteria and analysis to specific musical genres, providing more relevant and specialized insights.</li>
            <li>Comparative Analysis: Allow artists to compare feedback on different versions of a song or compare feedback on one song to aggregate data from similar tracks.</li>
            <li>Listener Demographics Deep Dive: Provide artists with more detailed breakdowns of listener demographics and how different groups responded to their music.</li>
            <li>Integration with Creative Tools: Explore ways to integrate feedback directly into digital audio workstations (DAWs) or other music production software.</li>
            <li>Predictive Analytics: Develop capabilities to predict a song's potential for commercial success or audience engagement based on the feedback received.</li>
            <li>Visualizations: Present feedback data through interactive charts and graphs for easier understanding and identification of trends.</li>
            <li>Community Features: Create features for artists to connect with each other and share insights from their feedback.</li>
            <li>Feedback on Other Creative Assets: Expand the service to provide feedback on other creative assets like music videos, cover art, or promotional materials.</li>
            <li>Real-Time Feedback: Explore options for providing more immediate feedback during the creative process.</li>
          </ul>
        </section>

        <section className="space-y-8">
          <h2 className="font-headline text-2xl font-bold text-primary">Impact on the Music Industry</h2>
          <p className="text-base md:text-lg text-muted-foreground">
            This service has the potential to democratize the process of getting professional-grade music feedback. It levels the playing field for independent artists, giving them access to the kind of insights traditionally only available to major label artists. By providing artists with data-driven insights, it can lead to higher quality music, more targeted releases, innovation, empowered artists, and reduced waste.
          </p>
        </section>
      </div>
    </AppLayout>
  );
}

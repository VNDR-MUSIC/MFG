
import Link from "next/link";

interface Article {
  title: string;
  categoryName: string;
  categorySlug: string;
  content: JSX.Element;
}

export const articles: Record<string, Article> = {
  "submitting-your-first-song": {
    title: "Submitting Your First Song: A Step-by-Step Guide",
    categoryName: "For Artists",
    categorySlug: "for-artists",
    content: (
      <div>
        <h3>Introduction</h3>
        <p>Submitting your song is the first step towards getting invaluable, data-driven feedback. This guide will walk you through the entire process on your Artist Dashboard.</p>
        
        <h3>Step 1: Locate the Submission Form</h3>
        <p>On your <Link href="/dashboard/artist">Artist Dashboard</Link>, you will find the "Submit Your Song" card. This is your primary tool for adding new tracks for review.</p>

        <h3>Step 2: Fill in Song Details</h3>
        <ul>
          <li><strong>Song Title:</strong> The official title of your track.</li>
          <li><strong>Genre:</strong> Select the genre that best represents your song. This is crucial for matching it with the right listeners.</li>
          <li><strong>Song File:</strong> Upload your audio file. We accept MP3 and WAV formats, with a maximum file size of 10MB.</li>
          <li><strong>Lyrics (Optional):</strong> Providing lyrics helps listeners and our AI analyst to give more in-depth feedback.</li>
        </ul>

        <h3>Step 3: Choose Your Feedback Tier</h3>
        <p>This is the most important decision in the submission process. Each tier offers a different level of feedback:</p>
        <ul>
          <li><strong>AI-Generated Critique:</strong> An instant, affordable option for a purely technical analysis of your song's structure, production, and mix.</li>
          <li><strong>Premium Review:</strong> The industry standard. Your song is sent to over 25 real listeners. You receive their detailed comments and an AI-powered summary of all feedback. This is essential for market testing.</li>
          <li><strong>A&R Special:</strong> The ultimate package. Includes everything in Premium, plus a direct review from two industry professionals.</li>
        </ul>
        <p>You can learn more about these on our <Link href="/pricing">Pricing Page</Link>.</p>

        <h3>Step 4: Submit and Wait for the Magic</h3>
        <p>Once you click "Upload and Submit," your song is in our system. If you chose the AI Critique, your feedback will be ready in minutes. For human reviews, the process typically takes 3-7 business days. You can track the status of your song on your dashboard.</p>
      </div>
    ),
  },
  "how-to-give-great-feedback": {
    title: "How to Give Great, Constructive Feedback",
    categoryName: "For Listeners",
    categorySlug: "for-listeners",
    content: (
      <div>
        <h3>The Goal: Be Honest, Be Constructive</h3>
        <p>Artists rely on your feedback to make critical decisions. Your goal is not just to say whether you like a song, but to explain <em>why</em>. The more specific you are, the more valuable your feedback is.</p>

        <h3>Key Areas to Focus On</h3>
        <ul>
          <li><strong>First Impression (First 15 seconds):</strong> Did it grab you? What was your immediate emotional reaction?</li>
          <li><strong>Melody & Vocals:</strong> Is the melody memorable? Are the vocals clear, emotive, and fitting for the track?</li>
          <li><strong>Instrumentation & Production:</strong> How does the song sound? Is the mix clear? Does each instrument have its place? Are there any standout sounds or effects?</li>
          <li><strong>Lyrics & Storytelling:</strong> Do the lyrics resonate with you? Do they tell a compelling story or paint a vivid picture?</li>
          <li><strong>Structure & Arrangement:</strong> Does the song flow well? Does it build excitement? Is the chorus impactful? Does it feel too repetitive or does it keep you engaged?</li>
          <li><strong>Commercial Potential:</strong> Could you hear this on the radio, in a movie, or on a popular playlist? Who do you think the target audience is?</li>
        </ul>

        <h3>Examples of Good vs. Bad Feedback</h3>
        <p><strong>Bad Feedback (Not helpful):</strong></p>
        <blockquote>"I didn't like it. The beat was weird."</blockquote>
        
        <p><strong>Good Feedback (Actionable and specific):</strong></p>
        <blockquote>"The vocal performance was really strong and emotional. However, I found it hard to connect with the track because the main synth melody felt a bit repetitive after the first chorus. Maybe introducing a counter-melody or changing the synth sound in the second verse could keep the listener more engaged."</blockquote>
        <p>Notice how the good feedback praises a strength, identifies a specific weakness, and even offers a constructive suggestion.</p>
      </div>
    ),
  },
  "power-of-focus-groups": {
    title: "The Power of Music Focus Groups",
    categoryName: "Industry Insights",
    categorySlug: "industry-insights",
    content: (
      <div>
        <h3>Why Don't Major Labels Guess?</h3>
        <p>A common misconception is that hit songs are born purely from genius and luck. In reality, the modern music industry is a data-driven machine. Releasing a song, especially with a multi-million dollar marketing budget, is an investment. Major labels mitigate the risk of that investment by using focus groups.</p>

        <h3>What Happens in a Label's Focus Group?</h3>
        <p>Before a song is finalized, it's played for a carefully selected group of listeners in a controlled environment. The label's A&R (Artists & Repertoire) team gathers data on:</p>
        <ul>
          <li><strong>Emotional Response:</strong> Do people feel happy, sad, energized? Do they dance?</li>
          <li><strong>Stickiness:</strong> Is the chorus memorable? Can they hum the melody after one listen?</li>
          <li><strong>Pain Points:</strong> Where do they get bored? Is the bridge too long? Is a certain sound annoying?</li>
          <li><strong>Market Fit:</strong> Who is this song for? Does it fit on the radio? A popular playlist? A movie soundtrack?</li>
        </ul>
        <p>The feedback is aggregated, analyzed, and used to make crucial decisions. Sometimes, a song is completely re-worked based on this data. Other times, the data confirms they have a hit, giving them the confidence to invest heavily in its promotion.</p>

        <h3>The MusicFocus.Group Advantage</h3>
        <p>We've democratized this process. We provide independent artists with the same powerful methodology. By testing your music with a real, unbiased audience before release, you move from hoping you have a hit to knowing what it takes to make one. You are using the same playbook that creates the biggest songs in the world.</p>
      </div>
    ),
  }
};

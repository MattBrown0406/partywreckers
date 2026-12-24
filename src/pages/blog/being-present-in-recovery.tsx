import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-being-present-in-recovery.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "being-present-in-recovery";
const TITLE = "Being Present in Recovery: The Christmas Eve I Actually Remembered";
const DESCRIPTION = "Being present in recovery is the gift nobody can wrap. Matt Brown on the Christmas Eve he finally remembered, and simple ways to show up when it counts.";
const IMAGE_ALT = "Two adults sit on a living room rug beside a lit Christmas tree, a young man assembling an interlocking brick model while a woman gives him her attention";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    "question": "What does it mean to be present in recovery?",
    "answer": "Being present in recovery means giving your full attention to the people and moments in front of you instead of escaping into a substance, a screen, or your own head. It shows up as listening, remembering, and following through. For many families, it's the clearest sign their loved one is really coming back."
  },
  {
    "question": "Why do I feel bored or flat in early sobriety?",
    "answer": "Feeling bored, restless, or flat is very common in early sobriety because your brain and your routines are adjusting to life without the substance. It usually eases with time, sleep, structure, and connection. If it feels heavy or doesn't lift, talk to your sponsor, counselor, or doctor."
  },
  {
    "question": "How can I stay present at holiday gatherings without drinking?",
    "answer": "Arrive with a plan: a drink in your hand that you brought, a job to do, a person to call, and a way to leave. Focus on one or two real conversations instead of trying to work the whole room. Leaving early is not failure. It's recovery."
  },
  {
    "question": "How long does it take to feel normal in sobriety?",
    "answer": "It's different for everyone. Many people notice their sleep, mood, and focus start to settle over the first several months, with steady improvement through the first year and beyond. Staying connected to support makes a real difference in how that time feels."
  },
  {
    "question": "How can families tell if a loved one is truly present in recovery?",
    "answer": "Look at consistency over time rather than one good night. Are they showing up when they say they will, remembering conversations, and owning their mistakes? Those small, repeated actions usually say more than any promise."
  }
];

const BeingPresentInRecovery = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="being present in recovery, Christmas Eve in sobriety, early recovery, family connection, Matt Brown"
      publishedTime="2026-12-24"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-24" dateModified="2026-12-24" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "Being Present in Recovery", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 24, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>In my family, everybody opens one present on Christmas Eve. Just one. It's been that way since I was a kid, and it's usually pajamas, which is my mother's idea of a cliffhanger.</p>
        <p>For a lot of years, I was in that living room and nowhere else. That's the opposite of being present in recovery, and I was a professional at it. A drink before I got there, a couple more while "helping" in the kitchen, and a water bottle in the car that was not water.</p>
        <p>One year my nephew handed me a gift he'd picked out himself. A few weeks later he asked if I'd used it yet. I said, "Oh yeah, buddy, love it." I had no idea what it was. I still don't.</p>
        <p>I'm 22 years sober now, and I remember every Christmas Eve since. So tonight I want to talk about being present: not the big dramatic stuff, but the quiet, unglamorous work of actually being in the room. It might be the most important thing that comes after you put the drink down.</p>
        <h2 className={h2}>What Does Being Present in Recovery Actually Mean?</h2>
        <p>Being present in recovery means your body and your attention are in the same place at the same time. It's listening without planning your escape, remembering what people told you, and doing what you said you'd do. For most of us in active addiction, that was the first thing to go.</p>
        <p>Addiction is a full-time absence. Even when we showed up, we were managing something: the next drink, the hiding spot, the story about where we'd been. Our families got a cardboard cutout of us.</p>
        <p>I hear it in almost every intervention I do. Nobody says, "I miss the version of him that looked fine on paper." They say, "I miss him." They miss being looked at. They miss being heard. Being present is how you start to give that back.</p>
        <h2 className={h2}>Why Is It So Hard to Be Present in Early Sobriety?</h2>
        <p>Being present in early sobriety is hard because the feelings you used to numb come back all at once, and a normal room can feel too loud, too quiet, or just too much. That's normal. It isn't a sign recovery isn't working. It's a sign it is.</p>
        <p>My first sober Christmas Eve, I didn't know what to do with my hands. I kept wandering into the kitchen out of pure habit. There was nothing in there for me anymore. I just stood by the fridge like it owed me money.</p>
        <h3 className={h3}>Swapping One Escape for Another</h3>
        <p>A lot of people in early recovery trade the bottle for the phone, work, the gym, or the couch. Some of those trades are way healthier, and I'm not here to take your phone. But if you're scrolling through dinner the same way you used to drink through it, you're still leaving the room. Notice it. That's the whole first step: just notice.</p>
        <h2 className={h2}>How Do You Practice Being Present in Recovery Day to Day?</h2>
        <p>You practice being present the same way you practice anything: small, boring reps, every day. Nobody wakes up calm and centered in their first year. Here's what has worked for me and for a lot of people I've watched get well:</p>
        <ol className="list-decimal pl-6 space-y-2"><li>Give one conversation a day your full attention. Phone face down, eyes up. Ask one follow-up question and actually listen to the answer.</li><li>Use your senses when you feel yourself drifting. Name three things you can see and two things you can hear. It sounds goofy. It works.</li><li>Show up early and stay to the end. I used to arrive late and leave early so nobody could count my drinks. In recovery, I learned to set up the chairs and stay to stack them. Folding chairs taught me more than most books.</li><li>Keep small promises. Presence isn't just a feeling. It's follow-through. If you say you'll call Tuesday, call Tuesday.</li><li>Have an exit plan and use it if you need to. Being present doesn't mean white-knuckling a room full of eggnog. If you need to go, go, and call someone on the drive.</li><li>Write down one thing you remember before bed. Just one. Over time, that notebook becomes proof that you were there.</li></ol>
        <h2 className={h2}>What Can Families Do When a Loved One Is Finally Present?</h2>
        <p>Families can help by noticing presence without making a big production of it, and by letting themselves enjoy it, even while trust is still being rebuilt. You don't have to pretend the past didn't happen. You're allowed to be cautious and glad at the same time.</p>
        <p>I've watched moms spend an entire holiday braced for the other shoe to drop. I get it. After years of chaos, your nervous system doesn't get the memo just because somebody has 90 days. A few things that help:</p>
        <ul className="list-disc pl-6 space-y-2"><li>Say what you see. "It was really good talking with you tonight" goes a long way. Skip the speech about how proud you are in front of everybody.</li><li>Don't test them. Leaving the wine out to "see what happens" isn't support. It's a trap, and everybody loses.</li><li>Give them a job. Carving, dishes, driving Grandma home. Having something to do makes it easier to stay in the room.</li><li>Take care of yourself, too. A family support group like Al-Anon can help you stop holding your breath.</li></ul>
        <h2 className={h2}>The Gift Nobody Can Wrap</h2>
        <p>Here's what I know after 22 years: nobody in my family remembers a single present I gave them while I was drinking. But my nephew, who's a grown man now, still brings up the Christmas Eve I sat on the floor with him and built a Lego set with about four thousand pieces. I wasn't great at it. But I was there for every piece.</p>
        <p>If you're newly sober and tonight feels awkward, that's okay. Awkward and present beats smooth and gone every single time. And if you're a family member still waiting for your person to come back into the room, keep the porch light on, take care of yourself, and know this: people do come back. I did.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About Being Present in Recovery" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep Listening, Keep Going</h2>
        <p>If this one hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link> wherever you get your podcasts. That's where I share more stories from the intervention world and from my own recovery. Follow me, Matt Brown, for daily encouragement for families and people in recovery.</p>
        <p>And if the person you love still isn't in the room, you don't have to wait for things to get worse. <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>Reach out to my team at FreedomInterventions.com</a>. We'll help you figure out the next right step.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/staying-sober-between-christmas-and-new-years" className={linkClass}>Staying Sober Between Christmas and New Year's: The Week Nobody Knows What Day It Is</Link></li>
          <li><Link to="/blog/when-your-family-doesnt-trust-you-in-recovery" className={linkClass}>When Your Family Doesn't Trust You in Recovery: The Wine in the Laundry Room</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default BeingPresentInRecovery;

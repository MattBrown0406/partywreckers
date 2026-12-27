import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-worried-about-a-loved-one-on-new-years-eve.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "worried-about-a-loved-one-on-new-years-eve";
const TITLE = "Worried About a Loved One on New Year's Eve? What I Learned From \"Amateur Night\"";
const DESCRIPTION = "Worried about a loved one on New Year's Eve? Interventionist Matt Brown shares a simple safety plan, what to say beforehand, and what to do January 1st.";
const IMAGE_ALT = "A woman in a burgundy sweater writes a safety plan in a notebook beside her phone and car keys while her adult son prepares to leave through a doorway";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    "question": "Is it normal to be worried about a loved one on New Year's Eve?",
    "answer": "Yes. The holiday makes heavy drinking look normal, which makes it harder to tell when someone has crossed a line. If you're worried, there's usually a reason. Trust what you've seen over the past year, not just one night."
  },
  {
    "question": "Should I skip New Year's Eve plans if my loved one has an addiction?",
    "answer": "You don't have to skip the holiday, but you can change how you celebrate. Many families choose a smaller gathering, a dry party, or plans that end early. Protecting your own peace is a valid choice, not an overreaction."
  },
  {
    "question": "What are the signs of alcohol poisoning?",
    "answer": "Confusion, vomiting, seizures, slow or irregular breathing, pale or bluish skin, low body temperature, and being hard to wake are all warning signs. Call 911 right away, and never leave the person alone to sleep it off."
  },
  {
    "question": "Do I need Narcan if my loved one only drinks?",
    "answer": "Naloxone (Narcan) reverses opioid overdoses, not alcohol poisoning. But if there's any chance of pills, cocaine, or other drugs at a party, keeping it on hand is smart, because fentanyl contamination is common in the street drug supply."
  },
  {
    "question": "When should I call an interventionist?",
    "answer": "If you've been worried for months, if the holidays confirmed your fears, or if your loved one refuses to admit there's a problem, it's time. A consultation doesn't commit you to anything. It gives you a plan and someone in your corner."
  }
];

const WorriedAboutALovedOneOnNewYearsEve = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="worried about a loved one on New Year’s Eve, New Year’s Eve safety plan, alcohol poisoning, family addiction support, Matt Brown"
      publishedTime="2026-12-27"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-27" dateModified="2026-12-27" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "New Year’s Eve Safety Plan", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 27, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>For about ten years, I called New Year's Eve "amateur night." I said it with a smirk, like a guy who had earned the right. Everybody else was out there drinking like it was a special occasion. For me, it was a Tuesday with confetti.</p>
        <p>If you're worried about a loved one on New Year's Eve, here's something I learned the hard way: the holiday isn't the problem. It's cover. On December 31st, nobody looks twice at the guy who's had too much. It was the one night of the year when my drinking finally looked normal.</p>
        <p>Today I have 22 years of sobriety and more than 20 years of doing interventions, and I see the other side of that night. My phone rings on January 1st more than almost any other day. Mothers. Husbands. Sisters who drove someone home at 2 a.m. and still haven't stopped shaking.</p>
        <p>So I want you to hear this before the ball drops, not after: you can't control their night. But you can absolutely control your plan.</p>
        <h2 className={h2}>What Should I Do If I'm Worried About a Loved One on New Year's Eve?</h2>
        <p>Make a plan before the 31st, not during it. Decide ahead of time where you'll be, what you will and won't do, and what would make you call for help. A plan made calmly this week beats every decision made in a panic at midnight.</p>
        <p>Families tell me they're going to "keep an eye on him" at the party. I get it. I also know how that goes. You spend the whole night counting drinks, watching the bathroom door, and pretending to have fun. Then you go home exhausted, and nothing has changed.</p>
        <p>Watching isn't a plan. Worrying isn't a plan. A plan is a few specific decisions you make now, while your head is clear, so you don't have to make them at 1 a.m. with your heart in your throat.</p>
        <h2 className={h2}>How Do I Make a New Year's Eve Safety Plan for Someone Who Drinks or Uses?</h2>
        <p>A New Year's Eve safety plan covers four things: getting home, staying alive, who's in charge, and how you'll get out. Write it down and share it with one person you trust.</p>
        <p>Here's what I walk families through:</p>
        <ul className="list-disc pl-6 space-y-2">
        <li><strong>Lock down the ride.</strong> Decide now who's driving, or prepay a rideshare. If your loved one has a history of driving impaired, the keys are a conversation for today, not midnight.</li>
        <li><strong>Get naloxone (Narcan).</strong> If pills, cocaine, or other drugs could be anywhere near the party, keep it on hand. It's sold over the counter at pharmacies across the U.S., and fentanyl shows up in places people don't expect.</li>
        <li><strong>Pick a sober point person.</strong> One person agrees to stay clear-headed and keep their phone charged. It doesn't have to be you, especially if you've been carrying everything all year.</li>
        <li><strong>Don't stock the bar.</strong> If you're hosting, you decide what's in your house. You're allowed to throw a dry party, or skip hosting entirely.</li>
        <li><strong>Know your exit.</strong> Drive yourself or have your own way home. You are allowed to leave.</li>
        </ul>
        <h3 className={h3}>When Is It an Emergency?</h3>
        <p>Call 911 if someone can't be woken up, is breathing slowly or irregularly, has blue or gray lips, is having a seizure, or is vomiting while barely conscious. Don't let them "sleep it off." Roll them onto their side and stay with them until help arrives.</p>
        <p>Many states have Good Samaritan laws that offer some legal protection to people who call for help during an overdose. Whatever the rules are where you live, make the call. A life is worth more than an awkward morning.</p>
        <h2 className={h2}>Should I Talk to My Loved One Before New Year's Eve?</h2>
        <p>Yes, but keep it short, calm, and about you. The goal isn't to fix their drinking this week. It's to tell them what you're going to do, so nobody is surprised later.</p>
        <p>The party itself is the worst time for the big talk. So is the next morning, when everyone is hungover and defensive. Pick a sober moment in the next few days and say one or two honest sentences.</p>
        <p>Something like: "I love you, and I'm worried about New Year's. If you've been drinking, I'm not getting in the car with you, and I'm going to leave if things get out of hand. I'm not punishing you. I'm taking care of myself."</p>
        <p>That's it. You're not asking permission or opening a debate. You're setting a boundary out loud, which might be the first time anyone has. The guy I used to be noticed when somebody stopped playing along. He didn't like it. But he noticed.</p>
        <h2 className={h2}>What Should I Do on January 1st If New Year's Eve Went Badly?</h2>
        <p>Treat what happened as information, not a one-time slip. If the night confirmed what you've been afraid of, that's your signal to get help for a loved one's addiction, not to promise yourself you'll watch more closely next year.</p>
        <p>By January 1st, the person who drank too much is usually already working on the edited version of the story. "It was New Year's. Everybody was drinking." I used that line myself. It worked for years.</p>
        <p>Don't let the holiday become the excuse. <Link to="/blog/documenting-a-loved-ones-addiction" className={linkClass}>Write down what you saw</Link> while it's fresh. Then <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>talk to someone who does this for a living</a>, whether that's an interventionist, a counselor, or a family support group. You don't need the whole plan figured out. You just need to stop carrying it alone.</p>
        <h2 className={h2}>A New Year's Resolution That Belongs to You</h2>
        <p>I don't call New Year's Eve amateur night anymore. These days I'm usually home before midnight, and I'm grateful every single time I wake up on January 1st and remember the whole night. For a guy like me, that's not a small thing.</p>
        <p>Here's what I want you to take into the new year: the resolution doesn't have to be theirs. It can be yours. You can decide this is the year you stop waiting, stop watching, and start acting. That one decision has changed more families than any speech I've ever given in a living room.</p>
        <p>You're not wrecking anyone's party by caring this much. You're wrecking the party of addiction. And that one is worth wrecking.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About New Year's Eve" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep the Conversation Going</h2>
        <p>If this hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>, where I talk openly about addiction, intervention, and recovery with families and people who've lived it. Follow me, Matt Brown, for more real talk about what actually helps.</p>
        <p>And if you're worried about someone you love right now, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to FreedomInterventions.com</a>. We'll help you figure out the next right step, before or after the ball drops. If you need help in the middle of the night, the SAMHSA National Helpline is free, confidential, and open 24/7 at <a href="tel:18006624357" className={linkClass}>1-800-662-4357</a>.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/overdose-safety-plan-for-families" className={linkClass}>Overdose safety plan for families</Link></li>
          <li><Link to="/blog/documenting-a-loved-ones-addiction" className={linkClass}>Documenting a loved one's addiction: The Spiral Notebook</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default WorriedAboutALovedOneOnNewYearsEve;

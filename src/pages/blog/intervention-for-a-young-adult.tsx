import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-intervention-for-a-young-adult.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "intervention-for-a-young-adult";
const TITLE = "Intervention for a Young Adult: \"He's Only Home Until January\"";
const DESCRIPTION = "Your young adult is home for winter break and something's off. Interventionist Matt Brown on planning an intervention for a young adult before January.";
const IMAGE_ALT = "A worried mother makes a phone call from her parked car in a snowy driveway while her college-age son stands in a lit upstairs window of the house";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "Can I force my adult child to go to rehab?",
    answer: "Generally, no. Once someone turns 18, treatment is mostly voluntary. Some states have involuntary commitment laws for substance use, but they vary widely and are usually short-term. An intervention works by making the choice clear and the consequences of refusing real.",
  },
  {
    question: "Should we tell the college about the intervention?",
    answer: "Usually not beforehand. Once your young adult agrees to treatment, contact the dean of students or student health office about a medical leave or medical withdrawal. Many schools have processes designed for exactly this, but policies vary, so ask directly.",
  },
  {
    question: "What age is considered a young adult in addiction treatment?",
    answer: "Most young adult programs serve people from their late teens through their mid-twenties, though the exact range varies by program. What matters most is that your loved one is surrounded by peers who are working on the same things.",
  },
  {
    question: "What if my young adult says no to the intervention?",
    answer: "Hold the boundaries you agreed on and keep the door open. A no on the day of the intervention is often not the final answer, especially when the family stops cushioning the consequences. Keep working with your interventionist so you aren't navigating that stretch alone.",
  },
  {
    question: "Will my child hate me for doing an intervention?",
    answer: "They may be angry for a while, and that's normal. In my experience, the anger fades far faster than families fear. What I almost never hear is a parent wishing they had waited longer.",
  },
];

const InterventionForAYoungAdult = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="intervention for a young adult, college student addiction, winter break intervention, young adult treatment program, Matt Brown"
      publishedTime="2026-12-08"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-08" dateModified="2026-12-08" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "Intervention for a Young Adult", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 8, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>The mom called me from her car in the driveway, because it was the only place she could talk without her son hearing. He was 20, four days home from college, sleeping until two and leaving at ten. That afternoon she'd found pills in his jacket that weren't prescribed to him. Then she asked the question I hear every December: "He's only home until January. Is there even time for an intervention for a young adult?"</p>
        <p>Yes. Winter break is one of the best windows a family will ever get. Your kid is under your roof, probably on your phone plan and your car insurance, and away from the friends and routines that keep the party going. In a few weeks, that window closes.</p>
        <p>I have a soft spot for these calls. When I was young, everyone around me, including me, figured my drinking was a phase I'd grow out of. I didn't grow out of it. I grew into it. Twenty-two years sober now, I'd rather help a family act at 20 than watch them wait until 40.</p>
        <h2 className={h2}>Why Is Winter Break a Good Time for an Intervention for a Young Adult?</h2>
        <p>Winter break gives families three things they rarely get with a young adult: time, proximity, and a natural pause. The semester is over and the next one hasn't started, so treatment doesn't mean "dropping out." It just means not going back yet.</p>
        <p>You also get to see clearly. On a five-minute phone call, a kid can sound fine. Across the breakfast table for two weeks, it's a lot harder to hide. Here's what families tell me they notice over break:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Sleeping all day, out all night, or both</li>
          <li>Missing cash, missing pills from the medicine cabinet, or a liquor cabinet that's mysteriously lighter</li>
          <li>Grades they won't show you, or a student portal login that suddenly "isn't working"</li>
          <li>New friends you never meet and old friends who stopped coming around</li>
          <li>Big anger when you ask small questions</li>
        </ul>
        <p>None of these proves addiction on its own. A pattern of them is worth taking seriously, and worth a call to someone who does this for a living.</p>
        <h2 className={h2}>"But Everyone in College Parties." Is It Really Addiction?</h2>
        <p>Sometimes it's typical college partying, and sometimes it isn't. The difference isn't how much they use. It's whether they keep using after it starts costing them things: failed classes, academic probation, a DUI, a blackout that scared them, a trip to the ER.</p>
        <p>Young adults are champions of the comparison game. "You should see my roommate." Families get stuck debating whether it's "bad enough," and the debate becomes the reason to wait. Don't argue about the label. Talk about what you've actually seen.</p>
        <p>And understand that the stakes aren't what they were when we were young. Counterfeit pills laced with fentanyl are a real risk, and a pill from a friend can look exactly like the real thing. "Let's see if they grow out of it" is a much bigger gamble than it used to be.</p>
        <h2 className={h2}>How Do You Plan an Intervention for a Young Adult?</h2>
        <p>You plan it like it matters, because it does. Get the parents on the same page, line up a program built for young adults, and decide ahead of time what changes if they say no. Young adults respond to love and clarity, not lectures.</p>
        <h3 className={h3}>Get the parents aligned, even if you're divorced</h3>
        <p>Young adults are masters at finding the softer parent. If Dad says no and Mom quietly Venmos rent money, there is no plan. Settle your disagreements before the intervention, not during it.</p>
        <h3 className={h3}>Choose a treatment program built for young adults</h3>
        <p>A 21-year-old sitting in group with people their parents' age may decide, "I'm not like these people," and check out mentally. Programs with young adult tracks, real peers, and academic or life-skills support tend to land better. A good interventionist can help you vet them.</p>
        <h3 className={h3}>Know your leverage, and use it with love</h3>
        <p>Tuition, the car, the phone, the apartment, the credit card. These aren't punishments. They're support you're no longer willing to hand to the addiction. Decide what changes if they refuse, write it down, and make sure every adult in the room will actually hold it.</p>
        <h3 className={h3}>Pick the right people for the room</h3>
        <p>Siblings, a grandparent, a coach, the high school friend who still matters. Not the party friends, and not anyone who's going to turn it into a fight.</p>
        <h2 className={h2}>What Do Young Adults Say During an Intervention?</h2>
        <p>Young adults usually push back on control, not on the facts. Many will admit they've been using a lot. What they fight is being told what to do. Your job is to make the choice theirs while making the stakes crystal clear.</p>
        <p>Here's what I hear most, and what I coach families to say back:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>"I'm an adult. You can't make me." — "You're right, we can't. We're asking. And we've decided what we will and won't keep paying for."</li>
          <li>"I'll cut back next semester." — "We've watched you try. We want you to have real help, not just more willpower."</li>
          <li>"You're ruining my life." — "We're trying to save it. We love you too much to keep pretending."</li>
          <li>"What about school?" — "We've already looked into a medical leave. School will be there. We need you to be, too."</li>
        </ul>
        <p>One more thing: once your kid turns 18, privacy rules change. Treatment centers generally can't update you without their written consent. Ask them to sign a release on day one, while the yes is still fresh.</p>
        <h2 className={h2}>The Kid in the Driveway</h2>
        <p>That young man went to treatment a few days after Christmas. (As always, I've changed the details.) He called his mom a traitor in the car on the way there. A couple of months later, he called her again, and this time he said thank you.</p>
        <p>If your young adult is home right now, the clock you're watching isn't really the semester. It's the addiction. You don't have to wait for them to hit bottom at 19. You can wreck the party while they're still sleeping down the hall.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About Interventions for Young Adults" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Wreck the Party Before the Semester Starts</h2>
        <p>If this sounds like your house this month, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link> for honest conversations about intervention, addiction, and recovery. Follow me, Matt Brown, for more real talk from the other side of the table. And if your young adult is home right now and you're not sure what to do next, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to my team</a> at <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>FreedomInterventions.com</a>. We'll help you use this window before it closes.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/intervention-objections-ill-go-monday" className={linkClass}>Intervention objections: "I'll go Monday"</Link></li>
          <li><Link to="/blog/how-to-choose-an-interventionist" className={linkClass}>How to choose an interventionist</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default InterventionForAYoungAdult;

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-when-your-family-doesnt-trust-you-in-recovery.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "when-your-family-doesnt-trust-you-in-recovery";
const TITLE = "When Your Family Doesn't Trust You in Recovery: The Wine in the Laundry Room";
const DESCRIPTION = "Sober, but your family still doesn't trust you? Matt Brown shares his first sober Christmas and how to rebuild trust in recovery, one ordinary day at a time.";
const IMAGE_ALT = "A young man in a navy sweater holds a dish towel in a laundry room and moves a jug of detergent aside to find wine bottles hidden at the back of the shelf, some tied with red Christmas bows";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "How long does it take to rebuild trust after addiction?",
    answer: "There's no set timeline, but most families need to see consistent behavior over many months, often a year or more. Trust usually returns in stages, first in small things and then in bigger ones. Steady sobriety and honesty speed it up; defensiveness slows it down.",
  },
  {
    question: "Is it normal for my family to keep checking up on me in recovery?",
    answer: "Yes. Checking up is a common response after years of broken trust, and it usually fades as sobriety becomes steady. Instead of resenting it, try welcoming it. Offering transparency freely often helps the checking end sooner.",
  },
  {
    question: "Should my family hide alcohol from me during the holidays?",
    answer: "That should be a conversation, not a secret. Some people in early recovery appreciate an alcohol-free gathering, while others are okay around it with a plan. Talk ahead of time, decide together, and have an exit plan if things get hard.",
  },
  {
    question: "What's the difference between an apology and a living amends?",
    answer: "An apology is words about the past. A living amends is changed behavior over time: keeping commitments, telling the truth, and showing up. Families usually need both, but the living amends is what rebuilds trust.",
  },
  {
    question: "What if I'm the family member who can't trust my loved one yet?",
    answer: "Be honest about how you feel without punishing them for it. Set clear, reasonable expectations and acknowledge progress when you see it. Support for yourself, through a family program or groups like Al-Anon, can help you heal at your own pace.",
  },
];

const WhenYourFamilyDoesntTrustYouInRecovery = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="when your family doesn't trust you in recovery, rebuild trust in recovery, living amends, first sober Christmas, family trust after addiction, Matt Brown"
      publishedTime="2026-12-22"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-22" dateModified="2026-12-22" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "When Your Family Doesn't Trust You in Recovery", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 22, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>Three days before my first sober Christmas, I went looking for a dish towel in my mom's laundry room. Behind the detergent sat every bottle of wine in the house, six of them, two still wearing their Christmas bows.</p>
        <p>I stood there holding that dish towel feeling like a suspect in my own childhood home. I had a few months sober, a home group, and a sponsor who called me "kid." And my mother had hidden the wine from me like I was a raccoon. That's what it feels like when your family doesn't trust you in recovery.</p>
        <p>If you're newly sober and feeling that right now, I want to tell you what I wish someone had told me in that laundry room: they're not wrong. And it's not forever.</p>
        <h2 className={h2}>Why Doesn't My Family Trust Me in Recovery When I'm Sober Now?</h2>
        <p>Your family doesn't trust you yet because your sobriety is new and their memories are not. They spent years being lied to, and a few months of good behavior can't outvote that history. Trust comes back slower than sobriety does. That's normal, not a verdict.</p>
        <p>Here's the math nobody explains in early recovery. You've been sober 90 days. Your mom has been worried for nine years. She remembers the Christmas you fell asleep at the table. She remembers the "I'm fine" that wasn't fine. She remembers the money that went missing from her purse.</p>
        <p>You're living in day 90. She's still living in year nine. Both things are true at the same time, and neither of you is crazy.</p>
        <h2 className={h2}>Is It Fair That My Family Is Still Watching Me?</h2>
        <p>Fair isn't really the right question. Their watching is the receipt for what active addiction cost them, and the fastest way to make it last longer is to argue about it.</p>
        <p>That night I called my sponsor from the driveway. Yes, I left the house to complain. He let me vent for about four minutes, then said, "Kid, how many times did you lie to that woman?" I didn't have a number. That was the answer.</p>
        <p>I've been an interventionist for more than 20 years now, and I hear the other side of this from families all the time. They count drinks at dinner. They check the medicine cabinet. They lie awake listening for the car. Not because they're cruel, but because their nervous systems learned to stay on guard. That doesn't switch off just because you picked up a chip.</p>
        <h2 className={h2}>How Do You Rebuild Trust With Family in Recovery?</h2>
        <p>You <Link to="/blog/how-to-rebuild-trust-after-addiction" className={linkClass}>rebuild trust</Link> by being boringly consistent for a long time. Not with speeches, not with big gestures, and definitely not by demanding it. Trust is earned back in small, ordinary moments that add up.</p>
        <p>Here's what actually worked for me, and what I tell people in early recovery today:</p>
        <h3 className={h3}>Do what you said you'd do, especially the small stuff</h3>
        <p>If you say you'll be there at 2:00, be there at 1:55. If you said you'd bring the rolls, bring the rolls. In active addiction, our word was worthless. Every kept promise, no matter how small, is a deposit back into the account.</p>
        <h3 className={h3}>Let them check without turning it into a fight</h3>
        <p>If your dad asks where you were, tell him without the sigh. If your spouse wants to see the bank statement, hand it over. Transparency you offer freely rebuilds trust much faster than transparency someone has to pry out of you.</p>
        <h3 className={h3}>Stop using your sobriety date as evidence</h3>
        <p>"I've got 60 days!" means everything to you. To your family, it can sound like a closing argument. Let your days speak for themselves. Believe me, they're counting too.</p>
        <h3 className={h3}>Make a living amends instead of another apology</h3>
        <p>Your family has heard "I'm sorry" more times than they can count. What they haven't seen yet is you, changed, week after week. That's a <Link to="/blog/living-amends-what-recovery-asks-after-sorry" className={linkClass}>living amends</Link>: showing up differently instead of explaining differently.</p>
        <h2 className={h2}>What Should Families Do When They Can't Trust Their Loved One in Recovery Yet?</h2>
        <p>It's okay not to trust someone yet, even someone you love who's doing the work. Be honest about where you are, set clear expectations, and say it out loud when you see progress.</p>
        <p>A few things that help, especially at the holidays:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Decide ahead of time whether alcohol will be served, and tell your loved one. Don't hide it and hope.</li>
          <li>Say what you feel plainly: "I'm still nervous, and I'm working on it."</li>
          <li>Notice the good. "Thanks for being on time" costs nothing and means a lot to someone in early recovery.</li>
          <li>Get your own support. Al-Anon, Nar-Anon, or a family program isn't a punishment. It's yours.</li>
        </ul>
        <p>Looking back, I wish my mom had just told me she was scared. I would have understood. Instead we both pretended the laundry room didn't exist for three days. That's what happens in families when nobody says the true thing.</p>
        <h2 className={h2}>What If My Family Never Trusts Me Again?</h2>
        <p>Most families do come around when sobriety stays steady over time. But you can't control their timeline, only your side of the street. Keep doing the next right thing and let the results take care of themselves.</p>
        <p>Some relationships heal in a year. Some take five. A few don't heal the way we hope, and that grief is real. But I've watched a lot of families go from hiding the wine to handing their son the car keys, the grandkids, even the family business. It happens one ordinary Tuesday at a time.</p>
        <p>These days, my family keeps the wine wherever they want. Nobody thinks about it, including me. That didn't happen because I won an argument. It happened because I kept showing up, year after year, until the laundry room was just a laundry room again.</p>
        <p>If you're newly sober this Christmas and someone's watching you a little too closely, let them. Pass the rolls. Be on time. You're not on trial. You're building something, and it's worth it.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About Family Trust in Recovery" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep Listening, Keep Going</h2>
        <p>If this one hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>, where I talk honestly about addiction, intervention, and the messy, beautiful work of recovery. Follow me, Matt Brown, for more real talk from the other side of the party.</p>
        <p>And if your family is stuck, whether your loved one is still using or newly sober and everyone's struggling to find their footing, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to us at FreedomInterventions.com</a>. You don't have to figure this out alone.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/living-amends-what-recovery-asks-after-sorry" className={linkClass}>Living Amends: What Recovery Asks After Sorry</Link></li>
          <li><Link to="/blog/how-to-rebuild-trust-after-addiction" className={linkClass}>How to Rebuild Trust After Addiction</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default WhenYourFamilyDoesntTrustYouInRecovery;

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-how-a-siblings-addiction-affects-your-marriage.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "how-a-siblings-addiction-affects-your-marriage";
const TITLE = "How a Sibling's Addiction Affects Your Marriage: The Phone on the Nightstand";
const DESCRIPTION = "Is your sibling's addiction affecting your marriage? Interventionist Matt Brown on late-night calls, hidden money, and how to protect your spouse and family.";
const IMAGE_ALT = "A phone glows face-down on a nightstand in a dark bedroom while a woman propped on one elbow reaches hesitantly toward it and her husband lies awake beside her, staring at the ceiling";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "How does a sibling's addiction affect your marriage?",
    answer: "It drains the time, money, attention, and trust that would normally go to your spouse. Over time, your partner can start to feel like an outsider in their own marriage. Because the damage is gradual, it's easy to miss until there's a blowup.",
  },
  {
    question: "Is it wrong to choose my spouse over my addicted sibling?",
    answer: "No. Protecting your marriage isn't abandoning your sibling. Healthy boundaries often let an addicted person feel the consequences of their use sooner, which can make them more open to getting help.",
  },
  {
    question: "Should I give my addicted brother or sister money without telling my spouse?",
    answer: "No. Hidden money is one of the fastest ways to erode trust in a marriage, and cash given to someone in active addiction often ends up funding the addiction. Make money decisions with your spouse, ahead of time.",
  },
  {
    question: "Should my spouse be part of an intervention for my sibling?",
    answer: "Often, yes. In-laws see the family from outside its old patterns and can speak with clarity and love. A professional interventionist can help you decide who belongs in the room and how to prepare.",
  },
  {
    question: "Where can I get support if my sibling's addiction is hurting my marriage?",
    answer: "Al-Anon and Nar-Anon are free and meet in most communities, and a family therapist who understands addiction can help couples get on the same page. If your sibling needs help, a professional interventionist can guide the whole family.",
  },
];

const HowASiblingsAddictionAffectsYourMarriage = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="how a sibling's addiction affects your marriage, sibling addiction and marriage, addicted brother, addicted sister, caught between spouse and sibling, family intervention, Matt Brown"
      publishedTime="2026-12-12"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-12" dateModified="2026-12-12" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "How a Sibling's Addiction Affects Your Marriage", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 12, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>The phone was face-down on the nightstand, and at 1:14 in the morning it started buzzing again.</p>
        <p>That's how Jenna (not her real name) opened our first call. Her younger brother Danny had been drinking hard for six years, and she wanted to understand how a sibling's addiction affects your marriage, because hers was starting to crack. Sometimes Danny called crying. Sometimes he needed gas money. Sometimes he just needed someone to tell him he wasn't a screwup. Jenna always picked up.</p>
        <p>Her husband, Mike, finally said it out loud one night: "I feel like there are three people in this marriage."</p>
        <p>Here's my confession. I know the other end of that phone. Twenty-some years ago, I was the guy calling at 1 a.m. I never once thought about who was lying next to the phone when it rang. That's the thing about addiction: it doesn't just wreck the person using. It moves into every house that loves them.</p>
        <h2 className={h2}>How Does a Sibling's Addiction Affect Your Marriage?</h2>
        <p>A sibling's addiction affects your marriage by quietly pulling time, money, attention, and trust away from your spouse and toward the crisis. Most people don't notice it until their partner says, "Enough." It rarely shows up as one big fight. It shows up as a hundred small withdrawals.</p>
        <p>Here's what I see over and over with families:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Money:</strong> loans that never get paid back, rent "just this once," bail.</li>
          <li><strong>Time:</strong> weekends spent driving across town to check on them.</li>
          <li><strong>Attention:</strong> you're at dinner with your spouse, but your head is on your sister's last text.</li>
          <li><strong>Holidays:</strong> every family gathering turns into a strategy session about who's drinking and who's watching.</li>
        </ul>
        <p>None of these feel like a betrayal on their own. Stacked together over years, they start to feel like one to the person you married.</p>
        <h2 className={h2}>Why Do You Feel Caught Between Your Spouse and Your Sibling?</h2>
        <p>You feel caught because you're loyal to two families at once: the one you grew up in and the one you chose. Addiction forces those loyalties to compete. That isn't a character flaw. It's the position addiction puts you in.</p>
        <p>Jenna told me, "If I stop answering and something happens to him, I'll never forgive myself. But if I keep answering, I'm going to lose my husband." That's the trap. Both fears are real.</p>
        <h3 className={h3}>Your spouse isn't the enemy</h3>
        <p>When your spouse gets frustrated with your sibling, it can feel like an attack on your family. Usually it isn't. Usually it's someone who loves you watching you get drained and feeling helpless about it. Mike didn't hate Danny. He hated watching his wife lie awake at 3 a.m.</p>
        <h3 className={h3}>Your sibling isn't the enemy, either</h3>
        <p>The addiction is. Danny wasn't a bad guy trying to steal his sister's marriage. He was a sick guy grabbing for the closest life raft. I know, because I grabbed a lot of life rafts back then and nearly sank a few of them.</p>
        <h2 className={h2}>Are You Keeping Secrets From Your Spouse About Your Sibling's Addiction?</h2>
        <p>Secrets about a sibling's addiction often do more damage to a marriage than the addiction itself. Hidden money, deleted texts, and quiet "favors" turn your spouse from a partner into an outsider. When they find out, the fight is rarely about the money. It's about the hiding.</p>
        <p>Jenna had sent Danny about $3,400 over one year, fifty here and two hundred there, through an app Mike never checked. When he found it, he didn't yell about the dollars. He asked, "Why didn't you trust me?"</p>
        <p>Here's what I learned in my own recovery: anything I had to hide was something that was running me. If you're hiding it from your spouse, that's your sign.</p>
        <h2 className={h2}>How Do You Protect Your Marriage When Your Sibling Has an Addiction?</h2>
        <p>You protect your marriage by getting on the same team as your spouse before the next crisis hits, and by making decisions about your sibling together instead of alone. That means clear agreements about money, phone calls, and boundaries. It also means getting support for yourself.</p>
        <p>Here's what I walked Jenna and Mike through:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong>Talk when nobody's in crisis.</strong> Not at 1 a.m. Not right after a phone call. Pick a calm Saturday morning and talk about what's really going on.</li>
          <li><strong>Make money decisions together, in advance.</strong> Agree on what you will and won't pay for. "We'll help with a treatment co-pay. We won't send cash."</li>
          <li><strong>Define what an emergency is.</strong> A medical emergency or an arrest is an emergency. A breakup at midnight is not. Decide together when the phone gets answered.</li>
          <li><strong>Let your spouse have feelings without defending.</strong> You don't have to agree with every word. Just listen. "You're right, this has been hard on us" goes a long way.</li>
          <li><strong>Get your own support.</strong> Al-Anon, a family therapist, a family recovery group. You can't carry this alone, and your spouse shouldn't be your only outlet.</li>
          <li><strong>Stop managing and start planning.</strong> Managing the crisis keeps everyone stuck. A real plan, like <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>a professional intervention</a>, actually changes things.</li>
        </ol>
        <h2 className={h2}>Can an Intervention Help Your Sibling and Your Marriage?</h2>
        <p>Yes. When a family stops reacting separately and starts acting together, things change for everyone. Some of the strongest intervention teams I've worked with included a brother-in-law or sister-in-law, because spouses often see the situation more clearly. They didn't grow up inside it.</p>
        <p>Jenna, Mike, and her parents decided to do an intervention for Danny. Mike sat in the circle and read a letter. He told Danny he wasn't angry anymore; he just wanted his brother-in-law back. Danny went to treatment that afternoon.</p>
        <p>The phone on the nightstand still rings sometimes. These days, it's Danny calling at a reasonable hour to ask how the kids are doing.</p>
        <h2 className={h2}>You Can Love Your Sibling and Protect Your Marriage</h2>
        <p>Here's what I want you to hear: you're allowed to love your sibling and protect your marriage at the same time. Those aren't opposites. Choosing your marriage isn't abandoning your brother or sister. Sometimes it's the most loving thing you can do for them, because it stops the system that keeps everybody stuck.</p>
        <p>I wrecked a lot of parties in my day, and I nearly wrecked a few marriages that weren't even mine. Today I get to help families wreck the party addiction has been throwing in their living room. If your sibling's addiction has moved into your marriage, it's time to ask it to leave.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About a Sibling's Addiction and Your Marriage" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep the Conversation Going</h2>
        <p>If this hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>, where I talk honestly about intervention, addiction, and recovery. Follow me, Matt Brown, for more stories from the front lines. And if your sibling's addiction is pulling your family and your marriage apart, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to Freedom Interventions at FreedomInterventions.com</a>. You don't have to wait for the next 1 a.m. call.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/how-addiction-affects-siblings" className={linkClass}>How addiction affects siblings</Link></li>
          <li><Link to="/blog/intervention-for-a-spouse" className={linkClass}>Intervention for a spouse</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default HowASiblingsAddictionAffectsYourMarriage;

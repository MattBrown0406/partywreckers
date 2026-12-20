import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-resentment-toward-an-addicted-family-member.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "resentment-toward-an-addicted-family-member";
const TITLE = "After Everything I've Done for You: Resentment Toward an Addicted Family Member and the Ledger Nobody Can Pay";
const DESCRIPTION = "Feeling resentment toward an addicted family member? Interventionist Matt Brown on why families keep score, what it costs, and how to put the ledger down.";
const IMAGE_ALT = "A father in a flannel shirt rests his hand on a closed manila folder with a color-coded spreadsheet peeking out, looking down at it across a kitchen table from a man who listens with a mug of coffee";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "Is it normal to feel resentment toward an addicted family member?",
    answer: "Yes. Resentment is one of the most common feelings in families affected by addiction, especially for the people who have done the most rescuing. It doesn't mean you don't love them. It usually means you've been giving more than you can afford, emotionally or financially.",
  },
  {
    question: "Should I tell my addicted loved one how much they've cost me?",
    answer: "Not as a list of charges. Itemizing money and sacrifices usually triggers shame and defensiveness, which feeds the addiction. Share the impact on your life and your relationship instead, ideally with professional support, such as in a structured intervention letter.",
  },
  {
    question: "How do I stop resenting my addicted son or daughter?",
    answer: "Start by stopping the help you secretly resent. Set clear boundaries about money, housing, and rescues, and get your own support through Al-Anon, therapy, or a family program. Resentment eases when you stop overextending, not when you force yourself to feel differently.",
  },
  {
    question: "Does letting go of resentment mean I'm enabling them?",
    answer: "No. Letting go of resentment means you stop keeping score, not that you stop holding the line. In fact, families who release the ledger often hold firmer boundaries because they're acting from clarity instead of anger.",
  },
  {
    question: "Can an interventionist help with family resentment?",
    answer: "Yes. A good interventionist works with the whole family, not just the person using. Part of the preparation is helping family members process anger and turn it into honest, loving letters that a struggling person can actually hear.",
  },
];

const ResentmentTowardAnAddictedFamilyMember = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="resentment toward an addicted family member, keeping score, family resentment, letting go of resentment, intervention letter, boundaries, Matt Brown"
      publishedTime="2026-12-20"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-20" dateModified="2026-12-20" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "Resentment Toward an Addicted Family Member", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 20, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>A few years ago, I sat at a kitchen table with a dad who slid a manila folder across to me before I'd even finished my coffee. Inside was a spreadsheet. Every rehab deposit, every car repair, every month of rent, every lawyer's retainer he'd paid since his son started using. Color-coded. Totaled at the bottom.</p>
        <p>He wanted to read it out loud at his son's intervention. Years of resentment toward an addicted family member, typed up and totaled.</p>
        <p>I said no, as kindly as I could. I knew that folder. I didn't have a dad with a spreadsheet, but I heard "after everything we've done for you" more than once when I was drinking. And I can tell you exactly what it did to me: nothing good. If you're carrying that kind of resentment, I'm not here to scold you for it. You earned it. I just want to talk about what that ledger is costing you, and what to do with it instead.</p>
        <h2 className={h2}>Why Do Families Keep Score With an Addicted Loved One?</h2>
        <p>Families keep score because help given without limits slowly turns into debt. Every time you say yes to something you wanted to say no to, a little resentment gets written down. The ledger is what resentment looks like when it starts keeping receipts.</p>
        <p>Nobody starts out keeping score. You start out scared. Your son needs rent or he'll be on the street. Your wife needs you to call her boss. Your brother needs bail money at 3 a.m. You say yes because you love them and because the alternative feels unbearable.</p>
        <p>But love that can't say no eventually gets tired. And tired love starts counting. That's not a character flaw. It's what happens to decent people who have been carrying more than their share for years.</p>
        <h2 className={h2}>What Does Resentment Toward an Addicted Family Member Actually Look Like?</h2>
        <p>Resentment rarely announces itself. It usually shows up as small, repeated behaviors that feel justified in the moment. Most families I work with recognize themselves in at least a few of these:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>The long sigh before you hand over the money, so they know what it cost you.</li>
          <li>Bringing up 2019 in an argument about something that happened yesterday.</li>
          <li>Help with invisible strings: "I'll pay the phone bill, but you're going to listen to me."</li>
          <li>Siblings quietly tallying who has done more, and who gets to be angriest.</li>
          <li>Telling the whole story to everyone except the person it's about.</li>
          <li>Feeling a flash of satisfaction when they finally hit a consequence, and then feeling guilty about it.</li>
        </ul>
        <p>If you saw yourself in that list, welcome to the club. I've been on both sides of it. The goal isn't to never feel resentment. The goal is to stop letting it run the house.</p>
        <h2 className={h2}>Why the Ledger Never Gets Paid</h2>
        <p>The hard truth is that a person in active addiction cannot pay off the ledger, and reading it to them usually makes things worse. Shame is fuel for addiction. A list of everything they've cost you lands as one more reason to use, not one more reason to stop.</p>
        <h3 className={h3}>The math doesn't work</h3>
        <p>When I was using, I couldn't pay back a twenty-dollar loan, let alone years of worry. Hearing the total didn't motivate me. It confirmed what I already believed: I was too far in the hole to ever climb out. So why try? Addiction is very good at turning your pain into its permission slip.</p>
        <h3 className={h3}>The ledger keeps you tied to the story</h3>
        <p>Here's the part nobody likes to hear. As long as you're keeping score, you're still in the game. The spreadsheet keeps you focused on their behavior instead of your own life. It keeps you waiting for an apology big enough to balance the books, and that apology almost never comes in the form you've imagined.</p>
        <h2 className={h2}>How Do You Let Go of Resentment Toward an Addicted Family Member Without Letting Them Off the Hook?</h2>
        <p>You let go of resentment by changing what you give, not by pretending it doesn't matter. Stop handing over the things you'll resent later, and hold them accountable through clear boundaries instead of guilt. Letting go of the ledger is not the same as letting go of the truth.</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Audit your yeses. Before you help, ask: "Would I still give this if I knew I'd never be thanked?" If the answer is no, that's your answer.</li>
          <li>Separate real debts from emotional ones. If money is genuinely owed, handle it as a calm, adult conversation with terms, ideally once they're stable. Don't use it as ammunition in a fight about everything else.</li>
          <li>Say the resentment out loud somewhere safe. Al-Anon, a family therapist, a family recovery coach, a trusted friend. Resentment that never gets spoken just gets louder.</li>
          <li>Trade the invoice for impact. Instead of "you cost me $41,000," try "I've lost sleep for three years because I'm afraid of the phone ringing." One is a bill. The other is the truth about what addiction is doing to the people who love them.</li>
          <li>Start your own recovery. The family's healing doesn't have to wait for the addict's. You're allowed to get better first.</li>
        </ol>
        <h2 className={h2}>What Happened to the Folder?</h2>
        <p>The direct answer: we didn't burn it, and we didn't read it. That dad and I spent an hour turning his spreadsheet into a letter.</p>
        <p>It took a while. The first draft was still mostly numbers. The second draft had one line I'll never forget: "I don't want my money back. I want my son back." That line made it into the final letter. The total never did.</p>
        <p>His son heard that letter in the living room a week later. He went to treatment that night. I'm not telling you that because every story ends that way. I'm telling you because that dad finally said the thing underneath the spreadsheet, and that was something his son could actually hear.</p>
        <p>Your resentment is real, and it makes sense. But underneath it is usually something softer and scarier: grief, fear, exhaustion, love that hasn't been returned in a long time. That's what's worth saying. You don't have to keep carrying the folder. You just have to be brave enough to say what's underneath it.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About Resentment Toward an Addicted Family Member" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Let's Keep Talking</h2>
        <p>If this one hit close to home, you'll find a lot more of these conversations on <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>, where we talk honestly about intervention, addiction, and recovery from the inside. Follow me, Matt Brown, for new episodes and articles every week.</p>
        <p>And if your family is ready to stop keeping score and start doing something different, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to my team at FreedomInterventions.com</a>. We'll help you figure out the next right step, together.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/family-roles-in-addiction-hero-scapegoat-lost-child" className={linkClass}>Family roles in addiction: the hero, the scapegoat, and the lost child</Link></li>
          <li><Link to="/blog/enabling-vs-supporting-boundaries" className={linkClass}>Setting boundaries with an addicted loved one</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default ResentmentTowardAnAddictedFamilyMember;

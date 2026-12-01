import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import blogImage from "@/assets/blog-support-team-for-loved-one.jpg";

const SLUG = "support-team-for-a-loved-one-with-addiction";
const TITLE = "The People You Haven't Told: Building a Support Team for a Loved One With Addiction";
const DESCRIPTION = "Trying to help a loved one with addiction all alone? Interventionist Matt Brown explains how to build a support team, who to tell, and what to do first.";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "How do I build a support team for a loved one with addiction?",
    answer: "Start by telling one or two trusted people what you've seen and asking what they've noticed. Then add people who see different parts of your loved one's life, plus a professional such as a family therapist or interventionist.",
  },
  {
    question: "Should I tell family members about a loved one's addiction without their permission?",
    answer: "In most cases, yes, as long as the goal is getting help rather than gossip. Share only what's needed with people you trust to stay discreet. Secrecy usually protects the addiction, not the person.",
  },
  {
    question: "What if no one else in my family will help?",
    answer: "Start with whoever will, even if that's just you and a professional. Family support groups like Al-Anon or Nar-Anon, along with an interventionist, can be your team until others come around.",
  },
  {
    question: "How many people should be on an addiction support team?",
    answer: "Three to six people usually works well. That's enough to show the concern is shared without feeling like an ambush.",
  },
  {
    question: "When should a family bring in a professional interventionist?",
    answer: "Bring one in when your loved one has refused help, when safety is a concern, or when family conflict keeps derailing the plan. An interventionist helps the team prepare, stay on message, and line up treatment in advance.",
  },
];

const SupportTeamForALovedOneWithAddiction = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="support team for a loved one with addiction, addiction family support, who to tell about addiction, intervention, Matt Brown"
      publishedTime="2026-11-30"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-11-30" dateModified="2026-11-30" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "Building a Support Team", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt="Four adults comparing notes around a kitchen table as they build a support team for a loved one" className="w-full aspect-video object-cover rounded-lg mb-6" width={1344} height={768} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · November 30, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>For about three years, my mother carried my addiction by herself.</p>
        <p>She didn't tell her sister. She didn't tell my uncle, who saw me every Sunday. She definitely didn't tell my best friend from high school, who, I found out much later, had been lying awake worrying about me too. Everybody who loved me was holding one piece of the picture, and nobody was comparing notes.</p>
        <p>That's exactly how I liked it. If you're trying to help a loved one with addiction, here's something I learned from both sides of the table: building a support team for a loved one with addiction is one of the most powerful things a family can do. It's also the thing families put off the longest. Addiction loves a secret, and it loves a family where everybody is quietly handling it on their own.</p>
        <p>If you spent Thanksgiving watching someone you love disappear into a glass and drove home feeling like the only one who noticed, this one's for you.</p>

        <h2 className={h2}>Why Do Families Try to Handle Addiction Alone?</h2>
        <p>Most families go it alone because of shame, loyalty, and fear. They worry that telling anyone will embarrass their loved one, start drama, or make things worse. But silence doesn't protect the person who's struggling. It protects the addiction.</p>
        <p>In 20-plus years as an interventionist, I've heard every reason. "I don't want people to look at him differently." "It's not their business." "She'd never forgive me if she found out I told."</p>
        <p>I get it. My mom loved me, and keeping quiet felt like protecting me. But here's what happens: one person ends up carrying a weight built for ten. They get exhausted, they get inconsistent, and the person in active addiction learns exactly which door to knock on.</p>

        <h2 className={h2}>Who Belongs on a Support Team for a Loved One With Addiction?</h2>
        <p>A strong support team includes people who love your family member, people who see a different side of their life, and at least one professional. You're looking for people who are concerned, steady, and willing to act, not just willing to talk.</p>
        <h3 className={h3}>The people who love them</h3>
        <p>Parents, siblings, spouses, adult children, grandparents, close friends. These are the people whose words carry weight. You don't need every one of them. <Link to="/blog/you-dont-need-whole-family-on-board-to-start" className={linkClass}>You don't need the whole family on board</Link>. Two or three committed people beat a dozen lukewarm ones.</p>
        <h3 className={h3}>The people who see what you don't</h3>
        <p>The coworker who noticed the missed Mondays. The friend who quit getting invited out. Addiction shows a different face to different people, and when you put those pieces together, the full picture gets much clearer and much harder to argue with.</p>
        <h3 className={h3}>The professionals</h3>
        <p>A <Link to="/blog/family-support-enabling" className={linkClass}>family support group</Link>, a therapist who understands addiction, and, when you're ready to move toward treatment, an interventionist. A professional keeps the team focused on the goal instead of on old family arguments.</p>

        <h2 className={h2}>How Do You Tell People About a Loved One's Addiction?</h2>
        <p>Start small, start private, and lead with love and specific facts. Pick one or two people you trust, tell them what you've seen, and ask if they've noticed anything too. You're not gossiping. You're gathering help.</p>
        <p>Here's a simple way to open that conversation:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong>Choose the right moment.</strong> In person or on the phone. Not a group text, and not at the next family gathering.</li>
          <li><strong>Lead with care.</strong> "I'm worried about Mike, and I trust you. Can I share something with you?"</li>
          <li><strong>Share what you've seen, not your diagnosis.</strong> "He's been late picking up the kids three times this month, and I found bottles in the garage." Facts land better than labels.</li>
          <li><strong>Ask what they've noticed.</strong> You'd be amazed how often the answer is, "I've been worried too. I just didn't know who to tell."</li>
          <li><strong>Ask for one small commitment.</strong> Coming to a family meeting. Reading an article. Getting on a call with a professional.</li>
        </ol>
        <p>A few years back I worked with a family I'll call the Hendersons. The wife thought she was the only one who knew how bad her husband's drinking had gotten. Turns out his brother had driven him home twice, and his business partner had been covering for him for a year. Three people, three secrets, and one guy slipping through the gaps between them. The day they compared notes was the day things started to change.</p>

        <h2 className={h2}>Who Should Not Be on Your Support Team?</h2>
        <p>Leave out anyone who is still using with your loved one, anyone who will tip them off, and anyone who can't stop blaming or yelling. A support team only works if everyone on it can be trusted and can stay calm.</p>
        <p>Some honest red flags:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>The drinking buddy.</strong> Even if he cares, he's got skin in the game.</li>
          <li><strong>The one who can't keep anything quiet.</strong> If it'll be in the family group chat by dinner, they're not ready.</li>
          <li><strong>The person who wants to win the argument.</strong> This isn't about who was right in 2014.</li>
          <li><strong>The rescuer who can't say no.</strong> If they'll hand over cash the minute your loved one cries, they'll undo the team's work.</li>
        </ul>

        <h2 className={h2}>What Does a Support Team for Addiction Actually Do?</h2>
        <p>A support team gets everyone on the same page, so your loved one hears one consistent message instead of ten mixed ones. It shares the load and prepares a path to treatment before there's a crisis.</p>
        <p>In practice, that looks like:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Comparing notes</strong> so everyone sees the whole picture, not just their slice.</li>
          <li><strong>Agreeing on boundaries together.</strong> If Mom stops paying rent but Grandpa keeps writing checks, the boundary doesn't exist.</li>
          <li><strong>Making a plan for help.</strong> Research treatment options and insurance now, so you're ready the moment your loved one says yes.</li>
          <li><strong>Taking care of each other.</strong> Someone checks on the spouse. Someone takes the kids for a Saturday.</li>
          <li><strong>Deciding when to call in a professional.</strong> That's often the moment an intervention becomes possible.</li>
        </ul>
        <p>When I got sober 22 years ago, it wasn't because one person dragged me there. It was because the people who loved me finally stopped keeping my secret and started talking to each other. That was the beginning of the end of my party, and I'm grateful every day they wrecked it.</p>

        <h2 className={h2}>You Were Never Supposed to Carry This Alone</h2>
        <p>If you've been the only one holding this, hear me: that isn't a failure of strength. It's just too heavy for one person. It always was.</p>
        <p>Pick one person this week. Make one call. You don't need a plan yet. You just need to stop being the only one who knows. The team you build might be small, but small and honest beats big and silent every single time.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About Building an Addiction Support Team" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep the Conversation Going</h2>
        <p>If this hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>, where I talk honestly about intervention, addiction, and recovery, messy parts included. Follow me, Matt Brown, for more real talk for families. And if you're ready to build your team and talk about next steps, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>talk to an interventionist</a> at FreedomInterventions.com. You don't have to figure this out by yourself.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/family-support-enabling" className={linkClass}>The Fine Line Between Family Support and Enabling in Addiction Recovery</Link></li>
          <li><Link to="/blog/you-dont-need-whole-family-on-board-to-start" className={linkClass}>You Don't Need the Whole Family on Board to Start</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default SupportTeamForALovedOneWithAddiction;

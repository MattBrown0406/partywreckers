import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import heroAsset from "@/assets/blog-when-your-mom-drinks-too-much.jpg.asset.json";
const blogImage = heroAsset.url;

const SLUG = "when-your-mom-drinks-too-much";
const TITLE = "When Your Mom Drinks Too Much: The Coffee Mug at Christmas";
const DESCRIPTION = "Worried your mom drinks too much? Interventionist Matt Brown shares the signs, how a mother's drinking affects the family, and what to do this holiday season.";
const IMAGE_ALT = "An oversized snowman Christmas mug with a ring of red wine at its rim sits on a kitchen counter while a young woman in a cream sweater watches it from the doorway with her arms crossed, a lit Christmas tree behind her";
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";
const faqs = [
  {
    question: "How do I know if my mom is an alcoholic?",
    answer: "Look for patterns, not single nights: hiding alcohol, drinking more than she intends, getting defensive about it, and a life that keeps shrinking around drinking. A doctor or addiction professional can do a formal assessment. If you're already asking the question, something has gotten your attention, and it deserves to be taken seriously.",
  },
  {
    question: "Should I confront my mom about her drinking at Christmas?",
    answer: "Usually not. Holiday gatherings are emotionally loaded, and she's likely to be drinking, which makes a productive conversation nearly impossible. Use the holidays to observe and connect with family allies, then plan a calm conversation or a professional intervention afterward.",
  },
  {
    question: "What if my dad keeps covering for my mom's drinking?",
    answer: "That's very common, and it usually comes from fear rather than bad intentions. Talk to him privately, share what you've seen, and ask what he's noticed. Many spouses are relieved that someone finally said it out loud.",
  },
  {
    question: "Is it safe for my mom to just stop drinking on her own?",
    answer: "Not always. For daily or heavy drinkers, stopping suddenly can cause serious withdrawal complications, including seizures. Any plan to stop drinking should involve a doctor or a medically supervised detox.",
  },
  {
    question: "Can an intervention work on a mother who denies she has a problem?",
    answer: "Yes. Denial is the norm, not the exception, and a professionally guided intervention is built for exactly that situation. Many people say yes to help when their family comes together with love, a clear plan, and a treatment bed already waiting.",
  },
];

const WhenYourMomDrinksTooMuch = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title={`${TITLE} | Party Wreckers`}
      description={DESCRIPTION}
      canonical={`/blog/${SLUG}`}
      ogType="article"
      ogImage={blogImage}
      keywords="mom drinks too much, mother drinking problem, alcoholic mother, signs your mom is an alcoholic, holiday drinking, family intervention, Matt Brown"
      publishedTime="2026-12-11"
    />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-12-11" dateModified="2026-12-11" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "When Your Mom Drinks Too Much", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt={IMAGE_ALT} className="w-full aspect-video object-cover rounded-lg mb-6" width={1792} height={1008} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · December 11, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>The call came on a Tuesday in mid-December. A woman I'll call Jenna (details changed to protect her family) had two kids, a good job, and a voice that kept apologizing for calling. "This is probably nothing," she said. "I just think my mom drinks too much."</p>
        <p>Then she told me about the coffee mug.</p>
        <p>Every Christmas since Jenna was a teenager, her mom carried the same oversized snowman mug from the kitchen to the living room and back. Coffee, everyone assumed. Last year, Jenna's six-year-old picked it up to sneak a sip, and Jenna smelled the wine from across the room. Nobody said a word. Her dad changed the subject. Her brother made a joke. And the mug went back to the kitchen for a refill.</p>
        <p>I know that mug. Not that exact one, but I spent years making sure my own drinks looked like something else. When your mom drinks too much, the hardest part usually isn't spotting it. It's saying it out loud about the person who taught you how to talk.</p>
        <h2 className={h2}>Why Is It So Hard to Admit Your Mom Drinks Too Much?</h2>
        <p>It's hard because moms are supposed to be the safe one. Admitting your mom has a drinking problem can feel like betraying her, and it threatens the picture of the family everyone has quietly agreed to keep. So families explain it away, sometimes for decades.</p>
        <p>I hear the same explanations in almost every family I work with. "She's just stressed." "It's only wine." "She's earned it after everything she's been through." Our culture doesn't help. We've turned "mommy juice" into a punchline. It's funny right up until it's your mom slurring at the dinner table.</p>
        <p>There's another layer, too. Mothers who drink often carry an extra helping of shame, and families instinctively try to protect them from it. The intention is love. The effect is silence. And silence is the oxygen addiction breathes.</p>
        <h2 className={h2}>What Are the Signs Your Mom Has a Drinking Problem?</h2>
        <p>The clearest signs come down to hiding, changing, and needing. If your mom hides how much she drinks, becomes a different person after a few, and gets irritable when alcohol isn't around, those are real warning signs, no matter how well she seems to be functioning otherwise.</p>
        <p>Here's what families describe to me most often:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Drinks in disguise: coffee mugs, water bottles, or a glass that's somehow always the first one poured</li>
          <li>Phone calls after 7 p.m. that you've learned to avoid</li>
          <li>Repeating stories, or forgetting conversations from the night before</li>
          <li>Bottles tucked in the laundry room, the garage, or the bottom of the recycling</li>
          <li>Defensiveness or anger whenever anyone mentions her drinking</li>
          <li>Planning life around alcohol: brunch needs mimosas, the trip needs a wine tasting</li>
          <li>Health problems she brushes off, like falls, bruises, stomach trouble, or poor sleep</li>
        </ul>
        <p>You don't need to check every box. And she doesn't need to be falling-down drunk. Many of the mothers I've helped ran households, held big jobs, and never missed a recital. A <Link to="/blog/high-functioning-alcoholic-intervention" className={linkClass}>high-functioning alcoholic mother</Link> is still an alcoholic mother.</p>
        <h2 className={h2}>How Does a Mother's Drinking Affect the Whole Family?</h2>
        <p>A mother's drinking reshapes everyone around her. Adult children start managing her moods, spouses start covering for her, and grandkids end up with a grandma who is loving but unpredictable. Slowly, the whole family reorganizes itself around keeping the peace.</p>
        <h3 className={h3}>Adult children become the parents</h3>
        <p>Many of the adult kids I meet have been quietly parenting their mom for years. They smooth over her mistakes and silently calculate which version of her will show up at Thanksgiving. They're exhausted, and then they feel guilty for being exhausted.</p>
        <h3 className={h3}>Dad becomes the cover story</h3>
        <p>Spouses often know the most and say the least. He's been pouring bottles down the sink, making excuses at parties, and telling the kids "she's just tired." Not because he's a bad guy. Because he's scared, and nobody ever handed him a better plan.</p>
        <h3 className={h3}>Grandkids start asking questions</h3>
        <p>Kids notice everything. Why does Grandma smell funny? Why can't she drive us anymore? When grandchildren come into the picture, a lot of families finally hit their limit. Protecting your kids is a completely legitimate reason to stop waiting.</p>
        <h2 className={h2}>What Should You Do If Your Mom Drinks Too Much Over the Holidays?</h2>
        <p>Don't confront her in the middle of the celebration. The holidays will show you the problem clearly, but they're the worst setting to solve it. Use what you see this season to start a quiet plan with the rest of your family instead.</p>
        <p>Here's what I tell families this time of year:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Write down what you see. Dates, details, specific moments. Not to build a case against her, but so you're working from facts instead of feelings when the real conversation happens.</li>
          <li>Talk to one ally first. A sibling, her spouse, an aunt. You'd be amazed how often the person you're scared to tell has been noticing the exact same thing.</li>
          <li>Don't argue with her while she's drinking. That conversation never goes anywhere good. Wait for a sober moment, or better yet, wait for a plan.</li>
          <li>Keep your kids safe without making a scene. No rides with Grandma after she's been drinking. You don't need a speech, just a calm "We'll drive."</li>
          <li>Don't pour everything out and demand she quit cold turkey. Alcohol withdrawal can be medically dangerous for daily drinkers. Getting sober should involve a doctor or a <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>medical detox</a>.</li>
          <li>Get support for yourself. Al-Anon, a family therapist, or a call with an interventionist. You don't have to carry this alone just because she's your mom.</li>
        </ol>
        <h2 className={h2}>Moms Get Sober Too</h2>
        <p>Here's the part I want you to hold onto. I have watched a lot of mothers get sober. Proud, stubborn women whose families swore they would never admit a thing. Some of them are now the first ones to show up when another family is in crisis.</p>
        <p>Jenna's family did an intervention that January. Her mom was furious for about a day and a half. Then she went to treatment. This past Thanksgiving, Jenna called just to tell me the snowman mug was full of coffee. Actual coffee.</p>
        <p>Loving your mom doesn't mean protecting her drinking. Sometimes it means being the one brave enough to wreck that party: gently, with a plan, and with people who know what they're doing standing right beside you.</p>
      </article>
      <FaqSection title="Frequently Asked Questions About a Mother's Drinking" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Ready to Take the Next Step?</h2>
        <p>If this sounded like your family, you're not alone and you're not overreacting. Listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link> for more real conversations about addiction, intervention, and recovery, and follow me, Matt Brown, for new episodes and articles. And if you're ready to talk about your mom, or anyone you love, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to my team at FreedomInterventions.com</a>. We'll help you figure out the next right step.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/high-functioning-alcoholic-intervention" className={linkClass}>Getting through to the high-functioning alcoholic</Link></li>
          <li><Link to="/blog/medical-detox-matters" className={linkClass}>Why medical detox matters</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default WhenYourMomDrinksTooMuch;

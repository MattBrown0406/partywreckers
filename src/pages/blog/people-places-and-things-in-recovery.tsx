import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleAnswerSummary from "@/components/ArticleAnswerSummary";
import FaqSection from "@/components/FaqSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from "@/components/JsonLd";
import blogImage from "@/assets/blog-people-places-and-things-in-recovery.jpg";

const SLUG = "people-places-and-things-in-recovery";
const TITLE = "People, Places, and Things in Recovery: The Night I Deleted 61 Phone Numbers";
const DESCRIPTION = "Changing people, places, and things in recovery saved my life. Interventionist Matt Brown on what to let go of, what to keep, and how families can help.";
const faqs = [
  {
    "question": "What does people, places, and things mean in recovery?",
    "answer": "It's a common saying in 12-step circles and treatment programs. It means avoiding or changing the people, locations, and objects connected to your drinking or drug use. Those cues can trigger cravings, especially in early sobriety."
  },
  {
    "question": "Do I have to stop being friends with everyone who drinks?",
    "answer": "Not necessarily. You need distance from people who use with you, supply you, or pressure you. For friends who drink normally, you can often keep the relationship by changing when, where, and how you spend time together."
  },
  {
    "question": "How long should you avoid triggers in early recovery?",
    "answer": "Most people need to be strict for at least the first year. After that, any loosening up is best decided with a sponsor, counselor, or trusted person in recovery."
  },
  {
    "question": "What if my spouse or family member still drinks?",
    "answer": "Talk openly about what you need, like keeping alcohol out of the house or out of sight for a while. If a loved one refuses to make any accommodation, a counselor or interventionist can help everyone talk it through."
  },
  {
    "question": "How can families help a loved one change people, places, and things?",
    "answer": "Support their new boundaries without taking them personally. Ask what would help, remove alcohol from shared spaces when possible, and stop providing money or cover that kept the old patterns going."
  }
];
const linkClass = "text-primary hover:text-primary/80 transition-colors";
const h2 = "text-2xl font-bold text-foreground mt-10";
const h3 = "text-xl font-bold text-foreground mt-6";

const PeoplePlacesAndThingsInRecovery = () => (
  <div className="min-h-screen bg-background">
    <SEOHead title={`${TITLE} | Party Wreckers`} description={DESCRIPTION} canonical={`/blog/${SLUG}`} ogType="article" ogImage={blogImage} keywords="people places and things in recovery, early sobriety, recovery triggers, Matt Brown" publishedTime="2026-11-22" />
    <ArticleJsonLd title={TITLE} description={DESCRIPTION} image={blogImage} datePublished="2026-11-22" dateModified="2026-11-22" slug={SLUG} />
    <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: "People, Places, and Things in Recovery", url: `/blog/${SLUG}` }]} />
    <FAQJsonLd faqs={faqs} />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-8 max-w-4xl">
      <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link>
      <header className="mb-8">
        <img src={blogImage} alt="A young adult man deleting contacts on a flip phone while his sponsor sits beside him in a modest bedroom" className="w-full aspect-video object-cover rounded-lg mb-6" width={1672} height={940} />
        <p className="text-muted-foreground text-sm mb-2">By Matt Brown · November 22, 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">{TITLE}</h1>
      </header>
      <SocialShareButtons url={`https://partywreckers.com/blog/${SLUG}`} title={TITLE} />
      <ArticleAnswerSummary slug={SLUG} />
      <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
        <p>{"About three weeks into my sobriety, I sat on the edge of a borrowed bed with a flip phone in my hand and a sponsor who wouldn't leave until I finished. His instructions were simple: delete anyone I'd used with, bought from, or called at 2 a.m. for \"just one more.\" I got through four names and stopped. \"These are my friends,\" I told him. He just looked at me and said, \"Name one who's called to see how you're doing.\""}</p>
        <p>{"I couldn't. By the end of the night, I'd deleted 61 numbers."}</p>
        <p>{"That was my first real lesson in what people in the rooms call people, places, and things in recovery. It sounds like a coffee-mug slogan. Twenty-two years later, I can tell you it's one of the most practical tools in early sobriety, and one of the most misunderstood."}</p>
        <h2 className={h2}>{"What Does \"People, Places, and Things\" Mean in Recovery?"}</h2>
        <p>{"People, places, and things in recovery means changing the parts of your life that were built around using. That's the people you drank or used with, the places you did it, and the things (objects, routines, even songs) that tell your brain it's time. It isn't a punishment. It's how you stop walking into the same traps on purpose."}</p>
        <p>{"Here's what I didn't understand back then: my addiction wasn't just a bottle. It was an entire ecosystem. The bar on the way home. The guy who always had something. The 5 p.m. feeling that showed up like a dinner bell."}</p>
        <p>{"You can't white-knuckle your way past a trigger you drive by every single day. Willpower is a lousy strategy when the environment is designed to beat it. Changing the environment is the strategy."}</p>
        <h2 className={h2}>{"Who Do You Have to Let Go Of in Early Recovery?"}</h2>
        <p>{"You need real distance from anyone whose relationship with you was built around using. That includes dealers, drinking buddies, and anyone who would actively undermine your sobriety. It doesn't automatically mean cutting off everyone forever. It means protecting yourself while you're still fragile."}</p>
        <h3 className={h3}>{"The Easy Cuts"}</h3>
        <p>{"The dealer, the connection, the \"guy who knows a guy\""}</p>
        <p>{"Anyone whose favorite line is \"one won't kill you\""}</p>
        <p>{"People you only ever saw when you were loaded"}</p>
        <p>{"Anyone who's mad you got sober, because that tells you exactly what the friendship was"}</p>
        <h3 className={h3}>{"The Hard Ones"}</h3>
        <p>{"Then there are the people you love who still drink: a brother, a coworker, an old friend who isn't a bad guy at all. I had a buddy I'd known since tenth grade. At six months sober I called and asked him to grab lunch. He said, \"Call me when you want a beer.\" He never called back."}</p>
        <p>{"That one stung. But it told me the truth. For the hard ones, you don't always have to slam the door. You can change the terms: daytime instead of nighttime, coffee instead of the bar, an hour instead of a whole weekend."}</p>
        <h2 className={h2}>{"How Do You Change Places and Things in Recovery When You Can't Change Your Whole Life?"}</h2>
        <p>{"You don't have to move to Montana. You change your routes, routines, and rituals, and then you replace them. That second part matters, because an empty slot in your day fills itself, and usually not with anything good."}</p>
        <p>{"Take a different way home. I added eleven minutes to my commute for a full year to avoid one liquor store."}</p>
        <p>{"Fill your old using hour. Mine was 5 p.m. That became a meeting, a workout, or a phone call. Every day."}</p>
        <p>{"Clear the house. Bottles, paraphernalia, the \"nice glasses,\" the stash in the junk drawer you swear you forgot about."}</p>
        <p>{"Clean up your phone. Delete the delivery apps, the old group chats, and the contacts. Yes, all of them."}</p>
        <p>{"Plan your exits. For the places you can't avoid, like weddings and work events, drive yourself, bring a sober friend, and have a call lined up."}</p>
        <p>{"Replace, don't just remove. New coffee shop. New gym. New people. Recovery is a lot more than subtraction."}</p>
        <h2 className={h2}>{"What Should Families Know About People, Places, and Things in Recovery?"}</h2>
        <p>{"Your loved one's new boundaries aren't a rejection of you. They're a sign they're taking recovery seriously. The most helpful thing families can do is support those changes without taking them personally, and take an honest look at their own part in the old ecosystem."}</p>
        <p>{"I see this all the time in my intervention work. A mom gets hurt because her son skips Sunday dinner. What she doesn't realize is that Uncle Rick pours wine at that table and razzes him about \"being too good for a drink now.\" Families ask me, \"Can't he just be around it and not use?\" Maybe someday. Not in month two."}</p>
        <p>{"Ask, don't assume. \"Would it help if we didn't have alcohol at dinner for a while?\" is a gift."}</p>
        <p>{"Don't rescue the old friendships. Resist the urge to invite their drinking buddies over \"to keep things normal.\""}</p>
        <p>{"Notice if you're one of the \"things.\" The cash you hand over, the car you lend, the excuses you make. Those were part of the system too."}</p>
        <p>{"Celebrate the new people. The sponsor, the guys from the meeting. Learn their names. Feed them."}</p>
        <h2 className={h2}>{"Is Changing People, Places, and Things Forever?"}</h2>
        <p>{"Some changes are permanent and some loosen as recovery gets stronger. Today I go to weddings with open bars and eat at restaurants that used to be my hangouts. But I never got back those 61 numbers, and I never wanted to."}</p>
        <p>{"The question I still ask myself is simple: do I have a good reason to be here? If the answer is yes, and I've got my recovery in my back pocket, I go. If I have to talk myself into it, that's my answer. Make those calls with a sponsor or a trusted person in recovery, not alone and not at 11 p.m."}</p>
        <h2 className={h2}>{"The Phone That Filled Back Up"}</h2>
        <p>{"That flip phone is long gone. But I'll tell you what happened in the months after that night. My contacts filled back up with people who called to see how I was doing."}</p>
        <p>{"If you're early in recovery, or watching someone you love try to rebuild a life, know that the empty space is temporary. Losing the old crowd feels like losing everything. It's actually the first time there's room for something better. The party's over, and trust me, that's the good news."}</p>
      </article>
      <FaqSection title="Frequently Asked Questions" faqs={faqs} />
      <section className="prose prose-lg max-w-none text-foreground/90 space-y-6 mt-10">
        <h2 className={h2}>Keep the Conversation Going</h2>
        <p>If this hit home, listen to <Link to="/episodes" className={linkClass}>The Party Wreckers podcast</Link>. Follow me, Matt Brown, for more stories from 22 years of sobriety and two decades of intervention work. And if someone you love is still stuck in the old ecosystem and you don’t know where to start, <a href="https://freedominterventions.com/contact" target="_blank" rel="noopener noreferrer" className={linkClass}>reach out to my team</a> at FreedomInterventions.com. You don’t have to wait for rock bottom, and you don’t have to do this alone.</p>
        <h3 className={h3}>Related Reading</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/blog/relapse-warning-signs" className={linkClass}>Relapse warning signs: Relapse Starts Before the Drink</Link></li>
        </ul>
      </section>
      <div className="mt-12 pt-8 border-t"><Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" />Back to Blog</Link></div>
    </main>
    <Footer />
  </div>
);

export default PeoplePlacesAndThingsInRecovery;

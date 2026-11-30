import { useEffect } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Bed,
  Bell,
  Car,
  CalendarDays,
  ClipboardCheck,
  Coffee,
  Globe,
  GraduationCap,
  Mail,
  MessageCircle,
  Receipt,
  Trophy,
  PartyPopper,
  ShieldCheck,
  UsersRound,
  Wallet,
} from "lucide-react";
import { COMMUNITY_MAIL, LINKS, doc } from "@/links";
import Reveal from "@/components/Reveal";
import PageNav, { type NavEntry } from "@/components/PageNav";
import YearTimeline, { type Meeting, type MeetingKind } from "@/components/YearTimeline";

/**
 * The leaders' page at /ledare: links to what leaders use (the leaders' group on Svenskalag, education, values),
 * then for new leaders why to join and the meetups, and then how we work: the education each level needs, the tools,
 * the leaders' meetings over the year, the club's cups and how to take a team to USM.
 */
const BECOME_LEADER = `mailto:${LINKS.email}?subject=${encodeURIComponent("Jag vill bli ledare i BK50")}`;

// How the club works with its leaders: under "Hur vi jobbar" in the menu, and as cards in the #hur-vi-jobbar band
const HOW_WE_WORK = [
  { href: "#utbildning", label: "Utbildning", icon: GraduationCap, text: "Vilken tränarutbildning ditt lag behöver." },
  { href: "#verktyg", label: "Verktyg", icon: MessageCircle, text: "Svenskalag och WhatsApp." },
  { href: "#ledarmoten", label: "Ledarmöten", icon: CalendarDays, text: "Fyra möten om året." },
  { href: "#cuper", label: "Cuper", icon: Trophy, text: "Klubbens cuper, från anmälan till resa." },
  { href: "#usm", label: "USM", icon: ShieldCheck, text: "Så tar ni laget till Ungdoms-SM." },
];

// "Bli ledare" and "Ledarträffar" pitch the club to new leaders; the rest is under "Hur vi jobbar"
const NAV: NavEntry[] = [
  { href: "#bli-ledare", label: "Bli ledare" },
  { href: "#ledartraffar", label: "Ledarträffar" },
  { label: "Hur vi jobbar", items: HOW_WE_WORK.map(({ href, label }) => ({ href, label })) },
  { href: LINKS.leaders, label: "Ledarsidan" },
];

// Besides the meetings: an informal monthly get-together, clinics leaders can offer each other, and After Basket,
// the leaders' after work on a Friday. Each month's
// get-together is an activity in the leaders' group on Svenskalag: leaders reply there, and say in a comment if they
// want to hold a clinic.
const MEETUPS = [
  {
    icon: Coffee,
    eyebrow: "En gång i månaden",
    title: "Ledarträff i hallen",
    text: "En gång i månaden ses de ledare som kan i Fäladshallen eller ISLK-hallen, en dag när flera lag tränar. Ingen agenda, vi pratar bara: om träningar, lag och det som är på gång. Träffen läggs upp som en aktivitet på ledarsidan i Svenskalag, där du svarar om du kommer.",
    cta: { label: "Svara på Svenskalag", href: LINKS.leaders },
  },
  {
    icon: GraduationCap,
    eyebrow: "När någon vill",
    title: "Håll i en clinic",
    text: "Har du något du är bra på, en övning, ett försvarsspel eller ett sätt att peppa? Håll i en clinic under en av dina träningar, där andra ledare kan vara med och lära sig. Skriv det i en kommentar när du svarar på månadens ledarträff i Svenskalag.",
    cta: { label: "Anmäl intresse på Svenskalag", href: LINKS.leaders },
  },
  {
    icon: PartyPopper,
    eyebrow: "After work på en fredag",
    title: "After Basket",
    text: "Vår after work för ledare. Vi möts på en fredag, gärna i samband med en träning i Fäladshallen eller ISLK-hallen, och gör sedan något socialt tillsammans. Den läggs upp som en aktivitet på ledarsidan i Svenskalag, där du svarar om du kommer.",
    cta: { label: "Svara på Svenskalag", href: LINKS.leaders },
  },
];

const LINKS_FOR_LEADERS = [
  { title: "Ledarsidan på Svenskalag", text: "Nyheter, kalender och dokument. Kräver inloggning.", href: LINKS.leaders },
  { title: "Utbildningar", text: "Ledar-, domar- och funktionärsutbildningar.", href: LINKS.education },
  { title: "Värdegrund", text: "Så vill vi att alla i BK50 bemöter varandra.", href: LINKS.values },
];

// The club's levels of teams, for those who want to become leaders: what the players do, and how much basketball
// experience a leader needs (`need`, 1–3, drawn as a meter)
const LEVELS = [
  {
    age: "7–11 år",
    title: "Easy Basket",
    text: "Lagen spelar på Easy Basket-nivå, med sammankomster där flera lag möts, lite som en minicup. Här räknar man inte poäng än.",
    need: 1,
    leader: "Du behöver inte ha spelat basket själv. Det viktigaste är att du gillar att vara med barn.",
  },
  {
    age: "U13–U18",
    title: "Seriespel",
    text: "Från U13 (under 13 år) spelar lagen i serier, hela vägen upp till U18. Från 15 år kan spelaren välja att fortsätta spela för att det är kul och för att umgås med kompisar.",
    need: 2,
    leader: "Här är det viktigare att du har spelat eller tränat basket.",
  },
  {
    age: "Från 15 år",
    title: "Satsningslag",
    text: "Den som vill satsa kan kvala in till något av våra satsningslag.",
    need: 3,
    leader: "Du behöver ha flera års erfarenhet.",
  },
];

// Svenska Basketbollförbundet's coach education ladder (basket.se/aktiva/utbildning/vara-utbildningar/), and the level
// a team needs its leader to have. Interest goes via the club's education page (a form, or info@ to utbildningsansvarig).
const BASKET_EDUCATION = "https://www.basket.se/aktiva/utbildning/vara-utbildningar/";
const EDUCATION = [
  {
    step: 1,
    name: "Introduktion utvecklingstränare",
    level: "Easy Basket",
    text: "Första nivån, för dig som är ny som tränare. För lag med barn upp till 12 år.",
    format: "Delvis digital",
  },
  {
    step: 2,
    name: "Grund utvecklingstränare",
    level: "Seriespel",
    text: "Andra nivån, för tränare i serielagen upp till U20.",
    format: "Tre träffar med självstudier och uppgifter mellan träffarna",
  },
  {
    step: 3,
    name: "Fortsättning utvecklingstränare",
    level: "USM",
    text: "Tredje nivån, som krävs för att coacha ett lag i USM. Den tar tid, så börja i god tid.",
    format: "Fyra träffar med självstudier och uppgifter mellan träffarna",
  },
];

// The club's cups: decided at the August leaders' meeting, where each team also hears what it has in its lagkassa.
// Kansliet (mail to mikael@) enters the teams on Svenskalag and the club arranges the travel; other cups the teams handle themselves.
const CUP_MAIL = "mikael@bk50.se";
const CUP_STEPS = [
  {
    icon: UsersRound,
    title: "Vi bestämmer cuperna på ledarmötet",
    text: "På ledarmötet i augusti kommer vi överens om vilka cuper klubben åker på under året. Där får varje lag också veta hur mycket det finns i lagkassan, och ni bestämmer hur ni vill använda den: till cuper, till USM eller både och.",
  },
  {
    icon: ClipboardCheck,
    title: "Kansliet anmäler lagen",
    text: "Kansliet lägger in anmälan till cuperna i Svenskalag, och klubben ordnar resan, med buss och det som behövs.",
  },
  {
    icon: Bell,
    title: "Kallelser och information",
    text: "Kansliet skickar ut kallelser till alla lag och ett mejl med information, datum och länkar till kallelserna. Spelarna svarar på kallelsen i Svenskalag. En anmälan är bindande.",
  },
  {
    icon: Wallet,
    title: "Kansliet sköter betalningen",
    text: "Betalningen för cupen sköter kansliet, och hur det går till bestämmer kansliet. Ni behöver inte samla in några pengar själva.",
  },
];

// USM (Ungdoms-SM), which teams can enter from 14. The parents' guide has a paragraph on what it costs.
const USM_MAIL = "mikael@bk50.se";
const PARENTS_GUIDE = doc("03a8dba7-f2ca-4225-a90f-f29d6a9a48e6/bk50-en-guide-for-vardnadshavare.pdf");
const USM_STEPS = [
  {
    title: "Gå tredje nivån i god tid",
    text: "För att coacha i USM behöver du Fortsättning utvecklingstränare. Utbildningen går över flera träffar, så planerar ni att laget ska spela USM vid 14 år, börja redan nu.",
  },
  {
    title: "Ta upp det på ledarmötet inför hösten",
    text: "Vill du anmäla laget till USM tar du upp det på ledarmötet i augusti.",
  },
  {
    title: "Prata med föräldrarna innan ni anmäler",
    text: "USM kostar mer än cuper, och kostnaden blir högre ju längre laget går. Föräldrar och spelare behöver också förstå att en anmälan är ett åtagande. Se till att alla vet det innan laget anmäls. Det finns ett stycke om USM i guiden för vårdnadshavare.",
    cta: { label: "Guide för vårdnadshavare", href: PARENTS_GUIDE },
  },
  {
    title: "Mejla kansliet när ni vet var ni ska spela",
    text: "Var omgångarna spelas varierar. Mejla kansliet hur många spelare, ledare och föräldrar ni blir, om ni vill åka hyrbil, tåg eller buss och om några föräldrar kör egen bil. Då bokar kansliet resan och boendet, i första hand på Scandic. Eftersom man inte alltid vet i vilken hall matcherna spelas bokar vi centralt, om du inte skriver något annat i mejlet.",
    cta: { label: USM_MAIL, href: `mailto:${USM_MAIL}?subject=${encodeURIComponent("USM: resa och boende")}` },
  },
  {
    title: "Skicka extra kostnader till kansliet efteråt",
    text: "När omgången är slut skickar ni extra kostnader, som parkering och körda mil med egen bil, till kansliet. Kansliet skickar in utgifterna till kostnadsutjämningen mellan alla lag som deltog, så den totala kostnaden blir klar först efteråt. Maten står var och en för själv. Får laget pengar tillbaka kan de betalas tillbaka.",
    cta: { label: USM_MAIL, href: `mailto:${USM_MAIL}?subject=${encodeURIComponent("USM: extra kostnader")}` },
  },
];

// Help with booking travel and hotel for USM
const USM_BOOKING = [
  {
    icon: Bed,
    title: "Hotell",
    text: "Klubben bokar i första hand Scandic i centralt läge, om ni inte skriver något annat i mejlet. Spelarna delar rum, tränare och föräldrar som följer med får eget rum.",
  },
  {
    icon: Car,
    title: "Hyrbil, tåg eller buss",
    text: "Hyrbil hyrs hos Eriks biluthyrning i Lund, och ni hämtar bilen själva. Åker ni hellre tåg eller buss bokar vi biljetterna. Kör föräldrar egen bil betalas milersättning.",
  },
];

// What each team has on Svenskalag
const SVENSKALAG_FEATURES = [
  { icon: Globe, label: "En laghemsida där du publicerar nyheter" },
  { icon: CalendarDays, label: "En kalender med lagets matcher och träningar" },
  { icon: Bell, label: "Kallelser som spelare och föräldrar svarar på i appen" },
];

// The leaders' meetings: two compulsory meetings in person at the start of each term (in August the club also
// decides which cups to go to), and an online check-in mid-term. `col` is the month on the timeline.
const MEETING_KINDS: Record<string, MeetingKind> = {
  physical: {
    label: "Ledarmöte på plats, obligatoriskt",
    tag: "På plats · obligatoriskt",
    dot: "bg-wine-600 ring-wine-600/25",
    chip: "bg-wine-600 text-white",
  },
  online: { label: "Avstämning online", tag: "Online", dot: "bg-ball ring-ball/30", chip: "bg-ball text-ink" },
};

const MEETINGS: Meeting[] = [
  {
    col: 1,
    when: "Januari",
    kind: "physical",
    title: "Ledarmöte inför våren",
    text: "Vi stämmer av inför vårterminen: lagen, hallarna, matcherna och det som behöver lösas.",
  },
  {
    col: 3,
    when: "Mars",
    kind: "online",
    title: "Avstämning",
    text: "Hur går terminen? Vi tar upp det som behöver lösas innan säsongen är slut.",
  },
  {
    col: 8,
    when: "Augusti",
    kind: "physical",
    title: "Ledarmöte inför hösten",
    text: "Vi bestämmer vilka cuper klubben ska åka på, varje lag får veta vad som finns i lagkassan, vi tar upp vilka lag som vill spela USM och stämmer av inför höstterminen.",
  },
  {
    col: 10,
    when: "Oktober",
    kind: "online",
    title: "Avstämning",
    text: "Hur går terminen? Vi tar upp det som behöver lösas, och stämmer av inför cuperna.",
  },
];

const Ledare = () => {
  useEffect(() => {
    document.title = "Ledare – BK50";
  }, []);

  return (
    <>
      <PageNav
        label="Ledarsidans meny"
        items={NAV}
        cta={
          <a href={BECOME_LEADER} className="btn-primary whitespace-nowrap px-4 py-2.5 text-sm sm:px-5">
            Bli ledare
          </a>
        }
      />
      <main>
        <section className="court-bg relative overflow-hidden bg-wine-800 text-white">
          <div className="pointer-events-none absolute -right-40 -top-20 h-[36rem] w-[36rem] rounded-full bg-ball/15 blur-3xl" />
          <div className="container-page relative pb-20 pt-32 md:pb-28 md:pt-40">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ball">Ledare</p>
            <h1 className="mt-3 max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
              För dig som leder ett lag i BK50.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl">
              Tränare och lagledare är hjärtat i klubben. Här hittar du det du behöver som ledare och när vi ses under året. Vill
              du bli ledare? Hör av dig, du behöver inte ha spelat basket själv.
            </p>

            <ul id="lankar" className="mt-10 grid max-w-4xl scroll-mt-24 gap-3 md:grid-cols-3">
              {LINKS_FOR_LEADERS.map((l) => (
                <li key={l.title}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    <span className="flex items-center justify-between gap-2 font-semibold">
                      {l.title} <ArrowUpRight className="h-4 w-4 shrink-0 text-ball" />
                    </span>
                    <span className="mt-1 text-sm text-white/65">{l.text}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#ledarmoten" className="btn-primary">
                Ledarmötena under året <ArrowDown className="h-5 w-5" />
              </a>
              <a href="#bli-ledare" className="btn-ghost">
                Jag vill bli ledare
              </a>
            </div>
          </div>
        </section>

        <section id="bli-ledare" className="scroll-mt-16 bg-white py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Bli ledare</p>
              <h2 className="section-title max-w-3xl">Vi behöver ledare på alla nivåer.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                I BK50 finns lag på tre nivåer, från de yngsta som precis börjat till de som satsar. Hur mycket basket du behöver
                kunna beror på nivån.
              </p>
            </Reveal>

            <ol className="mt-12 grid gap-4 lg:grid-cols-3">
              {LEVELS.map((l, i) => (
                <Reveal key={l.title} delay={i * 0.05} className="flex">
                  <li className="flex w-full flex-col rounded-3xl bg-cream p-7 md:p-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-wine-500">{l.age}</p>
                    <h3 className="mt-1 font-display text-3xl font-extrabold">{l.title}</h3>
                    <p className="mt-3 text-ink/70">{l.text}</p>
                    <div className="mt-auto pt-6">
                      <div className="rounded-2xl bg-white p-5">
                        <p className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wider text-ink/50">
                          Basketerfarenhet som ledare
                          <span className="flex gap-1" aria-label={`${l.need} av 3`}>
                            {[1, 2, 3].map((n) => (
                              <span key={n} className={`h-2.5 w-6 rounded-full ${n <= l.need ? "bg-wine-600" : "bg-ink/10"}`} />
                            ))}
                          </span>
                        </p>
                        <p className="mt-2 text-ink/80">{l.leader}</p>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-8">
              <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-wine-800 p-7 text-white md:flex-row md:items-center md:p-8">
                <div>
                  <p className="font-display text-2xl font-extrabold">Vårt mål: att alla ska kunna spela basket.</p>
                  <p className="mt-2 max-w-2xl text-white/75">
                    Oavsett nivå vill vi alltid kunna erbjuda möjligheten att spela basket. Men vi kan inte lova alla ett lag, för
                    det hänger på att vi har tränare. Därför behöver vi dig. Berätta vilken nivå du är intresserad av.
                  </p>
                </div>
                <a href={BECOME_LEADER} className="btn-primary shrink-0">
                  Jag vill bli ledare
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="ledartraffar" className="scroll-mt-16 bg-cream py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Ledarträffar</p>
              <h2 className="section-title max-w-3xl">Lär av varandra, och ha kul ihop.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                Mellan ledarmötena ses vi mer avslappnat i hallen, den som vill delar med sig av det den kan, och ibland avslutar vi veckan tillsammans.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MEETUPS.map(({ icon: Icon, eyebrow, title, text, cta }, i) => (
                <Reveal key={title} delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-3xl bg-white p-7 md:p-8">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-wine-600 text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-wine-500">{eyebrow}</p>
                    <h3 className="mt-1 font-display text-3xl font-extrabold">{title}</h3>
                    <p className="mt-3 text-ink/70">{text}</p>
                    {cta && (
                      <a
                        href={cta.href}
                        target="_blank"
                        rel="noopener"
                        className="group mt-auto inline-flex items-center gap-2 self-start pt-6 font-semibold text-wine-600 hover:underline"
                      >
                        {cta.label}{" "}
                        <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-ink/70">
              Mer information om träffarna finns på{" "}
              <a
                href={LINKS.leaders}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 font-semibold text-wine-600 underline underline-offset-4 hover:text-wine-700"
              >
                ledarsidan på Svenskalag <ArrowUpRight className="h-4 w-4" />
              </a>{" "}
              (kräver inloggning).
            </p>
          </div>
        </section>

        <section id="hur-vi-jobbar" className="scroll-mt-16 bg-ink py-20 text-white md:py-24">
          <div className="container-page">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ball">Hur vi jobbar</p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                Vill du veta mer? Så jobbar vi.
              </h2>
              <p className="mt-6 max-w-3xl text-lg text-white/70">
                Här är det praktiska för dig som är ledare: utbildningen, verktygen, mötena under året och hur cuperna och USM
                går till.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {HOW_WE_WORK.map(({ href, label, icon: Icon, text }, i) => (
                <Reveal key={href} delay={i * 0.04} className="flex">
                  <li className="flex w-full">
                    <a
                      href={href}
                      className="group flex w-full flex-col rounded-2xl bg-white/5 p-5 ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      <Icon className="h-6 w-6 text-ball" />
                      <span className="mt-4 flex items-center justify-between gap-2 font-display text-lg font-extrabold">
                        {label} <ArrowDown className="h-4 w-4 shrink-0 text-ball transition group-hover:translate-y-0.5" />
                      </span>
                      <span className="mt-1 text-sm text-white/65">{text}</span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="utbildning" className="scroll-mt-16 bg-cream py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Utbildning</p>
              <h2 className="section-title max-w-3xl">Utbildningen följer lagets nivå.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                Svenska Basketbollförbundet har en tränarutbildning i flera nivåer. Vilken du behöver beror på var ditt lag spelar.
                Utbildningarna är delvis digitala, och du anmäler intresse till klubbens utbildningsansvarige.
              </p>
            </Reveal>

            <ol className="mt-12 grid gap-4 lg:grid-cols-3">
              {EDUCATION.map((e, i) => (
                <Reveal key={e.name} delay={i * 0.05} className="flex">
                  <li className="flex w-full flex-col rounded-3xl bg-white p-7 md:p-8">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold uppercase tracking-wider text-wine-500">Nivå {e.step}</span>
                      <span className="rounded-full bg-wine-600 px-3 py-1 text-xs font-semibold text-white">{e.level}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold">{e.name}</h3>
                    <p className="mt-3 text-ink/70">{e.text}</p>
                    <p className="mt-auto pt-6 text-sm text-ink/55">{e.format}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-4">
              <div className="flex items-start gap-4 rounded-3xl bg-white p-7 md:p-8">
                <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-wine-600" />
                <p className="text-ink/75">
                  <span className="font-semibold text-ink">Coachar du matcher?</span> Förbundet kräver också en digital
                  fortbildning för tränare för att coacha matcher.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={LINKS.education} target="_blank" rel="noopener" className="btn-primary">
                Anmäl intresse <ArrowUpRight className="h-5 w-5" />
              </a>
              <a
                href={BASKET_EDUCATION}
                target="_blank"
                rel="noopener"
                className="btn bg-ink text-white hover:-translate-y-0.5 hover:bg-ink/85 focus-visible:outline-ink"
              >
                Förbundets utbildningar <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-ink/60">
              Frågor om utbildningarna? Mejla utbildningsansvarig på{" "}
              <a href={`mailto:${LINKS.email}?subject=${encodeURIComponent("Utbildning")}`} className="font-semibold text-wine-600 underline underline-offset-4 hover:text-wine-700">
                {LINKS.email}
              </a>
              .
            </p>
          </div>
        </section>

        <section id="verktyg" className="scroll-mt-16 bg-white py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Verktyg</p>
              <h2 className="section-title max-w-3xl">Vi jobbar i Svenskalag och WhatsApp.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                Som ny ledare kommer du att använda två verktyg: Svenskalag för lagets sida, kalender och kallelser, och WhatsApp
                för att hålla kontakten.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              <Reveal className="flex">
                <div className="court-bg flex w-full flex-col rounded-3xl bg-wine-800 p-7 text-white md:p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ball">Svenskalag</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold md:text-3xl">Lagets sida, kalender och kallelser</h3>
                  <p className="mt-3 text-white/75">
                    Varje lag har en laghemsida på Svenskalag. Där samlas allt om laget, och spelare och föräldrar svarar på
                    kallelser i Svenskalag-appen.
                  </p>
                  <ul className="mt-6 grid gap-3">
                    {SVENSKALAG_FEATURES.map(({ icon: Icon, label }) => (
                      <li key={label} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ball" />
                        <span className="font-medium">{label}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <a href={LINKS.svenskalagApp} target="_blank" rel="noopener" className="btn-primary">
                      Svenskalag-appen <ArrowUpRight className="h-5 w-5" />
                    </a>
                    <a href={LINKS.leaders} target="_blank" rel="noopener" className="btn-ghost">
                      Ledarsidan <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="flex">
                <div className="flex w-full flex-col rounded-3xl bg-[#e7f8ee] p-7 ring-1 ring-[#25d366]/30 md:p-10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#25d366] text-white">
                    <MessageCircle className="h-8 w-8" />
                  </span>
                  <p className="eyebrow mt-6 text-[#128c4a]">WhatsApp</p>
                  <h3 className="font-display text-2xl font-extrabold md:text-3xl">Lagets grupp och BK50-communityn</h3>
                  <div className="mt-6 grid gap-4">
                    <div className="flex gap-4 rounded-2xl bg-white p-5">
                      <UsersRound className="mt-1 h-5 w-5 shrink-0 text-[#128c4a]" />
                      <div>
                        <p className="font-display text-lg font-extrabold">Lagets WhatsApp-grupp</p>
                        <p className="mt-1 text-ink/70">
                          Varje lag har en WhatsApp-grupp där föräldrar och spelare har kontakt med ledarna.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 rounded-2xl bg-white p-5">
                      <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#128c4a]" />
                      <div>
                        <p className="font-display text-lg font-extrabold">BK50-communityn</p>
                        <p className="mt-1 text-ink/70">
                          Klubbens community, där alla ledare är med. Inte med än? Mejla sekreteraren, så får du en inbjudan.
                        </p>
                        <a
                          href={COMMUNITY_MAIL}
                          className="btn mt-4 bg-ink px-5 py-2.5 text-sm text-white hover:-translate-y-0.5 hover:bg-ink/85 focus-visible:outline-ink"
                        >
                          <Mail className="h-4 w-4" /> Mejla sekreteraren
                        </a>
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 flex items-start gap-2 text-sm text-ink/60">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#128c4a]" />
                    Länkarna till grupperna delas inte här på sidan, bara med lagets och klubbens medlemmar.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="ledarmoten" className="scroll-mt-16 bg-cream py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Ledarmöten</p>
              <h2 className="section-title max-w-3xl">Fyra möten om året.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                Varje termin börjar med ett ledarmöte på plats. De två mötena är obligatoriska för alla ledare: där stämmer vi av
                inför terminen, och på hösten bestämmer vi vilka cuper klubben ska åka på. Mitt i varje termin ses vi online och
                stämmer av hur det går.
              </p>
            </Reveal>
            <Reveal className="mt-10">
              <YearTimeline meetings={MEETINGS} kinds={MEETING_KINDS} />
            </Reveal>
            <p className="mt-8 max-w-3xl text-sm text-ink/60">
              Upplägget är ett förslag som styrelsen tar ställning till. Tycker du något om det?{" "}
              <a
                href={`mailto:${LINKS.board}?subject=${encodeURIComponent("Förslag: Ledarmöten")}`}
                className="font-semibold text-wine-600 underline underline-offset-4 hover:text-wine-700"
              >
                Hör av dig till styrelsen
              </a>
              .
            </p>
          </div>
        </section>

        <section id="cuper" className="scroll-mt-16 bg-white py-20 text-ink md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">Cuper</p>
              <h2 className="section-title max-w-3xl">Vi bestämmer cuperna tillsammans.</h2>
              <p className="mt-6 max-w-3xl text-lg text-ink/75">
                Varje år bestämmer vi på ledarmötet i augusti vilka cuper klubben ska åka på. Klubben ordnar de cuperna åt lagen,
                från anmälan till resan.
              </p>
            </Reveal>

            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {CUP_STEPS.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.05} className="flex">
                  <li className="flex w-full flex-col rounded-3xl bg-cream p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-wine-600 font-display text-lg font-extrabold text-white">
                        {i + 1}
                      </span>
                      <Icon className="h-6 w-6 text-wine-600" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3>
                    <p className="mt-2 text-ink/70">{text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Reveal className="flex">
                <div className="flex w-full items-start gap-4 rounded-3xl bg-ball p-7 md:p-8">
                  <ShieldCheck className="mt-1 h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-display text-xl font-extrabold">En anmälan är bindande</p>
                    <p className="mt-2 text-ink/80">
                      När laget är anmält till en cup gäller anmälan. Se till att föräldrar och spelare vet det innan de svarar på
                      kallelsen.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.05} className="flex">
                <div className="flex w-full items-start gap-4 rounded-3xl bg-ink p-7 text-white md:p-8">
                  <Trophy className="mt-1 h-6 w-6 shrink-0 text-ball" />
                  <div>
                    <p className="font-display text-xl font-extrabold">Vill ni åka på fler cuper?</p>
                    <p className="mt-2 text-white/75">
                      Det går bra, men cuper utöver dem vi har bestämt på ledarmötet sköter laget själv: anmälan, resa, boende och
                      betalning.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <p className="mt-8 max-w-3xl text-sm text-ink/60">
              Frågor om klubbens cuper? Mejla kansliet på{" "}
              <a
                href={`mailto:${CUP_MAIL}?subject=${encodeURIComponent("Cuper")}`}
                className="font-semibold text-wine-600 underline underline-offset-4 hover:text-wine-700"
              >
                {CUP_MAIL}
              </a>
              .
            </p>
          </div>
        </section>

        <section id="usm" className="court-bg scroll-mt-16 bg-wine-800 py-20 text-white md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ball">USM</p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                Ska laget spela USM? Börja förbereda tidigt.
              </h2>
              <p className="mt-6 max-w-3xl text-lg text-white/75">
                Från 14 år kan lagen anmäla sig till USM, Ungdoms-SM. Klubben står för anmälningsavgiften, men laget står för resa
                och boende. Därför behöver laget en lagkassa. Maten står deltagarna för själva.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <div className="flex max-w-4xl items-start gap-4 rounded-3xl bg-ball p-6 text-ink md:p-8">
                <ShieldCheck className="mt-1 h-6 w-6 shrink-0" />
                <div>
                  <p className="font-display text-xl font-extrabold">En anmälan är ett åtagande</p>
                  <p className="mt-2 text-ink/80">
                    Anmäler ni laget till USM förbinder ni er att delta. Laget kan bara hoppa av efter första omgången. Måste laget
                    dra sig ur senare, till exempel för att det är för få spelare, blir det en kostnad som alla spelare delar på.
                    Det måste föräldrar och spelare förstå innan ni anmäler.
                  </p>
                </div>
              </div>
            </Reveal>

            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {USM_STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05} className="flex">
                  <li className="flex w-full flex-col rounded-3xl bg-white/5 p-7 ring-1 ring-white/15">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ball font-display text-lg font-extrabold text-ink">
                      {i + 1}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-white/70">{s.text}</p>
                    {s.cta && (
                      <a
                        href={s.cta.href}
                        {...(s.cta.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                        className="mt-auto inline-flex items-center gap-2 self-start pt-5 font-semibold text-ball hover:underline"
                      >
                        {s.cta.label} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                </Reveal>
              ))}
              <Reveal delay={0.25} className="flex">
                <li className="flex w-full flex-col rounded-3xl bg-white p-7 text-ink">
                  <Trophy className="h-8 w-8 text-wine-600" />
                  <h3 className="mt-5 font-display text-xl font-extrabold">Vem betalar vad?</h3>
                  <ul className="mt-3 grid gap-2">
                    <li><span className="font-semibold">Klubben:</span> anmälningsavgiften.</li>
                    <li><span className="font-semibold">Laget:</span> resa (hyrbil, tåg eller buss, och milersättning för egen bil) och boende, ur lagkassan.</li>
                    <li><span className="font-semibold">Var och en:</span> maten.</li>
                  </ul>
                  <p className="mt-auto flex items-start gap-2 pt-5 text-sm text-ink/75">
                    <Receipt className="mt-0.5 h-4 w-4 shrink-0" />
                    Kostnadsutjämningen mellan lagen efter omgången täcker resa, milersättning och boende, men inte mat.
                  </p>
                </li>
              </Reveal>
            </ol>

            <Reveal className="mt-12">
              <div className="rounded-3xl bg-white p-7 text-ink md:p-10">
                <h3 className="font-display text-2xl font-extrabold md:text-3xl">Vill du ha hjälp med bokningen?</h3>
                <p className="mt-3 max-w-3xl text-ink/70">
                  Klubben bokar hyrbil, tåg eller buss och boende åt laget. Mejla kansliet och berätta hur många ni blir och hur ni vill resa.
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {USM_BOOKING.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex gap-4 rounded-2xl bg-cream p-5">
                      <Icon className="mt-1 h-5 w-5 shrink-0 text-wine-600" />
                      <div>
                        <p className="font-display text-lg font-extrabold">{title}</p>
                        <p className="mt-1 text-ink/70">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href={`mailto:${USM_MAIL}?subject=${encodeURIComponent("USM: hjälp med bokning")}`}
                  className="btn-primary mt-6"
                >
                  <Mail className="h-5 w-5" /> Mejla kansliet
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <footer className="bg-wine-900 text-white/60">
          <div className="container-page py-6 text-sm">
            <a href="/" className="inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Tillbaka till startsidan
            </a>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Ledare;

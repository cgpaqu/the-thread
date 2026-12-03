/* The Thread, edition of Thursday, Nov 26, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-26",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Storms hit both coasts on Thanksgiving: more than 800,000 homes without power, 400 flights cancelled, and the Macy's parade pushed to Saturday for the first time in its hundred years. A federal judge blocked the FCC from an early review of ABC's licenses, finding the administration was punishing the network for speech it dislikes.",
stories: [
{
  id:"thanksgiving-storms", cats:["top","us","climate"], lead:["top","us"], nat:true,
  tags:["weather","travel","climate"],
  headline:"Storms on both coasts took the flights, the parade and the East Coast power",
  dek:"More than 800,000 customers without electricity, 1,700 flights delayed and 400 cancelled by midday.",
  body:"A major storm hammered the East Coast with torrential rain, high winds and flooding on Thursday. All of New Jersey was under a state of emergency declared by Gov. Mikie Sherrill on Wednesday night, as were parts of New York after a declaration by Gov. Kathy Hochul. Most of the outages, tracked by poweroutage.us, were in East Coast states; on the Pacific side the problem was water rather than power. On the Pacific side, high tides flooded streets along the California shoreline, tore away part of Pacifica Pier and prompted evacuation warnings; snow was forecast in parts of the Midwest. AAA expects 81.5 million people to travel between Thursday and Monday, and hundreds of flights were already cancelled or delayed by early Thursday, particularly in the East, where authorities told people to stay home. Macy's postponed its parade to Saturday over how the balloons would behave in the wind between Manhattan's towers.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6054079", note:"Nov. 26: NPR's own Morning Edition report on the two coasts, the AAA travel figure and the early-morning cancellations."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/thanksgiving-holiday-plagued-by-heavy-rain-wind-and-flooding-across-much-of-the-u-s", note:"Nov. 26, updated 4:42 p.m.: the 800,000 outages from poweroutage.us, the FlightAware delay and cancellation counts and the state of emergency declarations."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on the storms and the disruption. The counts are snapshots from tracking services at different points in the day, not totals, and both were filed while the weather was still moving."
},
{
  id:"fcc-abc-injunction", cats:["top","us","politics","culture"], lead:["politics"], nat:true,
  tags:["tv","courts","us-politics"],
  headline:"A judge blocked the FCC from an early review of ABC's licenses",
  dek:"\"This is not a close case,\" the judge wrote, finding retaliation for speech the administration dislikes.",
  body:"U.S. District Judge Loren AliKhan granted ABC a temporary restraining order and a preliminary injunction on Wednesday on First Amendment grounds, finding the network likely to win its claim. ABC and Disney sued the FCC and commissioner Brendan Carr in August, months after the commission ordered eight ABC-owned stations to file renewal applications for their broadcast licenses early. AliKhan, nominated by Joe Biden, wrote that the network had detailed \"a campaign of retaliation against them in response to their exercise of their First Amendment rights,\" which is on its own an irreparable injury. NPR's David Folkenflik reports the offenses at issue: Jimmy Kimmel's jabs at the president, critical remarks by the hosts of The View, and the moderation of a presidential debate in September 2024. ABC and Disney serve six of the ten largest U.S. markets, including New York, Los Angeles and Houston, and those stations matter to the network's finances. AliKhan weighed what she called the extreme, indeed existential, nature of the possible penalty, by which she meant the loss of the licenses themselves. She did not give ABC everything: the AP reports she declined its broader request to block any actions, formal or informal, meant to coerce it.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6000576", note:"Nov. 26: NPR's own media reporting on the injunction, the specific programming the FCC's reviews followed and the stakes for Disney's biggest stations."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/judge-blocks-fcc-from-early-license-review-for-abc-which-network-says-has-had-a-chilling-effect", note:"Nov. 26, from Washington: the terms of AliKhan's order, her \"not a close case\" finding and the August lawsuit against the FCC and Carr."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on the ruling and its reasoning. It is preliminary: an injunction while the case proceeds, based on the judge's view that ABC is likely to win, not a final judgement. The FCC says the ruling is wrong on the facts and wrong on the law, and NPR carries Carr's position that Disney's answers to his DEI inquiry were deficient and that its lawsuit is without merit — against which the judge found Disney had responded to every query."
},
{
  id:"kim-nuclear-vow", cats:["top","world"], lead:["world"], region:"asia",
  tags:["asia","military","diplomacy"],
  headline:"Kim toured nuclear materials factories and called for more weapons",
  dek:"The AP says it came days after he ignored Trump's offer to meet. Trump says he did not.",
  body:"North Korean state media said Thursday that Kim Jong Un had inspected two nuclear materials production factories, one newly opened and one being expanded, along with a nuclear-powered equipment production base and a research institute on Wednesday. KCNA photographs showed him and senior military officers walking between dense rows of what appeared to be centrifuges for weapons-grade uranium and touring halls displaying what were believed to be warheads; some images were blurred. Experts told the AP that Kim likely wants to display an arsenal that is the backbone of his rule and to restate his refusal of any talks about dismantling it. North Korea has shown a uranium enrichment site publicly only a few times since it displayed one at Yongbyon to visiting American scholars in 2010. Trump rejected the premise that he had been snubbed: \"No, he didn't ignore it.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/north-koreas-kim-vows-to-build-more-nuclear-weapons-after-ignoring-trumps-overture", note:"Nov. 26, from Seoul: the KCNA account of the visits, the description of the photographs and the analysts' reading of the timing."}
  ],
  verdict:"One outlet (an AP report), and everything about the visit comes from North Korean state media, including photographs the AP notes were partly blurred. What the facilities actually produce cannot be verified from them — the AP says only that the rows looked like centrifuges and the displays were believed to be warheads, and the locations were not disclosed. The reading of Kim's motive is analysts' inference, and Trump disputes the AP's framing that his offer was ignored."
},
{
  id:"nvidia-comeback-debate", cats:["us","tech"], lead:[], nat:true,
  tags:["ai","tech","careers"],
  headline:"Huang's return has reopened an argument about who gets second chances",
  dek:"Other executives lost their jobs over similar allegations. The board says it had government assurances.",
  body:"The AP sets the reinstatement against earlier cases: an Ohio technology chief executive forced out after being filmed embracing an employee at a Coldplay concert, and the chief executive of McDonald's among those pushed out over a consensual relationship at the height of #MeToo. Huang resigned after admitting an extramarital affair with a woman suspected of being a Chinese spy, and after reports of a relationship with a second woman who reported to him; he has acknowledged violating Nvidia's code of conduct, which warns against personal relationships that may create conflicts of interest. Nvidia's board voted unanimously on Monday to bring him back, after a pressure campaign from his allies in the industry and from the president. The board said it had assurances from the U.S. government that he was not a national security concern. The AP's framing is misogyny as much as impunity, and it notes that the board's statement made no mention of the sexual misconduct allegations at all.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/nvidia-ceos-comeback-fuels-debate-over-misogyny-and-impunity-for-the-rich-and-powerful", note:"Nov. 26, from New York: the comparison with earlier executive departures, Huang's acknowledgement about the code of conduct and the board's stated assurances."}
  ],
  verdict:"One outlet (an AP report), and this is a piece about a debate rather than a new fact: the comparisons it draws are the AP's choice, and whether this case resembles them is the argument, not the finding."
},
{
  id:"trump-gdp-fake", cats:["politics","business"], lead:[], nat:true,
  tags:["economy","us-politics","markets"],
  headline:"Trump called the pre-election GDP figures fake and asked for an investigation",
  dek:"The revision was upward, from 3.4% to 4.3%.",
  body:"The Commerce Department revised third-quarter growth on Wednesday to 4.3% on an annual basis, from a prior estimate of 3.4%. The president's complaint is about what came before it: he said on social media on Thursday that the numbers published before the election \"were FAKE, and a correction was issued yesterday,\" calling it a \"massive, and purposeful, error\" and tied it to the Republicans' poor performance in the Nov. 3 midterms that handed Democrats both chambers, saying he wants an investigation. The AP notes that the Bureau of Economic Analysis routinely revises its data to improve accuracy, that GDP figures and monthly jobs reports are regularly updated, and that the updates happen on a pre-scheduled basis with no regard to the political calendar. Its wider point is that this fits a pattern: the president has repeatedly tried to undermine trust in economic data that does not match his claims of a historic boom, which the AP says threatens the credibility of figures that businesses, markets and consumers rely on.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-calls-gdp-figures-fake-and-demands-an-investigation-of-commerce-department", note:"Nov. 26, from West Palm Beach: the revision from 3.4% to 4.3%, Trump's social media claim and demand, and the AP's explanation of the routine revision schedule."}
  ],
  verdict:"One outlet (an AP report). The AP says he wants to launch an investigation and that the Commerce Department did not respond; it also says he provided no evidence that revisions are politically motivated. The same release put the PCE price index at 3.8% in October, which the AP says he ignored. the AP's account of how revisions work is the counterweight it supplies itself."
},
{
  id:"zelenskyy-grid-warning", cats:["world"], lead:[], region:"europe",
  tags:["europe","military","energy"],
  headline:"Zelenskyy says Russia is about to hit the power grid again, as Kushner praises Putin's restraint",
  dek:"The talks have reached \"a little bit of a deadlock\" over territory.",
  body:"The Ukrainian president said Thursday that Russia is preparing another major attack on energy infrastructure, logistics and critical services. On the same day, U.S. envoy Jared Kushner, who is mediating alongside Steve Witkoff, said that after talking at length with Vladimir Putin he believes the Russian leader wants peace nearly five years after the invasion, and credited him with restraint. Putin \"has agreed not to use nuclear weapons, which obviously is a big thing, and he's reassured us that that's not his intention,\" Kushner said on a podcast produced by Axel Springer Creators. He added that \"what he is saying is peace, but I think it's always peace on what terms,\" and that the negotiations have hit \"a little bit of a deadlock\" over the fate of Ukrainian territory. The attack Zelenskyy warned of did not stay hypothetical for long: the AP reports ballistic missiles and 113 drones the same night, with crews restoring power in six regions.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/zelenskyy-warns-of-imminent-major-russian-attack-on-ukraines-power-grid", note:"Nov. 26, from Kyiv: Zelenskyy's warning and Kushner's remarks on the podcast, including the nuclear assurance and the deadlock over territory."}
  ],
  verdict:"One outlet (an AP report), carrying two claims that sit badly together: a warning of an imminent attack and an envoy's assessment that Putin wants peace. The assurance about nuclear weapons is Kushner's account of a private conversation. The warning was not idle: a strike followed the same night, which this summary notes rather than treating the attack as still to come."
},
{
  id:"depardieu-trial", cats:["world","culture"], lead:["culture"], region:"europe",
  tags:["movies","courts","europe"],
  headline:"Gerard Depardieu was ordered to stand trial for rape",
  dek:"Charlotte Arnould accused him in 2018. He denies it.",
  body:"The Paris Court of Appeal ruled Thursday that the actor should face trial over allegations of rape and sexual assault on Aug. 7, 2018, while dismissing allegations relating to a second incident six days later. Arnould, an actress, was 22 when she accused him of raping her at his Paris home. The ruling upholds part of an investigating judge's decision from August 2025. Depardieu, 77, denies the rape allegations; his lawyer, Delphine Meillet, told the AP he disputes the ruling, without saying whether he would take it to France's highest court for civil and criminal cases. It comes less than two weeks after he abandoned his appeal of a sexual assault conviction in a separate case, and the AP calls it one of the most prominent cases of its kind in France.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/french-cinema-star-gerard-depardieu-ordered-to-stand-trial-for-rape-and-sexual-assault", note:"Nov. 26, from Paris: the appeal court's ruling and what it dismissed, Arnould's 2018 accusation, Depardieu's denial through his lawyer and the abandoned appeal in the separate case."}
  ],
  verdict:"One outlet (an AP report). This is an order to stand trial, not a verdict, and he denies the allegations; no trial date is reported. The separate conviction he stopped appealing is a different case."
},
{
  id:"tsmc-arizona", cats:["business","tech"], lead:["business"], nat:true,
  tags:["tech","ai","careers"],
  headline:"Trump will break ground on TSMC's fifth Arizona phase on Dec. 4",
  dek:"At the end of a week in which Huang testifies to the Senate.",
  body:"The White House and the Taiwan-based company both confirmed the trip. TSMC has expanded hard around Phoenix, making chips in its U.S. plants for Nvidia, Apple, AMD, Broadcom and Qualcomm, and this is the start of construction on the fifth phase. The White House says the expansion would create 10,000 direct jobs and 11,000 indirect ones, on top of more than 12,000 construction jobs, against a $100 billion pledge in July and $265 billion in total. The AP adds a caveat to the president's claim that his tariffs brought the investment: the company began building in Arizona under Joe Biden, and the CHIPS Act helped pay for it. The AP places it at the end of a week when artificial intelligence is under scrutiny in Washington after the president intervened to get Jensen Huang reinstated: Huang is due before the Senate Banking Committee on Dec. 3, facing questions about how Nvidia has sold chips abroad and about his affair with a woman suspected of being a Chinese spy, which Beijing denies.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-heads-to-arizona-next-week-for-a-high-stakes-expansion-of-tsmcs-computer-chip-factories", note:"Nov. 26, from West Palm Beach: the Dec. 4 groundbreaking confirmed by the White House and TSMC, the company's Phoenix expansion and the Dec. 3 Senate hearing."}
  ],
  verdict:"One outlet (an AP report), and it is an announcement of a future trip. The jobs and investment figures are the White House's and the company's own projections, not outcomes, and the AP notes the project predates this administration."
},
{
  id:"pacifica-pier-tides", cats:["climate"], lead:["climate"], nat:true,
  tags:["weather","climate","public-safety"],
  headline:"A wave tore away part of Pacifica Pier as king tides flooded the California coast",
  dek:"The pier had been closed since summer over cracks. Beachfront homes began flooding this week.",
  body:"Video showed a wave pulling down a section of the 1,140-foot L-shaped pier south of San Francisco on Wednesday and carrying it into the ocean; the city had closed it in the summer after finding cracks. North of the city, Marin County issued an evacuation warning for beachfront properties at Stinson Beach, saying large waves through the afternoon could push water and debris into roads and homes; the warning was lifted later in the day, though authorities told people to stay away as the waves kept coming. The National Weather Service issued a coastal flood warning for the Pacific coast and bay shorelines, and officials said more beachfront homes are at risk. The warning ran to 4 p.m. Wednesday, and the AP reports flooding in Mill Valley, Larkspur, Sausalito and Corte Madera, and in Humboldt County, where evacuations were ordered and most of the buildings flooded. A high surf warning covered waves of 20 to 30 feet, and the tides are amplified by the super El Nino.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/king-tides-and-strong-waves-destroy-part-of-pacifica-pier-as-officials-warn-of-coastal-flooding", note:"Nov. 26, from San Francisco: the pier's destruction and its earlier closure, the Stinson Beach evacuation warning and its lifting, and the coastal flood warning."}
  ],
  verdict:"One outlet (an AP report). The pier was already closed and cracked before this week, though the AP does not link the cracks to its destruction. How many homes flooded is not given."
},
{
  id:"spacex-starmind", cats:["tech"], lead:["tech"], nat:true,
  tags:["space","ai","datacenters"],
  headline:"The FCC cleared SpaceX to put a million satellites up as data centers",
  dek:"Scientists are skeptical. The company must launch one by 2033.",
  body:"The commission called its authorization on Wednesday a historic first in the artificial intelligence race, saying SpaceX's million \"orbital compute modules\" — a constellation named Starmind — would process large amounts of data for use back on Earth and bring people closer to harnessing \"the full power of the sun.\" \"America is leading the world into the era of super intelligence,\" said FCC chairman Brendan Carr, appointed by Trump, adding that the move \"opens a bold new frontier.\" The longer authorization order requires the company to deploy at least one authorized space station by 2033 and then add more gradually through 2040. Elon Musk welcomed the decision on social media. The objections are specific. Astrophysicist Adam Becker called the plan \"a fantasy\" and said \"it's not going to happen,\" and the American Astronomical Society said it was \"disheartened and dismayed.\" The AP reports the FCC dismissed topics it said were outside its authority, including environmental concerns, and that Viasat, Amazon's Kuiper and the astronomical society had asked it to deny the request.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/g-s1-155940", note:"Nov. 26: the FCC authorization and Carr's statement, the Starmind name and the 2033 and 2040 deployment requirements."}
  ],
  verdict:"One outlet (an AP report carried by NPR). The authorization covers a million satellites but requires only one by 2033, with the rest added gradually through 2040, so the headline number is what is permitted rather than what is planned for any date. The scientific objections are quoted and substantial, and three organizations formally opposed the application."
},
{
  id:"congo-ebola-12000", cats:["health","world"], lead:["health"], region:"africa",
  tags:["public-health","africa","health"],
  headline:"Congo's Ebola outbreak passed 12,000 cases, and nearly half have died",
  dek:"On track to pass the death toll of the West African outbreak, which killed 11,000 from 2014 to 2016.",
  body:"Health Ministry data published Thursday put confirmed cases at 12,021, with nearly half of those people dead. It is the fastest-growing Ebola outbreak on record and the deadliest of Congo's 17. The outbreak, declared in May, is caused by the rare Bundibugyo virus, which has no approved vaccine or treatment, and response teams are working against armed conflict between rebels and the army, poor roads, and violence from residents driven by mistrust and misinformation. Ebola spreads through direct contact with the blood or other bodily fluids of people who are sick or have died from it, so containing it depends on identifying cases quickly, and the AP reports the fighting has prevented teams from reaching some communities and disrupted monitoring. Some responders are now evacuating: about a dozen people including two WHO staff were taken out after being trapped in a hospital at Akwe, and new fighting at Iga-Barriere is pushing displaced people toward Bunia, the response hub. The WHO says treatment centers have fewer staff.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/g-s1-155957", note:"Nov. 26, from Bunia: the Health Ministry's figure of 12,021 confirmed cases, the comparison with the 2014-16 West African outbreak and the conditions facing response teams."}
  ],
  verdict:"One outlet (an AP report carried by NPR). The figures are confirmed cases from the Congolese government; the story does not discuss how complete they are. What it does report is that the response is shrinking in places, with responders evacuated and centers short-staffed."
},
{
  id:"steelers-rodgers", cats:["sports"], lead:["sports"], nat:true,
  tags:["nfl"],
  headline:"The Steelers cut Aaron Rodgers hours after he questioned his coach's mental fitness on TV",
  dek:"Benched for Mason Rudolph, he took an excused absence and went on the Pat McAfee show.",
  body:"Pittsburgh released the four-time MVP on Wednesday, ending a chaotic 18 hours. The team had announced it was benching the 42-year-old for Rudolph before Friday's game against Denver; Rodgers took an excused absence, then used the time to go on ESPN's \"The Pat McAfee Show\" and repeatedly call into question the mental fitness of head coach Mike McCarthy, 62. He told McAfee he learned he was being benched while on the phone with teammates, including tight end Pat Freiermuth. On the show he alleged that McCarthy had begun snoring in a quarterback meeting, had missed meetings, and had said \"1-2-3 Packers\" at halftime; the AP reports McCarthy did not deny misspeaking, and that a former NFL quarterback told it he had seen McCarthy asleep in a meeting at an earlier job. McCarthy said afterwards that there had been \"continuous efforts\" to reach a player he has known for two decades, going back to their years together in Green Bay, that Rodgers had given him an ultimatum on Tuesday that was clearly outside his job description, and that he could not pinpoint when the decision to cut him was made.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6054760", note:"Nov. 26, from Pittsburgh: the release and the benching that preceded it, what Rodgers said on the McAfee show and how he says he learned of the decision, and McCarthy's response."}
  ],
  verdict:"One outlet (an AP report carried by NPR). How Rodgers learned he was benched is his own account; the AP says McCarthy declined to get into personal conversations, so the two are not squarely opposed. Rodgers's allegations about the coach are his, and McCarthy's answer to them is partial."
},
{
  id:"marching-illini-stranded", cats:["education","culture"], lead:["education"], locs:["champaign"],
  tags:["college","music","festivals"],
  headline:"The Marching Illini are staying in New York, and need $175,000 to do it",
  dek:"One of 10 bands chosen from more than 100 applicants, now stuck until Saturday.",
  body:"The band's Macy's parade performance moved to Saturday with the rest of the parade, and it is asking for donations to cover an estimated $175,000 in extra costs. \"We are grateful that our students have the opportunity to represent the University of Illinois in this historic parade but its postponement and extending our stay in New York City presents significant challenges, including additional hotel accommodations, charter buses, and meals,\" the band wrote on Instagram, calling on \"our incredible Illinois family — alumni, parents, fans, and friends — to help us navigate these unexpected circumstances.\" The Daily Illini reports this is the first weather postponement in the parade's 100-year history. After Macy's announced it on Wednesday evening the band held a pep rally in Times Square. Jessica Ryoo, a senior in LAS and co-captain of the color guard, said she had worried while waiting that they would not be able to stay: \"Obviously, we worked so hard, at least my biggest concern was just that it would all have been for nothing.\" On Thursday the band's director, Barry Houser, told them they would march on Saturday, with a short rehearsal expected Friday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/student-organizations/2026/11/26/marching-illini-postponed-parade-seeking-donations/", note:"Nov. 26: the $175,000 estimate and the Instagram appeal, the band's selection from over 100 applicants, the Times Square pep rally and Ryoo's and Houser's accounts."}
  ],
  verdict:"One outlet, the student paper, and the cost figure is the band's own estimate in a fundraising appeal, with no breakdown given. Whether the money has been raised is not reported here."
},
{
  id:"geo-bargaining-session", cats:["education"], lead:[], locs:["champaign"],
  tags:["college","careers","education"],
  headline:"Graduate workers are 14 sessions in and about 100 days past their contract",
  dek:"The union says it meets the most resistance on fee waivers, summer funding, wages and international worker protections.",
  body:"The Graduate Employees' Organization met University administrators on Nov. 19 at the Illini Union, its 14th bargaining session since April, roughly 100 days after the contract covering about 6,000 teaching, research, graduate and preprofessional assistants expired on Aug. 15. \"The primary issues that we're seeing the most resistance from admin engaging with us on are fee waivers, summer funding, fair wages and international worker protections,\" said Brooke Kadel, a GEO co-president and graduate student in psychology. \"So the proposal that we presented included all four of those major items.\" Kadel said graduate workers pay around $500 in additional fees each semester, on top of administrative and medical expenses; the paper reports base graduate tuition running from $14,474 to $31,266 depending on residency, with law degrees at $49,500 regardless. About 250 students attended the session, and Kadel put the combined fees paid by those present at $400,000. Another organizer, who asked not to be named because of concerns about international student status, put the figure in perspective: \"This $500 might seem very small in the grand scheme of things, especially to the University, but for each individual member, it's quite a big burden.\" The session followed a sidewalk chalking protest the day before.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/administration/2026/11/26/geo-14th-bargaining-since-april/", note:"Nov. 26: the Nov. 19 session as the 14th since April, the expired contract and membership figure, Kadel's account of the four sticking points and the fee and tuition numbers."}
  ],
  verdict:"One outlet, the student paper, and the account of what is stuck is the union's: the paper spoke to GEO after the session, and no administration response appears in what is reported here."
},
{
  id:"ai-newspaper-cu", cats:["tech"], lead:[], locs:["champaign"],
  tags:["ai","tech","local-gov"],
  headline:"An AI-written newspaper for Champaign-Urbana has been running since October, with no editor",
  dek:"$5 a month to read. Anyone can pay $299 a month to become its editor.",
  body:"The paper is produced by Daily News, which markets AI-generated journalism on its website as a solution to news deserts. It covers local government, University sports, public safety and more: sports come from the Illinois athletics website, and it reports school board and city council meetings and publishes arrest counts drawn from the Champaign County Sheriff's Office's daily reports. Readers get a limited number of free articles, then pay $5 a month. Jonas Reger, a developer at parent company SOAR AI Studio, told The Daily Illini by email that the Champaign-Urbana paper is a test paper that \"runs automatically on the Daily News platform and doesn't have a dedicated editor,\" though it is open for a local editor to take over. Anyone can sign up to be a newsroom editor for a town or county, starting at $299 a month depending on population; the C-U paper covers Champaign, Urbana and Savoy, about 135,500 people by the 2020 census, which puts it in the lowest tier. Aubrey Ottenstein, chief operating officer of Citizen Portal, a sister company under SOAR AI Studio, said human editors of Daily News papers have \"full editorial say\" over what is published and can decide how much AI is involved, from having agents draft articles to using them only for research.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/2026/11/26/ai-written-newspaper-in-cu/", note:"Nov. 26, updated Nov. 27: what the paper covers and where it sources it, the $5 reader price and $299 editor tier, and the statements from Reger and Ottenstein."}
  ],
  verdict:"One outlet, the student paper, and the account of how the system works comes from three people at the company that runs it. The article also reports that obituaries are written by AI from notices funeral homes post publicly, and that the tool scrapes the internet, particularly social media. It was corrected on Nov. 27, the day after it ran, having first said the paper had a human editor. The claim that human editors have full editorial say sits awkwardly against this paper having no editor at all, which the article reports but does not reconcile."
}
]
};

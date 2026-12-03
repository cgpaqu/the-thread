/* The Thread, edition of Thursday, Nov 19, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-19",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Trump sat down with Xi Jinping and Vladimir Putin in Shenzhen, the first time an American president has met both at once, and left with an agenda far narrower than the one he brought. Anthropic's shares jumped on their first day of trading, and the U.N.'s highest court found Myanmar responsible for genocide against the Rohingya.",
stories: [
{
  id:"trump-xi-putin-summit", cats:["top","world","politics"], lead:["top","world"], region:"asia",
  tags:["world","diplomacy","military"],
  headline:"Trump, Xi and Putin met in Shenzhen and agreed on a much smaller agenda than the one they came with",
  dek:"They went in on nuclear weapons, Ukraine and Iran, and came out with U.N. reform, more fossil fuel production and limits on international courts \u2014 plus a promise to talk about nuclear risk, with no date set.",
  body:"The three leaders opened with language about great-power responsibility. \"History tells us when great powers are at peace, the world is secure,\" Xi said. \"When great powers clash, the world is in chaos.\" Putin said the countries \"hold joint responsibility for maintaining international peace,\" and Trump called it a \"special responsibility\" to work together: \"We are really making history.\" Their stated agendas differed going in — Trump wanted nuclear reductions and to keep Iran from a weapon, Putin wanted the war in Ukraine ended on terms favorable to Moscow, and Xi preferred general statements about peace and economic stability to either subject. Trump would not take journalists' questions about China's alleged role in smuggling high-end Nvidia chips, and left the villa for Air Force One without speaking to reporters. Afterward Xi called the meeting positive and constructive and Putin called it open and candid. The last U.S.-Russia nuclear pact, New START, expired in February; Trump wants a replacement that includes China, which has less reason to accept limits with more than 600 warheads against the roughly 5,000 each held by the United States and Russia. A joint declaration issued afterward did say the three \"reaffirmed that a nuclear war cannot be won and must never be fought\" and that their governments would \"conduct a dialogue on reducing nuclear risks and preventing the proliferation of nuclear weapons,\" without setting a time frame; it also called for increased oil production, U.N. reforms and for international courts to \"not abuse their jurisdiction.\" NPR's own judgment was that the summit's key deliverable \"was arguably the image itself\": an American president gathering with the leaders of China and Russia for the first time in American history.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040432", note:"Nov. 19, from Shenzhen and Moscow: the opening remarks, the three leaders' differing agendas and the meeting lengths."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/no-breakthroughs-from-trump-xi-and-putins-3-way-talks-on-nuclear-risks", note:"Nov. 19, from Shenzhen: the narrowed agenda, Trump's silent exit, the warhead counts and an arms control analyst's assessment."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an Associated Press report, and they agree that the summit produced no breakthrough. They disagree on one detail: NPR puts the three-way session at an hour and a half, the AP at roughly 70 minutes, so this story does not state a length. Both outlets report the joint declaration, though NPR describes its energy item as increased oil production and the AP as refining more fossil fuels."
},
{
  id:"kushner-ukraine-guarantees", cats:["world","politics"], lead:[], region:"europe",
  tags:["europe","world","diplomacy"],
  headline:"Kushner said Russia is \"comfortable\" with NATO-like security guarantees for Ukraine",
  dek:"He said it in Berlin, hours after Ukraine struck the Kerch Bridge for the third time in four days.",
  body:"The U.S. envoy spoke as the war nears its five-year mark. Another envoy, Steve Witkoff, said Trump had raised Ukraine and a peaceful end to the war during the trilateral talks in Shenzhen earlier that day, and Trump called into the Berlin meeting afterward. Kushner and Witkoff met Ukrainian President Volodymyr Zelenskyy there alongside more than 40 European leaders who back Ukraine's war effort and fear being sidelined by Trump's direct dealings with Putin. The overnight Ukrainian strike halted rail traffic across the Kerch Bridge, which links Russia to Russian-held Crimea, after earlier strikes closed its road section; Russian state news agency RIA Novosti said trains were running again by the afternoon. The attacks seemed timed to embarrass Putin while he was in China and to show that Kyiv still has cards to play. \"We will respond to these attacks, and I want everyone to be clear about that,\" Putin told reporters in Shenzhen. He called the bridge a civilian asset, said he had ordered it closed to military hardware and ammunition, and said the road side was \"seriously damaged\" but would be rebuilt.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/kushner-says-russia-is-comfortable-with-nato-like-security-guarantees-for-ukraine-to-end-war-after-trump-talks-with-putin", note:"Nov. 19, from Berlin: Kushner's and Witkoff's remarks, the Berlin meeting and Putin's response to the bridge strike."}
  ],
  verdict:"One outlet (an AP report). What Russia will accept is Kushner's characterization, not Russia's own statement, and no Russian official is quoted agreeing to it. The reading of Ukraine's timing is the AP's."
},
{
  id:"myanmar-genocide-ruling", cats:["top","world"], lead:[], region:"asia",
  tags:["asia","courts","world"],
  headline:"The U.N.'s highest court found Myanmar responsible for genocide against the Rohingya",
  dek:"The first time the court has ever ruled that a state committed genocide. It has no way to enforce the judgment.",
  body:"The International Court of Justice ruled on Thursday, in a 9-6 decision, that Myanmar's 2017 military operation in northern Rakhine state was genocide, and ordered the country to let those who fled return home. Court President Yuji Iwasawa said Myanmar's security forces \"killed thousands of Rohingya civilians, perpetrated widespread acts of sexual violence, as well as acts of extreme violence against children, and attacked fleeing Rohingya as they sought to flee in large numbers.\" The 15-judge panel, which included Navi Pillay, rejected Myanmar's defense that the campaign was a legitimate operation against insurgents. The court's rulings are final and legally binding, but it has no enforcement power beyond reporting noncompliance to the U.N. Security Council, so how much of the judgment can be carried out is unclear. The decision lands while the same court handles genocide allegations tied to the Gaza conflict and the war in Ukraine. Rohingya who had travelled thousands of miles to hear the reading hugged and cried. \"It really validates the kind of experience that Rohingya have,\" said the activist Yasmin Ullah.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/uns-highest-court-finds-myanmar-responsible-for-genocide-in-historic-ruling", note:"Nov. 19, from The Hague: the 9-6 ruling, Iwasawa's findings, the enforcement limits and reaction from Rohingya at the court."}
  ],
  verdict:"One outlet (an AP report). The findings are the court's, and Myanmar's government is not quoted responding to the judgment."
},
{
  id:"senate-blocks-iran-resolution", cats:["politics","world"], lead:["politics"], nat:true,
  tags:["congress","mideast","military"],
  headline:"Senate Republicans blocked a Democratic effort to end the war in Iran, 48-51",
  dek:"It was the chamber's first vote on the war since the midterms, which Democrats fought partly on it.",
  body:"The Republican-led House had passed the same measure in September. The effort is largely symbolic, and Democrats have forced votes on the war in both chambers repeatedly this year. \"The American public is tired of it,\" said Sen. Tim Kaine of Virginia, who has led the war powers push. \"The American public is also tired of escalating gasoline prices and diesel prices, and other things that have gone up and punished Americans since the war.\" Republicans, while acknowledging that high gas prices have hurt them politically, called the votes a distraction; Sen. Tim Sheehy of Montana said the United States should \"finish the job, protect this nation and protect our allies.\" Three Republicans — Susan Collins of Maine, Lisa Murkowski of Alaska and Rand Paul of Kentucky — voted for the resolution, Collins having lost her own reelection this month. Democratic Sen. John Fetterman of Pennsylvania voted with Republicans to block it, as did Thom Tillis of North Carolina, who had sided with Democrats before. About 6 in 10 voters told the AP Voter Poll, a survey of more than 100,000 people, that the U.S. made the \"wrong decision\" in taking military action against Iran.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/watch-live-senate-meets-for-legislative-business-as-trump-returns-from-putin-xi-talks-in-china", note:"Nov. 19: the 48-51 vote, Kaine's and Sheehy's remarks, the senators who crossed party lines and the AP Voter Poll figure."}
  ],
  verdict:"One outlet (an AP report). The poll figure is the AP's own survey, so the outlet is both reporting and the source of the number."
},
{
  id:"anthropic-first-day", cats:["top","business","tech"], lead:["business","tech"], nat:true,
  tags:["markets","ai","tech"],
  headline:"Anthropic's shares jumped on their first day, closing 17% above the offering price",
  dek:"They opened 34% up, then eased to $97.17. The company's total haul has no precedent.",
  body:"The stock began trading on the Nasdaq under the ticker ANT at $111.50, well above the $83 offering price, and settled back over the day to close at $97.17. Anthropic sold 956 million shares, far more than planned, and its seven founders sold more than 23 million; the prospectus also planned about $26 billion of shares to be sold privately to companies including Google, Microsoft and Nvidia, which both outlets count toward a total of more than $107 billion. By either measure it is the largest offering on record, ahead of the $75 billion SpaceX raised when it listed in June. \"We've never seen a company that's able to grow this fast and be this dominant,\" one analyst told NPR. The AP reported the company's value passed $2 trillion at one point during the day. Chief executive Dario Amodei used the occasion to answer worries about the technology: \"If we can show it's possible to make the right choices on safety and still build an incredibly successful company, others in our industry will be inspired to do the same.\" The debut had to get past jitters about an AI bubble, the prospect of a regulatory crackdown by a Democratic-led Congress next year, and the ouster of Nvidia's chief executive in an alleged Chinese spying scandal. The company is unprofitable under standard accounting rules, carries $6.2 billion in debt and has committed roughly $900 billion to computing power and infrastructure.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6042558", note:"Nov. 19: the $111.50 open, the 17% close at $97.17, the private placements and the $107 billion total."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/anthropic-set-to-begin-trading-as-a-1-5-trillion-company-in-the-biggest-ipo-on-record", note:"Nov. 19, from New York: the same closing price, the intraday $2 trillion figure and Amodei's remarks."}
  ],
  verdict:"Two independent outlets, and they agree on the close at $97.17, on the record and on the $107 billion total once the private sale is counted. They give different share counts for the public offering, NPR 956 million and the AP 980 million, and the AP's own text says $82 a share in one place and $83 in another. NPR discloses that Anthropic is one of its financial supporters."
},
{
  id:"atc-antique-network", cats:["us","tech"], lead:["us"], nat:true,
  tags:["travel","transit","tech"],
  headline:"The FAA's own administrator called the network behind the ground stop \"archaic\"",
  dek:"The system that failed was considered state of the art in the 1980s.",
  body:"\"We have a patchwork, archaic federal telephone network,\" Bryan Bedford said on Thursday at an aviation summit in Washington, \"which is why we gotta get off of it as fast as humanly possible, while maintaining safety.\" The FAA still does not know exactly what caused the telecommunications failure behind last Friday's ground stop, only the second since 9/11, though the agency says it began with work to install a router at a remote facility in Arkansas, part of an effort to replace outdated copper wiring with fiber. Among those stranded was Rossana D'Antonio, who was about to board a flight home to Los Angeles from JFK when the order came. Her flight was canceled with thousands of others and she got a seat the next morning, after a night in the airport because the hotels had filled: \"By then, of course, the hotels were all booked.\" D'Antonio is also the president-elect of the American Society of Civil Engineers, and her reaction was professional as well as personal. \"The very first thing I thought of was, 'We told you so,'\" she told NPR. \"We are reliant on a system that was considered to be state of the art back in the 1980s. This is common knowledge. We've known about it, and we simply haven't acted swiftly enough.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6045773", note:"Nov. 19: Bedford's remarks at the aviation summit, D'Antonio's account of being stranded and her assessment of the system's age."}
  ],
  verdict:"One outlet. The exact cause is still unknown, though the FAA points to router installation work in Arkansas as where it started, so this was a failure during an upgrade rather than simple decay. The judgment that the system is too old is Bedford's and an engineer's, not a finding from the investigation."
},
{
  id:"trump-arch-extended", cats:["politics","us"], lead:[], nat:true,
  tags:["courts","us-politics"],
  headline:"A judge extended the block on Trump's D.C. arch by 14 days",
  dek:"Construction of the 250-foot structure is on hold until Dec. 3, or until she rules on a longer injunction.",
  body:"Judge Tanya Chutkan extended her temporary restraining order on Wednesday, the day before it was due to expire. Her five-page order bars the administration from \"initiating, making, or otherwise effectuating any construction, excavation, demolition, land-disturbance, utility-installation, or roadway-closure activity\" at Memorial Circle. She first stepped in on the night of Nov. 5, hours after the National Capital Planning Commission gave the arch final approval in an 8-4 vote, over dozens of opposing witnesses, and the administration said work could begin imminently. The extension buys time to consider the plaintiffs' request for a preliminary injunction that would hold construction while their lawsuit proceeds. \"The judge's order recognizes that the conditions that called for emergency relief two weeks ago remain unchanged,\" said Nick Sansone of Public Citizen, the lawyer for the original plaintiffs. The case has grown more tangled as separate groups have filed their own suits against the project.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6047151", note:"Nov. 19: the extension to Dec. 3, the text of Chutkan's order and Sansone's statement."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/judge-issues-14-day-extension-of-order-blocking-trumps-triumphal-arch-construction", note:"Nov. 19: the 14-day extension, the 8-4 commission vote and the multiplying lawsuits."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an Associated Press report, agreeing on the order, the date it runs to and the history. Nothing is settled: this is a pause, not a ruling on the arch."
},
{
  id:"begich-wins-alaska-house", cats:["politics"], lead:[],
  tags:["elections","us-politics"],
  headline:"Nick Begich held Alaska's House seat, a day after Democrats took the state's Senate seat",
  dek:"One of the last House races called nationally, decided by ranked-choice tabulation.",
  body:"The Republican won reelection on Wednesday through Alaska's ranked vote count, a rare bright spot in a year that gutted his party's House ranks, and it came a day after Mary Peltola flipped one of the state's Senate seats by beating Dan Sullivan. Begich had Trump's endorsement and ran as an effective legislator in step with the president's push to expand oil, gas and other resource development in Alaska. \"This process requires engagement, and the perspectives brought forward during the campaign added value for Alaskans as they made important decisions about their vote in this race,\" he said in a statement. His main challenger was Bill Hill, an independent commercial fisherman and retired teacher endorsed by the state Democratic Party, who campaigned on affordability, limiting big money in elections and pushing back against the billionaire class. Hill said he called Begich to congratulate him. Once the ranked-choice count was complete, Begich finished with nearly 51.4% to Hill's nearly 48.7%.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/republican-rep-nick-begich-wins-reelection-for-alaska-house-seat", note:"Nov. 19, from Juneau: the ranked-choice result, Begich's statement, his platform and Hill's concession."}
  ],
  verdict:"One outlet (an AP report). Yesterday's edition noted that this seat had not been called; this is the call, made once the ranked-choice tabulation finished. The AP gives much of its story to a third candidate and a dispute over campaign text messages, which this summary leaves out."
},
{
  id:"measles-booster", cats:["health"], lead:["health"], nat:true,
  tags:["public-health","health"],
  headline:"The U.S. lost its measles-free status, and most adults still do not need a booster",
  dek:"Mexico and Bolivia lost theirs the same week. Canada lost its designation last year.",
  body:"\"Most people are protected without getting a booster shot\" because they were vaccinated or had measles as children, said Dr. Richard Martinello of Yale School of Medicine. Two doses of the MMR vaccine are the best protection against one of the most contagious viruses in the world, and the vaccine usually lasts for life, as does having had the disease. Americans born before 1957 are treated as having \"presumptive evidence\" of immunity, because nearly everyone then caught measles in childhood. The recommendation now is that adults have at least one documented MMR dose, with two for certain high-risk groups who lack other evidence of immunity. \"People who have had no shots should go get vaccinated, if they weren't born before 1957,\" said Dr. Joshua Sharfstein of the Johns Hopkins Bloomberg School of Public Health. \"If they have had only one shot, they may want to consider whether they're in a risk group for a second shot.\" Doctors also point to health care workers born before 1957 without proof of immunity, who are likelier to meet an infected patient and could pass the virus to vulnerable ones, and to adults vaccinated between 1963 and 1967, when some children were given an inactivated vaccine made from a killed version of the virus. The U.S., Mexico and Bolivia all lost their elimination status this week after outbreaks undid decades of progress.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/health/do-you-need-a-measles-booster-shot-now-that-the-u-s-has-lost-its-elimination-status", note:"Nov. 19: the loss of elimination status, Martinello's advice and the two groups who may want a booster."}
  ],
  verdict:"One outlet (an AP report), drawing on two doctors and on standing practice rather than on any announced change to the vaccination schedule. It is general guidance with several exceptions, so anyone unsure of their own vaccination history should ask a clinician rather than rely on a briefing."
},
{
  id:"thanksgiving-costs", cats:["business"], lead:[], nat:true,
  tags:["economy","food","energy"],
  headline:"Thanksgiving dinner costs 6% more this year, the first rise since 2022",
  dek:"$58.63 for ten people. Turkey is dearer, though an analyst says diesel is not the reason this year.",
  body:"The American Farm Bureau Federation, which has tracked the cost of the meal for 40 years using hundreds of volunteer shoppers in all 50 states and Puerto Rico, released the survey on Wednesday. The price peaked at $64.05 in 2022 and has fallen until now. High diesel prices have made it dearer for farmers to process and move staples like milk, dinner rolls, potatoes and cranberries; diesel has climbed since the Iran war began and hit a U.S. record average of $6.53 a gallon in September, according to AAA, and averaged $5.96 on Wednesday, up 58% from a year earlier. The 16-pound turkey in the survey averaged $23.68, up from $21.50. Bird flu has been thinning U.S. turkey flocks since 2022, though cases have been waning and production rose substantially this year, said Mark Jordan of Leap Market Analytics. Demand has risen too, as more Americans look for lean protein. Jordan said diesel costs likely did not affect this year's turkey prices, because the decisions behind this Thanksgiving's birds were made before diesel spiraled, though they could affect next year's.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/americans-will-pay-more-for-thanksgiving-dinners-this-year-says-farm-bureau-survey", note:"Nov. 19: the $58.63 figure and 6% rise, the diesel and turkey prices and Jordan's comment on supply."}
  ],
  verdict:"One outlet (an AP report) relaying a survey the Farm Bureau carries out with volunteer shoppers. The link to the Iran war runs through diesel, and is the Farm Bureau's explanation for the cost of moving staples rather than for the turkey price, which an analyst in the same story puts down to demand."
},
{
  id:"cma-awards-langley", cats:["culture"], lead:["culture"],
  tags:["music"],
  headline:"Ella Langley swept the CMA Awards and was named entertainer of the year",
  dek:"She won four awards, beating the show's own host for the top prize.",
  body:"The Alabama-born singer won entertainer of the year at Wednesday's 60th annual Country Music Association Awards, broadcast live from Nashville's Bridgestone Arena, over last year's winner and this year's host Lainey Wilson, as well as Cody Johnson, Luke Combs and Chris Stapleton. \"At this point, I'm sick of me,\" she joked at the start of her acceptance speech, after a night spent largely on stage. \"I could quit tomorrow and have the best career of my life.\" Wilson came out with a bedazzled broom: \"I told you, you was going to sweep, girl!\" Langley accepted the first award of the evening, single of the year, for \"Choosin' Texas,\" beating a field that included Taylor Swift's \"I Knew It, I Knew You,\" written for \"Toy Story 5.\" The same song later won song of the year — \"This song is the gift that keeps on giving,\" she said — and she also won female vocalist and album of the year, the latter for \"Dandelion\" — \"My lip is already quivering,\" she said. \"I'm at a loss for words.\" She performed \"Loving Life Again\" with a string quartet.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/arts/ella-langley-sweeps-the-2026-cma-awards-and-wins-entertainer-of-the-year", note:"Nov. 19: the awards Langley won, the categories she beat and the quotes from her and Wilson."}
  ],
  verdict:"One outlet, reporting an awards show whose results are not in dispute."
},
{
  id:"illinois-gambling-report", cats:["health","politics"], lead:[], locs:["chicago","il"],
  tags:["state-politics","health","local-gov"],
  headline:"Illinois's response to gambling addiction is \"fragmented,\" says a report written for the governor",
  dek:"It was written by a summer fellow, and the governor's office says its proposals are not policy it intends to pursue.",
  body:"The state's gambling tax revenue depends in large part on people addicted to betting, and the internal report, prepared at the request of Gov. JB Pritzker's office and presented to him in August, found the state's treatment response wanting. It arrives as betting apps and prediction markets offer action around the clock, and as gambling is likely to expand sharply in Chicago: the report said the arrival of slot machines in bars and restaurants would \"extend the least-protected (gambling) vertical into the state's densest market,\" and urged using the time before the machines go live to put safeguards in place, because they can be so addictive. Illinois last estimated in 2021 that 1.1 million people were compulsive gamblers or at risk of becoming one, and the report says that number is \"likely higher\" now — a group studies have found more prone to depression and suicide. It also called for closing gaps in the state's voluntary self-exclusion program, directing more gambling revenue to treatment, and creating a gambling research center at one of the state's public universities. Illinoisans lost more than $7.7 billion last year at casinos, sportsbooks, slot machines and the lottery, and the state took in more than $2.6 billion from those sources, roughly 5% of its budget, while spending less than 0.1% of it on treating gambling addiction. The report was written by a Harvard master's student, Dhruv Kapadia, during a Dukakis Summer Fellowship with the governor's office, and reviewed by Pritzker's staff. The office said Pritzker \"regularly receives briefings on a wide range of issues affecting Illinoisans, including problem gambling,\" and a spokesperson said the proposals should not be taken as formal policies it intends to pursue.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago (Illinois Answers Project / Capitol News Illinois)", url:"https://blockclubchicago.org/2026/11/19/illinois-offers-fragmented-response-to-gambling-addiction-internal-state-report-says/", note:"Nov. 19, from Chicago: the report's findings and recommendations, the 2021 estimate and the coming expansion into bars and restaurants."}
  ],
  verdict:"One piece of reporting, a collaboration between the Illinois Answers Project and Capitol News Illinois that Block Club published, so the three names are not three sources. It is also not quite a state finding: the report was written by a summer fellow and reviewed by the governor's staff, and the governor's office says its proposals are not policy it intends to pursue."
},
{
  id:"north-side-shootings", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety"],
  headline:"Two people were killed in three North Side shootings police say are connected",
  dek:"Three hours, late Wednesday into Thursday, in Rogers Park and near Belmont Harbor.",
  body:"Chicago police confirmed to Block Club that the incidents are linked but gave no further detail. Officers were called to the 1400 block of West Chase Avenue around 11:15 p.m., where a 24-year-old woman was found unresponsive and was pronounced dead at the scene; the Cook County Medical Examiner's Office identified her as Bintou Salami and ruled her death a homicide. Nearly two hours later and less than a mile south, a witness found a 25-year-old man unresponsive in the stairwell of the CTA Red Line Morse stop at 1358 W. Morse Ave. and alerted a CTA employee, who called 911. He was pronounced dead at the scene and a firearm was found near him; police classified that case as a death investigation, and Ald. Maria Hadden (49th) said on Thursday it was a \"suspected suicide.\" His name has not been released. The third shooting, earlier in the evening, left a man critically wounded on the bike trail near Belmont Harbor.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/19/north-side-shootings-leave-man-dead-at-morse-cta-station-woman-killed-in-rogers-park-man-wounded-near-lakefront/", note:"Nov. 19, from Rogers Park: the three shootings, the police statement that they are connected and Ald. Hadden's characterization of the Morse station death."}
  ],
  verdict:"One outlet, and an unfinished story. Police say the three are connected without saying how, which sits awkwardly with an alderperson calling one a suspected suicide, and one victim has not been named. Expect this account to change."
},
{
  id:"illini-women-ball-state", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"No. 21 Illinois women went to 4-0 with a 91-51 win at Ball State",
  dek:"A third straight game over 90 points, and five players in double figures again.",
  body:"What looked like the Illini's first real test of the season was not one: Illinois beat Ball State, now 1-3, by 40. It is the third 4-0 start of head coach Shauna Green's tenure. \"I was really happy with the consistency at which we guarded and how just everyone contributed,\" Green said in a postgame radio interview. \"We have so many people that can start; it's the next woman up.\" The start was ragged — Illinois shot 1-for-7 over roughly the first three minutes while Ball State opened 6-for-9 — until the Illini ran off 11 straight points late in the first quarter by forcing turnovers and getting to the basket. Junior forward Berry Wallace and senior guard Maddie Webber combined for 15 points on 6-for-7 shooting in that quarter. \"I think Maddie came in and really set the tone with crashing the boards, just bringing that type of energy and fire that we needed,\" senior guard Jasmine Brown-Hagger said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/basketball-womens-sports/2026/11/19/no-21-illinois-moves-to-4-0-with-big-win-over-ball-state/", note:"Nov. 19: the 91-51 score, the records, Green's and Brown-Hagger's remarks and the first-quarter run."}
  ],
  verdict:"One outlet, the student paper that covered the game, and the quotes come from a postgame radio interview rather than its own reporters."
},
{
  id:"art-coop-robbery", cats:["business"], lead:[], locs:["champaign"],
  tags:["smallbiz","personal-finance"],
  headline:"An Urbana art supply shop lost $10,000 from its bank account before the holidays",
  dek:"The bank has ten days to investigate; Art Coop says the theft cleared it out of money.",
  body:"Owners Hilary Pope and Anna Peters logged in on Sunday and found an unknown transaction of close to $10,000, Pope said, and the bank opened an investigation. Pope said the bank has 10 days to look into the stolen funds and will reimburse Art Coop itself if the investigation runs longer, while continuing to search for the money. There are no updates so far. The shop, in Urbana's Lincoln Square Mall, sells art, architectural and photo supplies, and posted on Facebook on Monday asking for community support with holiday shopping. \"For small businesses, the holiday season carries us through the whole year, so it feels like a big hit to have to wait,\" Pope said. \"How long do we wait, and will orders arrive in time for holiday?\" With payroll, taxes and vendor bills due, the shop is short of stock because it cannot pay vendors. \"We know all the small businesses in town have been feeling the pinch this year,\" Pope said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/local-bussiness/2026/11/19/art-coop-bank-account-robbery/", note:"Nov. 19: the missing $10,000, the bank's 10-day investigation and Pope's account of the effect on the shop."}
  ],
  verdict:"One outlet, and everything about the theft comes from one of the owners. The bank is not quoted, and how the money was taken is not known."
}
]
};

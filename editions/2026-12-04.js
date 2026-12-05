/* The Thread, edition of Friday, Dec 4, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-04",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "A U.S. F-16 went down over the Strait of Hormuz, a day after Syria's navy chief was killed at a Saudi base, deepening fears that the Iran war is spreading. A judge let the Kennedy Center close for two years of renovations, another paused Washington's ban on transgender girls in girls' sports on its first day, and Nvidia said it can't file its quarterly report on time while it investigates Jensen Huang.",
stories: [
{
  id:"iran-war-widens", cats:["top","world"], lead:["top","world"], region:"mideast",
  tags:["mideast","military","energy"],
  headline:"A U.S. F-16 went down over the Strait of Hormuz as fears grow that the Iran war is spreading",
  dek:"The pilot was rescued with a drone boat's help. A day earlier Syria's navy commander was killed at a Saudi base.",
  body:"An F-16 crashed over the Strait of Hormuz on Friday and the pilot ejected near the coast of Oman and was rescued with the help of a drone boat, a U.S. official told the AP; U.S. Central Command said the cause is under investigation and the pilot is in good condition. Trump said it was unclear whether the jet was shot down or had a mechanical problem: \"maybe it was hit — you shoot enough, every once in a while you hit something.\" Asked what comes next with Iran, he said, \"We can finish them off whenever we want,\" but \"we're trying to be nice.\" The AP reports that the administration this week discouraged Israel from attacking Iran, and that officials from Qatar and the UAE met Vice President JD Vance on Thursday to try to revive talks. A day earlier, NPR reported, Syria's navy commander and three Syrian officers were killed at a Saudi naval base in what both governments called an accident during a joint training exercise, and the Iran-backed Houthis claimed an attack on a Saudi military camp that killed a number of officers; it is not clear whether it was the same camp. Iranian strikes on tankers crossing the strait have risen sharply, pushing up fuel and fertilizer prices, which NPR says is Iran's way of pressing the U.S. toward a ceasefire. The war, which the U.S. and Israel started in late February, is now more than nine months old.",
  fc:"warn", fcLabel:"Each event from one outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/f-16-goes-down-over-strait-of-hormuz-and-drone-boat-helps-rescue-pilot-u-s-says", note:"Dec. 4, 7:01 p.m. ET, updated Dec. 5: the AP on the crash, the rescue and Trump's remarks in Simi Valley."},
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6063947/fears-grow-that-iran-war-is-expanding-after-syrian-officers-killed-in-saudi-arabia", note:"Dec. 4, 4:41 a.m. ET: Hadeel Al-Shalchi on the deaths at the Saudi base and the Houthi attacks."}
  ],
  verdict:"NPR and the AP report different events, and each event here rests on one of them: the F-16 crash on the AP, citing an anonymous U.S. official, Central Command and Trump, and the Saudi base deaths on NPR. Whether the jet was shot down is not known, and the Syrian and Saudi account of an accident has not been independently checked."
},
{
  id:"kennedy-center-closure", cats:["culture","politics"], lead:["culture"], nat:true,
  tags:["theater","music","courts"],
  headline:"A judge let the Kennedy Center close its main building for two years of renovations",
  dek:"He wrote that its finances worsened after Trump remade the board. The Honors move to an arena on Monday.",
  body:"U.S. District Judge Christopher Cooper on Friday partly lifted the order he issued in May blocking the closure, after the board took new votes on what he called \"a substantially new plan, based on predominantly new information.\" He wrote that the building already needed work, that new defects had appeared in the past year, that performances had largely stopped and that the center is in poor financial condition; in September staff told the board it was near bankruptcy. \"Record evidence suggests Center finances deteriorated after President Trump reconstituted the Board and it added his name to the institution, alienating performers, patrons, and donors alike,\" he wrote, but said it no longer matters who is to blame: \"The Center needs to stanch the bleeding,\" and a full closure would do that better than a partial one. He also wrote that government lawyers had urged him to ignore Trump's public statements \"as if he were a splenetic uncle at Thanksgiving dinner.\" Since February 2025 the board has been mostly Trump loyalists, who made him chairman; the main theaters have been closed to the public since September. The ruling is part of a lawsuit by Rep. Joyce Beatty, an Ohio Democrat, over adding Trump's name. The Kennedy Center Honors, with Paul Anka, Barbara Mandrell and David Mamet, go ahead Monday at Capital One Arena.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6065248/kennedy-center-closure-renovations", note:"Dec. 4, 3:55 p.m. ET: Anastasia Tsioulcas's own report on the ruling and the center's decline."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/federal-judge-allows-kennedy-center-to-close-for-2-year-renovation-in-win-for-trump-controlled-board", note:"Dec. 4, 1:25 p.m. ET, updated Dec. 5: the AP's report, with more of the opinion and the Honors plans."}
  ],
  verdict:"Two independent outlets, NPR and the AP, agree on the ruling and quote the same opinion. The finding about why the finances worsened is the judge's reading of the record."
},
{
  id:"washington-sports-ban-paused", cats:["education","us","politics"], lead:["education"], nat:true,
  tags:["courts","education","state-politics"],
  headline:"A judge paused Washington's voter-approved ban on transgender girls in girls' school sports",
  dek:"It had only briefly been in effect. A key issue is its rule that every girl athlete get a provider's sex verification.",
  body:"King County Superior Court Judge Maureen McKee blocked Initiative 638 on Thursday, the day it took effect, saying that the lawsuit raises important concerns under the state constitution's privacy and equal rights protections and that the verification process appears cumbersome, physically invasive and costly. Voters approved the measure in November with 56% of the vote. Unlike bans in other states, it requires every athlete in girls' sports to have a healthcare provider verify her sex based on reproductive anatomy, genetic makeup or natural testosterone levels; families had scrambled to get forms filled out, and some clinics refused without more legal guidance. Barbara Tyson, defending the law for the state, said \"there's no harm in asking girls to fill out additional paperwork\" and that a birth certificate can suffice, while ACLU attorney Adrien Leavitt called it a \"destructive, misleading, poorly written law\" that has already caused chaos. Hundreds of Seattle students walked out of class to rally against it, while others gathered to support it. The order keeps the status quo, in which transgender students can play on teams matching their gender identity, and supporters of the ban promise a quick appeal. The U.S. Supreme Court ruled this year that such bans are constitutional, and 27 state legislatures have passed them.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR (KUOW)", url:"https://www.npr.org/2026/12/04/nx-s1-6064084/judge-halts-washington-law-banning-transgender-girls-from-girls-school-sports", note:"Dec. 4, 4:42 a.m. ET: Amy Radil of member station KUOW in court in Seattle."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/washington-judge-halts-new-ban-on-transgender-girls-from-girls-school-sports", note:"Dec. 3, 7:27 p.m. ET, from Seattle: the AP's report, with the national context."}
  ],
  verdict:"Two independent outlets, KUOW for NPR and the AP, agree on the ruling, the vote and the verification rule. The two sides' arguments are their own; the judge has not ruled on the merits."
},
{
  id:"nvidia-sec-filing", cats:["tech","business"], lead:[], nat:true,
  tags:["ai","tech","investing"],
  headline:"Nvidia missed its deadline to file its quarterly report while it investigates Jensen Huang",
  dek:"It found \"material weaknesses\" in its financial controls and is also looking into his relationships with employees.",
  body:"In a filing with the Securities and Exchange Commission on Friday, a day after Huang's Senate hearing, Nvidia said it was delaying its quarterly report because the conduct of Huang and a former executive showed material weaknesses in its internal controls over financial reporting: senior management \"failed to set an appropriate tone at the top\" and did not report their relationships as company policy requires. The board has hired outside counsel to investigate whether Huang's affair with Alice Huang, a businesswoman suspected of links to Chinese intelligence, broke U.S. law or company policy; whether he violated policies on relationships with several Nvidia employees; and the relationship between former executive vice president Ajay K. Puri and a former sales leader at Super Micro Computer. Nvidia said it is re-evaluating its disclosures in light of the hearings and reviewing some shipments of high-end chips in Taiwan for compliance with U.S. rules. Separately, Energy Secretary Chris Wright confirmed that Huang had held a security clearance through his department, revoked when he resigned, and said there are \"no plans\" to restore it.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/nvidia-misses-sec-deadline-for-quarterly-report-as-it-investigates-ceo-jensen-huangs-affairs", note:"Dec. 4, 6:51 p.m. ET, updated Dec. 5: the AP's report on the SEC filing and Wright's remarks."}
  ],
  verdict:"One Associated Press report, working from Nvidia's own public filing and an on-air interview with the energy secretary. The investigations into whether laws or policies were broken are still open, though Nvidia's filing already concedes its controls were not effective."
},
{
  id:"usaid-fbi-interviews", cats:["politics","world"], lead:["politics"], nat:true,
  tags:["us-politics","diplomacy"],
  headline:"FBI agents questioned former USAID officials named in files the administration posted online",
  dek:"The documents, mostly about countering disinformation abroad, went up on the dismantled agency's revived website.",
  body:"FBI agents showed up unannounced this week at the homes of at least four former USAID officials in California, Massachusetts and the Washington area, NPR reported Friday, citing four people familiar with the matter. Their names appear in nearly 250 unredacted internal documents posted last week on usaid.gov, the website of the foreign aid agency the Trump administration shut down in 2025; a second batch of more than 200 went up Thursday. Most relate to the agency's work against misinformation abroad and its contact with social media platforms. The agents asked printed questions about that work and told one former official they were \"investigating the contents of the USAID files\" but that the official was not a subject; the FBI declined to comment. In a video Tuesday, Trump said the agency \"was being weaponized to push woke ideologies, online censorships\" and claimed without evidence that it wasted billions, including on censoring political opponents. Former staff say the documents show people following the law and doing their jobs; disinformation researcher Adam Fivenson, whose name is in a 2021 email chain, called his part innocuous. NPR says the release is meant to fend off Democratic efforts to revive foreign aid.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/04/g-s1-157072/fbi-usaid-website-trump-weaponization", note:"Dec. 4, 12:42 p.m. ET: Ryan Lucas and Durrie Bouscaren's exclusive on the FBI visits."},
    {name:"NPR", url:"https://www.npr.org/2026/12/03/nx-s1-6058308/the-usaid-website-went-dark-in-2025-now-its-back-with-a-curious-document-dump", note:"Dec. 3, 4:44 p.m. ET: Durrie Bouscaren on the document release and former staff's reaction."}
  ],
  verdict:"Both pieces are NPR's, and the FBI visits are an NPR exclusive based on anonymous sources, so this rests on one outlet. The purpose of the FBI's questions is unclear, and the bureau declined to comment."
},
{
  id:"congress-turnover", cats:["politics"], lead:[], nat:true,
  tags:["congress","elections"],
  headline:"Nearly one in four members of Congress won't be back in January, the most in at least a decade",
  dek:"The last incumbent to fall was Minnesota Rep. Brad Finstad, who lost Thursday night.",
  body:"An Associated Press analysis counts 110 House members and 19 senators who will not return to their seats when the new Congress convenes, the highest share since at least 2013, after Democrats' sweeping midterm wins and a record number of open seats. The final incumbent defeat came Thursday night, when Democrat Jake Johnson unseated Republican Rep. Brad Finstad in Minnesota's 1st District in an upset. Thirty-seven House Republicans lost their seats in the general election and no Democratic incumbent lost to a Republican; in the primaries, seven Democratic House members lost, nearly all to younger challengers, and four Republicans did. Thirty House members ran for other offices; only 11 survived their primaries and seven have won, with Rep. Cleo Fields' Louisiana state Senate race still to be decided Dec. 12. In the Senate, eight members lost, all Republicans: John Cornyn and Bill Cassidy fell in primaries to Trump-backed challengers, and six lost in November as Democrats flipped their seats. Eleven senators did not run again, among them Tommy Tuberville, who won the Alabama governorship.",
  fc:"warn", fcLabel:"One wire analysis",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/110-house-members-and-19-senators-will-not-return-to-their-seats-in-congress-next-term", note:"Dec. 4, 7:19 p.m. ET: the AP's turnover analysis, going back to 2013."}
  ],
  verdict:"One Associated Press analysis of election results. The comparison only reaches back to 2013, so \"the most\" applies to that period."
},
{
  id:"army-report-kuwait", cats:["world","us"], lead:[], region:"mideast", nat:true,
  tags:["military","mideast"],
  headline:"An internal Army report suggests a base in Kuwait wasn't ready when an Iranian drone killed six Americans",
  dek:"Soldiers say they had been given the all clear about 15 minutes earlier. The summary says every effort was made.",
  body:"NPR's Quil Lawrence has seen the unclassified but unpublished 395-page report on the March 1 drone strike at Port Shuaiba, Kuwait, the day after the U.S. and Israel attacked Iran. Its executive summary concludes that \"every effort was made\" to prevent deaths and injuries and praises soldiers' valor. But testimony 80 or 90 pages in, from soldiers on the scene, says the drone hit without warning after they had been cleared to leave their bunkers; one describes the blast lifting sinks into the air as he shaved. The base's 15-foot concrete barriers protect against mortars and unguided rockets but not a drone diving onto a roof, and testimony says ambulances did not seem ready and locally contracted EMTs would not take the wounded to the hospital. There are no press embeds in this war and the Pentagon has not held a detailed briefing since May, which makes such eyewitness accounts rare.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6064017/internal-army-report-raises-questions-about-u-s-preparedness-at-iran-wars-start", note:"Dec. 4, 4:42 a.m. ET: Quil Lawrence on Morning Edition, describing the report he obtained."}
  ],
  verdict:"A single NPR report on a document NPR has seen but which has not been published. The heavily redacted report is the Army's own; its conclusions and the soldiers' accounts differ, as described."
},
{
  id:"fema-new-mexico-denied", cats:["climate","us"], lead:["climate"], nat:true,
  tags:["weather","climate"],
  headline:"FEMA turned down New Mexico's request for help after flash floods that could cost $300 million",
  dek:"Six inches of rain in days, nearly a year's worth, swamped the Four Corners. The governor called the denial outrageous.",
  body:"Storms in late October and early November, fueled by a super El Niño, ended the Four Corners' worst drought in centuries in a matter of days. In San Juan County, New Mexico, 200 to 300 people were rescued and more than 800 homes flooded; on Oct. 24 the San Juan River rose a record 13 feet, and nine days later it flooded again, covering Navajo farmer Zachariah Ben's heirloom corn field in water contaminated by sewage from swamped treatment plants. FEMA this week approved aid for a smaller September flood estimated at $6 million but denied a major disaster declaration for these floods, whose cost could reach $300 million, and did not comment to NPR. FEMA told the state the damage did not meet its threshold; \"It's mind-boggling,\" said Ali Rye, the state's emergency management director. Gov. Michelle Lujan Grisham said in a press release that it was \"outrageous\" the administration \"would callously slam the door on Americans in dire need after a natural disaster,\" while it spends freely on gold statues and self-promotion TV ads. The drought may have kept it from being worse: Navajo Lake was at a historic low and absorbed much of the water, and it is now full.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6047507/fema-denies-new-mexicos-request-for-recovery-help-after-historic-flash-floods", note:"Dec. 4, 4:42 a.m. ET: John Burnett reporting from Farmington, N.M."}
  ],
  verdict:"A single NPR report from the region. The $300 million figure is an estimate of possible costs, and FEMA told the state the damage didn't meet its threshold but gave NPR no comment."
},
{
  id:"gonzalez-returns", cats:["world"], lead:[], region:"americas",
  tags:["americas","elections"],
  headline:"Edmundo González, widely seen as the winner of Venezuela's 2024 election, returned from exile",
  dek:"He left for Spain to avoid arrest more than two years ago. Some supporters at the airport shouted \"President!\"",
  body:"González, a retired ambassador who had never run for office before facing Nicolás Maduro in July 2024, arrived Thursday at the airport outside Caracas on a flight from Spain and was greeted by one of his daughters, opposition leader María Corina Machado and hundreds of supporters; most of the airport's facilities are still closed from back-to-back earthquakes in June. The opposition published ample credible evidence that he won by a landslide, and countries including the U.S. recognized him as the winner, but electoral authorities declared Maduro the victor, issued a warrant for González's arrest and later offered a $100,000 reward for information on where he was. Maduro began a third term in January 2025; a year later U.S. forces captured him in Caracas and took him to New York to face drug charges, but the Trump administration chose to work with his ally Delcy Rodríguez rather than Machado. \"I am the custodian of a mandate that belongs to the Venezuelan people,\" González said in a video before leaving. He did not speak to reporters.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/04/nx-s1-6064742/edmundo-gonzalez-venezuela-return", note:"Dec. 4, 1:32 a.m. ET, from Caracas: the AP's report on his arrival."}
  ],
  verdict:"One Associated Press report. That he won the 2024 election is the view of the opposition's published tallies and of many governments; Venezuela's electoral authorities declared otherwise."
},
{
  id:"nobel-chair-ousted", cats:["world"], lead:[], region:"europe",
  tags:["europe","diplomacy"],
  headline:"Norway's Labour Party dropped the head of the Nobel Peace Prize committee, a first in the prize's history",
  dek:"It happened a week before this year's prize is awarded. Trump called it proof the committee is politically controlled.",
  body:"Labour lawmakers on Wednesday declined to nominate Jørgen Watne Frydnes, the committee's chair, for a second term and put forward theologian Sturla Stålsett instead; Frydnes's term ends Dec. 31, and Parliament, which appoints the committee and where Labour holds 53 of 169 seats, is expected to vote on the nominees before Christmas. Norwegian broadcaster NRK reported that a chair has always been renominated by his or her party until now, and that the committee had warned against a politicized appointment that might look like giving in to outside pressure. Labour praised Frydnes's work without explaining its decision. He has faced accusations, which he denies, of financial mismanagement when he led a Labour-linked nonprofit that rebuilt Utøya island after the 2011 attacks. Trump, who has long said the prize is political and has wanted it for himself, cheered on Thursday, calling it \"a massive embarrassment to the country of Norway.\" This year's prize goes to South African human rights lawyer Navi Pillay next week.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/04/nx-s1-6064747/head-nobel-peace-prize-ousted", note:"Dec. 4, 2:12 a.m. ET, from Oslo: the AP's report, citing NRK."}
  ],
  verdict:"One Associated Press report, which relies on NRK for the history and the committee's warning. Labour has not said why it dropped Frydnes."
},
{
  id:"cuba-leaflets", cats:["world"], lead:[], region:"americas",
  tags:["americas"],
  headline:"A small plane dropped leaflets over Havana demanding free elections and free speech",
  dek:"Cuba's president called it a counterrevolutionary provocation. The pilot, a Canadian, landed in the Florida Keys.",
  body:"Hundreds of flyers fell over the Cuban capital on Friday, along with small packages that held cellphones, clothes and tomato paste, as witnesses watched near the Capitol and police snatched leaflets from people's hands. \"No party owns Cuba. No leader owns Cuba. No ideology owns Cuba,\" the leaflet read, demanding freedom of expression, religion, journalism and assembly. President Miguel Díaz-Canel, who was at a pilgrimage in Santiago honoring Fidel Castro, called it \"a clear counterrevolutionary provocation\" and part of an escalating campaign of aggression. Florida's Monroe County Sheriff's Office later identified the pilot as Steven Edwin Mylrea, 37, carrying a Canadian passport, who landed in the Keys with his dog; U.S. federal agencies are investigating, and a U.S. official said the administration was aware of the reports. A Facebook page believed to be his called the flight \"Operation Meat Stick.\" The U.S.-based group Cuban Americans for Cuba also denounced the drop as a provocation.",
  fc:"warn", fcLabel:"One wire service, updated",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/small-plane-drops-leaflets-over-havana-calling-for-free-elections-in-cuba", note:"Dec. 4, 4:40 p.m. ET, updated 7:45 p.m.: the AP's later version, with the pilot identified."},
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/04/nx-s1-6065247/planes-drop-leaflets-cuba", note:"Dec. 4, 12:45 p.m. ET, updated 1:45 p.m.: the AP's first version, from Havana."}
  ],
  verdict:"Both pieces are Associated Press reporting at different hours. The earlier version said witnesses saw two planes and that no one knew who was behind it; the later one describes a single plane and names the pilot. This summary follows the later version."
},
{
  id:"chi-mcbride-dies", cats:["culture"], lead:[], locs:["chicago"], nat:true,
  tags:["tv","movies"],
  headline:"Chi McBride, the West Side actor of \"Boston Public\" and \"Hawaii Five-0,\" has died at 65",
  dek:"He took his nickname from his hometown and earned more than 80 film and TV credits.",
  body:"McBride, who died Dec. 2, was born Kenneth McBride and grew up on Chicago's West Side, the son of Caribbean immigrants. He broke through as the janitor Heavy Gene on NBC's \"The John Larroquette Show\" and made his biggest mark as principal Steven Harper on Fox's Emmy-winning \"Boston Public\" and as detective Lou Grover on CBS's \"Hawaii Five-0.\" In film he played the wisecracking driving instructor in \"Gone in 60 Seconds,\" the Chief in \"Undercover Brother\" and Lt. John Bergin opposite Will Smith in \"I, Robot.\" He liked to joke that his parents never quite understood acting; when he told his mother about his first time on \"The Tonight Show,\" he said, her answer was, \"Well, I guess they know what they're doing.\"",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6064883/chicago-actor-chi-mcbride-is-remembered-for-is-ubiquitous-career", note:"Dec. 4, 6:12 p.m. ET: an All Things Considered remembrance with clips of his work."}
  ],
  verdict:"A single NPR remembrance. It does not give a cause of death. Nothing contested."
},
{
  id:"red-line-shooting", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety","transit"],
  headline:"An off-duty CTA security contractor was detained after a man was shot on a Red Line train",
  dek:"The 49-year-old victim is in critical condition. The contractor's company faces a separate lawsuit.",
  body:"About 10:30 p.m. Thursday, a 29-year-old man arguing with a 49-year-old man pulled out a gun and fired as the train neared the Sox-35th station, police said; the older man was shot in the abdomen and taken to the University of Chicago Medical Center in critical condition. The 29-year-old was detained and officers found a gun at the scene; no charges had been announced. The CTA confirmed he works for a contractor and said he was off duty and \"not working on behalf of CTA\"; the Sun-Times reported he is a canine security officer for Action K-9 Security, the CTA's main security contractor. That company is being sued over an incident at the 95th Street station in which guards allegedly stood by while a 61-year-old nurse was assaulted, and its $89 million contract expires in February. The CTA replaced unarmed private guards with more highly trained personnel, including canine units, in April.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/04/cta-security-officer-accused-of-shooting-rider-during-fight-on-red-line/", note:"Dec. 4: Block Club, from police and CTA statements."}
  ],
  verdict:"A single local report based on police and CTA statements; the employer is named from the Sun-Times. No one has been charged."
},
{
  id:"calumet-bridge-closure", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov"],
  headline:"The century-old 92nd Street bridge over the Calumet River closes the week of Dec. 14, until 2029",
  dek:"Cars, bikes and walkers will detour to 95th Street, and trucks to 106th.",
  body:"City transportation officials announced Friday that the 92nd Street-Ewing Avenue bascule bridge, built in 1914, will close to traffic starting the week of Dec. 14 for a restoration expected to finish in 2029. Crews will restore its trusses, deck and sidewalks, repair the machinery that raises it and replace its electrical system; two spans built off-site will be floated in on the river in late winter 2027 and 2028, which will close the river to boats for a time. It is one of four Calumet River bridges, along with 95th, 100th and 106th streets, to be repaired with $144 million in federal money announced in 2023, when the city called the 100th Street bridge in serious condition and the others poor. Each is raised about 5,000 times a year for freight ships, former Mayor Lori Lightfoot said in 2023. The work was first expected to run from early 2024 to early 2027.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/04/southeast-sides-92nd-street-bridge-to-close-until-2029/", note:"Dec. 4: Block Club on the city's announcement, with the detour map."}
  ],
  verdict:"A single local report on a city announcement. Nothing contested."
},
{
  id:"illini-volleyball-colorado", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini"],
  headline:"No. 7 Illinois volleyball faces Colorado in the NCAA Tournament's first round",
  dek:"The Illini haven't made it past the first round in five years. The match is Friday in Dallas.",
  body:"Illinois (19-11) plays Colorado (20-8) with its season on the line for the first time this year. The student paper says the match may turn on Illinois' attack against Colorado's block: the Illini ranked fourth in the Big Ten in kills and 22nd in the nation in kills per set, while the Buffaloes led the Big 12 in blocks per set and ranked fifth nationally. Blocking has been an Illinois weakness, 16th in the conference, and Penn State outblocked the Illini 17 to 7 in their Big Ten tournament loss; Colorado, for its part, was 13th in the Big 12 in kills and last in opponent blocks allowed. Freshman outside hitter Maya Harris led the Big Ten with 54 aces.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/volleyball/2026/12/04/no-7-illinois-first-round-faceoff/", note:"Dec. 4: the student paper's preview."}
  ],
  verdict:"One outlet, the student paper; a preview with season statistics. Nothing contested."
},
{
  id:"eu-center-midterms-panel", cats:["world","education"], lead:[], locs:["champaign"],
  tags:["europe","college","diplomacy"],
  headline:"UI professors say Europe's broken trust in the U.S. won't come back, even after the midterms",
  dek:"Europeans read the vote as a rebuke of Trump rather than a win for Democrats, panelists said.",
  body:"Faculty members each spoke about one country, among them the Netherlands, Croatia, Bulgaria, France and Austria, at the roundtable at Lincoln Hall on Wednesday. \"The general mood about the United States is more optimistic,\" said Carl Niekerk, who covered the Netherlands, \"but there's a strong sense that Europe should try to become less dependent on the United States.\" Iliyana Dimitrova, covering Bulgaria, said the result \"was a clear disapproval of Mr. Trump's politics\" rather than a Democratic victory. Julie Gaillard said French media worried that with less room at home, Trump would turn his attention abroad, and that right-wing leaders in Europe, including Marine Le Pen, are distancing themselves from him. The panelists said many Europeans still question America's intentions in Europe, and agreed that the U.S. has severed historic trust with European nations. \"Even if a Democratic human won the presidency in 2028, I don't think that trust would be restored,\" said Erlenbusch-Anderson, another panelist. \"That's not coming back.\"",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/campus-events/2026/12/04/european-american-trust-midterm/", note:"Dec. 4, updated Dec. 5: the student paper at the panel."}
  ],
  verdict:"One outlet, the student paper, reporting what panelists said. These are professors' readings of European opinion, not survey results."
}
],
/* The day's quiz, shown on its own page from the end of For You. Each question is
   answered by the linked story's summary; answer is the index of the right choice. */
quiz: [
{
  story:"iran-war-widens",
  question:"What happened to the U.S. F-16 over the Strait of Hormuz?",
  choices:["Iran captured the pilot", "It went down, and the pilot was rescued with a drone boat's help", "It shot down an Iranian drone and returned safely", "It crashed in Oman with no survivors"],
  answer:1,
  why:"The pilot ejected near the coast of Oman and was rescued with a drone boat's help. Whether the jet was shot down is still under investigation."
},
{
  story:"kennedy-center-closure",
  question:"What did a federal judge allow the Kennedy Center to do?",
  choices:["Change its name back", "Close its main building for about two years of renovations", "Sell its main building", "Remove Trump as chairman"],
  answer:1,
  why:"Judge Christopher Cooper partly lifted his earlier order, writing that the center \"needs to stanch the bleeding\" and a full closure would do that best."
},
{
  story:"washington-sports-ban-paused",
  question:"What part of Washington's ban on transgender girls in girls' sports set it apart from other states' bans?",
  choices:["It applied only to college sports", "It required every girl athlete to have a provider verify her sex", "It was passed by the legislature, not voters", "It applied only to transgender boys"],
  answer:1,
  why:"Every athlete in girls' sports needed a healthcare provider's verification. The judge called the process cumbersome, invasive and costly and paused the law on its first day."
},
{
  story:"red-line-shooting",
  question:"Who is accused of shooting a man on a Red Line train Thursday night?",
  choices:["An on-duty Chicago police officer", "An off-duty worker for a CTA security contractor", "A CTA train operator", "A teenager with a stolen gun"],
  answer:1,
  why:"Police detained a 29-year-old off-duty contractor; the Sun-Times reported he works for Action K-9 Security. No charges had been announced."
},
{
  story:"illini-volleyball-colorado",
  question:"Who does Illinois volleyball face in the first round of the NCAA Tournament?",
  choices:["Penn State", "UCLA", "Colorado", "Wisconsin"],
  answer:2,
  why:"No. 7 Illinois plays Colorado in Dallas, trying to get past the first round for the first time in five years."
}
]
};

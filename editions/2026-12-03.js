/* The Thread, edition of Thursday, Dec 3, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-03",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Jensen Huang admitted for the first time that Nvidia chips have been smuggled into China, at a three-hour Senate hearing where senators from both parties questioned his credibility. The Supreme Court turned down a Maine father's bid for a religious exemption from school vaccines, and the Trump administration proposed new school lunch rules and its first definition of ultraprocessed food.",
stories: [
{
  id:"huang-senate-hearing", cats:["top","tech","politics","business"], lead:["top","tech","business"], nat:true,
  tags:["ai","tech","congress"],
  headline:"Jensen Huang told senators that Nvidia chips have been smuggled into China",
  dek:"Senators from both parties questioned his credibility for three hours and called for subpoenas of Nvidia's board and Commerce Secretary Lutnick.",
  body:"At his first public testimony since the scandal over his affair with Alice Huang, a former executive at the Singapore-based Megaspeed whom U.S. officials say had contact with Chinese intelligence, the Nvidia chief executive told the Senate Banking Committee on Thursday, \"Regretfully, I do believe that computers are being smuggled with our chips in it.\" He had long said there was no evidence of that. He said Nvidia follows U.S. export rules but cannot control how its chips move through a complicated supply chain, and that the company is learning about Megaspeed's affiliates \"through media reports, just as you are.\" Nvidia put Megaspeed on a no-sell list in June 2025; Huang said his relationship with Alice Huang began in 2024 and lasted into early 2026, past that listing, and that she asked him for a job at Nvidia as recently as May. Asked when he learned of the listing and whether he discussed it with her, he said he could not recall. Megaspeed denies wrongdoing. He said he does not believe she is a Chinese asset and apologized: \"I fell short of the standards expected of everyone at Nvidia.\" Lawmakers were scathing. Chairman Tim Scott, a South Carolina Republican, told him he could be \"part of the cleanup crew or the cover-up crew\"; Sen. Elizabeth Warren of Massachusetts accused him of lying to the public and to investors about smuggling, which he denied; and Republican Sen. Pete Ricketts of Nebraska said, \"I don't believe a single word that you say.\" Senators called for subpoenas of Nvidia's board and of Commerce Secretary Howard Lutnick, who is due before the committee Dec. 17. During the hearing Trump posted that the investigation \"should be strong, tough, and concise,\" and that if nothing important is found, Huang should be allowed to keep working.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/03/nx-s1-6062183/takeaways-nvidia-jensen-huang-senate-testimony", note:"Dec. 3, 2:17 p.m. ET: NPR's own takeaways from the hearing, with the smuggling admission, the Megaspeed timeline and senators' quotes."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/politics/3-takeaways-from-nvidia-ceo-jensen-huangs-senate-testimony", note:"Dec. 3, 6:28 p.m. ET: PBS's own takeaways, with Huang's apology, the subpoena calls and Trump's post during the hearing."},
    {name:"NPR", url:"https://www.npr.org/2026/12/04/nx-s1-6062503/nvidia-ceo-jensen-huang-faces-barrage-of-questions-at-contentious-senate-hearing", note:"Dec. 4, 6:43 a.m. ET: a Morning Edition conversation on the hearing, with the relationship dates and the job request."}
  ],
  verdict:"Two independent outlets, NPR's and PBS's own reporters, were at the same hearing and agree on the smuggling admission, the apology, the senators' anger and the calls for subpoenas. What Huang said about his relationship and about Megaspeed is his own testimony, not established fact; the investigations into chip smuggling are unresolved and Megaspeed denies wrongdoing."
},
{
  id:"maine-vaccine-scotus", cats:["us","politics","health"], lead:["us"], nat:true,
  tags:["courts","public-health","religion","education"],
  headline:"The Supreme Court refused a Maine father's request for a religious exemption from school vaccines",
  dek:"Justices Alito and Gorsuch would have granted it. Maine dropped religious exemptions in 2019, and voters backed that in 2020.",
  body:"The court on Thursday turned down an emergency appeal from James Childs, whose son was due to start eighth grade at Tripp Middle School in Turner, Maine, but has been unable to enroll since August because of the school's vaccine requirements; Childs now pays for a remote learning program instead. Justices Samuel Alito and Neil Gorsuch noted that they would have granted the request while the lawsuit continues. Childs, represented by the group We The Patriots USA, conceded that Maine can require vaccines but argued that his Christian faith makes some of them sinful because they involve cell lines that trace back to aborted fetuses, and that the state allows medical exemptions but not religious ones. NPR notes that some vaccines are grown in cell cultures first developed from two aborted fetuses in the 1960s, and the AP that cells used today are clones of those early cells. Maine revised its law in 2019 to drop religious exemptions in schools and health care settings, and 71% of voters approved the change in a 2020 referendum; the state says it acted because vaccination rates had fallen too low to keep diseases at bay, and noted that the request came a day after the U.S. lost its measles-elimination status. NPR says the decision leaves in place a state power the court recognized more than 100 years ago and breaks with its recent string of rulings expanding religious rights.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/03/nx-s1-6051056/supreme-court-vaccines-maine-childs", note:"Dec. 3, 4:55 p.m. ET, corrected Dec. 4: Nina Totenberg's own report, with the family's situation and Maine's 2019 law."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/supreme-court-rejects-appeal-for-religious-exemption-to-maine-school-vaccine-requirements", note:"Dec. 4, 1:52 p.m. ET: the AP's report on Thursday's order and the two dissenting justices."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and the AP's, agree on the order, the two justices who would have ruled the other way, and Maine's reasons. NPR corrected an earlier version of its story about vaccines and fetal cell lines; this summary follows the corrected text."
},
{
  id:"school-lunch-ultraprocessed", cats:["health","education"], lead:["health"], nat:true,
  tags:["public-health","food","family","education"],
  headline:"The Trump administration proposed less sugar and more protein in school meals, and a first definition of ultraprocessed food",
  dek:"Deep-fried foods and artificial sweeteners would be banned from school trays. School nutrition directors worry about the cost.",
  body:"Agriculture Secretary Brooke Rollins and Health Secretary Robert F. Kennedy Jr. announced the proposals Wednesday at USDA headquarters. Under the school meal rules, breakfasts and lunches would need more protein and whole grains, sugar would be capped, and deep-fried foods and artificial sweeteners would be eliminated; the changes go through rulemaking, with 30 days of public comment before regulators finalize them. \"The single most impactful thing we can do is put more real food on school breakfast and lunch trays,\" Rollins said. Kennedy also unveiled the government's first proposed definition of ultraprocessed food, which he said is for research purposes for now but which could lay the groundwork for restrictions such as warnings on packaging. The proposal does not say ultraprocessed foods are harmful, and nutritionist Marion Nestle, noting it leaves out industrial processing and added sugars, called it \"a 'we need more research' delaying tactic.\" School nutrition directors said the changes will be hard to meet with budgets already squeezed by rising food and labor costs and cuts to SNAP, and the School Nutrition Association said requiring more protein could be costly. Ultraprocessed foods make up more than half of the U.S. diet and nearly two-thirds of what children and teens eat, and studies link them to obesity, diabetes and heart disease, but most research so far shows connections rather than proof. In a small 2019 NIH study, people on an ultraprocessed diet ate about 500 more calories a day than on an unprocessed one; processing alone does not make a food unhealthy, since whole-grain bread, yogurt and tofu are processed too.",
  fc:"warn", fcLabel:"One wire service",
  sources:[
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/02/nx-s1-6062911/trump-administration-proposes-new-school-lunch-rules-and-a-definition-of-ultraprocessed-food", note:"Dec. 2, 11:32 p.m. ET: the AP's report on Wednesday's announcement and school nutrition directors' reaction."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/health/3-things-to-know-about-ultraprocessed-food", note:"Dec. 3, 5:11 p.m. ET: the AP's explainer on what ultraprocessed foods are and what the research shows."}
  ],
  verdict:"Both pieces are Associated Press reporting, so this rests on one news organization; the announcement itself was public. How the definition reads and what the final rules require will depend on the comment period."
},
{
  id:"mlb-union-vows", cats:["sports"], lead:["sports"], nat:true,
  tags:["mlb"],
  headline:"Baseball's players said they will not be bullied into a salary cap as the lockout began",
  dek:"It is the sport's 10th work stoppage since 1972, and it threatens opening day on March 24.",
  body:"Hours after the owners locked players out early Wednesday, interim union chief Bruce Meyer stood with more than 30 players at the union's office in Arizona and said the owners were trying to \"bully and break the union\" and \"line their pockets,\" not to help competitive balance. Pittsburgh Pirates pitcher Paul Skenes said the players were fighting for \"the 11-year-olds who will be lucky enough to play this game in 10 years.\" The lockout halts signings and trades, bars players from team facilities and coaches, and threatens opening day and perhaps the whole 2027 season; it is baseball's second lockout in five years. Commissioner Rob Manfred argues a cap would let more small-market teams compete, pointing to the gap between big spenders like the Dodgers and the bottom of the league and noting that before this year's champion Milwaukee Brewers, no small-market team had won the World Series since 2015. The union answers that low-spending teams went deep this year, including Cleveland and Tampa Bay, two of the cheapest, and that a cap is no magic wand. NPR expects negotiations to run for months, with at least part of the season in jeopardy if there is no deal by March.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/02/nx-s1-6060455/baseball-players-and-owners-are-in-for-a-long-fight-as-the-mlb-lockout-begins", note:"Dec. 2, 5:50 p.m. ET: Becky Sullivan's own explanation of both sides' arguments."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/hours-after-mlb-starts-lockout-union-head-vows-players-will-not-be-bullied-into-salary-cap", note:"Dec. 2, 5:34 p.m. ET, from Scottsdale, Ariz.: the AP at the union's news conference."}
  ],
  verdict:"Two independent outlets, NPR and the AP, agree on the lockout, its effects and the salary-cap dispute. The arguments about competitive balance are each side's own; neither outlet settles who is right."
},
{
  id:"hasan-appeals-court", cats:["us"], lead:[], nat:true,
  tags:["courts","military"],
  headline:"An appeals court again cleared the way for Nidal Hasan's execution by firing squad",
  dek:"It overturned a judge's order from Monday. It was unclear whether the Army could still carry it out Thursday as planned.",
  body:"The 10th Circuit Court of Appeals in Denver on Wednesday overturned U.S. District Judge Tony Mattivi's order pausing the execution of the former Army major, who killed 13 people and wounded about 30 at Fort Hood in 2009. \"Unduly delaying his scheduled execution would frustrate the death penalty,\" the court wrote. Mattivi, a Trump nominee, had ruled that Hasan would otherwise die before he could challenge parts of his sentence in civilian courts: \"The rule of law must be jealously guarded, and cases like this one test it most.\" Hasan's lawyers want to argue that he should have been allowed at trial to claim he was defending the Taliban, and that Trump and Defense Secretary Pete Hegseth exercised \"unlawful command influence\" with \"bigoted animus\"; prosecutors say the execution was scheduled lawfully, that military judges have rejected the self-defense argument, and that Hasan waited too long to appeal while the pause hurt victims' families traveling to Texas to witness it. It would be the U.S. military's first execution since 1961 and the first by firing squad since World War II. Hegseth first said it would be livestreamed, before Trump dropped that plan, and the Army has not shared its plans.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/fort-hood-gunman-nidal-hasans-execution-by-firing-squad-can-proceed-us-appeals-court-rules", note:"Dec. 2, 6:03 p.m. ET: the AP's report on the appeals court ruling and both sides' arguments."}
  ],
  verdict:"A single Associated Press report, quoting the court orders directly. The legal arguments are each side's own claims."
},
{
  id:"jobless-claims-1969", cats:["business"], lead:[], nat:true,
  tags:["economy","careers"],
  headline:"Applications for unemployment benefits fell to 181,000, the fewest since 1969",
  dek:"Layoffs remain rare, but hiring is slow too. One economist warned the Thanksgiving week number is hard to trust.",
  body:"The Labor Department said Thursday that jobless claims fell to 181,000 last week from a revised 189,000, the lowest since May 1969, and the four-week average dropped to 194,000. Claims, a stand-in for layoffs, have not topped 230,000 in any week this year and have hovered around 200,000 since mid-September. Thomas Simons, chief U.S. economist at Jefferies, cautioned that seasonal adjustments around Thanksgiving make the reading \"good, but difficult to trust.\" Employers have added an average of 86,000 jobs a month this year, modest by historic standards, including 165,000 in October, up from an average of 9,700 a month in 2025. But companies are not hiring aggressively either: gross hiring slipped in October, and economists describe a low-hire, low-fire market in which the unemployed and young people struggle to break in. Forecasters expected Friday's November jobs report to show about 90,000 new jobs and unemployment holding at 4.1%.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/u-s-unemployment-claims-tumble-to-181000-lowest-since-1969-as-layoffs-remain-scarce", note:"Dec. 3, 12:18 p.m. ET: the AP's report on the weekly Labor Department figures."}
  ],
  verdict:"One Associated Press report on public government data. The forecast for Friday's jobs report is a survey of economists, not a result."
},
{
  id:"gallup-skipped-care", cats:["health"], lead:[], nat:true,
  tags:["health","personal-finance"],
  headline:"About a third of Americans say someone in their household skipped needed care because of cost",
  dek:"The West Health-Gallup survey of more than 20,000 people found half had made financial sacrifices to pay for care.",
  body:"Roughly one in three U.S. adults said they or someone in their household did not seek needed medical treatment in the past three months because of the cost, according to the survey, conducted earlier this year by the West Health-Gallup Center on Healthcare in America. About half had made sacrifices to pay for care in the past year, such as cutting back on gas and groceries, paying bills late or dipping into savings or retirement funds, and 54% said healthcare costs add \"a lot\" or \"some\" stress to their daily lives. About a quarter said a health problem in their household got worse after care was put off, and about 4 in 10 were concerned they would not be able to pay for prescriptions in the next year. Uninsured people were especially likely to struggle. The AP talked with patients including a Milwaukee woman who has started reusing feeding-tube formula bags for up to five days to stretch her supplies, and notes that affordability concerns were important in last month's midterms, which gave Democrats sweeping majorities, and new momentum to ideas around universal healthcare.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/health/about-1-in-3-americans-skipped-medical-care-in-recent-months-because-of-costs-gallup-poll-finds", note:"Dec. 3, 12:37 p.m. ET: the AP's report on the survey, with interviews."}
  ],
  verdict:"One Associated Press report on a published survey. The figures are self-reported by respondents; the link to the midterm results is the AP's reading."
},
{
  id:"vatican-religious-orders", cats:["world"], lead:["world"], region:"europe",
  tags:["religion","europe"],
  headline:"A Vatican commission found that many nuns and friars have been abused by their superiors",
  dek:"Some 24,000 reports reached the Vatican last year alone. The commission found religious orders especially open to abuse.",
  body:"The Vatican's abuse prevention commission said in its 192-page annual report Thursday that there is clear evidence many members of religious orders have suffered sexual or spiritual abuse by their superiors, and demanded legal measures to address it. Because nuns and priests take vows of obedience and often depend on their superiors financially, and because close-knit, hierarchical community life makes it hard to report abuse internally, the commission identified the orders as a perfect storm of potential for abuse, the AP reports, in which leaders can retaliate against victims with impunity. Sister Tiziana Merletti, secretary of the Vatican office for religious orders, said reports were \"exploding,\" with tens of thousands a year, as more members recognize that their suffering is not a path to holiness but a crime. The report says church law has no adequate definition for adults in vulnerable situations, such as nuns, seminarians and novices, or for spiritual abuse, and that the church's handling of cases often retraumatizes victims, who meet hostility and skepticism and long delays. It called for more staff to process cases, more transparency, and accountability for leaders who cover up abuse. Pope Francis created the commission in 2014.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/vatican-finds-that-many-nuns-and-friars-in-religious-orders-have-been-abused-by-superiors", note:"Dec. 3, 12:51 p.m. ET, from Vatican City: the AP's report on the commission's findings."}
  ],
  verdict:"One Associated Press report on the commission's own findings."
},
{
  id:"india-redistricting", cats:["world"], lead:[], region:"asia",
  tags:["asia","elections"],
  headline:"India's lower house voted to enlarge the parliament by half and redraw its districts, and critics fear gerrymandering",
  dek:"A third of the seats would be reserved for women. Opponents say a three-member panel would favor Modi's party.",
  body:"Lawmakers in India's lower house cheered this week as they passed a bill that would increase the number of elected members of parliament by 50%, to 850, and expand state legislatures, in the country's first overhaul of its electoral map in decades. Each member of parliament now represents roughly 2.4 million people, among the starkest ratios in the world. Prime Minister Narendra Modi said reserving a third of the seats for women would bring more women into public life, but critics called that a Trojan horse for redrawing districts to favor his BJP. The bill gives the job to a three-member panel including a current or retired Supreme Court judge and a top official from the national election commission, which recently struck millions of people off the voter rolls and sparked mass protests; the government would pick the chair. Opposition lawmaker Mahua Moitra said each member would be \"the ruling party's man,\" which Interior Minister Amit Shah denied. Bhanu Joshi, a political scientist at Australian National University, said the bill could help the BJP but will not settle what drove protesters into the streets: jobs, water and rising prices.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/03/nx-s1-6062188/india-moves-to-redraw-its-electoral-map-sparking-gerrymandering-fears", note:"Dec. 3, 5:30 p.m. ET: Omkar Khandekar's own report for All Things Considered."}
  ],
  verdict:"A single NPR report. The gerrymandering concern is the critics' claim, which the government denies; the panel would be set up under the bill."
},
{
  id:"iowa-independent-tests", cats:["us","climate"], lead:[], nat:true,
  tags:["public-health","military","science"],
  headline:"Independent tests found no toxic lead plume at the sites they checked after the Army's Iowa detonation",
  dek:"University of Iowa researchers' first results match the EPA's. \"I have never been more excited to have a null result,\" one said.",
  body:"An academic team outside the federal government released its first findings Wednesday on the Nov. 25 detonation of 5 tons of lead azide at the Iowa Army Ammunition Plant in Middletown, near the Mississippi River: lead levels in air, water, soil and on surfaces did not rise after the blast. The researchers had sampled before the explosion to learn how much lead is normally in local soil, then sampled again along the path the plume was expected to take; soil came back at or below the earlier levels and air tests showed no increase. \"This is good news,\" said David Cwiertny, who directs the University of Iowa's Center for Health Effects of Environmental Contamination, adding that the rollout was \"far from perfect.\" The results agree with those the EPA had already published; Cwiertny hopes they reassure people skeptical of the federal government. The Army had said the stockpile was unstable and could have exploded on its own, and it built earthen barriers, used foam and water and chose a day with favorable winds; residents were urged to leave or stay inside, and schools canceled classes. Some results, including air filters near the site, are still pending.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/lead-azide-detonation-in-iowa-shows-no-toxic-plume-says-independent-research-team", note:"Dec. 2, 4:00 p.m. ET: the AP's report on the University of Iowa team's first results."}
  ],
  verdict:"One Associated Press report on the researchers' published findings, which match the EPA's earlier results. These are initial results; some samples are still being analyzed."
},
{
  id:"adrienne-kennedy-dies", cats:["culture"], lead:["culture"], nat:true,
  tags:["theater","books"],
  headline:"Adrienne Kennedy, the avant-garde playwright of \"Funnyhouse of a Negro,\" has died at 95",
  dek:"Critics revered her for decades, but her Broadway debut came at 91.",
  body:"Kennedy died Friday in a hospital in Williamsburg, Virginia, Concord Theatricals confirmed. A Black woman writing avant-garde theater, she drew comparisons to Samuel Beckett and Amiri Baraka, and her two dozen plays dove into the subconscious workings of race and gender in America. Born in Pittsburgh in 1931 to parents from rural Georgia, she described her mother's dreams as \"filled with imagery and tragedy. And race,\" and NPR says dreamlike qualities ran through her best-known work. Her best-known play, 1964's \"Funnyhouse of a Negro,\" takes place almost entirely inside the mind of a woman torn about her racial identity, with figures like Queen Victoria and Patrice Lumumba standing in for parts of herself. As an undergraduate at Ohio State in the early 1950s she learned the English department did not admit Black students; that experience fed her 1991 play \"Ohio State Murders,\" which reached Broadway in 2022 and earned Audra McDonald a Tony nomination. Valerie Curtis-Newton of the University of Washington said Kennedy was writing about how a Black psyche \"cracks and fractures under the constant pressure of racist oppression.\"",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/03/1186267326/adrienne-kennedy-obit", note:"Dec. 3, 11:20 a.m. ET: NPR's obituary, with Kennedy's own past interviews."}
  ],
  verdict:"A single NPR obituary; the death was confirmed by Concord Theatricals. Nothing here is contested."
},
{
  id:"gaia-milky-way", cats:["tech"], lead:[], nat:true,
  tags:["space","science"],
  headline:"Gaia's newest map of the Milky Way charts nearly 2 billion stars in 3D",
  dek:"The catalog also holds some 8,200 possible new planets and 26 dormant black holes.",
  body:"The European Space Agency released the long-awaited catalog Wednesday from its retired Gaia telescope, the most complete yet, with the position, motion, distance and properties of nearly 2 billion stars. Drawn from more than 1.5 trillion observations made in the first half of Gaia's 11-year mission, it lists 2.8 billion objects in all, mostly stars and galaxies, along with about 8,200 planets around other stars that have yet to be confirmed, almost all bigger than Jupiter, 26 dormant black holes, and hundreds of thousands of asteroids in our own solar system. Astronomers can now follow up on those objects with the Webb and Hubble telescopes. \"By understanding our galaxy and the stars within it, we understand better where we come from and where we are going,\" said project scientist Johannes Sahlmann. Gaia launched in 2013 and was switched off last year after running low on fuel; data from the second half of its mission is expected by 2030, and Sahlmann said nothing comparable is on the horizon.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/science/billions-of-stars-are-revealed-in-latest-map-of-the-milky-way-by-the-gaia-space-telescope", note:"Dec. 2, 4:40 p.m. ET, from Cape Canaveral: the AP's report on the data release."}
  ],
  verdict:"One Associated Press report on a public data release by the European Space Agency, quoting its scientists. Nothing contested."
},
{
  id:"divvy-extension-advances", cats:["us","business"], lead:[], locs:["chicago"],
  tags:["transit","local-gov"],
  headline:"A council committee backed letting Lyft run Divvy until 2033, over Lime's objections",
  dek:"The deal adds 4,000 bikes and scooters and widens the zone where Divvy gets priority. Lime calls it a near monopoly.",
  body:"The City Council's Committee on Pedestrian and Traffic Safety voted 9-4 Thursday for Mayor Brandon Johnson's plan to extend Lyft's contract to run the city-owned Divvy bike and scooter system from 2028 to January 2033; the full council meets Tuesday, though opponents could delay it. Lyft would add 4,000 e-bikes and scooters and thousands of docks next year, keep annual memberships at $99 for new members and $143.90 for renewals through 2027, cap 31- to 45-minute e-bike rides at $6 for members, and waive unlock fees for non-members in equity priority areas, with a 50% discount on some rides on the South and West sides; it could raise prices each year by inflation plus 2%. The fight is over the plan to expand Divvy's priority \"core area\" from around Downtown to the lakefront from Rogers Park to 79th Street, and later west to Kedzie Avenue, where Lime could deploy only 4% of its scooters. City officials say more docks there will cut down on bikes and scooters cluttering sidewalks. Lime, the city's only other scooter operator, says it would amount to a de facto monopoly and could force it out of Chicago; general manager Vanessa Serrano asked for \"a fair and transparent process.\" Alderpeople were split.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/03/divvys-chicago-contract-extension-advances-despite-fierce-opposition-from-competitor-lime/", note:"Dec. 3: Block Club at the committee hearing, with the contract's terms."}
  ],
  verdict:"A single local report from the hearing. The monopoly claim is Lime's, and the sidewalk benefit is the city's; neither is tested here."
},
{
  id:"off-duty-cop-video", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety","local-gov"],
  headline:"Videos show an off-duty Chicago officer firing two guns at once on a Little Village street",
  dek:"The police watchdog released 26 videos of the October shooting. It is still unclear what started it.",
  body:"The Civilian Office of Police Accountability on Thursday released 26 videos and 14 audio recordings of the Oct. 4 shooting, in which one man was wounded by gunfire, a second person was injured, and Officer Edgar Delgado-Arroyo was treated for a facial injury. One surveillance video shows an SUV stopped in the 2600 block of West 24th Street around 12:45 a.m. as two men approach; a man raises his arm, about a dozen shots ring out and the SUV drives off, and a police report lists who fired first as \"unknown.\" Another video shows a man who appears to be Delgado-Arroyo getting out near Rockwell and 24th streets and firing down the street with a gun in each hand, then taking cover behind a parked car and his SUV and firing again before responding officers handcuff him. On body-camera footage he tells officers he was punched in the face and \"they started shooting at me.\" In a 911 recording he tells someone his mother's house was \"shot up\"; investigators have not explained why he was responding off duty. The watchdog's investigation is ongoing, and when it and the police department's are done, the Cook County state's attorney's office will decide whether criminal charges are warranted.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/03/video-shows-off-duty-chicago-cop-firing-2-guns-at-same-time-in-little-village/", note:"Dec. 3: Block Club's description of the released videos and the agency's report."}
  ],
  verdict:"A single local report, describing videos and records the city's police watchdog released. What led to the shooting, and who fired first, is not yet known."
},
{
  id:"marching-illini-macys-recap", cats:["culture","education"], lead:["education"], locs:["champaign"],
  tags:["illini","college","music"],
  headline:"The Marching Illini's director says 3,800 donors kept the band in New York for the delayed Macy's parade",
  dek:"They gave more than $350,000 in under 24 hours. The band played \"All Roads Lead to Illinois\" on Saturday.",
  body:"Director Barry Houser and three band members told The Daily Illini how the week unfolded after the parade was postponed Nov. 25 for weather. With 436 people in about 120 hotel rooms and eight charter buses, Houser estimated the cost of staying at about $175,000; after the band asked for help, more than 3,800 donors gave over $350,000 in less than a day, and he said the university had promised to cover any gap. Sophomore saxophonist Brianna Barna said students cried when the postponement was announced, and that the mood was \"an attitude of gratitude\" when Houser told them in an emergency meeting that they would march after all. A pep rally in Times Square went ahead as planned that night, and one video of it passed two million views. The band performed Saturday with a show featuring Sufjan Stevens' \"Chicago\"; Houser, leading a band in the parade for the 10th time, said he has never had so much attention afterward, with nearly 188 media requests in his inbox, including from CNN and NBC Nightly News.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/student-organizations/2026/12/03/marching-illini-macys-parade-2/", note:"Dec. 3: the student paper's interviews with the director and three band members."}
  ],
  verdict:"One outlet, the student paper, with the figures coming from the band's director. Nothing contested."
},
{
  id:"miscanthus-energy-farm", cats:["climate","tech"], lead:["climate"], locs:["champaign"],
  tags:["energy","science","college"],
  headline:"The university grows a grass that beats corn for ethanol, but has no buyers for it yet",
  dek:"Miscanthus yields two and a half times as much ethanol per acre. Two huge bags of last year's harvest are still unsold.",
  body:"The University of Illinois has studied miscanthus, a towering perennial grass brought from Asia in the 1800s, for two decades, and hosted the first International Miscanthus Summit in October. The variety grown here, Miscanthus x giganteus, reaches 12 feet; according to the U.S. Department of Energy it produces two and a half times more ethanol per acre than corn, and the paper says it stores up to a metric ton of carbon per acre each year, making it a carbon-negative fuel. The campus Energy Farm has about 60 acres of it and already burns it in a biomass boiler to heat its greenhouse, and Madhu Khanna, who directs the Institute for Sustainability, Energy, and Environment, said biofuels like it may be a promising alternative to fossil fuels as the campus works toward carbon neutrality by 2050. The problem is the market. Farm director Tim Mies pointed to two huge bags of last year's harvest that have not been sold: \"We're growing it – who's going to buy it? … We need the markets now.\"",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/research/2026/12/03/ui-miscanthus-researchers-touch-grass/", note:"Dec. 3, updated Dec. 4: the student paper's visit to the Energy Farm."}
  ],
  verdict:"One outlet, the student paper; the ethanol yield is attributed to the Department of Energy, but the carbon figure is the paper's own, with no named source."
}
],
/* The day's quiz, shown on its own page from the end of For You. Each question is
   answered by the linked story's summary; answer is the index of the right choice. */
quiz: [
{
  story:"huang-senate-hearing",
  question:"What did Jensen Huang admit for the first time at Thursday's Senate hearing?",
  choices:["That he had resigned from Nvidia's board", "That he believes computers with Nvidia chips are being smuggled into China", "That Alice Huang is a Chinese intelligence asset", "That Nvidia had sold chips directly to Megaspeed this year"],
  answer:1,
  why:"\"Regretfully, I do believe that computers are being smuggled with our chips in it,\" he told the Senate Banking Committee, after long saying there was no evidence of it."
},
{
  story:"maine-vaccine-scotus",
  question:"How did the Supreme Court rule on the Maine father's request for a religious vaccine exemption?",
  choices:["It granted the exemption while the lawsuit continues", "It struck down Maine's vaccine law", "It turned the request down, with two justices saying they would have granted it", "It agreed to hear the full case next term"],
  answer:2,
  why:"The court denied the emergency appeal. Justices Alito and Gorsuch noted that they would have granted it."
},
{
  story:"school-lunch-ultraprocessed",
  question:"Which of these would the proposed school meal rules ban?",
  choices:["Deep-fried foods and artificial sweeteners", "Chocolate milk", "Whole-grain bread", "Meat on Fridays"],
  answer:0,
  why:"The rules would require more protein and whole grains, cap sugar, and eliminate deep-fried foods and artificial sweeteners."
},
{
  story:"divvy-extension-advances",
  question:"Who is fighting Chicago's plan to extend Lyft's Divvy contract to 2033?",
  choices:["The CTA", "Uber", "Lime, the city's only other scooter operator", "The Chicago Bears"],
  answer:2,
  why:"Lime says the larger priority zone would amount to a de facto Divvy monopoly and could force it out of Chicago. The committee approved the plan 9-4."
},
{
  story:"marching-illini-macys-recap",
  question:"How much did donors give to keep the Marching Illini in New York for the delayed Macy's parade?",
  choices:["About $35,000", "More than $350,000", "About $1.75 million", "Nothing; the university paid for it"],
  answer:1,
  why:"More than 3,800 donors gave over $350,000 in less than 24 hours, about twice the director's estimate of what staying would cost."
}
]
};

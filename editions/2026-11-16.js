/* The Thread, edition of Monday, Nov 16, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-16",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The Commerce Department closed the loophole that let companies in China rent American AI chips from data centers abroad, days after Nvidia's chief executive resigned, and Trump left for Asia to meet Xi Jinping and Vladimir Putin together. Flights were still being rebooked three days after Friday's ground stop, and in Chicago, voters in three South Side precincts said they do not want $1 billion of public money spent on the quantum campus.",
stories: [
{
  id:"ai-remote-access-rule", cats:["top","tech","business","politics"], lead:["top","tech"], nat:true,
  tags:["ai","tech","cybersecurity","us-politics"],
  headline:"The U.S. closed the loophole that let China rent American AI chips from abroad",
  dek:"The rule took effect immediately. Overseas data centers serving customers in China, Russia, Iran or Cuba must now identify who is actually using the chips.",
  body:"Washington has restricted sales of advanced AI chips to China since 2022 and bans its most advanced ones, but a company there could still reach the same hardware by renting computing time in a data center somewhere else. The Commerce Department's Bureau of Industry and Security says the new rule stops that. Sales into Indonesia, Malaysia, Singapore, Thailand and Brazil will also need case-by-case licenses, because those countries carry what the rule calls a higher-than-normal risk that chips are passed along. The change lands days after Nvidia's Jensen Huang resigned over a relationship with a woman U.S. officials suspect of spying for China, a claim NPR says it has not independently verified and which the AP traces to New York Times reporting. Until now the administration had resisted new rules of this kind; in May 2025 it said it would not enforce a Biden-era framework it called \"ill-conceived and counterproductive.\" Rep. Yvette Clarke, a New York Democrat, told NPR she wants people brought in to testify under oath; NPR reports that Huang and Commerce Secretary Howard Lutnick are expected before Congress this month and next.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6042883", note:"Nov. 16: the rule, the Megaspeed statement and Rep. Clarke's comments."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/science/trump-administration-moves-to-block-china-from-indirect-access-to-american-ai-tech", note:"Nov. 16: the rule's terms, the named countries and the House bill."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, describe the same rule and both quote the Commerce Department's statement, though different sentences of it. The espionage allegation behind it is still unproven."
},
{
  id:"trump-asia-trip", cats:["top","world","politics"], lead:["top","world"], region:"asia",
  tags:["asia","diplomacy","tech"],
  headline:"Trump left for Asia to meet Xi and Putin together, with the Nvidia scandal following him",
  dek:"He stops first at the ASEAN summit in Manila, then goes on to China. A White House official says no agreement on nuclear weapons is expected.",
  body:"Trump has said for weeks that he wants to discuss the Iran war and reducing nuclear stockpiles with both leaders at once. A White House official called the three-way meeting an \"entry point\" and said no agreement is expected; a former U.S. ambassador to Malaysia, Edgard Kagan, said China resists trilateral nuclear talks because it does not want to be locked into a junior position or set a precedent. Trump said on Monday he was unsure whether Alice Huang was a Chinese spy and that he would not mind seeing Jensen Huang back as Nvidia's chief executive. Officials said Trump does not plan to raise the affair with Xi. Meanwhile lawmakers in both parties are using it to press for tighter export controls; one analyst told the AP that the episode gives the argument \"a story with a name and a face.\" Beijing has called the claim that Alice Huang was a spy \"unsubstantiated.\" Elon Musk is joining Trump in Shenzhen, where one analyst, Kurt Tong, expects last year's Busan truce on tariffs and rare earths to be renewed, either there or at the G20 later this year.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041738", note:"Nov. 16: the trip's schedule, the White House officials and Kagan's analysis."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/the-nvidia-scandal-is-heightening-americas-ai-rivalry-with-china-ahead-of-trumps-visit", note:"Nov. 16: how the scandal is shaping the export-control fight before the visit."}
  ],
  verdict:"Two independent outlets, but they cover different ground: both report the trip and how the Nvidia affair bears on export controls, and both say Trump does not plan to raise it with Xi. The nuclear framing, Kagan's analysis and the Busan truce come from NPR alone."
},
{
  id:"ground-stop-monday", cats:["us","politics"], lead:["us"], nat:true,
  tags:["travel","transit","congress"],
  headline:"Three days after the ground stop, airlines were still rebooking, and Congress is arguing about money",
  dek:"More than 2,300 flights had been canceled and more than 8,000 delayed as of Sunday evening, according to FlightAware.",
  body:"Transportation Secretary Sean Duffy said he expected air travel to be back to normal by the end of Monday, explaining that a ground stop leaves aircraft and crews in the wrong places and that airlines need time to \"re-choreograph\" them. Duffy blames faulty maintenance by the contractor L3Harris, which was replacing two stretches of old copper wire with fiber; the company says it has finished more than 70% of the planned airspace communications conversion and is helping the FAA's investigation. Officials are still working out what made the equipment fail. Duffy and the White House asked for $50 billion in emergency funding on Friday. Two Democrats on the House Transportation Committee, Reps. Rick Larsen and André Carson, pushed back, saying that of the $12.5 billion Congress approved in 2025, $4.3 billion has been obligated and only $1 billion actually spent. Nick Daniels, who leads the air traffic controllers' union, told NPR the credit for Friday belongs to controllers working on unreliable equipment: \"It's one of those moments that nobody can be prepared for.\"",
  fc:"warn", fcLabel:"Same network",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041683", note:"Nov. 15: the flight numbers, Duffy's interview, L3Harris's statement and the Democrats' letter."},
    {name:"WBUR via NPR", url:"https://text.npr.org/wburwp-1130243", note:"Nov. 16: that thousands of flights were still disrupted Monday morning and the cause is unsettled."}
  ],
  verdict:"Both sources come from NPR's own network, and the second is a four-sentence blurb, so this is not an independent cross-check. Accounts of the money also differ: NPR reports a $50 billion emergency request, while the figure in Sunday's edition, from Block Club, was $30 billion more. The cause is still under investigation."
},
{
  id:"ukraine-drone-attack", cats:["world"], lead:[], region:"europe",
  tags:["europe","military"],
  headline:"Russia says it shot down more than 1,300 Ukrainian drones, the most it has claimed in the war",
  dek:"The Defense Ministry put the number at 1,336. About 600 drones flew toward the Moscow region overnight, Moscow's mayor said.",
  body:"Six people were wounded in the Krasnodar region, home to the Ilsky oil refinery, and three in the city of Azov, where Ukraine's military said pro-Kyiv forces struck two oil depots. Ukraine also targeted the Kerch Bridge to Crimea; the Kremlin called the damage \"insignificant.\" Zelenskyy said Sunday night that Ukrainian strikes have disabled more than 55% of Russia's oil refining capacity, a claim Russia did not answer and that cannot be checked independently. Kyiv says new speed limits on SpaceX's Starshield service have weakened its own air defenses, and says Russia fired more than 2,300 drones, 1,590 glide bombs and 15 missiles at Ukraine in the past week, leaving hundreds of thousands without power in the Zaporizhzhia and Dnipropetrovsk regions.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/russia-says-its-defenses-intercepted-over-1300-ukrainian-drones-in-a-major-attack", note:"Nov. 16: the count, the regions hit and Zelenskyy's figures."},
    {name:"WBUR via NPR", url:"https://text.npr.org/wburwp-1130223", note:"Nov. 16: that Moscow reported downing more than 1,300 drones, and the Starshield complaint."}
  ],
  verdict:"Two independent newsrooms report the drone count and the Starshield complaint; everything else here, including the regions hit and the refinery figure, rests on the AP alone. Every number comes from one of the two governments, and the AP says there is no clear picture of the damage."
},
{
  id:"eu-russia-stalling", cats:["world","politics"], lead:[], region:"europe",
  tags:["europe","diplomacy"],
  headline:"The EU accused Russia of dragging out the peace talks while it bombs Ukraine's power plants",
  dek:"The bloc sanctioned nearly 50 Russian banks and financial institutions on Monday.",
  body:"EU foreign ministers meeting in Brussels said a ceasefire has to come first. \"We don't see it at the moment. We see that Russia is really escalating,\" the bloc's foreign policy chief, Kaja Kallas, said. After last week's Abu Dhabi talks, the United States encouraged Ukraine and its backers to accept a Russian demand for a new European security framework; Kallas called that \"really absurd,\" and Germany's Johann Wadephul said Europe already has a security architecture and needs only respect for it. Europeans read the demand as an attempt to push NATO forces back toward where they sat before Poland, Hungary and the Czech Republic joined in 1999. Jared Kushner and Steve Witkoff have been mediating for just over a year, and the only concrete result so far has been prisoner exchanges.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/eu-accuses-russia-of-stalling-ukraine-peace-talks-to-target-power-plants-as-winter-nears", note:"Nov. 16: the sanctions, the ministers' quotes and Europe's objection to the security framework."}
  ],
  verdict:"One outlet (an AP report). It carries European officials' characterization of Russia's motives; Russia's side is not represented in it."
},
{
  id:"novaya-gazeta-closed", cats:["world"], lead:[], region:"europe",
  tags:["europe"],
  headline:"Russia forced Novaya Gazeta, its best-known independent newspaper, to close",
  dek:"The shutdown came earlier this month, after years of pressure on the independent press that is still operating inside Russia.",
  body:"Elena Kostyuchenko, who reported for the paper for 17 years and fled Russia in 2022, was interviewed about the closure by NPR's Here & Now; the page does not say what she told them. She now teaches at Davidson College in North Carolina.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"WBUR via NPR", url:"https://text.npr.org/wburwp-1130226", note:"Nov. 16: the closure and the interview with a former Novaya Gazeta reporter."}
  ],
  verdict:"One outlet, and a short radio segment rather than a full report. It gives no date for the closure beyond \"earlier this month\" and no response from Russian authorities."
},
{
  id:"killer-robots-ccw", cats:["world","tech"], lead:[],
  tags:["diplomacy","ai","military"],
  headline:"Countries met in Geneva to try to write rules for weapons that choose their own targets",
  dek:"The U.N. conference that could do it meets once every five years, and the U.S., Russia and Israel are expected to oppose binding rules.",
  body:"Some experts warn the world is months away from weapons that can select a target and decide to kill without a person involved. AI-assisted weapons are already in use in Ukraine and Gaza, but a human still pulls the trigger. The U.N., the Red Cross and the Pope have all asked for legally binding rules; Secretary-General António Guterres said letting fully autonomous weapons kill would cross \"a moral red line.\" A Red Cross legal adviser, Georgia Haines, said the worry is that a machine cannot read the signals that tell a soldier who is wounded or surrendering. At least 50 countries, among them France, Germany, Brazil and Mexico, want a firm timetable; Washington has proposed five years of work on guidelines that would not bind anyone. Because these talks run by consensus, NPR reports there may be a compromise this week: a longer or even open-ended negotiating period, which one campaigner compared to kicking a dangerous can down the road.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6042548", note:"Nov. 16, from Geneva: the conference, the Red Cross's concerns and the national positions."}
  ],
  verdict:"One outlet, reported from Geneva. The U.S., Russian and Israeli positions are described as expected rather than stated by those governments."
},
{
  id:"van-hollen-momentum", cats:["politics"], lead:["politics"], nat:true,
  tags:["congress","us-politics","elections"],
  headline:"Van Hollen took his challenge to Schumer public, and says he is gaining ground",
  dek:"\"I'm the underdog, but we are really moving in the right direction here,\" he told NPR, after a weekend on CNN, ABC and Fox News.",
  body:"Senate leadership races are normally settled in private. Sen. Chris Van Hollen of Maryland argued that the midterms were a populist rejection of Trump rather than a win engineered by Washington Democrats, and that two incoming senators, Abdul El-Sayed of Michigan and Peggy Flanagan of Minnesota, \"would not be there if the current majority leader had his way.\" He said leaders should stay out of contested primaries, pointed to the PRO Act never getting a floor vote, and opposed any further funding for the war in Iran in December. On Israel he drew a sharper line than Schumer: \"I certainly oppose the idea of an American taxpayer blank check to the government of Israel, regardless of its actions.\" Schumer says he already has the votes. Van Hollen needs close to 30, a majority of the caucus, in a secret ballot.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041687", note:"Nov. 16: the Morning Edition interview and the arithmetic of the leadership vote."}
  ],
  verdict:"One outlet, and it is an interview, so the claims about momentum are Van Hollen's own. The ballot is secret, so neither candidate's count can be checked."
},
{
  id:"lindsay-clancy-retrial", cats:["us","health"], lead:[],
  tags:["courts","health"],
  headline:"Lindsay Clancy will be tried again, and the new trial is set for March 29, 2027",
  dek:"Prosecutors made no change to the three first-degree murder charges at Monday's hearing. Her first trial ended in a mistrial in September.",
  body:"\"Given what the charges are, it requires a jury trial,\" Assistant District Attorney Jennifer Sprague told Judge William Sullivan in Plymouth, Massachusetts. Clancy's attorney, Kevin Reddington, read that as the answer: \"I think you can read between the lines that when they say that the case is going to require a jury, that it's an indirect comment from the DA that they intend to proceed on first-degree murder indictments.\" There had been speculation that the mistrial might push prosecutors toward lesser charges, such as manslaughter or second-degree murder, that would not need a jury. Sullivan declared the mistrial on Sept. 4 after five weeks of testimony and seven days of deliberations; jurors said a lone holdout refused to join the other 11 in finding Clancy not guilty of murder. Clancy, 36, did not testify, but her attorneys did not deny that she killed her three children at the family's home in Duxbury in January 2023, arguing she should not be held criminally responsible because she was suffering from severe postpartum psychosis. Sullivan has denied defense motions to dismiss the charges on double jeopardy grounds, to enter a required finding of not guilty, and to examine the holdout juror's questionnaire.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-5983473", note:"Nov. 16: the March 29, 2027 trial date, Monday's hearing, the September mistrial and the defense motions."}
  ],
  verdict:"One outlet. That prosecutors will again seek first-degree murder is Reddington's reading of a procedural remark, not a statement from the district attorney's office."
},
{
  id:"grammy-noms-2027", cats:["culture"], lead:["culture"],
  tags:["music"],
  headline:"RAYE leads the 2027 Grammy nominations with 11, tying Beyoncé's record for a woman",
  dek:"Rosalía is next with nine, a week after her album Lux won album of the year at the Latin Grammys.",
  body:"RAYE's \"Where Is My Husband!\" is up for record and song of the year, and her album This Music May Contain Hope. for album of the year, the first time she has been nominated in any of the three. She has 15 career nominations and has never won. Ella Langley, Miranda Lambert, Olivia Rodrigo and Phoebe Bridgers each have seven; Langley's \"Choosin' Texas\" has held No. 1 on the Billboard pop chart for 27 weeks this year. Of the eight album of the year nominees, only Taylor Swift and Bruno Mars have won the award before, and Mars is the only man in the category. Beyoncé picked up her 100th career nomination. The ceremony is Feb. 7, 2027, in Los Angeles.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037518", note:"Nov. 16: the nomination counts, the full category lists and RAYE's record-tying total."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/arts/raye-leads-2027-grammy-nominations-as-women-dominate-top-categories", note:"Nov. 16: the same counts, Beyoncé's 100th nomination and the ceremony details."}
  ],
  verdict:"Two independent outlets, an NPR staff report and an AP wire story, with matching counts from the Recording Academy's announcement. NPR does not list Leon Thomas's six nominations, which the AP does."
},
{
  id:"cop31-colombia", cats:["climate","world"], lead:["climate"],
  tags:["climate","energy"],
  headline:"The coalition for moving off fossil fuels is going on without Colombia, its original champion",
  dek:"Ireland and Tuvalu are taking over, and the group will publish a progress report at COP31 this week.",
  body:"Fifty-seven countries sent representatives to the founding meeting in Santa Marta, Colombia, in April, out of frustration at the slow pace of international efforts; the COP28 agreement to transition away from fossil fuels set no timetable. Colombia pulled out after President Abelardo de la Espriella took office in August promising to revive oil and gas exploration; his environment minister argues more natural gas would cut emissions by displacing dirtier fuels. Ireland's climate department said \"this process is bigger than any one country,\" and Colombia's former environment minister, Irene Velez, said \"Santa Marta has a life of its own, beyond the change of government in Colombia.\" One researcher, Joeri Rogelj of Imperial College London, was blunt about the voluntary road map that Brazil's COP30 presidency developed: it is \"more a transitioning mood board than a map that one can use to navigate this transition.\" Natalie Jones of the International Institute for Sustainable Development counted 23 countries that have announced road maps or plans to write them.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/coalition-to-move-away-from-fossil-fuels-presses-ahead-without-colombia-its-original-champion", note:"Nov. 16: Colombia's withdrawal, the handover to Ireland and Tuvalu, and the researchers' assessments."}
  ],
  verdict:"One outlet (an AP report). Colombia's environment ministry and presidential office did not answer questions about the withdrawal."
},
{
  id:"cte-tau-biomarker", cats:["health","tech"], lead:["health"],
  tags:["health","science","nfl"],
  headline:"A blood marker used for Alzheimer's turned up a possible clue for diagnosing CTE in the living",
  dek:"Today CTE can only be confirmed by examining the brain after death.",
  body:"Researchers at Washington University in St. Louis were studying a tau fragment called eMTBR-tau243 in autopsy samples when they found a patient with high levels who had advanced CTE rather than Alzheimer's. Testing stored blood from 11 people classified as having CTE, they found the marker ran higher in those with advanced CTE than in healthy people, though it could not reliably pick out early-stage cases. A neuropathologist not involved in the work, Dr. Rudolph Castellani of Northwestern, called it interesting but very preliminary, and a coauthor, Chihiro Sato of WashU, stressed that much more research is needed. Abnormal tau shows up in several brain diseases, which is part of what makes CTE hard to pin down. The findings were published in JAMA late Friday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/science/preliminary-study-finds-a-clue-in-the-quest-to-help-diagnose-cte-in-the-living", note:"Nov. 16: the finding, the sample size and the cautions from both an outside expert and the authors."}
  ],
  verdict:"One outlet. Eleven people is a very small sample; an independent expert called for far larger studies, and a coauthor said much more research is needed."
},
{
  id:"voyager-light-day", cats:["tech"], lead:[],
  tags:["space","science"],
  headline:"On Wednesday Voyager 1 will be a full light-day from Earth",
  dek:"That is more than 16 billion miles, after nearly 50 years of travel.",
  body:"The spacecraft launched on Sept. 5, 1977, flew past Jupiter and Saturn, and in 1998 overtook Pioneer 10 to become the most distant human-made object. NASA is asking people to flash Voyager's call sign, V-G-R, in Morse code on Tuesday night with a flashlight or phone. Two instruments are still running, one measuring magnetic fields and one listening for plasma waves; NASA switched off a third this year to save power, which scientists said could keep the probe alive longer. It also carries the Golden Record, with 115 images, natural sounds and greetings in 35 languages.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041716", note:"Nov. 15: the milestone, its exact timing and the NASA celebration."}
  ],
  verdict:"One outlet, reporting NASA's plans. The milestone is a projection, timed to 5:16 a.m. ET Wednesday. NPR also gives the travel time as 49 years, two months and 11 days, which does not reach Wednesday from the Sept. 5, 1977 launch, so that figure is left out here."
},
{
  id:"peoria-ethanol-bomb", cats:["us"], lead:[], locs:["il"],
  tags:["public-safety"],
  headline:"A bomb left near a Peoria ethanol plant forced evacuations around it",
  dek:"The device was found Friday afternoon at the BioUrja Renewables facility and has since been \"rendered safe.\"",
  body:"Everyone within a mile was still under an evacuation notice on Saturday morning while officers searched the site for other devices and for evidence, and shelters were opened for people who could not go home. \"This is a credible threat,\" Peoria Police Chief Brad Dixon told reporters after midnight. \"We need to take the blast radius seriously.\" Mayor Rita Ali told WMBD-TV that the plant holds ethanol and other highly combustible chemicals. The FBI is investigating and has not said more; no arrests have been made and no injuries have been reported. The plant sits on the Illinois River, about 150 miles southwest of Chicago.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/g-s1-153781", note:"Nov. 14: the device, the evacuation zone and the police and FBI statements."}
  ],
  verdict:"One outlet (an AP report), written Saturday. Who left the device, and why, is unknown."
},
{
  id:"quantum-campus-ballot", cats:["business","tech"], lead:["business"], locs:["chicago","il"],
  tags:["local-gov","datacenters","elections"],
  headline:"Three South Side precincts voted against spending $1 billion in public money on the quantum campus",
  dek:"Nearly 78% of 1,059 voters said no, and nearly 88% backed a \"complete and transparent\" cleanup of the old steel mill site.",
  body:"Both questions were put on the ballot in one 7th Ward and two 10th Ward precincts by Southside Together, which opposes the project; Block Club describes the cleanup question as non-binding. Related Midwest and CRG are building Quantum Shore Chicago on the former U.S. Steel South Works. Public support so far includes $500 million from the state for the quantum campus, $200 million for the Chicago Quantum Exchange, a $99 million state grant for cryoplant infrastructure, $20 million from the county, $5 million from the city and an estimated $175 million in county property tax breaks over 30 years; IBM has agreed to create 750 jobs for about $19 million in state tax credits. The cleanup, approved by the Illinois EPA last year, includes nearly two miles of slurry walls to contain areas polluted by petroleum, and a horizontal barrier across the whole site to hold back heavy metals such as arsenic, chromium and manganese. The developers say dust monitors are installed and that testing found the metals unlikely to migrate; other neighbors have welcomed the project and the investment it brings. \"Nobody asked me my opinion before they started this construction,\" said Stephanie Williams, a homeowner in the 7th Ward precinct. Alds. Greg Mitchell and Peter Chico, who both support the project and face reelection in February, did not respond to Block Club.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/16/quantum-campus-neighbors-dont-want-1-billion-in-public-funds-spent-on-south-side-megaproject/", note:"Nov. 16: the vote totals, the public subsidies and the cleanup plan."}
  ],
  verdict:"One outlet. The results are preliminary, the questions were non-binding, and they were asked in three precincts, not citywide."
},
{
  id:"gardiner-45th-ward", cats:["politics"], lead:[], locs:["chicago"],
  tags:["local-gov","elections"],
  headline:"Ald. Jim Gardiner drew two challengers in the 45th Ward",
  dek:"Leah Pouw and S Gronkiewicz-Doran filed petitions for the Feb. 23 ballot.",
  body:"Gardiner, a former Chicago Fire Department firefighter and EMT first elected in 2019, is seeking a third term in a ward covering parts of Old Irving Park, Portage Park, Jefferson Park and Gladstone Park. He won a 2023 runoff with about 55% after a first term that included an FBI inquiry; the Board of Ethics found 10 violations and fined him $20,000 over a ticketing complaint, and he was cleared on appeal last June, after which he sued the city for $1 million over the ruling. Pouw, who runs a consulting firm and is a visiting research coordinator at the University of Illinois Urbana-Champaign's School of Social Work, is campaigning on small business, infrastructure and transparency. Gronkiewicz-Doran, a corporate attorney and organizer, is running on anti-corruption, street safety and labor, and would be the first transgender member of the City Council. Both criticized Gardiner for not publicly condemning immigration raids after last year's clash in Old Irving Park.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/16/ald-jim-gardiner-facing-2-challengers-in-45th-ward-race/", note:"Nov. 16: the filings, Gardiner's record and the challengers' platforms."}
  ],
  verdict:"One outlet. Petitions can still be challenged, so the final ballot is not set."
},
{
  id:"blue-line-california-elevators", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov"],
  headline:"The California Blue Line station is finally getting elevators",
  dek:"The $40 million rebuild has been in the works since 2022. Construction is not due to start until late 2027.",
  body:"The Logan Square station, built in 1895 and renovated in 2015, has one entrance, no elevator and lacks accessibility features many other \"L\" stations have, despite more than 1.12 million riders in 2025. The plan adds two elevators, new stairs, ADA-compliant doors, longer platforms and canopies, better lighting and a permanent second entrance on St. Georges Court, which riders will use while the California entrance is closed. Money comes from the Illinois Department of Transportation and local tax-increment financing. The CTA's acting president, Nora Leerhsen, said an accessible system \"gives more people the freedom to travel independently.\" The project is part of a program meant to make every station accessible by 2040.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/16/california-blue-line-station-will-finally-get-elevators-new-stairs-in-40-million-revamp/", note:"Nov. 16: the contract, what the project includes and the funding sources."}
  ],
  verdict:"One outlet. The CTA did not give a construction timeline beyond a late-2027 start."
},
{
  id:"illinois-app-violence-resources", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","education"],
  headline:"The Illinois app now has a section for students dealing with sexual or dating violence",
  dek:"Four paths: talk to someone confidentially, file a report, support a friend, or \"I'm not sure yet.\"",
  body:"The section launched this fall, built by the Violence Prevention Research Lab under social work professor Rachel Garthe. It points students to the Women's Resources Center, McKinley Health Center, the Counseling Center, Rape Advocacy, Counseling, & Education Services and Courage Connection, or to the Title IX office and UIPD for a report. A \"safety exit\" button jumps straight back to the app's home screen. Graduate student Brooke Swaback, whose own research found students are far likelier to tell a friend or partner than to use a university service, said the aim was \"to really close that gap with students and resources.\" A 2019 campus report found 57.1% of students who said they had experienced sexual misconduct had told no one before the survey. In surveys after outreach presentations, 96% of students already had the app and 62% did not know the section existed.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/research/2026/11/16/gender-violence-resources-app/", note:"Nov. 16: the new section, the research behind it and the outreach survey figures."}
  ],
  verdict:"One outlet. The survey numbers come from the lab's own presentations rather than an independent study."
}
]
};

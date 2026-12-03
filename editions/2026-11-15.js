/* The Thread, edition of Sunday, Nov 15, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-15",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Investigators are examining two routers in Arkansas and Texas to find the root cause of Friday's ground stop, and President Trump broke two days of silence on it to ask Congress for air traffic control money. Democrats now look set to control more state legislatures than Republicans, ending a Republican run that began in 2010, and in Chicago, O'Hare and Midway are getting back to normal.",
stories: [
{
  id:"ground-stop-routers", cats:["top","us","politics"], lead:["top","us"], nat:true,
  tags:["travel","transit","congress"],
  headline:"Officials examine two routers as Trump breaks his silence on the ground stop",
  dek:"The trouble began when a router was switched on in El Dorado, Arkansas, and then a problem surfaced at an FAA site in Amarillo, Texas, Transportation Secretary Sean Duffy said.",
  body:"Contractor L3Harris has taken the routers from the two sites and is running \"deep diagnostics,\" Duffy posted. On five Sunday news shows he said the cause is still being determined, and that the administration feels \"pretty good\" it wasn't a hack because intelligence agencies aren't seeing the usual signs of one. Trump, who had said nothing publicly about the ground stop since Friday, posted that the upgrade shouldn't be done in \"drips and drabs\" and asked Congress to approve the money. Congress gave the FAA $12.5 billion last year, which Duffy calls a down payment; the White House wants $30 billion more. Duffy said flights should be at full capacity by Monday. On Sunday about 5.2% of scheduled flights were canceled, compared with an average of 3.4% before Friday.",
  fc:"warn", fcLabel:"Same wire service",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-breaks-silence-on-nationwide-ground-stop-and-demands-more-money-from-congress", note:"Nov. 15: the two routers, Duffy's interviews and Trump's posts."},
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/15/ohare-midway-airports-returning-to-normal-service-sunday-after-nationwide-ground-stop/", note:"Nov. 15: Sunday's cancellation figures and the $30 billion request."}
  ],
  verdict:"Two outlets, but not fully independent: Block Club's account of the cause repeats AP's wording word for word, and the PBS story is AP's. The cause is still under investigation."
},
{
  id:"ohare-midway-recovery", cats:["us"], lead:[], locs:["chicago","il"],
  tags:["travel","transit"],
  headline:"O'Hare and Midway are getting back to normal after the ground stop",
  dek:"On Sunday morning 53 O'Hare departures were canceled and 120 delayed, and Midway had 16 cancellations.",
  body:"Officials expect airline schedules to fully recover by the end of Sunday, well before Thanksgiving travel. Airlines must offer a free rebooking or a full refund for canceled flights, and some are waiving change fees for trips into Sunday or Monday. The FAA's Bryan Bedford apologized to stranded travelers, saying flights were grounded \"out of an abundance of caution.\" Officials and Microsoft said there was no indication Thursday's Microsoft outage was related.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/15/ohare-midway-airports-returning-to-normal-service-sunday-after-nationwide-ground-stop/", note:"Nov. 15: the O'Hare and Midway numbers and what travelers can ask for."}
  ],
  verdict:"One outlet. Flight numbers change through the day; check your airline for your own flight."
},
{
  id:"nvidia-megaspeed", cats:["tech","business","world"], lead:["tech","business"], region:"asia",
  tags:["tech","ai","markets","asia"],
  headline:"Megaspeed says Alice Huang left last year, and Bessent says Nvidia needs \"a dramatic shake-up\"",
  dek:"The Singapore cloud company, accused of routing Nvidia chips to China, has opened an internal investigation.",
  body:"Megaspeed said Huang, whose relationship with former Nvidia CEO Jensen Huang raised national security concerns, left on Aug. 30, 2025, and that reports about its business are \"not supported by verifiable evidence.\" Singapore says it began investigating the company in February 2025; it held her passport last year but later found insufficient evidence that she had committed a crime. Treasury Secretary Scott Bessent said on Fox News that whether she is a spy \"doesn't matter to me\"; what matters is whether Nvidia had a culture of following export rules. He said the board should look outside the company for a new CEO.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/megaspeed-says-alice-huang-left-in-2025-as-company-conducts-internal-probe-over-nvidia-fallout", note:"Nov. 15: Megaspeed's statement, Singapore's investigation and Bessent's interview."}
  ],
  verdict:"One outlet (an AP report). Megaspeed did not address specific allegations, and the espionage claims remain unproven."
},
{
  id:"state-legislatures-flip", cats:["politics","us"], lead:["politics"], nat:true,
  tags:["state-politics","elections"],
  headline:"Democrats ended Republicans' long hold on state legislatures",
  dek:"With some votes still being counted, Democrats look likely to control 24 legislatures to Republicans' 22.",
  body:"Republicans had controlled 28 going in, a dominance that began in 2010. Pennsylvania Democrats won the state Senate for the first time since Jimmy Carter was president, and Democrats will run the Texas House for the first time in 24 years. They gained six new trifectas, where one party holds both chambers and the governor's office, including Arizona for the first time since 1966, as well as Pennsylvania, Michigan, Minnesota, Wisconsin and Nevada. The Republican State Legislative Committee blamed an anti-incumbent mood and heavy Democratic spending; its Democratic counterpart said the wins showed what is possible when statehouses are central to a national strategy.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039175", note:"Nov. 15: NPR's count of legislative results and both parties' committees."}
  ],
  verdict:"One outlet, using its own tally and the National Conference of State Legislatures'. Final numbers could change as counting ends."
},
{
  id:"east-potomac-golf", cats:["politics"], lead:[],
  tags:["courts","golf"],
  headline:"A judge blocked the closing of a Washington public golf course Trump wants to rebuild, and he vowed to appeal",
  dek:"East Potomac Golf Links was due to close Sunday for 15 months. The order keeps it open through Nov. 28; repairs and planning can continue.",
  body:"U.S. District Judge Ana Reyes ruled Saturday for the DC Preservation League and two local golfers, who say turning the course into a championship venue would make it unaffordable, which Trump denies. Trump's own social media posts announcing the closing date weighed heavily in her decision, since they suggested the plan was final. On Sunday Trump called it a \"highly destructive and political decision\" and said his administration would appeal quickly.",
  fc:"warn", fcLabel:"Same wire service",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/judge-temporarily-blocks-trump-from-moving-ahead-on-d-c-public-golf-course-redevelopment", note:"Nov. 15: the judge's order and her reasoning."},
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6041152", note:"Nov. 15: Trump's response and plan to appeal."}
  ],
  verdict:"Two outlets carrying the same Associated Press reporting, so not independent."
},
{
  id:"new-orleans-tanker", cats:["us"], lead:[],
  tags:["transit","courts"],
  headline:"New Orleans's port sued the owners of the tanker that knocked a docked river cruise ship on its side",
  dek:"All of the nearly 200 people aboard the American Heritage survived Friday's crash on the Mississippi.",
  body:"The tanker Atlantic Asphalt hit the paddleboat as passengers were getting off, leaving it on its side and partly underwater; more than 100 people were pulled from the river, and the mayor called it \"the miracle on the Mississippi.\" The port accuses the tanker's owner and manager of negligence and is seeking at least $1 million, and a federal judge approved seizing the tanker. The Coast Guard said the tanker seemed to have a steering problem and that an estimated 160,000 gallons of fuel are aboard the cruise ship. The NTSB has the voyage data recorder.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041677", note:"Nov. 15: the lawsuit, the rescue and the investigation."}
  ],
  verdict:"One outlet. The cause is unconfirmed until the NTSB reports."
},
{
  id:"ebola-congo", cats:["world","health"], lead:["world","health"], region:"africa",
  tags:["africa","public-health"],
  headline:"Six months in, Congo's Ebola outbreak is still out of control",
  dek:"More than 11,000 cases have been recorded, and nearly half of those infected have died.",
  body:"It is the deadliest of Congo's 17 Ebola outbreaks and on track to pass the death toll of the West African outbreak of 2014 to 2016, which killed 11,000 people. It has spread to eight of 26 provinces, and the Africa CDC says 80% of new cases are found outside health surveillance. Health workers have gone on strike over months of unpaid wages, and the Africa CDC has raised concerns about more than $700 million in aid that is unaccounted for. Children accounted for 35% of deaths through Nov. 4, UNICEF says.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/ebola-outbreak-remains-out-of-control-in-congo-6-months-into-response", note:"Nov. 15, from Bunia: case counts, the response and its funding."}
  ],
  verdict:"One outlet (an AP report) drawing on government, Africa CDC and UNICEF figures."
},
{
  id:"asean-manila", cats:["world"], lead:[], region:"asia",
  tags:["asia","diplomacy"],
  headline:"Southeast Asian leaders opened their summit in Manila, with Trump arriving Tuesday",
  dek:"The war in the Middle East tops the agenda, according to draft statements seen by the AP.",
  body:"The leaders are also expected to call for peaceful resolution of disputes in the South China Sea and the civil war in Myanmar. Trump will join three meetings Tuesday, including one with Japan, Australia and India, and meet Marcos on Wednesday before going on to China's APEC summit. An analyst said the midterm losses will follow him and make China even less likely to compromise.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/southeast-asian-leaders-open-annual-summit-with-major-conflicts-and-their-impact-topping-the-agenda", note:"Nov. 15, from Manila: the agenda and Trump's schedule."}
  ],
  verdict:"One outlet (an AP report), based partly on draft statements that could change."
},
{
  id:"pope-leo-peru", cats:["world","culture"], lead:["culture"], region:"americas",
  tags:["americas","religion"],
  headline:"Pope Leo crossed Peru, from the Andes to the Amazon, near the end of his trip home",
  dek:"He stopped in Cusco, then flew to Pucallpa, where illegal mining and deforestation threaten Indigenous communities.",
  body:"In Peru, his adopted homeland, Leo linked caring for the most vulnerable with caring for the environment, echoing Pope Francis. In Cusco, more than 11,000 feet up, he praised processions and festivals as ways of passing on the faith. The 71-year-old is still recovering from lung cancer surgery.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/pope-crosses-peru-in-the-finale-of-a-trip-home-to-visit-flock-high-in-andes-and-deep-in-amazon", note:"Nov. 15, from Cusco: the visit and his remarks."}
  ],
  verdict:"One outlet (an AP report)."
},
{
  id:"new-mexico-childcare", cats:["education","us"], lead:["education"],
  tags:["family","education","state-politics"],
  headline:"A year into free childcare for every family, New Mexico doesn't have enough spots",
  dek:"Parents call it life-changing, but some wait months: one Santa Fe center has nearly 700 children on its waitlist.",
  body:"New Mexico became the first state to offer free childcare regardless of income, paid for partly by oil and gas money in a state fund that voters tapped in 2022. About half of the state's roughly 67,000 children 5 and under are enrolled, and officials say it needs to grow, which means finding more workers and slots. Because inflation passed 3%, families earning over $198,000 for a household of four will soon owe a copay of up to $148.50 a month.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040194", note:"Nov. 15, from Santa Fe: families, waitlists and the state's numbers."}
  ],
  verdict:"One outlet, with figures from the state."
},
{
  id:"being-heumann", cats:["culture"], lead:[],
  tags:["movies","education"],
  headline:"A new film about Judy Heumann introduces the mother of the disability rights movement",
  dek:"Being Heumann, from director Siân Heder, is in theaters and streaming on Apple TV.",
  body:"In 1977, Heumann and Kitty Cone led a nearly month-long sit-in at a federal building in San Francisco, which won the rules that made Section 504, the first civil rights protection for disabled people, enforceable. Her friend Joe Shapiro says the generation that grew up under the ADA sees it as \"a floor, not a ceiling,\" and young activists told NPR they are pushing back against Trump administration efforts to roll back Section 504 protections.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6002935", note:"Nov. 15: the film, the 1977 sit-in and today's activists."}
  ],
  verdict:"One outlet, built on interviews with Heumann's friend and with activists."
},
{
  id:"metra-holiday-trains", cats:["culture"], lead:[], locs:["chicago"],
  tags:["transit","festivals"],
  headline:"Tickets for Metra's Holiday Trains go on sale Monday at noon",
  dek:"The decorated trains run on four dates in December, and Metra expects them to sell out fast.",
  body:"Rides are Dec. 5, 12, 13 and 19 on different lines; trains on the Metra Electric line stop at a \"winter wonderland\" at Millennium Station. Tickets are $10, up to five per purchase.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/15/metra-holiday-train-tickets-go-on-sale-monday-and-will-likely-sell-out-fast/", note:"Nov. 15: the dates, lines and prices."}
  ],
  verdict:"One outlet, drawing on Metra's own website."
},
{
  id:"logan-square-heller", cats:["culture"], lead:[], locs:["chicago"],
  tags:["local-gov"],
  headline:"Logan Square honored Mark Heller at the skate park he fought for, and the park will carry his name",
  dek:"Heller, a neighborhood activist who died last month at 73, spent over 20 years on the park under the Kennedy Expressway.",
  body:"Friends gathered at Logan Boulevard Skate Park on Saturday to share stories and toast him with Malört, followed by a cleanup organized by rapper Taylor Bennett, who never met Heller. The park's committee will now call it the Dr. Mark Heller Skate Park at Logan Boulevard. Logan Laurie, who founded Logan Square Skate and led a newer push to fix the run-down park, said Heller became like family.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/15/logan-square-neighbors-honor-late-activist-mark-heller-by-cleaning-up-skate-park-he-founded/", note:"Nov. 15: the celebration of life and cleanup."}
  ],
  verdict:"One outlet."
}
]
};

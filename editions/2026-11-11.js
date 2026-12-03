/* The Thread, edition of Wednesday, Nov 11, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-11",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Democrat Scott Colom won Mississippi's Senate race, the first Democrat the state has sent to the Senate in decades, and Russia and Ukraine agreed to a large prisoner swap as talks in Abu Dhabi ended without a breakthrough. On campus, a false bomb threat cleared an exam at Foellinger Auditorium, and No. 3 Illinois took its first loss of the season, at Texas Tech.",
stories: [
{
  id:"mississippi-colom-wins", cats:["top","politics","us"], lead:["top","politics"], nat:true,
  tags:["elections","us-politics"],
  headline:"Scott Colom won Mississippi's Senate race, the closest in the country",
  dek:"The Associated Press called it Wednesday as late ballots pushed his lead to nearly 5,000 votes. NPR reports that Sen. Cindy Hyde-Smith has called to concede.",
  body:"Colom, a district attorney who started as a long shot, will be the first Democrat elected to the Senate from Mississippi since 1982 and the first Black senator from the state since Reconstruction. Trump won Mississippi by more than 22 points in 2024; PBS credited a surge in Black voters and the nationwide wave. Mississippi has no recount law, and before the call the state Republican Party said it was looking at legal options, so NPR's reporter expects some legal action eventually. Democrats will hold at least 55 Senate seats next year, with Alaska's race still uncalled.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037840", note:"Nov. 11: the AP call, the historic firsts, Hyde-Smith's concession call and the recount question."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-democrat-scott-colom-defeats-mississippi-sen-cindy-hyde-smith", note:"Nov. 11: the call, the margin, Trump's 2024 margin and the Senate count."}
  ],
  verdict:"Both outlets report the AP call and the margin of about 5,000 votes. They describe the first part of the record differently: NPR says the first Democrat since 1982, PBS says in more than 35 years. Both fit."
},
{
  id:"iran-plot-indictment", cats:["top","world","us"], lead:["world"], region:"europe", nat:true,
  tags:["military","public-safety","mideast"],
  headline:"An indictment alleges Iran-backed plotters targeted Jewish sites in Europe and a U.S. air base in England",
  dek:"Prosecutors say three men tied to Iran's Revolutionary Guard and an Iraqi militia were behind attacks in Europe and a plot against a British air base.",
  body:"Federal prosecutors in Manhattan say the men worked for Iran's Islamic Revolutionary Guard Corps and the Iraq-based militia Kataib Hezbollah. PBS reported that the alleged organizer, arrested in Turkey in August and extradited, kept directing militants in Britain from a federal detention center in Brooklyn, using code words with his family. The alleged plot against RAF Fairford, where the U.S. had stationed bombers used against Iran, was stopped in late September; the plotters had surveilled the base and bought shrapnel and chemicals, according to the charges. On Wednesday, Iran's top security official warned it would strike U.S. bases beyond the Gulf, including in Europe, if U.S. airstrikes resume.",
  fc:"warn", fcLabel:"Two outlets, details differ",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/indictment-sheds-light-on-alleged-iran-backed-plots-across-u-s-and-europe", note:"Nov. 11: the indictment's details, the jail calls, the Fairford plot and Iran's warning."},
    {name:"NPR Up First", url:"https://text.npr.org/g-s1-152949", note:"Nov. 11: the three indictments, the groups named and the September plot against the base."}
  ],
  verdict:"Both outlets describe the same indictment and the Fairford plot, but they disagree on a central detail. They give the alleged organizer different names and places (PBS says he directed the plot from a Brooklyn jail, while NPR's correspondent says he was operating from Iran at the time), so this summary names no one. These are charges, not convictions."
},
{
  id:"hegseth-tomb-sentinel", cats:["politics","us"], lead:[], nat:true,
  tags:["military","us-politics"],
  headline:"A day after the impeachment vote, an Army sentinel scolded Hegseth's group at the Tomb of the Unknown Soldier",
  dek:"They had been taking photos and talking near the tomb after Trump's Veterans Day wreath-laying.",
  body:"As the group walked away laughing and talking, the sentinel called out that all visitors must keep \"an atmosphere of silence and respect.\" It was Hegseth's first public outing since narrowly surviving the impeachment effort in the House the night before. PBS reported that 18 lawmakers missed that vote, including 11 Democrats, but that the outcome would have been the same if every Democrat had been there. At the cemetery, Trump defended the war in Iran, saying he wants \"total victory.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-democrat-scott-colom-defeats-mississippi-sen-cindy-hyde-smith", note:"Nov. 11 news wrap: the sentinel, the missed votes and Trump's remarks at Arlington."}
  ],
  verdict:"A short news-wrap item from one outlet. PBS does not say who else was in the group."
},
{
  id:"white-house-oversight-letter", cats:["politics","us"], lead:[], nat:true,
  tags:["congress","us-politics","courts"],
  headline:"The White House warned House Democrats that aggressive oversight \"may cross the line\" into crime",
  dek:"The top White House lawyer wrote to Rep. Robert Garcia, the likely next Oversight chair, as Justice Department officials resign.",
  body:"The letter says aggressive oversight of the administration \"may cross the line into blatant criminality.\" New York Times reporter Devlin Barrett told PBS the letter means little legally but signals that the White House intends to fight every subpoena. PBS's anchor said Attorney General Todd Blanche had likened some Democratic talk of investigations to threats that could be crimes. Barrett said it would be very hard to build a criminal theory against a congressional investigation, PBS also asked about several high-profile Justice Department resignations since the election; Barrett said such departures are not unusual after an election, but this department is different.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/white-house-threatens-democrats-over-plans-to-investigate-trump-officials", note:"Nov. 11: the letter and an interview with Devlin Barrett of The New York Times."}
  ],
  verdict:"One outlet, and an interview: the legal assessment is one reporter's. The White House's own case for the letter is not given."
},
{
  id:"ukraine-prisoner-swap", cats:["top","world"], lead:[], region:"europe",
  tags:["diplomacy","europe","military"],
  headline:"Russia and Ukraine agreed to a large prisoner swap as talks ended without a breakthrough",
  dek:"U.S. envoys Jared Kushner and Steve Witkoff go next to Moscow to meet Vladimir Putin, then to Ukrainian President Volodymyr Zelenskyy.",
  body:"Kushner called it \"the biggest humanitarian release of prisoners,\" with numbers to be finalized; Russia's lead negotiator said the agreement was \"in principle,\" and a Russian official said the swap could happen in two or three weeks. The sides remain far apart on the territory Russia occupies, postwar security guarantees and Europe's role. Wednesday's session lasted just under two hours. Zelenskyy told Denmark's parliament that \"Europe must be at the table,\" and PBS reported the envoys hope to persuade Putin to include Europe.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR (from The Associated Press)", url:"https://text.npr.org/g-s1-152954", note:"Nov. 11, from Abu Dhabi: the prisoner agreement, the remaining hurdles and the envoys' next stops."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-democrat-scott-colom-defeats-mississippi-sen-cindy-hyde-smith", note:"Nov. 11 news wrap: the swap, Zelenskyy in Copenhagen and the Putin meeting."}
  ],
  verdict:"An AP wire story and PBS agree on the swap, the lack of a breakthrough and the trip to Moscow. The size and timing of the swap are still estimates."
},
{
  id:"doj-bannon-conviction", cats:["us","politics"], lead:["us"], nat:true,
  tags:["courts","us-politics"],
  headline:"The Justice Department asked a court to erase Steve Bannon's contempt conviction",
  dek:"Legal experts say it fits a pattern of dropping cases against Trump allies with no one left to argue the other side.",
  body:"A jury convicted Bannon of contempt of Congress for defying a subpoena from the House committee on the Jan. 6 attack, and an appeals court upheld the verdict. Now the department wants the case dropped \"in the interests of justice,\" arguing Bannon believed he was protected by executive privilege, and Bannon's lawyers do not object. A judge still has to rule. Critics say that leaves no opposing party in the case, breaking with the courts' tradition of hearing both sides; in April, the department asked to vacate the convictions of about a dozen Oath Keepers and Proud Boys leaders. The Justice Department did not respond to NPR's request for comment.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-152713", note:"Nov. 11: the motion in Bannon's case and legal experts' criticism."}
  ],
  verdict:"One outlet. The criticism comes from legal experts NPR interviewed; the Justice Department and Bannon's lawyers did not comment."
},
{
  id:"gas-under-four", cats:["business"], lead:["business"], nat:true,
  tags:["energy","personal-finance"],
  headline:"Gas averages $3.94 a gallon, and it's the season and oil prices, not the election",
  dek:"Prices fell about 40 cents in a month, much of it in the past two weeks. AAA says they are still the highest ever for this time of year.",
  body:"GasBuddy's Patrick De Haan called the idea that the election caused the drop \"a myth.\" Demand falls after summer, refinery maintenance wraps up, and the cheaper winter blend arrives; this year regulators moved the switch up to Sept. 1, citing prices driven up by the war in Iran. The biggest factor, Rystad Energy's Jorge León told NPR, is that Brent crude has fallen to about $90 a barrel.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037588", note:"Nov. 11: AAA's average and analysts on why prices are falling."}
  ],
  verdict:"One outlet, quoting industry analysts. Prices change daily."
},
{
  id:"kennedy-arch-lawsuit", cats:["us","culture"], lead:[], nat:true,
  tags:["courts","art"],
  headline:"Nine Kennedys sued to stop Trump's arch near Arlington, saying it would shadow JFK's grave",
  dek:"The 250-foot arch would block sight lines from the Eternal Flame, the family says. Trump says it will honor veterans.",
  body:"The plaintiffs include children of Robert F. and Ethel Kennedy and a son of Edward M. Kennedy; Health Secretary Robert F. Kennedy Jr. did not join. Max Kennedy told NPR the family is protecting the cemetery from \"the arbitrary, capricious vanity of one man\" and said the plan should go to Congress. A White House spokesperson called the lawsuit unfortunate and said the arch is meant to honor those buried at Arlington. Trump made the case for it in his Veterans Day remarks at the cemetery. The family is asking to join an existing federal suit, and a judge has already blocked construction for two weeks while she weighs the challenges.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037372", note:"Nov. 11: the lawsuit, who joined it, and the White House's response."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-democrat-scott-colom-defeats-mississippi-sen-cindy-hyde-smith", note:"Nov. 11 news wrap: the suit and Trump's remarks at Arlington."}
  ],
  verdict:"Both outlets report the lawsuit and its main claim. The family's quotes and the White House response come from NPR."
},
{
  id:"ss-united-states-reef", cats:["us","culture"], lead:["culture"],
  tags:["travel","nature"],
  headline:"The SS United States, once the fastest ocean liner, was sunk to make what is expected to be the world's largest artificial reef",
  dek:"It crossed the Atlantic in under four days. On Wednesday it took five hours to go down off the Florida Panhandle.",
  body:"Launched in 1951 and longer than the Titanic, the ship carried four presidents, the Mona Lisa and movie stars before decades of rusting at a dock. Crews pulled plugs from the hull so it would fill without explosives, off Okaloosa County, Fla., which hopes the wreck will draw divers who stay and spend. \"It was way more tragic to see it sitting and rusting,\" one wreck diver told NPR.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6030853", note:"Nov. 11: the sinking, the ship's history and the county's tourism plans."}
  ],
  verdict:"One outlet. \"World's largest\" is what the reef is expected to be, as NPR puts it."
},
{
  id:"ai-swatting", cats:["tech"], lead:["tech"], nat:true,
  tags:["ai","public-safety","cybersecurity"],
  headline:"Swatters are using AI voices to fool 911 dispatchers",
  dek:"The fake calls can now pause and say \"um,\" which makes them much harder to spot, the head of a dispatchers' group says.",
  body:"In August, an AI-generated voice called in a bomb threat to a high school in Yuba County, Calif.; classes were canceled and there was no bomb. Swatting, a hoax emergency report meant to set off a big police response, has long troubled dispatchers, but the head of APCO International, which represents them, said the voices used to be easy to recognize and now sound natural. The calls pull police away from real emergencies, and people have been killed and injured in swatting attacks. In a survey of 766 public safety communications workers published in June, about 14% of dispatchers said they had been targeted with AI tools.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034449", note:"Nov. 11: the Yuba County call and 911 dispatchers' associations on AI voices."}
  ],
  verdict:"One outlet. The 14% figure comes from a survey by a dispatchers' association and a security group."
},
{
  id:"foellinger-swatting", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","public-safety"],
  headline:"A false bomb threat emptied Foellinger Auditorium as an accounting exam began",
  dek:"UIPD says a caller claimed to have guns and pipe bombs inside. It was likely swatting from outside the area.",
  body:"The 911 call came at 6:43 p.m. Wednesday. Officers evacuated the building, searched it and found no credible threat; staff watching campus cameras concluded the caller was probably not local. Students in ACCY 202 had to leave their belongings and wait outside, and professor Julie Shapland said the exam will be rescheduled. An all-clear Illini-Alert went out at 8:01 p.m. The investigation continues.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/crime/2026/11/11/false-bomb-threat-foellinger/", note:"Nov. 11: UIPD's account, the alerts and students' and the professor's accounts."}
  ],
  verdict:"One outlet, relying on UIPD's email. \"Swatting\" is UIPD's suspicion while the investigation continues."
},
{
  id:"illini-lose-texas-tech", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini"],
  headline:"No. 3 Illinois took its first loss of the season, 84-78 at No. 16 Texas Tech",
  dek:"The Illini trailed by 20 at halftime. Their comeback fell short on free throws and defensive rebounding.",
  body:"It was Illinois's first road game, in a loud United Supermarkets Arena, and the team was outmatched in most of the first half. Freshman guard Quentin Coleman scored 19 on 7-for-9 shooting. Senior Andrej Stojaković said the team has to play \"one 40-minute game\" rather than two halves. Illinois is 2-1; Texas Tech is 3-0.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/11/illinois-first-loss-texas-tech/", note:"Nov. 11: the score, the halftime deficit and the players' and coach's comments."}
  ],
  verdict:"One outlet, the student paper. The final score is a matter of record."
},
{
  id:"wicker-park-toilet", cats:["us"], lead:[], locs:["chicago"],
  tags:["local-gov","transit"],
  headline:"Chicago's first self-cleaning public toilet opened in Wicker Park",
  dek:"It's free from 7 a.m. to 7 p.m. at the Polish Triangle, with a 15-minute limit before the door opens and it washes itself.",
  body:"Ald. Daniel La Spata (1st) said the toilet, the first in a pilot that could add more around the city in the next few years, serves older and younger neighbors, people experiencing homelessness and everyone else. It was supplied by JCDecaux, which also makes the city's bus shelters. The first neighbor to use it gave it high marks, though Block Club reports mixed reactions nearby. JCDecaux provides the toilet free under its city contract, but La Spata put $315,659 in ward money toward installation, and an attendant has not yet been hired.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/11/public-toilet-that-cleans-itself-now-open-in-wicker-park-a-first-in-the-city/", note:"Nov. 11: the opening, the rules and the pilot program."}
  ],
  verdict:"One outlet. This toilet's ward-funded cost is given, but not the size or total cost of the citywide pilot."
},
{
  id:"illinois-gop-blue-tsunami", cats:["politics"], lead:[], locs:["il","chicago"],
  tags:["state-politics","elections"],
  headline:"Illinois Republicans are sizing up a worse-than-expected midterm",
  dek:"Gov. JB Pritzker won about 60% of the vote, a modern record for a Democrat, and Republicans lost more Statehouse seats than expected.",
  body:"State party chair Bob Grogan said voters were sending a message about how Republicans govern, punishing them for being distracted and for prices at the pump and the grocery store. Pritzker appears on track to win by about 24 points, double his 2022 margin, and improved in every Chicago-area county. Republican nominee Darren Bailey so far has the second-fewest votes of the party's statewide candidates despite being the best known. Republicans generally agree that unpopular actions by Trump drove many voters to Democrats.",
  fc:"warn", fcLabel:"One newsroom, republished",
  sources:[
    {name:"Capitol News Illinois (via Block Club Chicago)", url:"https://blockclubchicago.org/2026/11/11/illinois-republicans-assess-damage-from-nationwide-blue-tsunami/", note:"Nov. 11: the results and Illinois Republicans' reaction."}
  ],
  verdict:"One newsroom's story, republished by Block Club. Vote totals were still being finalized."
}
]
};

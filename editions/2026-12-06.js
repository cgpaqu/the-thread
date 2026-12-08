/* The Thread, edition of Sunday, Dec 6, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-06",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The military said the F-16 that went down near the Strait of Hormuz on Friday went down after \"incorrect targeting\" by another U.S. aircraft, and the Pentagon will now use that term instead of \"friendly fire.\" Fort Hood families described relief and anguish after Nidal Hasan's execution, a tornado tore through Siloam Springs, Arkansas, and Trump renamed a California national forest for John Wayne.",
stories: [
{
  id:"f16-incorrect-targeting", cats:["top","world"], lead:["top","world"], region:"mideast",
  tags:["mideast","military"],
  headline:"The F-16 that went down near the Strait of Hormuz was the victim of \"incorrect targeting\" by another U.S. aircraft, the military says",
  dek:"The pilot is in good condition. The Pentagon says it will no longer use the term \"friendly fire.\"",
  body:"U.S. Central Command said Sunday that the fighter jet went down Friday after \"incorrect targeting\" by another American aircraft, following multiple drone and missile threats from Iran's Revolutionary Guard toward shipping and U.S. forces in and near the strait. The pilot ejected and is in good condition, and a full investigation is underway. A U.S. official, speaking anonymously because the investigation is ongoing, confirmed to the AP that the jet crashed after being fired on by American forces; Iranian officials had said as much earlier. Chief Pentagon spokesman Sean Parnell said the department will now use \"incorrect targeting\" instead of \"friendly fire\" for attacks on U.S. or allied forces by their own side. It is not the first such incident in the region: Kuwaiti air defenses shot down three F-15Es in March, early in the war. Also Sunday, Central Command said a U.S. aircraft disabled an Angola-flagged tanker, the M/T Fogas, that had tried to breach the U.S. blockade of Iranian ports, with no reported injuries among the crew. CIA Director John Ratcliffe said Saturday that the economic pressure and the blockade would keep wearing Iran down: \"They are going to run out of rope eventually.\"",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/f-16-crashed-near-strait-of-hormuz-after-incorrect-targeting-by-another-u-s-aircraft-military-says", note:"Dec. 6, 4:49 p.m. ET, updated 5:11 p.m.: the AP's report on Central Command's statement."}
  ],
  verdict:"One AP report, built on Central Command's own statement and a U.S. official who confirmed it anonymously."
},
{
  id:"fort-hood-families-react", cats:["us"], lead:["us"], nat:true,
  tags:["military","courts"],
  headline:"Fort Hood families and survivors met Nidal Hasan's execution with relief, anguish and anger",
  dek:"More than 50 of them returned to the base to witness the military's first execution since 1961.",
  body:"More than 50 family members of victims and survivors of the 2009 attack, in which Hasan killed 13 people, returned to Fort Hood for Saturday's execution by firing squad; some watched on closed-circuit video with chaplains nearby, an Army official said, and others chose not to come. Allison Greene, who was 7 when her father, Frederick Greene, was killed, said that after 60 days of grief and uncertainty she felt \"a sense of peace and comfort.\" Alonzo Lunsford Jr., shot seven times during the attack, said it was \"not a day to go out and dance a jig.\" The sister-in-law of Pfc. Francheska Velez, who was killed while pregnant, asked President Trump to count the unborn baby as a 14th victim and to officially call the shooting terrorism. Donna Waddell, whose sister Lt. Col. Juanita Warman was killed, offered condolences to Hasan's family. Retired Master Sgt. Joy Danielle Clark, who was injured, said she and others were \"very reluctant\" to attend but that it was a choice she could finally make for herself, and that it \"should only ever be about justice.\" The Army recorded the execution \"for archival purposes only,\" an official told the AP.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/fort-hood-families-and-survivors-meet-nidal-hasans-execution-with-anguish-and-relief", note:"Dec. 6, 11:54 a.m. ET, from Fort Hood: the AP's interviews with families and survivors."}
  ],
  verdict:"One AP report from Fort Hood, quoting the families and survivors by name. The Army details come from an official speaking anonymously."
},
{
  id:"john-wayne-landmarks", cats:["politics","culture"], lead:["politics"], nat:true,
  tags:["us-politics","movies"],
  headline:"Trump renamed a California national forest and Orange County's highest peak for John Wayne",
  dek:"Days earlier, Orange County voted to take the actor's name off its airport over his racist remarks.",
  body:"At the Reagan National Defense Forum in Simi Valley on Friday, Trump signed an executive order renaming San Bernardino National Forest, east of Los Angeles, as John Wayne National Forest, and directing the Interior Department to rename Santiago Peak, the county's highest point, as John Wayne Peak. Members of Wayne's family joined him on stage. On Tuesday, the Orange County Board of Supervisors voted 3-2 to return the airport to its old name, Orange County Airport, over a 1971 Playboy interview in which Wayne said he believed \"in white supremacy\" until Black people were \"educated to a point of responsibility,\" used a homophobic slur, and said he felt no remorse over Native Americans losing their land. Trump called the vote \"terrible\" and said Wayne \"made a statement that was not good\" 50 years ago \"but he's done so much good.\" Transportation Secretary Sean Duffy said he directed the FAA to keep Wayne's name on aviation charts and to name three new navigation waypoints for him. Fullerton College political scientist Jodi Balma told NPR the renaming is an \"easy win\" for Trump with his supporters after the midterms.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/05/nx-s1-6066541/trump-renames-2-california-landmarks-in-honor-of-john-wayne-after-airport-name-change", note:"Dec. 5, 7:28 p.m. ET: Chandelis Duster's own report."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/trump-renames-california-national-forest-after-john-wayne-days-after-airport-removal", note:"Dec. 5, 12:13 p.m. ET, from Simi Valley: the AP's report."}
  ],
  verdict:"NPR and the AP reported the order independently, and both quote Wayne's 1971 interview and Trump's remarks. The waypoint names and Balma's comment are in NPR's report only."
},
{
  id:"arkansas-tornado", cats:["us","climate"], lead:["climate"], nat:true,
  tags:["weather"],
  headline:"A tornado destroyed or damaged more than 200 buildings in Siloam Springs, Arkansas",
  dek:"Between 25 and 30 people were hurt and no one was killed. Other twisters were reported across four more states.",
  body:"The tornado hit the city of fewer than 25,000 on the Oklahoma line at about 12:26 a.m. Sunday, and the National Weather Service said the damage was consistent with an EF3, a category with winds of 135 to 165 mph. Police said 10 single-family homes, seven businesses and 35 multifamily residences were destroyed and that 25 to 30 people were taken for treatment. \"It was short notice. We were able to get the sirens set off manually,\" the fire chief said. Gov. Sarah Huckabee Sanders declared a state of emergency. The storm system also produced tornadoes in Alabama, Louisiana, Texas and Mississippi, and by Sunday evening parts of Georgia, Alabama, Louisiana, Mississippi and Tennessee were under tornado watches and warnings, with more than 33,000 residents and businesses across several southern states without power.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/tornado-injures-at-least-25-in-arkansas-as-dangerous-storm-system-pushes-across-south", note:"Dec. 6, 3:45 p.m. ET, updated 6:27 p.m.: the AP's report."}
  ],
  verdict:"One AP report, built on police, city and weather service figures. No deaths were reported."
},
{
  id:"san-antonio-ice-shooting", cats:["us"], lead:[], nat:true,
  tags:["immigration","public-safety"],
  headline:"A man shot by an ICE officer during a San Antonio traffic stop is in critical but stable condition",
  dek:"ICE says he fought an officer. A witness says he was running away, empty-handed, when he was shot in the back.",
  body:"Jose Marcos Izaguirre, 48, originally from Honduras, was on his way to paint a gym with family members when agents stopped them this week, said Juan Proano of the League of United Latin American Citizens. ICE said Izaguirre ran from the stop and \"got into a physical altercation\" with an officer before a second officer fired; it said he was shot in the shoulder, while San Antonio's police chief said the torso. Gym owner Chris McHatton, who saw it, told the AP that he had twisted out of an agent's grasp and was running away when another agent shot him in the back, that he was holding nothing, and that she did not hear the agents identify themselves. ICE says he had been deported before and reentered illegally; his lawyer says a 2008 encounter likely did not end in a deportation order and is waiting for officials to confirm his status. ICE and San Antonio police are each investigating. Rep. Joaquin Castro said he was unconscious after surgery on Saturday.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/man-shot-by-ice-in-san-antonio-in-critical-but-stable-condition-hispanic-civil-rights-group-says", note:"Dec. 5, 3:46 p.m. ET, updated 6:53 p.m.: the AP's report."}
  ],
  verdict:"One AP report. ICE's account and the witness's conflict, and the AP leaves open whether the officers had a warrant or body cameras."
},
{
  id:"pakistan-mine-attack", cats:["world"], lead:[], region:"asia",
  tags:["asia","energy"],
  headline:"Pakistan blamed India's spy agency for an attack on a giant gold and copper mine that killed eight hostages",
  dek:"India called the accusation baseless. The Canadian company Barrick has suspended all work at the site.",
  body:"Militants detonated a vehicle packed with explosives near the Reko Diq mining camp in Balochistan on Saturday, drove into the compound, took about two dozen people hostage (Australia put the number at 30) and killed eight of them, including an Australian and two South Africans, Pakistani officials said; security forces killed all seven attackers, and a Pakistani soldier died. Barrick said four of its employees and four contractors were killed. The Balochistan Liberation Front claimed responsibility, but Interior Minister Mohsin Naqvi said he had no doubt India's intelligence agency was behind it and that Pakistan had evidence, which India's foreign ministry called \"baseless.\" Balochistan's chief minister blamed India and Afghanistan. Pakistan has long accused India of backing separatists in the province, which New Delhi denies. Analysts said the attack on the site, which Barrick calls one of the world's largest undeveloped copper-gold projects, marks an escalation that could scare off foreign investors, weeks after Pakistan held a forum to attract them.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/06/g-s1-157719/pakistan-accuses-indian-spy-agency-of-orchestrating-deadly-mine-attack", note:"Dec. 6, 3:53 a.m. ET, updated 10:25 p.m.: the AP's report from Islamabad."}
  ],
  verdict:"One AP report. India's role is Pakistan's accusation, which India denies. The AP reports the interior minister's allegations of a meeting in Afghanistan and intercepted communications, with no independent confirmation."
},
{
  id:"china-tunnel-fire", cats:["world"], lead:[], region:"asia",
  tags:["asia","transit"],
  headline:"A truck fire in a Chinese highway tunnel killed 26 people on a bus trapped behind it",
  dek:"The truck's driver unhitched his cab and drove out, leaving the burning trailer behind, state media said.",
  body:"The fire broke out around midnight in a tunnel in Ningde, in southeastern Fujian province, Xinhua reported, and everyone killed was a passenger on a long-distance bus stuck behind the truck. Twenty-two died at the scene and four later in the hospital, state broadcaster CCTV said, and 10 more were treated, mostly for smoke inhalation. A preliminary investigation found the truck's tires caught fire about 600 meters from the exit and ignited plastic goods in the trailer, producing heavy smoke. The truck driver has been detained, and Xinhua said four others, including the bus driver, were also held; some survivors said the bus drivers at first did not open the door. Fujian has set up a team to find the cause and hold those responsible accountable.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"NPR (AP)", url:"https://www.npr.org/2026/12/06/g-s1-157722/fire-breaks-out-in-chinese-traffic-tunnel-killing-26", note:"Dec. 6, 4:20 a.m. ET: the AP's report, from Chinese state media."}
  ],
  verdict:"One AP report, relying entirely on Chinese state media (Xinhua and CCTV); no independent account from the scene."
},
{
  id:"ratcliffe-reagan-forum", cats:["world","politics"], lead:[], region:"europe",
  tags:["europe","diplomacy","military"],
  headline:"The CIA director said Russia is unlikely to end its war in Ukraine this winter",
  dek:"John Ratcliffe also said he personally warned Cuba's leaders, and stayed vague on Jensen Huang.",
  body:"In a rare public interview at the Reagan National Defense Forum on Saturday, Ratcliffe called the war \"virtually a strategic stalemate\" and said Putin wants to see whether Ukraine can survive another winter before considering diplomacy. He said Russia is suffering up to eight times Ukraine's casualties, with 700,000 Russians killed and 1.5 million wounded. He said he went to Havana in May to deliver Trump's warning, essentially \"don't let what happened to Maduro happen to you,\" and that U.S. intelligence knows \"exactly\" what Iran is doing on chemical, biological, radiological and nuclear weapons, while Trump exercises \"strategic patience\" through sanctions and the blockade. Asked about Huang's affair with a suspected Chinese spy, he said he did not want to give \"a classified answer in an unclassified setting,\" but acknowledged that anyone holding a security clearance, as Huang did, would have to disclose an affair.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/cia-chief-says-russia-wont-end-ukraine-war-this-winter-touts-trumps-strategic-patience-on-iran", note:"Dec. 6, 12:52 p.m. ET, from Simi Valley: the AP's report on the interview."}
  ],
  verdict:"One AP report on a public interview. The casualty figures are Ratcliffe's own estimates, not independently confirmed."
},
{
  id:"gambia-barrow-third-term", cats:["world"], lead:[], region:"africa",
  tags:["africa","elections"],
  headline:"Gambia's President Adama Barrow won a third term, after once promising a two-term limit",
  dek:"He took about 39% of the vote against six challengers, amid frustration over prices, blackouts and youth unemployment.",
  body:"The electoral commission announced Sunday that Barrow won about 39% in Saturday's election, ahead of opposition leader Ousainou Darboe of the United Democratic Party with about 34%, on turnout of about 69%. Barrow first took office in 2017 after defeating Yahya Jammeh, whose 22-year rule was marked by widespread abuses. His government's efforts to add term limits to the Jammeh-era constitution failed in parliament in 2020 and 2025; he blames the opposition and says he is still committed to them. Economic hardship has pushed many young Gambians to risk the sea crossing to Europe; more than 29,000 people, mostly from Gambia and Senegal, have reached Spain's Canary Islands this year. Observers called the vote peaceful.",
  fc:"warn", fcLabel:"One wire report",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/gambian-president-adama-barrow-secures-third-term", note:"Dec. 6, 6:14 p.m. ET, from Banjul: the AP's report."}
  ],
  verdict:"One AP report, citing the electoral commission's results."
},
{
  id:"syria-minorities-anniversary", cats:["world"], lead:[], region:"mideast",
  tags:["mideast","religion"],
  headline:"Two years after Assad fell, Syria's Alawites and Christians on the coast fear for their place in the new country",
  dek:"An 81-year-old woman whose sons and grandson were killed last year says she now hates the new rulers.",
  body:"As Syria marks the second anniversary of Bashar al-Assad's fall to Sunni-led opposition fighters, NPR's Jane Arraf reported from Latakia, the heartland of the Alawite minority the Assads came from. Human rights groups say at least 1,400 Alawites were killed in massacres last year after regime loyalists ambushed government forces; the government said some security force members committed crimes and promised justice. In one village, Zarqa Sbahiya said two of her sons and a 19-year-old grandson were dragged from her house and shot, and that she went from hope to hating the new leaders. Syria's Christian community, among the world's oldest, shrank from about 2 million to a few hundred thousand during the civil war and has fallen further since; a mother outside a church, speaking anonymously for fear of retaliation, said \"they say there's freedom, but there's no freedom.\" President Ahmed al-Sharaa has pledged that Syria is for all Syrians, but NPR says many of its minorities don't feel it.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/06/nx-s1-6054885/two-years-after-the-fall-of-assad-regime-some-syrian-minorities-worry-for-the-future", note:"Dec. 6, 5:49 p.m. ET: Jane Arraf's report from Latakia for All Things Considered."}
  ],
  verdict:"A single NPR field report. The death toll is from human rights groups; several people asked not to be named."
},
{
  id:"last-sec-championship", cats:["sports"], lead:["sports"], nat:true,
  tags:["college-football"],
  headline:"Georgia beat Texas 34-17 in the last-ever SEC Championship Game",
  dek:"The playoff grows to 24 teams next season, which leaves no room for conference title games.",
  body:"For more than 30 years, fans have filled Atlanta on the first Saturday of December for the SEC title game, but starting next year it, along with the Big Ten, Big 12 and ACC games, will be gone, NPR's Becky Sullivan reported. The College Football Playoff expands from 12 teams to 24, and its new ESPN contract is reportedly worth $1.7 billion. Georgia coach Kirby Smart said dropping the games could be \"a victory in the end\" if it lets players rest and moves the playoffs up so title games aren't played at the end of January. Texas coach Steve Sarkisian had warned that teams that lose a title game can fall behind teams that never played one, and his loss on Saturday opened the door for Texas to lose a top-four seed and its bye. Georgia has played in the game six years running and won the last three.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/06/nx-s1-6060460/last-ever-sec-championship-game-marks-the-end-of-an-era-for-college-football", note:"Dec. 6, 8:12 a.m. ET: Becky Sullivan's report from Atlanta for Weekend Edition Sunday."}
  ],
  verdict:"A single NPR report from the game. The ESPN contract figure is \"reportedly,\" in NPR's words."
},
{
  id:"red-line-shooting-charged", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety","transit"],
  headline:"An off-duty CTA contractor was charged with attempted murder in Thursday's Red Line shooting",
  dek:"Police say Charles Purnell, 29, shot a man during an argument as the train neared the Sox-35th station.",
  body:"Police announced Sunday that Purnell, of Austin, faces charges of attempted first-degree murder, aggravated battery and aggravated unlawful possession of a weapon. About 10:30 p.m. Thursday, police said, he was arguing with a 49-year-old man on a moving train when he pulled a gun and fired; the man was shot in the abdomen and taken to the University of Chicago Medical Center in critical condition, and police have not updated his condition. Officers found a gun at the scene. It was not immediately clear whether he was ordered held. The CTA confirmed Purnell works for one of its contractors and was off duty; the Sun-Times reported he is a canine security officer for Action K-9 Security, the CTA's main security contractor, which faces a lawsuit over guards who allegedly stood by during an assault at the 95th Street station. The company's $89 million contract expires in February.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/06/off-duty-cta-contractor-charged-with-attempted-murder-in-red-line-shooting-near-35th-street-station/", note:"Dec. 7 (filed under Dec. 6): Block Club, from police and CTA statements."}
  ],
  verdict:"A single local report from police and CTA statements; his employer is named from the Sun-Times. Charges are accusations, not findings."
},
{
  id:"garfield-ridge-bicyclist", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety","transit"],
  headline:"A driver was charged with killing a bicyclist in Garfield Ridge, his second reckless homicide case",
  dek:"Investigators say he ran a red light at about 82 mph. His parole for a 2022 fatal crash had ended months earlier.",
  body:"Police arrested Juan Venegas, 22, on Thursday and charged him with reckless homicide and failing to report a crash in the Sept. 14 crash that killed Juan Martin Márquez Luna, 54, who died a day later; he was a father of four and grandfather of eight who was riding an e-bike to his warehouse job. Prosecutors say Venegas ran a red light at Archer and Laramie avenues in a pickup, hit Márquez Luna and another car, and was picked up by his family at the scene, leaving the truck; his license was found inside, and video confirmed he was driving. In 2022 he was charged with running a red light in Washington Park and killing a 44-year-old woman; he pleaded guilty and served 54 months, and his parole ended about eight months before the September crash, according to the state's attorney's office. He was ordered held before trial.",
  fc:"warn", fcLabel:"One local outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/06/man-charged-with-fatally-striking-bicyclist-in-garfield-park-his-2nd-reckless-homicide-charge/", note:"Dec. 6, updated Dec. 7: Block Club, from police and charging documents."}
  ],
  verdict:"A single local report from police, prosecutors and court records. The 2022 charge is from CBS Chicago, and the plea and sentence from the state's attorney's office."
},
{
  id:"illini-mayo-bowl", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Illinois will play North Carolina in the Duke's Mayo Bowl on Dec. 26",
  dek:"It is the Illini's third straight bowl game, a first since 1992, and a matchup with Bill Belichick.",
  body:"The team announced Sunday that it will face North Carolina in Charlotte, its fourth bowl under Bret Bielema; a win would give him three, the most by any Illinois coach. The Illini started 2-3, won four straight to reach bowl eligibility, including two behind freshman Michael Clayton II while Katin Houser was hurt, then lost their last three, including to Northwestern, to finish 6-6. The Daily Illini notes that Ohio State and Michigan opting out of bowls may have helped Illinois land a better one. North Carolina also went 6-6, including 3-5 in conference play, and it will be Belichick's first bowl game with the Tar Heels.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/12/06/mayo_bowl/", note:"Dec. 6: the student paper's report on the bowl announcement."}
  ],
  verdict:"One outlet, the student paper, reporting the team's own announcement."
},
{
  id:"illini-wbb-wisconsin", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini"],
  headline:"No. 20 Illinois women beat Wisconsin 76-62 to open Big Ten play and improve to 7-0",
  dek:"It is the program's best start since 1981-82, and the Badgers' first home loss.",
  body:"Gretchen Dolan scored a team-high 17 points on the road Saturday, one of four Illini in double figures, and Cearah Parchment scored 9 in the fourth quarter to put the game away. Illinois shot 47.6% overall but a season-low 28.6% from three, made up for it by outscoring Wisconsin 40-28 in the paint, and committed only 9 turnovers against a team that forces 21 a game. Illinois won the rebounding battle 36-33, but coach Shauna Green said she did not like how Wisconsin came back on the boards in the second half: \"There's a lot of things that we have to get better at.\" It is the best seven-game start of Green's tenure.",
  fc:"warn", fcLabel:"One outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/basketball-womens-sports/2026/12/05/no-20-illinois-win-wisconsin/", note:"Dec. 5: the student paper's game story."}
  ],
  verdict:"One outlet, the student paper; the quotes are from the post-game radio interviews."
}
],
/* The day's quiz, shown on its own page from the end of For You. Each question is
   answered by the linked story's summary; answer is the index of the right choice. */
quiz: [
{
  story:"f16-incorrect-targeting",
  question:"What does the U.S. military now say brought down the F-16 near the Strait of Hormuz?",
  choices:["An Iranian missile", "A mechanical failure", "Fire from another U.S. aircraft", "A drone launched by the Houthis"],
  answer:2,
  why:"Central Command said the jet went down after \"incorrect targeting\" by another American aircraft, the Pentagon's new term for friendly fire."
},
{
  story:"john-wayne-landmarks",
  question:"What did Trump rename for John Wayne?",
  choices:["Orange County's airport", "A national forest and a mountain peak", "A Navy aircraft carrier", "A street in Washington"],
  answer:1,
  why:"He renamed San Bernardino National Forest and asked for Santiago Peak to become John Wayne Peak, days after Orange County dropped Wayne's name from its airport."
},
{
  story:"arkansas-tornado",
  question:"What did the tornado in Siloam Springs, Arkansas, do?",
  choices:["Killed more than a dozen people", "Destroyed or damaged more than 200 buildings, with no deaths", "Missed the city but cut power to the whole state", "Flooded the city's downtown"],
  answer:1,
  why:"The EF3 tornado destroyed or damaged more than 200 buildings and hurt 25 to 30 people; no deaths were reported."
},
{
  story:"red-line-shooting-charged",
  question:"What was the man arrested in Thursday's Red Line shooting charged with?",
  choices:["Attempted murder", "Reckless conduct", "Murder", "Nothing yet"],
  answer:0,
  why:"Police charged Charles Purnell, an off-duty CTA security contractor, with attempted first-degree murder, aggravated battery and a weapons charge."
},
{
  story:"illini-mayo-bowl",
  question:"Who will Illinois football play in the Duke's Mayo Bowl?",
  choices:["Northwestern", "Georgia", "North Carolina", "Texas"],
  answer:2,
  why:"Illinois faces North Carolina, coached by Bill Belichick, in Charlotte on Dec. 26."
}
]
};

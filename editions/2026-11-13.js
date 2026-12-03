/* The Thread, edition of Friday, Nov 13, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-13",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Nvidia's longtime finance chief, Colette Kress, took over as interim CEO with the company's AI bets and possible investigations into its China dealings on her desk, and Pete Hegseth gave a medal to the soldier who scolded his group at the Tomb of the Unknown Soldier. Closer to home, Peoples Gas customers get $56 back this month, and Illinois hosts Sam Houston tonight after its first loss.",
stories: [
{
  id:"nvidia-kress-interim", cats:["top","business","tech"], lead:["top","tech"], nat:true,
  tags:["tech","ai","markets"],
  headline:"Nvidia's interim CEO, Colette Kress, inherits risky AI bets and a legal mess",
  dek:"The longtime finance chief replaces Jensen Huang after his 33 years running the company.",
  body:"AI researcher Gary Marcus told NPR that Nvidia has acted like \"a bank, backstopping everything,\" investing in AI companies such as OpenAI, Anthropic and CoreWeave that then buy its chips, even as many AI businesses struggle to make a profit. Kress comes from finance and appears more cautious about big bets than Huang, an engineer, which could change how Nvidia backs the industry. She also faces possible federal and congressional investigations into the company's dealings involving China. Marcus said lawmakers need to know what Huang may have shared with Alice Huang, and asked why Commerce Secretary Howard Lutnick didn't intervene earlier.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6038868", note:"Nov. 13: Kress's appointment and a Morning Edition interview with Gary Marcus."}
  ],
  verdict:"One outlet, built on one interview: the view of Nvidia's finances is one AI researcher's, Gary Marcus. The espionage reports remain unconfirmed by NPR."
},
{
  id:"hegseth-medal", cats:["politics","us"], lead:["politics"], nat:true,
  tags:["military","us-politics"],
  headline:"Hegseth gave a medal to the soldier who scolded his group at the Tomb of the Unknown Soldier",
  dek:"After a week of an impeachment vote and a viral video, he invited Spc. Thomas Iglesias to the Pentagon.",
  body:"On Veterans Day, someone in Hegseth's group laughed loudly at the tomb, and Iglesias, the sentinel on duty, shouted that all visitors must keep \"an atmosphere of silence and respect.\" The video spread online, drawing criticism from Rep. Gwen Moore (D-Wis.) and former GOP Rep. Adam Kinzinger. On Thursday, trying to regain control of the story, Hegseth awarded Iglesias the Joint Service Commendation Medal and wrote, \"We love soldiers. We love standards. Well done, Specialist.\" NPR notes that Massie was the only House Republican to back the impeachment effort the day before.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039845", note:"Nov. 13: the tomb incident, the reaction and the medal."}
  ],
  verdict:"One outlet. Hegseth's own explanation of the incident is not given beyond his post."
},
{
  id:"cop31-fraction-degree", cats:["climate","world"], lead:["climate"],
  tags:["climate","nature","diplomacy"],
  headline:"As climate talks go on in Turkey, scientists say every fraction of a degree matters",
  dek:"The 1.5-degree goal is now out of reach. The best case is 1.7 or 1.8 degrees Celsius of warming, a U.N. study says.",
  body:"Global temperatures are already close to 1.5 degrees Celsius above preindustrial levels, emissions are still rising, and most countries are off track on their pledges; on the current path, the world would be about 2.8 degrees warmer by 2100. Small increments bring very different outcomes, said Tim Lenton of the University of Exeter. Countries are not expected to make major new commitments at the talks, which are focusing on a goal for electrification. Coral reefs are close to the edge: with a strong El Niño warming the water, scientists say a fifth global bleaching event is likely under way.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6035801", note:"Nov. 13: the warming targets, the U.N. study and what each fraction of a degree means."}
  ],
  verdict:"One outlet summarizing published research. It describes the stakes of the talks rather than news from them."
},
{
  id:"pnw-atmospheric-rivers", cats:["climate","us"], lead:[], nat:true,
  tags:["weather"],
  headline:"Back-to-back atmospheric rivers are hitting Oregon and Washington",
  dek:"Two more arrive Friday and Saturday, after two others dropped inches of rain earlier in the week.",
  body:"An atmospheric river is a narrow band of water vapor, up to 2,000 miles long, that dumps rain or snow. NOAA meteorologist Josh Weiss warned of flash flooding, urban flooding and landslides when several arrive in a row, and said this season is off to a fast start. They are coinciding with annual king tides and with El Niño's warm waters raising sea levels.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6032777", note:"Nov. 13: the forecast and scientists on atmospheric rivers."}
  ],
  verdict:"One outlet. Local forecasts change quickly in storms like these."
},
{
  id:"kratom-7oh", cats:["health"], lead:["health"], nat:true,
  tags:["health","public-health"],
  headline:"Kratom and its potent cousin 7-OH can feel like \"a miracle.\" They can also be addictive",
  dek:"Concentrated 7-OH tablets and gummies are sold at gas stations and smoke shops, and federal rules are still shifting.",
  body:"One man told NPR he thinks kratom powder helped him stay off opioids for a decade, but that 7-OH tablets, advertised as kratom products, left him in a rapid detox program a year and a half later. 7-OH occurs naturally in kratom in tiny amounts and seems to act more like an opioid. The DEA moved to restrict three semi-synthetic opioids related to it, then narrowed its plans after a lawsuit from the American Kratom Association and new advice from federal health officials in October; a new restriction on some 7-OH products could take effect as early as Friday. Officials say they are not targeting natural kratom, and some users say 7-OH has eased their chronic pain.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039203", note:"Nov. 13: users' accounts and the DEA's changing rules."}
  ],
  verdict:"One outlet. Personal accounts illustrate the risks but do not measure how common addiction is."
},
{
  id:"insulin-cap-nd", cats:["health","us"], lead:[], nat:true,
  tags:["health","personal-finance","state-politics"],
  headline:"North Dakota capped insulin costs at $25 a month on state-regulated plans, one of 29 states with caps",
  dek:"Republicans and Democrats have found common ground on limiting what patients pay.",
  body:"The Kritzberger family, sugar beet and soybean farmers, pay at least $8,000 a year out of pocket for drugs, supplies and appointments despite having insurance; their daughter has Type 1 diabetes. State Sen. Sean Cleary, a Republican who co-sponsored the cap, said there was broad agreement \"this market just wasn't functioning.\" The cap covers state-regulated health plans, not every plan, and applies even to patients with high deductibles. Insurers and the state chamber of commerce argued it would raise premiums for everyone else. About a fifth of the estimated 40 million Americans with diabetes depend on insulin.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6032717", note:"Nov. 13, from Hillsboro, N.D.: the family, the state law and the national movement."}
  ],
  verdict:"One outlet, produced with KFF Health News. Insurers' objections are included; drugmakers' views are not."
},
{
  id:"voter-roll-crusade", cats:["politics","us"], lead:[], nat:true,
  tags:["elections","courts"],
  headline:"Election officials expect the Trump administration's hunt for noncitizen voters to continue",
  dek:"Courts rejected the Justice Department's push in California, but grand jury subpoenas to counties are still out.",
  body:"In October, federal officials claimed 20,000 \"likely\" noncitizens on California's rolls, figures NPR says the administration has repeatedly inflated; noncitizen voting is exceptionally rare. The department sued to stop counting unverified voters' ballots, lost in two federal courts, and the Supreme Court declined to step in; it dropped the suit last week but has not withdrawn the subpoenas. Attorney General Todd Blanche said the investigations will continue whatever the election results.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034016", note:"Nov. 13: the California fight, the subpoenas and Blanche's statement."}
  ],
  verdict:"One outlet. Blanche's statement gives the administration's side; dozens of people have been charged with illegal voting, which NPR reports alongside how rare it is."
},
{
  id:"southern-turnout", cats:["politics","us"], lead:["us"], nat:true,
  tags:["elections"],
  headline:"Democrats' gains in the South came from who stayed home as much as who showed up",
  dek:"In six Southern states, turnout fell 19% in counties Kamala Harris won and 26% in counties Trump won, NPR found.",
  body:"Midterm turnout usually drops from presidential years, but Republican counties dropped much more. The six states, from Louisiana to the Carolinas, swung an average of 22 points toward Democrats, compared with about 14.5 nationally. That gap helped Democrats flip Senate seats in North Carolina, South Carolina and Mississippi, where Scott Colom earned roughly 8,100 more votes than Harris did in 2024.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6038701", note:"Nov. 13: NPR's analysis of county turnout in six states."}
  ],
  verdict:"One outlet's own analysis of turnout data, with some votes still being counted."
},
{
  id:"college-costs", cats:["education"], lead:["education"], nat:true,
  tags:["college","personal-finance"],
  headline:"Colleges are trying to make their real prices less confusing",
  dek:"Middlebury has promised free tuition for families earning up to $175,000. Most of those families already paid none.",
  body:"The college says the offer will help 35 to 50 more students in an incoming class of about 630. Experts say the real purpose of offers like this is to cut through how hard it is to figure out what college will cost, a confusion that has soured many Americans on higher education. $175,000 is more than double the national median household income.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6023392", note:"Nov. 13, from Middlebury, Vt.: the tuition offer and what it changes."}
  ],
  verdict:"One outlet. The numbers about who benefits come from the college."
},
{
  id:"illini-sam-houston", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini"],
  headline:"No. 3 Illinois hosts Sam Houston tonight, its chance to reset after Texas Tech",
  dek:"The Illini (2-1) face Sam Houston (2-1) at State Farm Center, less than a week before playing No. 2 Duke.",
  body:"Brad Underwood pointed to a six-minute stretch of uncharacteristic mistakes that left Illinois down 20 at halftime in Lubbock. \"It's about learning from the last one,\" he said. The Daily Illini's sports editor lays out lessons from the loss, starting with cutting those mistakes. Check for tonight's score.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/13/illinois-against-sam-houston/", note:"Nov. 13: a column previewing the game."}
  ],
  verdict:"One outlet, and an opinion column previewing the game, not a result."
},
{
  id:"illini-football-climb", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Illinois football has a long-shot path to the last Big Ten title game",
  dek:"The Illini (6-3, 4-2) are tied for third and play unbeaten No. 4 UCLA next.",
  body:"After losing their first two Big Ten games, they won four straight, including over Oregon, now No. 18. With a 24-team playoff approved, conference title games are going away, so this year's could be the last for at least five years. Illinois would need to win out, starting with UCLA, and get help, including two Indiana losses or another UCLA loss, plus losses by Ohio State, Wisconsin, Oregon and USC.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/11/13/illinois-begins-unlikely-climb-towards-championship-game/", note:"Nov. 13: the standings and what Illinois needs."}
  ],
  verdict:"One outlet. The scenarios depend on games not yet played."
},
{
  id:"peoples-gas-credit", cats:["business"], lead:["business"], locs:["chicago","il"],
  tags:["energy","personal-finance"],
  headline:"Peoples Gas customers get $56 back on their November bills",
  dek:"It's the first of three years of credits from a $125 million settlement with Attorney General Kwame Raoul.",
  body:"The $56.18 shows up as reductions on two line items through Dec. 3, with about $42 more in both 2027 and 2028. Raoul's office had alleged the utility imprudently ran up costs on its program to retire more than 1,000 miles of old iron gas pipes under Chicago, which customers paid for through a surcharge. The utility also agreed to drop $130 million in planned capital investments.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/13/peoples-gas-customers-to-see-56-back-in-november-bill-credits/", note:"Nov. 13: the credits and the settlement behind them."}
  ],
  verdict:"One outlet. Check your own bill for the two credit lines."
},
{
  id:"cpd-finalists", cats:["us","politics"], lead:[], locs:["chicago"],
  tags:["public-safety","local-gov"],
  headline:"Chicago named three finalists to be the next police superintendent",
  dek:"All are department veterans. If First Deputy Superintendent Antoinette Ursitti is chosen, she would be the first woman to lead the department.",
  body:"The Community Commission for Public Safety and Accountability picked Ursitti, Chief of Community Policing Angel Novalez and Chief of Counterterrorism Christopher Papaioannou to replace former Superintendent Larry Snelling. The votes for Ursitti and Novalez were unanimous; one commissioner opposed Papaioannou. Mayor Brandon Johnson has 30 days to nominate one, who would need City Council approval, or he can reject the list.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/13/here-are-the-3-finalists-for-chicagos-next-top-cop-2/", note:"Nov. 13: the finalists and the commission's process."}
  ],
  verdict:"One outlet. The commission's list is only the first step; the mayor and City Council decide."
}
]
};

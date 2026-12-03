/* The Thread, edition of Thursday, Nov 12, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-12",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Nvidia's Jensen Huang resigned after reports that he had an affair with a woman U.S. intelligence identified as a Chinese spy, and U.S. envoys took the Ukraine talks to Vladimir Putin in Moscow and Volodymyr Zelenskyy in Dublin. Closer to home, a Microsoft outage knocked out UI's Outlook, and developers pitched a $10 billion Bears stadium in Bronzeville.",
stories: [
{
  id:"huang-resigns", cats:["top","business","tech"], lead:["top","tech"], nat:true,
  tags:["tech","ai","markets"],
  headline:"Jensen Huang resigned as Nvidia's chief executive",
  dek:"It followed New York Times reports that he had an affair with a woman U.S. intelligence identified as a Chinese spy, and a separate relationship with an Nvidia executive.",
  body:"The reports come from The New York Times, which NPR has not independently confirmed; China calls the spying accusation \"nothing but smears.\" Lawmakers are calling for investigations of the company and of Huang's relationship with President Trump. Former CrowdStrike executive Dmitri Alperovitch told PBS the board had to act, and that the larger issue is whether advanced chips were smuggled to China. Author Stephen Witt said it is not clear who could replace Huang, since the company had no real second layer of leadership, and noted rivals like Broadcom and AMD rose in the stock market. NPR explained the \"honey trap,\" a spy tactic former CIA officers say China's Ministry of State Security uses routinely, though one China expert doubted the woman is a professional spy.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/what-huangs-resignation-mean-for-chipmakers-ai-and-u-s-national-security", note:"Nov. 12: the resignation and interviews with Dmitri Alperovitch and Stephen Witt."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039266", note:"Nov. 12: the resignation, China's denial, and former intelligence officers on honey traps."}
  ],
  verdict:"Both outlets confirm the resignation. The affair and espionage claims rest on The New York Times's reporting, which NPR says it has not independently confirmed, and China denies them."
},
{
  id:"ukraine-putin-dublin", cats:["top","world"], lead:["world"], region:"europe",
  tags:["diplomacy","europe"],
  headline:"U.S. envoys met Putin in Moscow, then Zelenskyy in Dublin, and say Europe will join the next talks",
  dek:"Steve Witkoff said a next round has been agreed. Russia has resisted giving European countries a seat.",
  body:"Witkoff and Jared Kushner met Putin for about two hours and Zelenskyy for more than an hour. Kushner said one goal in Moscow was Putin's blessing for European representatives to join. \"Next meeting, Europe will be during negotiations,\" Zelenskyy said. The U.S. and Zelenskyy want Europe to name a single negotiator; Russia complains that European countries are arming Ukraine. This week's Abu Dhabi talks produced a large prisoner swap, with numbers still to be announced, but no breakthrough.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (from The Associated Press)", url:"https://text.npr.org/nx-s1-6038809", note:"Nov. 12, from Dublin: the two meetings and the plan for Europe to join."}
  ],
  verdict:"One wire story, carried by NPR. Neither side has said which European countries would take part."
},
{
  id:"indonesia-vp-resigns", cats:["world"], lead:[], region:"asia",
  tags:["asia"],
  headline:"Indonesia's vice president resigned, and President Prabowo accepted \"with a heavy heart\"",
  dek:"Gibran Rakabuming Raka, 39, stepped down after court rulings disputed his educational credentials and 120 lawmakers moved toward impeaching him.",
  body:"Raka, the son of former President Joko Widodo, submitted his resignation to the People's Consultative Assembly, the country's highest legislative body, two days after offering it to Prabowo. In a televised statement, Prabowo praised him for \"courage, responsibility and statesmanship.\" He is the first vice president to resign before the end of a term since 1998. Widodo told reporters that political positions are temporary and that he would keep supporting Prabowo's government.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (from The Associated Press)", url:"https://text.npr.org/g-s1-153190", note:"Nov. 12, from Jakarta: the resignation and statements from Prabowo and Widodo."}
  ],
  verdict:"One wire story. It does not say who will become vice president."
},
{
  id:"garcia-oversight", cats:["politics","us"], lead:["politics"], nat:true,
  tags:["congress","us-politics"],
  headline:"Rep. Robert Garcia says Democrats won't be intimidated by the White House's oversight warning",
  dek:"The likely next Oversight chair named his priorities, including a $2 billion Saudi investment in Jared Kushner's firm.",
  body:"White House counsel Will Scharf's letter, dated Monday and made public Wednesday, accused Democrats of \"abusive and capricious threats\" and said intimidating officials through congressional proceedings could become \"blatant criminality.\" \"We're not going to be deterred,\" Garcia told NPR. He also wants to look at former Homeland Security Secretary Kristi Noem and former adviser Corey Lewandowski over possible pay-to-play schemes, and said Democrats will keep pursuing the impeachment of Defense Secretary Pete Hegseth: \"I expect that the issue around impeachment hasn't ended.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037540", note:"Nov. 12: Garcia's Morning Edition interview and the White House letter."}
  ],
  verdict:"One outlet, and an interview with one side. The targets Garcia names are things he wants to investigate, not findings."
},
{
  id:"van-hollen-schumer", cats:["politics","us"], lead:[], nat:true,
  tags:["congress","us-politics"],
  headline:"Sen. Chris Van Hollen will challenge Chuck Schumer for Senate majority leader",
  dek:"He says voters rejected \"business as usual.\" Schumer says he welcomes the discussion and points to 55 seats and counting.",
  body:"Van Hollen, 67, of Maryland, is one of the party's more progressive members and drew attention last year lobbying for the return of Kilmar Abrego Garcia, who was wrongly deported to El Salvador. Some activists and lawmakers want Schumer, 75, replaced, faulting him for not taking a tougher stance against Trump in a funding fight in early 2025. Van Hollen calls himself the underdog but claims support from \"more than 10\" senators; Schumer says, \"I have the votes.\" Democrats vote by secret ballot in early December.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039357", note:"Nov. 12: Van Hollen's announcement and Schumer's response."}
  ],
  verdict:"One outlet. Both men claim support, but no vote count is confirmed."
},
{
  id:"colom-how-he-won", cats:["politics","us"], lead:[], nat:true,
  tags:["elections"],
  headline:"How Scott Colom won Mississippi: door to door, and Republican counties too",
  dek:"He won by about 5,000 votes, carrying Hinds County and flipping places like Forrest County, which Trump won with about 58%.",
  body:"\"We didn't have hundreds of million dollars to come in to spend — we did it going door to door, festival to festival,\" Colom said in October, predicting he would \"shock a lot of people.\" A district attorney since 2016, he campaigned on affordability. A small share of the vote was still being counted when NPR's story ran.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037438", note:"Nov. 12, from Jackson: how Colom campaigned and where he won."}
  ],
  verdict:"One outlet. The county results are as of NPR's story, with a small share of votes still out."
},
{
  id:"home-sales-low", cats:["business"], lead:["business"], nat:true,
  tags:["housing","economy"],
  headline:"Home sales fell to their lowest level in 16 years",
  dek:"Existing-home sales dropped to 3.75 million in October, down 8.8% from a year earlier, the National Association of Realtors says.",
  body:"\"It was a punch in the gut,\" said Realtor.com economist Joel Berner. High mortgage rates are the main reason: the average 30-year fixed rate peaked at 7.40% in October, the highest since 2023. Some of the slowdown is by design, since the Federal Reserve raised rates in September to cool inflation, and Fed officials have signaled another increase could come in December.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6038940", note:"Nov. 12: the Realtors' October figures and economists on mortgage rates."}
  ],
  verdict:"One outlet reporting an industry group's figures."
},
{
  id:"brooklyn-collapse", cats:["us"], lead:["us"], locs:["nyc"],
  tags:["housing","public-safety"],
  headline:"A Brooklyn building collapse killed at least eight people, including two children",
  dek:"The three-story building in Flatbush fell into a pit dug at the construction site next door.",
  body:"Firefighters ended rescue work Thursday, saying no more victims were inside; dozens were injured. Officials say the neighboring site had an active permit for excavation and foundation work. Mayor Zohran Mamdani said he was \"incredibly troubled\" by reports that cracks were visible on the building days earlier and that anyone responsible would be held \"fully accountable.\" A pregnant woman was pulled from the rubble critically injured but alive.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/new-york-building-collapse-kills-8-including-2-children", note:"Nov. 12: the collapse, the rescue and the mayor's statements."}
  ],
  verdict:"One outlet. The cause is under investigation, and the reports of earlier cracks were not confirmed."
},
{
  id:"microsoft-outage", cats:["tech","education"], lead:["tech"], locs:["champaign"], nat:true,
  tags:["tech","college"],
  headline:"A Microsoft outage took down Outlook and Teams worldwide, including at UI",
  dek:"Outlook was down for more than 12 hours. Microsoft pointed to overstretched servers and says it sees no sign of an attack, though little is known about the cause.",
  body:"Downdetector showed users affected in more than 70 countries, and the U.S. House said it was affected. Microsoft 365 apps have about 430 million users. UI's technology office told students and staff the problem was global, not specific to the university, as Outlook, Teams, Copilot and SharePoint failed. Early Friday, Microsoft reported \"marginal success\" restoring service.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6039343", note:"Nov. 12-13: the global outage and Microsoft's explanation."},
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/2026/11/12/microsoft-outage-ui/", note:"Nov. 12: the outage at UI and the university's notice."}
  ],
  verdict:"Both outlets report the outage and Microsoft's explanation of failing servers. The count of affected users is not known."
},
{
  id:"dc-shooting", cats:["us"], lead:[], nat:true,
  tags:["public-safety"],
  headline:"A gunman killed one person and wounded four in Washington's Logan Circle, then killed himself",
  dek:"Police believe it is related to his dispute with his condo building's homeowners association.",
  body:"The shooting began at a VIDA Fitness gym about a mile north of the White House. The gunman then barricaded himself in the building where PBS reported he owned a penthouse and fired at people from his balcony; three victims were hit across the street at a construction site. PBS identified him as Matt Lambert, 55, and the man he killed as James Stewart, 46, the property manager. One victim remains in critical condition.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6038860", note:"Nov. 12: the interim police chief's briefing and witnesses."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-1-killed-and-4-injured-in-d-c-shooting", note:"Nov. 12 news wrap: the names and the standoff."}
  ],
  verdict:"Both outlets report the toll and the homeowners association dispute. The names come from PBS."
},
{
  id:"somalia-aid-cuts", cats:["world","health"], lead:["health"], region:"africa",
  tags:["africa","public-health"],
  headline:"In Somalia, U.S. aid cuts are leaving displaced families without a lifeline",
  dek:"Millions of Somalis depend on humanitarian aid, much of it once paid for by the U.S.",
  body:"PBS, reporting with the Pulitzer Center, met families who fled conflict, drought and flooding to camps outside Mogadishu, mostly women and children. One mother, whose son was born two months early on the journey, said she lives off people's goodwill and eats so little she struggles to feed him. The Trump administration began sharply cutting foreign aid last year.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/in-somalia-usaid-cuts-have-life-or-death-consequences", note:"Nov. 12, from Mogadishu: the first of two reports on the effects of aid cuts."}
  ],
  verdict:"One outlet's field report. The administration's case for the cuts is not part of this segment."
},
{
  id:"bears-bronzeville", cats:["sports","business"], lead:["sports"], locs:["chicago"],
  tags:["bears","housing","local-gov"],
  headline:"Developers pitched a $10 billion Bears stadium district in Bronzeville",
  dek:"The 100-acre plan at the former Michael Reese Hospital site includes a 75,000-seat stadium and more than 5,000 homes.",
  body:"Capri Investment Group founder Quintin Primo III and GRIT Chicago said they are willing to buy the Bears' Arlington Heights land if it stands in the way. The stadium would be publicly owned, financed partly with private money and the Bears' contribution and possibly with state stadium-authority bonds and public infrastructure funds. The bigger footprint, including the Prairie Shores apartments and air rights over a McCormick Place rail yard, is meant to answer doubts that a stadium fits without crowding railroad operations. It could mean demolishing as many as 1,000 apartments, which the developers pledge to replace with 1,500; tenant protections still need to be worked out.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/12/developers-unveil-10-billion-plan-for-bears-stadium-100-acre-project-in-bronzeville/", note:"Nov. 12: the proposal and what it would replace."}
  ],
  verdict:"One outlet, describing the developers' own pitch. The Bears' response is not included."
},
{
  id:"chicago-first-snow", cats:["climate"], lead:["climate"], locs:["chicago"],
  tags:["weather"],
  headline:"Chicago could see its first snow Thursday night, but it probably won't stick",
  dek:"Less than half an inch is possible into Friday, the National Weather Service says, and any slush is more likely inland.",
  body:"Rain should turn to snow as temperatures fall toward 28 degrees. Lake Michigan's warmth will likely keep things near the lake mostly rain, with any slush more likely south and east of Interstate 57, WGN's Bill Snyder said. The weekend should be mostly sunny, with highs near 46 Saturday and 49 Sunday. Chicago's first flakes usually fall around Oct. 30.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/12/chicago-could-see-first-snow-of-the-season-thursday-but-its-unlikely-to-stick/", note:"Nov. 12: the National Weather Service forecast."}
  ],
  verdict:"A forecast, so it may change."
}
]
};

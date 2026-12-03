/* The Thread, edition of Thursday, Oct 29, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-10-29",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Five days before the midterms, a new poll gives Democrats an 8-point edge among likely voters, and the economy grew faster last quarter than in the spring even as prices keep climbing. The Brewers won their first World Series, Patrick Stewart died at 86, and early voting at the Illini Union runs through Monday.",
stories: [
{
  id:"midterms-poll", cats:["top","politics","us"], lead:["top","politics"], nat:true,
  tags:["us-politics","elections","congress"],
  headline:"Five days out, Democrats lead the generic ballot by 8 points among likely voters",
  dek:"Trump's approval sits at 40% with likely voters in an NPR/PBS News/Marist poll taken two weeks before Tuesday's midterms.",
  body:"The poll, taken Oct. 19–20 among 1,289 registered voters, found Democrats ahead by 10 points on the generic congressional ballot among registered voters and 8 points among likely voters. President Trump's approval is 38% among registered voters and 40% among likely voters. Democrats are more fired up: 71% of Democratic likely voters call themselves very enthusiastic, versus 61% of Republicans. Three in four likely voters trust their state and local officials to run a fair count, and 38% say their finances got worse this year. Thirty-six governorships are on the ballot Nov. 3.",
  fc:"warn", fcLabel:"NPR only",
  sources:[
    {name:"NPR (NPR/PBS News/Marist Poll)", url:"https://text.npr.org/nx-s1-6017479", note:"Oct. 27 write-up of the poll's sponsor, with margins of error (±3.7 registered, ±3.8 likely)."},
    {name:"NPR: House races to watch", url:"https://text.npr.org/nx-s1-6020921", note:"Race-by-race guide to the Nov. 3 House contests."},
    {name:"NPR: the 36 governor's races", url:"https://text.npr.org/nx-s1-5739331", note:"Overview of this year's governor's races."}
  ],
  verdict:"All three links are NPR, which co-sponsors this poll, so this is one newsroom's account. NPR also notes warning signs for Democrats: likely voters lean slightly less Democratic, and some key Democratic groups are less enthusiastic. A single poll is a snapshot, so compare it with polling averages before reading much into the margin."
},
{
  id:"economy-gdp", cats:["top","business","us"], lead:["business"], nat:true,
  tags:["economy","personal-finance","markets"],
  headline:"The economy grew at a 3.4% pace last quarter, but prices are still rising faster than wages",
  dek:"AI data-center spending and well-off shoppers drove growth. The Fed held rates Wednesday and faces added pressure to raise them in December.",
  body:"Commerce Department figures released Thursday show the economy grew at a 3.4% annual rate from July through September, up from 2.2% the quarter before. Much of the boost came from AI companies building data centers and from spending by higher-income households. Prices were 3.6% higher in September than a year earlier, well above the Federal Reserve's 2% target, and the personal saving rate slipped to 3.8%. Because wages have lagged inflation, lower-income families feel the squeeze most. The Fed left rates unchanged Wednesday, but there is pressure to raise them at its December meeting. Moody's Analytics economist Mark Zandi called the growth very fragile, pointing to tariffs and the war with Iran.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (Stephan Bisaha)", url:"https://text.npr.org/nx-s1-6021008", note:"Oct. 29: GDP, inflation, saving rate, the Fed's hold and the Zandi quote."}
  ],
  verdict:"Only one outlet was cross-read here. The GDP and price figures come from government data, which you can check at bea.gov."
},
{
  id:"alphabet-q3", cats:["business","tech"], lead:["tech"],
  tags:["tech","ai","markets","investing","datacenters"],
  headline:"Google Cloud revenue doubled last quarter as businesses pay up for AI",
  body:"Alphabet reported third-quarter revenue of $127.6 billion on Wednesday, up 25% from a year earlier. Google Cloud was the standout: revenue rose 103% to $30.7 billion, which the company credited to enterprise demand for AI computing and AI tools. The core Google Services business, which includes Search and YouTube, grew 11% to $96.3 billion, with Search up 12%.",
  fc:"warn", fcLabel:"Company filing only",
  sources:[
    {name:"Alphabet earnings release (SEC filing)", url:"https://www.sec.gov/Archives/edgar/data/0001652044/000165204426000080/googexhibit991q32026.htm", note:"Oct. 28 official release: total revenue, Cloud and Services figures."},
    {name:"MediaPost (headline)", url:"https://www.mediapost.com/publications/article/410281/google-cloud-growth-boosts-alphabet-q3-revenue-pas.html", note:"Headline reports Cloud growth lifting quarterly revenue past $100 billion."}
  ],
  verdict:"The figures come from the company's own filing with the SEC. The MediaPost link couldn't be opened, and no independent analysis was cross-read. The same filing shows net income down from a year earlier and capital spending more than doubled."
},
{
  id:"automakers", cats:["business"], nat:true,
  tags:["economy","energy","trucking"],
  headline:"Tariffs, diesel and chip prices are adding billions to automakers' costs",
  body:"GM, Ford and Stellantis all grew revenue modestly last quarter, helped by strong pickup sales: GM's light trucks rose 9% and Stellantis's U.S. pickups 34%. But GM and Ford each expect about $2 billion in extra costs from materials, memory chips, diesel and shipping, and GM is still paying about $2.5 billion in tariffs. Diesel averages about $6.35 a gallon. The average new car sold for just over $50,000 in September. With the federal EV tax credit gone, EVs are about 6% of new sales while hybrid sales are up 27%.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (Willa Rubin)", url:"https://text.npr.org/nx-s1-6008066", note:"Oct. 29: company results, cost estimates, AAA diesel price, Kelley Blue Book and Edmunds figures."}
  ],
  verdict:"One outlet, though it cites the companies, AAA, Kelley Blue Book and Edmunds for its numbers."
},
{
  id:"dhs-hack", cats:["tech","us","politics"],
  tags:["cybersecurity","immigration","us-politics"],
  headline:"Hackers expose the names and addresses of more than 40,000 DHS employees",
  body:"A hacktivist group calling itself Department of Peace says it got past the Department of Homeland Security's single sign-on system and took personnel records for more than 40,000 people, including some in undercover roles. The records, with names, phone numbers and addresses, were handed to the transparency group Distributed Denial of Secrets and posted online. More than 21,000 relate to Customs and Border Protection, about 10,000 to ICE and Homeland Security Investigations, and about 1,000 to the cybersecurity agency CISA. DHS said it is aware of a potential breach and is working to address it.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6021497", note:"Oct. 28: the group's claim, record counts by agency, and the DHS statement."}
  ],
  verdict:"One outlet. DHS has acknowledged only a potential breach, so the hackers' account of how they got in hasn't been confirmed."
},
{
  id:"brazil-lula", cats:["world","politics"], lead:["world"], region:"americas",
  tags:["world","americas","elections"],
  headline:"Lula wins a fourth term in Brazil as his rival seeks to annul the result",
  dek:"President Luiz Inácio Lula da Silva came from behind to beat Sen. Flávio Bolsonaro in Sunday's runoff.",
  body:"Lula won the Oct. 25 runoff with about 51.8% of the vote to Flávio Bolsonaro's 48.2%. Lula finished second in the first round on Oct. 4, so he is the first candidate since Brazil returned to democracy to win a runoff after trailing. Bolsonaro, whose father, former President Jair Bolsonaro, is serving a 27-year sentence over an attempted coup, is asking for the result to be annulled. His bid follows a decision to extend voting hours after counting had begun. Lula, 80, takes office for his fourth term in January.",
  fc:"warn", fcLabel:"One readable report",
  sources:[
    {name:"Associated Press (via ABC 33/40)", url:"https://abc3340.com/news/nation-world/gallery/lula-wins-brazil-reelection-as-flavio-bolsonaro-seeks-to-annul-results-polling-votes-us-influence-latin-america-trump-critic-security-cost-of-living", note:"AP photo report: Lula's win and Bolsonaro's bid to annul it."},
    {name:"GKToday", url:"https://www.gktoday.in/lula-da-silva-wins-fourth-term-as-brazils-president/", note:"Vote shares, court confirmation and first-round comeback."},
    {name:"Euronews (first round)", url:"https://www.euronews.com/2026/10/05/brazil-heads-to-a-runoff-presidential-vote-after-bolsonaro-and-lula-fail-to-acquire-outrig", note:"Oct. 5: neither candidate won a majority in the first round."}
  ],
  verdict:"The AP link is a photo gallery and the Euronews link covers only the first round, so the runoff figures rest on one report. Brazil's electoral court (TSE) publishes the official count."
},
{
  id:"us-japan-missiles", cats:["world"], region:"asia",
  tags:["world","asia","military","diplomacy"],
  headline:"The U.S. and Japan will jointly build air-to-air missiles in Japan",
  body:"Japanese Defense Minister Shinjiro Koizumi announced Wednesday that a facility in Japan will handle final assembly and inspection of AMRAAM missiles, the medium-range air-to-air weapon carried by F-35 fighters, which Japan also flies. He made the announcement in Cebu, Philippines, after meeting U.S. Defense Secretary Pete Hegseth at a regional defense gathering. Koizumi also raised concerns about Chinese naval activity near southwestern Japan.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (Associated Press)", url:"https://text.npr.org/g-s1-150666", note:"Oct. 28: the agreement, the missile, and where it was announced."}
  ],
  verdict:"One wire report. Details like the site's location and start date weren't given."
},
{
  id:"patrick-stewart", cats:["top","culture"], lead:["culture"],
  tags:["movies","tv","theater"],
  headline:"Patrick Stewart, Captain Picard and Professor X, dies at 86",
  body:"Sir Patrick Stewart died Wednesday at his home in Los Angeles. Posts on his social media accounts said he had Alzheimer's disease and Lewy body dementia. A Shakespearean actor with the Royal Shakespeare Company, he became famous as Jean-Luc Picard on “Star Trek: The Next Generation” (1987–1994), a role he returned to in “Star Trek: Picard.” He played Professor Charles Xavier in the X-Men films beginning in 2000. He was also known for a one-man stage version of “A Christmas Carol” in which he played more than 40 roles.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR obituary", url:"https://text.npr.org/1230906945", note:"Oct. 29: date and place of death, illness, career."}
  ],
  verdict:"One outlet's obituary, citing posts on his official accounts."
},
{
  id:"winter-outlook", cats:["climate"], lead:["climate"], nat:true,
  tags:["weather","climate"],
  headline:"NOAA expects a warmer winter, and the Midwest may see less snow",
  body:"With El Niño in place, NOAA's winter outlook calls for a warmer season across much of the country and more precipitation in several regions. The Midwest, especially the Upper Midwest, is expected to have a smaller-than-normal snowpack. According to the USGS, Michigan, Ohio and Indiana tend to be drier in El Niño winters, and NOAA meteorologist Jon Gottschalck expects drought to persist across the Midwest, with concern it could worsen.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6009547", note:"Oct. 28: NOAA's outlook, region by region."}
  ],
  verdict:"One outlet summarizing NOAA's outlook. The article doesn't single out Illinois; see cpc.ncep.noaa.gov for the maps."
},
{
  id:"world-series", cats:["top","sports"], lead:["sports"],
  tags:["mlb"],
  headline:"The Brewers win the first World Series in their 57-year history",
  body:"Milwaukee beat Tampa Bay 4–1 in Game 5 on Wednesday at Tropicana Field to take the series four games to one. Jacob Misiorowski threw 5 2/3 scoreless innings, Cooper Pratt drove in two runs, and Trevor Megill got the final six outs. William Contreras, who drove in a run in the sixth, was named World Series MVP. The Brewers reached the Series for the first time in 44 years after sweeping the Dodgers.",
  fc:"ok", fcLabel:"Multi-outlet confirmed",
  sources:[
    {name:"ESPN", url:"https://www.espn.com/mlb/story/_/id/50314006/brewers-rays-game-5-first-world-series-title", note:"Game recap."},
    {name:"Associated Press (via ABC News)", url:"https://abcnews.com/Sports/wireStory/brewers-beat-rays-4-1-game-5-win-137662472", note:"Final score and key plays."},
    {name:"MLB.com", url:"https://www.mlb.com/news/brewers-beat-rays-game-5-win-2026-world-series", note:"League recap."}
  ],
  verdict:"The score matches across three independent outlets; the MVP is in two of them."
},
{
  id:"cu-voting", cats:["politics"], locs:["champaign"],
  tags:["elections","college","local-gov"],
  headline:"Early voting at the Illini Union runs through Monday",
  body:"Online registration has closed, but you can still register and vote the same day in person with two forms of ID, one showing your address. The Illini Union is the only on-campus early-voting site: Thursday and Friday 10 a.m.–6 p.m., Saturday 10 a.m.–4 p.m., Sunday 1–4 p.m. and Monday 11 a.m.–6 p.m. Thursday is the deadline to request a mail-in ballot, which must be postmarked before Tuesday or left in a drop box by 7 p.m. On Election Day, polls are open 6 a.m.–7 p.m., with campus sites at the ARC, FAR, Illini Hillel, ISR, the Siebel Center for Design and the University YMCA.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/world-news/national-news/us-government/national-elections/2026/10/29/how-to-vote-on-off-campus/", note:"Oct. 29 guide to registering and voting on and off campus."},
    {name:"The Daily Illini: ballot guide", url:"https://dailyillini.com/news-stories/champaign-urbana/local-politics/2026/10/22/guide-to-cus-2026-midterm-ballot/", note:"Oct. 22 guide to what's on the C-U ballot."}
  ],
  verdict:"One outlet. Confirm your polling place and hours on the Champaign County Clerk's website before you go."
},
{
  id:"ebike-law", cats:["us"], locs:["champaign","il"],
  tags:["transit","state-politics","college"],
  headline:"New Illinois rules for e-bikes and scooters take effect Jan. 1",
  body:"Senate Bill 3484, signed by Gov. JB Pritzker in August, sets statewide age, speed and location rules for scooters, e-skateboards and e-bikes. Scooters will be banned from sidewalks but allowed in streets and bike lanes, and riders must be 16. E-bikes that go faster than 28 mph count as high-speed, and their riders will need a driver's license, insurance, a title and registration. Riders of Class 1 and 2 e-bikes must be at least 15, and Class 3 riders 16. Little may change on campus, where e-bikes and scooters are already barred from sidewalks; UI police say the law mainly adds licensing.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/2026/10/28/e-bike-motorized-scooter-law-to-change-in-january/", note:"Oct. 28: what the law changes and what UIPD says."}
  ],
  verdict:"One outlet. The law's text is on ilga.gov under SB 3484."
},
{
  id:"ui-faculty-union", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","careers"],
  headline:"UI's tenured faculty restart their push to unionize",
  body:"The Campus Faculty Association has relaunched a card campaign to unionize tenure-track faculty, citing the federal Education Department's restructuring and threats to academic freedom. Leaders say a contract could protect faculty and make tenure rules clearer. A 2014 effort created a union for non-tenure-track faculty, but the tenured push stalled after leader Kathryn Oberdeck died in 2022. Organizers say UI is the only public university in Illinois without unionized tenured faculty. Once 50% plus one sign cards, the state labor board can recognize the union; the group hopes to get there by spring 2027.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/faculty/2026/10/29/tenured-faculty-restart-push-for-unionization/", note:"Oct. 29: interviews with CFA leaders and the campaign's history."}
  ],
  verdict:"One outlet, based on organizers' interviews. The university's response wasn't included."
},
{
  id:"illini-hoops", cats:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"No. 3 Illinois routs UIC 101–66 in its last exhibition",
  body:"Freshman Ethan Brown led Illinois with 12 points Wednesday in Champaign, and Quentin Coleman, Zavier Zens and Lucas Morillo added 10 each. Lincoln Williams went 4-for-4 before a lingering injury cut his night short. Andrej Stojaković, Zvonimir Ivišić and David Mirković sat out. The regular season opens Monday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/10/28/no-3-illini-extinguish-flames-in-champaign/", note:"Oct. 28 game story."}
  ],
  verdict:"Low-stakes game coverage from one outlet."
}
]
};

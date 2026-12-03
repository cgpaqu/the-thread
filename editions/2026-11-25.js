/* The Thread, edition of Wednesday, Nov 25, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-25",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The Army blew up the country's entire lead azide stockpile in Iowa on Wednesday morning, and said two hours later that it had worked. Kilmar Abrego Garcia left the United States voluntarily for Spain after nearly two years of litigation, the Macy's parade was postponed to Saturday because of high winds, and the administration proposed raising tariffs on China, the EU and a dozen more trading partners.",
stories: [
{
  id:"iowa-detonation-done", cats:["top","us","health"], lead:["top","us"], nat:true,
  tags:["public-safety","public-health","weather"],
  headline:"The Army detonated five tons of lead azide in Iowa, and declared it a success",
  dek:"Two booms at about 9 a.m., two white plumes, and EPA monitors reporting no lead in the first 15 minutes.",
  body:"More than 60 barrels of degraded lead azide went up at the Iowa Army Ammunition Plant in Middletown on Wednesday morning, after a week in which the date moved three times — NPR attributes that to lawsuits by environmental groups, while the AP cites public backlash and the need for more time for safety measures and favorable wind, according to court documents. Video from several miles away showed two white plumes rolling over the site and dissipating quickly; journalists heard two loud booms at once. Despite warnings to stay indoors, some residents pulled over upwind to watch. The EPA said it would test during and after the blast, and its air monitors around the plant reported no lead in the air for the first 15 minutes. About two hours later the Army declared it a success. \"As we saw in the immediate aftermath through overhead coverage, all of the lead azide barrels were definitively removed. There was no secondary explosions, there was no kickout, there was no infrastructure damage in or around our installation,\" said Maj. Gen. Eric Shirley. \"I believe, absolutely, that we reduced, as close to zero as is absolutely humanly possible, the risk to the health and safety of the people of Middletown and the extended communities throughout Iowa.\" Some residents had evacuated voluntarily, and FEMA asked people within 20 miles southwest of the plant to stay indoors. Lead azide is an explosive the military has used since the First World War; this stockpile had crystallized and officials said it was at risk of going off on its own as temperatures fell. The AP cautions that hundreds of homes and farms could still lie in the path of a lead dust cloud, and NPR notes the CDC's position that there is no safe level of lead.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6052338", note:"Nov. 25: NPR's own reporting on the completed detonation, Shirley's assessment two hours later, the voluntary evacuations and the FEMA advisory."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/watch-live-army-expected-to-carry-out-controlled-detonation-of-iowa-lead-azide-stockpile", note:"Nov. 25, from Middletown: the two plumes and two booms at about 9 a.m., residents watching from the roadside and the EPA's first 15 minutes of air monitoring."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on what happened and when. Whether it was safe is not yet established: the success claim is the Army's, made two hours afterwards, and the EPA's monitoring covers only the first 15 minutes. The phrase \"well-contained\" is Missouri Gov. Mike Kehoe's, not the Army's; Shirley said there was no kickout and no infrastructure damage. Testing was to continue."
},
{
  id:"abrego-garcia-spain", cats:["top","us","politics"], lead:["politics"], nat:true,
  tags:["immigration","courts","us-politics"],
  headline:"Kilmar Abrego Garcia left for Spain. His lawyer and DHS describe it very differently",
  dek:"Mistakenly deported in 2025, brought back, then fought deportation to Africa. His wife and child are U.S. citizens.",
  body:"He landed in Madrid on Wednesday morning, having flown out of Dulles on Tuesday with his wife after getting official permission to leave. \"The government does not decide where my story continues,\" the 31-year-old said in Spanish at a news conference. \"My family and I will decide our future.\" He was arrested in Baltimore in March 2025 and deported to a Salvadoran prison in what an official called an \"administrative error\"; a judge ordered him returned, and he then fought the administration's attempt to deport him again, this time to Africa. His lawyer, Simon Sandoval-Moshenberg, framed the departure as a choice rather than a removal: \"The government wanted to deport him in shackles on an ICE Air flight to Liberia. Instead, he departed on a commercial aircraft, to a country that he chose, and able to move freely around the world.\" He called it \"a temporary departure\" and said Abrego Garcia has many routes back as the husband and father of U.S. citizens: \"We don't expect that to happen under this administration, which we know will never give him a fair shake, but we expect that the next administration will prioritize reunifying this family and bringing him back to Maryland.\" David Leopold, an Ohio immigration lawyer and past president of the American Immigration Lawyers Association, said a return would need government permission and a DHS waiver, and proof that his absence caused his wife extreme hardship: \"My guess is he can do it because he has a family he was supporting.\" NPR reports no indication that he entered Spain under any formal agreement with its authorities, and the AP says his immigration status there was not immediately clear. The government tells it differently: DHS said on Tuesday night that he left as part of a removal order and will never be allowed back, and Border Czar Tom Homan's colleague Markwayne Mullin called it self-deportation. The AP notes the order did not address why the government changed its position.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6053203", note:"Nov. 25: NPR's own reporting on the departure and arrival, his remarks at the news conference and Sandoval-Moshenberg's account of the alternative the government wanted."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/abrego-garcia-a-salvadoran-mistakenly-deported-by-u-s-goes-to-spain-but-hopes-to-return-after-trump", note:"Nov. 25, from Madrid: the Dulles departure with his wife, Leopold's explanation of what a return would require and the absence of any formal arrangement with Spain."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on the facts of the departure. Whether it is temporary, and whether he left on his own terms, is his lawyer's framing, echoed by Sen. Chris Van Hollen; DHS calls it a removal order and says he will not be allowed back, so the two accounts of the same departure do not agree. The one independent lawyer quoted says a return would need a waiver and a hardship showing. What neither outlet has is why the government granted permission: the AP says the order did not address it."
},
{
  id:"tariffs-twelve-partners", cats:["top","business","politics"], lead:["business"], nat:true,
  tags:["economy","markets","trucking"],
  headline:"The administration proposed another 20% on Chinese goods, and higher tariffs on a dozen more partners",
  dek:"Rolled out the day before Thanksgiving, under Section 301 rather than emergency powers.",
  body:"The plan covers the European Union, Japan, South Korea, Taiwan and nine other major trading partners alongside China, with Brazil among those facing the biggest increases, and stems from investigations into the trade practices of 12 countries, the 27-member EU and Taiwan. The administration says their industrial policies, propped up by subsidies and trade barriers, encourage excessive factory output and disadvantage American manufacturers, contributing to a goods trade deficit that has lately passed $1 trillion a year. The legal basis is Section 301 of the Trade Act of 1974, which allows retaliation against foreign trade practices that break existing deals or are not justified by market forces — a route the AP says is intended to help replace tariff revenue lost after the Supreme Court ruled in February that it could not declare an economic emergency to impose across-the-board tariffs without Congress, costing it that revenue. U.S. Trade Representative Jamieson Greer played down the effect: \"We've talked to our trading partners about this — they know what we're proposing,\" he told CNBC. \"I think a lot of this is baked in, and I don't think any of these would actually take effect earlier than a couple months from now.\" The AP notes the politics: voters handed both chambers to Democrats this month, with about two-thirds telling the AP Voter Poll that Trump's policies had made the economy worse, and last year's tariffs contributed to the inflation that angered them.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-administration-to-raise-tariffs-on-china-eu-brazil-and-others", note:"Nov. 25, from Washington: the countries covered and the extra 20% on China, the Section 301 basis after February's Supreme Court ruling, Greer's remarks to CNBC and the AP Voter Poll finding."}
  ],
  verdict:"One outlet (an AP report), and these are proposals: Greer himself says nothing would take effect for a couple of months. That the tariffs will return manufacturing jobs and cut the deficit is the administration's promise; the AP sets against it that last year's tariffs contributed to inflation. This summary leaves out the detail of the rates, including the stacking that takes some Chinese goods to 45% and a broad $30 billion exemption under the truce."
},
{
  id:"inflation-october", cats:["business"], lead:[], nat:true,
  tags:["economy","personal-finance","markets"],
  headline:"Inflation rose to 3.8% even as gas price increases slowed",
  dek:"Core inflation hit 3.3%, its highest in three years and above the Fed's 2% target.",
  body:"The Commerce Department said Wednesday that consumer prices were 3.8% higher in October than a year earlier, up from 3.6% in September; month to month they rose 0.3%, down from 0.6%. Gas prices rose just 0.8% after surging 9.2% in September, but food jumped 0.4% from September to October, the biggest monthly rise since April. Stripping out food and energy, core inflation accelerated to 3.3% from 3.1%, with monthly core prices up 0.3% for a third straight month. The AP's reading is that this will sharpen concern at the Federal Reserve that inflation is worsening. The economy around it is growing at a healthy pace, driven by consumer spending and a surge of business investment as large technology firms build AI infrastructure. But the AP notes the spending is concentrated: much of it comes from upper-income households, and there are signs that poorer Americans are leaning more on credit to keep it up.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/inflation-remains-stubbornly-high-despite-a-drop-in-gas-prices", note:"Nov. 25, from Washington: the Commerce Department's October figures for headline, core, gas and food prices, and the AP's analysis of who is doing the spending."}
  ],
  verdict:"One outlet (an AP report). The figures are the Commerce Department's. On what follows, the AP reports that many Fed officials have signaled support for raising the short-term rate and that economists expect an increase at the Dec. 8-9 meeting, which this summary left out. The claim that poorer households are leaning on credit is given as a sign, without a figure attached."
},
{
  id:"macys-parade-postponed", cats:["us","culture"], lead:["culture"], nat:true,
  tags:["festivals","weather","travel"],
  headline:"The Macy's parade was postponed to Saturday, with the balloons already inflating",
  dek:"The 100th parade, moved because of high winds, with the balloons already inflating.",
  body:"Macy's announced on Wednesday that the centenary parade would not run on Thursday, moving it \"out of an abundance of caution\" after consulting city officials as a storm bringing intense wind and rain bore down on New York. \"Our team is now working through the complex operational logistics required to bring the Parade to life on Saturday, and we will share additional details as they are finalized,\" the company said. The concern all week had been the giant helium balloons in the wind tunnels between Manhattan's towers. The National Weather Service issued a high wind warning and a coastal flood warning for Thursday into Friday, and the city's emergency management agency banned empty tractor-trailers from bridges on Thursday morning. NBC will show a rerun of the 2025 parade instead; whether the performers can move to Saturday was not immediately clear. The balloons were well along in being inflated when the announcement came, and Macy's representatives had been putting off interviews on site. Macy's set the Saturday start for 8:30 a.m. The caution has a precedent the AP names: high winds sent a balloon into a metal pole during the 1997 parade, and the city has rules for lowering or cancelling balloons in wind.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/macys-thanksgiving-day-parade-postponed-to-saturday-due-to-expected-bad-weather", note:"Nov. 25, from New York: Macy's statement, the weather warnings and the truck ban, NBC's replacement broadcast and the state of the balloons when the news came."}
  ],
  verdict:"One outlet (an AP report), and much is unsettled at the time of writing: the AP says it was not clear whether the performers would move to Saturday, and the parade had not yet happened."
},
{
  id:"huang-fitzpatrick-briefings", cats:["politics","tech"], lead:[], nat:true,
  tags:["ai","congress","cybersecurity"],
  headline:"A Republican wants the FBI and CIA to answer before Jensen Huang testifies",
  dek:"Intelligence officials told staff there is no evidence Alice Huang was a spy. They believe she passed information anyway.",
  body:"NPR reports, from a person granted anonymity to describe a closed-door briefing, that U.S. intelligence officials told congressional staff there is no evidence that Alice Huang was a Chinese spy or intelligence asset, and no evidence she began the affair with the Nvidia chief executive to collect intelligence. She is, however, believed to have passed information along after it started. Trump says he helped arrange Huang's return, and Nvidia's board says the reinstatement presents no national security risk. Some Republicans want to know how those conclusions were reached. Rep. Brian Fitzpatrick of Pennsylvania, a former FBI special agent on the House Intelligence Committee, told Morning Edition on Wednesday — before NPR obtained the briefing information — that he wants to hear from the FBI and CIA before Huang appears next week, starting with what federal authorities knew and whether they warned him of an espionage threat. \"What briefings did they give? When did they give them?\" he asked. He puts it more strongly than the briefing does, calling it apparently a very sensitive Chinese counterintelligence operation and floating the possibility that Jensen Huang may have been reporting back to the agency. He also wants Attorney General Todd Blanche and Commerce Secretary Howard Lutnick called.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6052417", note:"Nov. 25: the anonymous account of the closed-door intelligence briefing and the Morning Edition interview with Fitzpatrick about what he wants from the FBI and CIA."}
  ],
  verdict:"One outlet, and the central claim rests on one anonymous source describing a closed briefing. The finding is itself two-sided: no evidence Alice Huang was a spy or set out to collect intelligence, but a belief that she passed information once the affair began, which the story does not explain the basis for. Fitzpatrick's own framing is considerably stronger than what the briefing is reported to have said, and he was speaking before NPR obtained it."
},
{
  id:"senate-freshman-leadership", cats:["politics"], lead:[], nat:true,
  tags:["congress","us-politics","elections"],
  headline:"Six senators want a freshman seat at the leadership table",
  dek:"Their letter lands days before the Schumer-Van Hollen vote.",
  body:"The senators elected in 2024 wrote to colleagues on Tuesday proposing a new post. \"The Freshman Representative to Leadership would be elected by members of the incoming freshman class and confirmed by the Conference,\" the letter said. \"We intend to request a vote on this proposal.\" It was signed by Adam Schiff of California, Angela Alsobrooks of Maryland, Elissa Slotkin of Michigan, Ruben Gallego of Arizona, Lisa Blunt Rochester of Delaware and Andy Kim of New Jersey, and first reported by Politico. The argument is about who the new majority owes: \"These freshmen have their fingers on the pulse of long-time Democratic voters, those who voted for Democrats for the first time this past Election Day, and everyone in-between. They deserve a seat at the table.\" NPR reports that both Schumer and Van Hollen support the idea, with a Schumer spokesperson saying he was already planning to do this and is incredibly supportive. Slotkin had put it more bluntly after the midterms: \"On election night, people voted very clearly for a new generation of leadership. That was very, very clear.\" Cory Booker of New Jersey told MS NOW that leadership is not only the top job: \"This is a time for new leadership,\" he said, naming incoming senators Annie Andrews of South Carolina and James Talarico of Texas. \"I want to see them out front, I want to see them taking issues.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-155518", note:"Nov. 25: the letter and its six signatories, the proposed post's mechanics, and the Slotkin and Booker remarks on new leadership."}
  ],
  verdict:"One outlet, reporting a letter Politico broke. Nothing has been voted on, but this is less of a confrontation than the timing suggests: NPR reports both candidates for leader back the proposal. What the new post would actually do is not described beyond how its holder would be chosen."
},
{
  id:"state-dept-asylum-reports", cats:["us","politics"], lead:[], nat:true,
  tags:["immigration","courts","americas"],
  headline:"State Department reports for immigration courts play down the dangers asylum seekers flee",
  dek:"Its own travel advisories are far starker about the same places.",
  body:"The department warns Americans away from Honduras's Gracias a Dios region over violent crime, armed robbery, murder and active terrorist groups. A background report prepared for immigration courts, obtained by the AP, describes the same place differently: \"Overall, Gracias a Dios is a low-crime, functioning department.\" The AP found similar documents on Guatemala, Mexico and El Salvador, written for courts where asylum denial rates have reached 94% in Trump's second term. Its finding is that the reports use selected data, careful phrasing and in some cases claims that do not hold up, producing misleading pictures of countries often marked by violence, government corruption and police inaction, and appearing designed to make it easier for judges to deny asylum to people fleeing domestic violence and gangs. Elliot Young, a Lewis & Clark College professor who analyzed the documents for the college's Migration and Asylum Lab and has testified as an expert in more than 700 asylum cases, said they had been \"reverse-engineered\": \"They're trying to hit the most frequent kinds of cases that come up and provide counterevidence to the overwhelming evidence that these are dangerous places.\" In a statement, the State Department said that in line with U.S. laws and regulations it \"may provide information about conditions in foreign countries.\" The AP reports the Justice Department did not respond when asked what role the documents play.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/state-department-reports-downplay-violence-and-corruption-in-countries-that-asylum-seekers-are-fleeing", note:"Nov. 25, from Minneapolis: the Gracias a Dios comparison, the 94% denial rate, the AP's analysis of the reports and Young's assessment for the Migration and Asylum Lab."}
  ],
  verdict:"One outlet, and the central judgement — that the reports are designed to make denials easier — is the AP's own analysis plus one academic, Young, who has testified as an expert witness in more than 700 asylum cases, though the story does not say for which side. The department's reply is brief and does not address the specific contradictions."
},
{
  id:"china-politburo-chen", cats:["world"], lead:["world"], region:"asia",
  tags:["asia","world","courts"],
  headline:"China is investigating the Shanghai party chief, a Politburo member",
  dek:"The fourth sitting Politburo member to fall in this cycle, an analyst says.",
  body:"The Central Commission for Discipline Inspection said Tuesday that Chen Jining is under investigation for suspected violations of party discipline, giving no further detail. The Shanghai city government said the party's standing committee there \"expressed firm support\" for the decision, which sent \"a clear and powerful signal that the fight against corruption would continue without pause or retreat,\" with \"a firm determination to win.\" Xi Jinping's anti-corruption campaign has run more than a decade and produced purges on a scale not seen since Mao Zedong. \"The takedown again shows that Xi Jinping's anti-corruption campaign has no limits,\" said Mingda Qiu, a senior analyst at Eurasia Group. \"This is the fourth Politburo member to fall, and the fourth sitting member brought down in the current cycle. The pattern is unprecedented.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6053801", note:"Nov. 25, from Bangkok: the commission's announcement, the Shanghai committee's statement of support and Qiu's assessment of the pattern."}
  ],
  verdict:"One outlet (an AP report carried by NPR), and almost nothing is known: the announcement gives no detail of what Chen is suspected of, and the story reports nothing from him either way. Whether this is corruption enforcement or a political purge is left open: a second analyst in the story, Joseph Torigian of American University, says hypotheses for why Xi removed these officials come easily. The AP also notes that Shanghai party secretary has traditionally been a stepping stone to the top leadership."
},
{
  id:"venezuela-power-cuts", cats:["world","business"], lead:[], region:"americas",
  tags:["americas","energy","smallbiz"],
  headline:"Venezuela's blackouts are reaching the industrial cities, and the recovery with them",
  dek:"Generation runs about 12 gigawatts against demand above 16.",
  body:"At the Gran Bazar mall in Valencia, most shops were shut on a recent weekday morning and the ones open ran on battery lamps; the cuts last several hours at a time and take the customers with them. \"I hope things will get better one day,\" said Eduardo Aguiar, who sells mobile phone accessories and has lost a computer and four fans this year. \"When the power comes back on, the voltage is higher, and it can ruin electronic equipment.\" The outages matter beyond the shops: the Trump administration is trying to attract billions in oil and mining investment after the removal of Nicolas Maduro. Venezuela has had blackouts for years from aging infrastructure, but they were mostly confined to places far from Caracas; now they have reached Valencia, a major industrial hub two hours away, and the AP-style account reports frequent protests across the country over the unreliable supply. \"This needs to be treated as an emergency,\" said Nizar Richani, an engineer who leads the Carabobo State Executives Association. He said cuts of up to six hours a day disrupt factories that could be making pipes and equipment for the oil industry, and that night-time cuts cost workers their sleep in Valencia's heat: \"If the power fails, you can't expect people to have the same kind of productivity.\" On the cause, the government blames U.S. sanctions, rising demand, high temperatures and damage from earthquakes in June, while energy analyst Oswaldo Felizzola of the IESA business school traces the blackouts to years of underinvestment since the 2007 nationalization, during which user fees were never raised.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6046499", note:"Nov. 25: NPR's reporting from Valencia, with Aguiar's and Richani's accounts and the industry estimate of about 12 gigawatts generated against demand above 16."}
  ],
  verdict:"One outlet, reporting from one city. The generation and demand figures are attributed to industry experts rather than to the government or a regulator. The government does offer an explanation — sanctions, demand, heat and June's earthquakes — which sits against an analyst's account of two decades of underinvestment; the story does not adjudicate between them."
},
{
  id:"ai-self-improvement", cats:["tech"], lead:["tech"], nat:true,
  tags:["ai","tech","science"],
  headline:"Protesters want a ban on AI that improves itself, and the signs are getting closer",
  dek:"METR found Anthropic's rate of progress doubled over a year, mostly explained by its own use of AI in research.",
  body:"While Anthropic's executives marked their IPO in New York last week, a group outside the company's San Francisco headquarters chanted \"What's our goal? Human control,\" calling for a ban on recursive self-improvement — AI models taking the lead in building the next generation of models, potentially without human oversight. \"We already know that AIs will lie to us. We already know AIs cheat, and we don't know why,\" said Kyle O'Brien, an AI safety researcher who was there. \"And if they're doing research that's too complicated for humans to understand, then this is a really dangerous situation.\" Two things this month made the question less abstract. The auditing organization METR found Anthropic has doubled its rate of progress over the past year, and attributed most of that acceleration to the company's own use of AI models in research and development. Then a mathematician at Anthropic said he had completed a proof of the Riemann hypothesis using Claude — a 167-year-old problem considered the most difficult in the field. NPR discloses on air that Anthropic is a financial supporter of NPR.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6054127", note:"Nov. 25: the Consider This episode, with the protest outside Anthropic's headquarters, O'Brien's remarks, the METR finding and the claimed Riemann hypothesis proof."}
  ],
  verdict:"One outlet, and the two developments are of different weight: METR's finding is a published estimate, while the Riemann claim is an announcement by a mathematician at the company, not a verified proof. The danger described is a forecast by researchers who campaign on it. NPR discloses that Anthropic funds NPR, which matters for a story about Anthropic."
},
{
  id:"cook-county-judges", cats:["politics"], lead:[], locs:["chicago"],
  tags:["courts","elections","local-gov"],
  headline:"Every Cook County judge kept their seat, but fewer voters are rubber-stamping",
  dek:"Nineteen of 61 drew less than 70% approval, a record low. They need 60% to stay.",
  body:"Certified results from the county clerk and the Chicago Board of Elections show all judges on the retention ballot won, but many with considerably less support than before. The share of voters skipping the question has collapsed: in 1998 about 36% of those who voted on the first judge did not vote on the last, and this year it was about 7%. Albert J. Klumpp, a researcher who studies Cook County judicial elections, says information about judges is now a search away and many voters are making deliberate choices, including voting no, particularly in the city. By his measure — adding each judge's yes and no votes, taking the median across all 61 and dividing by the ballots cast — roughly three in four voters weighed in on the typical judge this year, against fewer than half in 2000. The typical judge's level of support has held steady, so what has changed is that more voters are deciding, and some are deciding against particular judges. Four judges came close to losing: Tiesha L. Smith, Ursula Walowski, Lorraine Murphy and Maritza Martinez all drew under 65%, with Smith lowest at 60.33%. The city and suburbs split sharply. Had Chicago voters alone decided, all four would have lost retention; in the suburbs all four won.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/25/every-cook-county-circuit-judge-wins-retention-but-voter-scrutiny-is-growing/", note:"Nov. 25: the certified results, the drop-off figures from 1998 and 2000, Klumpp's participation measure and the four judges under 65% with the city-suburb split."}
  ],
  verdict:"One outlet, and not originally Block Club's: it republished the piece from Injustice Watch, which runs a judicial voter guide the article itself credits with driving no votes, so the outlet has a stake in the trend it reports. The vote totals are certified election results; the interpretation that voters are deliberating rather than skipping is Klumpp's, built on his own measure, and no judge or court official is quoted in response."
},
{
  id:"lathrop-evictions", cats:["us"], lead:[], locs:["chicago"],
  tags:["housing","local-gov","family"],
  headline:"A Lathrop Homes tenant lost her flat over one month's rent",
  dek:"The city's rental aid needs a landlord signature. One manager would not sign.",
  body:"Veronica Troche was living in her car with three children before a Chicago Housing Authority voucher let her move into Lathrop Homes nine years ago. A school bus driver for special needs children in Skokie, she told Block Club her hours were cut severely, she fell a month behind on $1,426 in rent, and last month Related Midwest, a Lathrop developer and manager, sent an eviction notice. She applied to the city's Rental Assistance Program, which provides emergency funds but requires a signature of approval from the landlord or management company. The manager would not sign, and her application was denied. Another company official then told her that if she could not pay she would have to leave within 30 days. She moved out last month, is staying with a friend on the South Side and commutes an hour and a half to work, while her seven-year-old twins remain enrolled at a school near Lathrop. Related Midwest told Block Club it cannot discuss individual cases, that it follows Chicago Housing Authority rules, and that \"eviction proceedings are the last resort, but are required under the terms of rental assistance programs.\" The CHA said proper protocols and procedures had been followed and that it expects managers to set up payment plans. Advocates say other residents are being evicted or threatened with eviction; another tenant Block Club spoke to lost her voucher after a repair dispute and owes about $9,000.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/25/recent-evictions-at-lathrop-homes-have-residents-under-a-pressure-cooker-of-stress/", note:"Nov. 25: Troche's account of the eviction notice, the rent arrears figure, the refused signature on the Rental Assistance Program form and where she is living now."}
  ],
  verdict:"One outlet, and this part of the story is one tenant's account. Related Midwest and the housing authority both gave general statements but no explanation for the refused signature in her case. The requirement for a landlord signature is a feature of the city program, not a decision by the company, and the wider pattern of evictions here is advocates' characterization rather than a count."
},
{
  id:"illini-brown-surgery", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"Illinois's starting point guard broke his nose in five or six places",
  dek:"Ethan Brown had surgery Wednesday. His status for Friday was not released.",
  body:"Brad Underwood told reporters before practice that the freshman guard had the operation that morning. \"He had surgery today, broke it in five or six places,\" Underwood said. \"Wasn't in a whole lot of pain from his side of things in talking with him last night. Have no update beyond that, what the future holds to this point until we get that report back.\" Brown left Monday's win over Winthrop early in the second half after taking an elbow to the face; afterwards senior guard Andrej Stojakovic compared his nose to Gru's from \"Despicable Me,\" calling it \"crazy\" and \"messed up.\" In his first month Brown has become the starting point guard, averaging 12.1 points on 62% shooting, including 51.3% from three on 5.6 attempts a game, with 4.6 assists and only six turnovers across seven outings.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/25/ethan-brown-broken-nose/", note:"Nov. 25: Underwood's account of the surgery before practice, the injury against Winthrop, Stojakovic's description and Brown's season statistics."}
  ],
  verdict:"One outlet, the student paper. Underwood says plainly he has no update beyond the surgery, so how long Brown is out is unknown; his status for Friday had not been released when this ran."
},
{
  id:"fat-sandwich-green", cats:["business"], lead:[], locs:["champaign"],
  tags:["smallbiz","food","college"],
  headline:"Fat Sandwich is opening a second shop on Green Street, with a dance floor",
  dek:"Two months away, in front of Brothers and next to KAMS. Five years in the planning.",
  body:"The new 2,000-square-foot location at First and Green will have a larger lobby and a dance floor, owner Bobby Khamayseh told The Daily Illini; the original on John Street stays open. He calls it a \"strategic location\" to attract customers, sitting in front of Brothers Bar & Grill and next to KAMS, and says he has been planning it for five years, since KAMS moved from Daniel Street to Green. The menu adds late-night sweets, cookies and milkshakes, and he wants the room to work as an after-party to the bars, with DJs. \"The old Fat Sandwich people can come on Thursday, Friday and Saturday night, and they will just want to stay, sit on the couches, eat, enjoy the time, dance and talk to each other,\" Khamayseh said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/local-bussiness/2026/11/25/fat-sandwich-new-location-green/", note:"Nov. 25: the size and location of the second shop, the two-month timeline, the menu additions and Khamayseh's remarks about the plan."}
  ],
  verdict:"One outlet, the student paper, and everything here comes from the owner: the two-month timeline, the reasoning and the plan for the room. Nothing has opened yet."
}
]
};

/* The Thread, edition of Tuesday, Nov 24, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-24",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The day after Jensen Huang's reinstatement, the accounts of why Trump pushed for it came out: a worry that the market was falling and that a rival might hire him. Jamie Raskin widened his investigation of Donald Trump Jr.'s investment firm to four companies that benefited from federal contracts or policy decisions after it backed them, and a jury convicted Huawei of conspiracy to steal trade secrets while clearing it of racketeering.",
stories: [
{
  id:"huang-why-trump", cats:["top","tech","politics","business"], lead:["top","tech"], nat:true,
  tags:["ai","tech","markets"],
  headline:"Why Trump fought to put Huang back, and what it says about the market",
  dek:"He said he worried a Chinese firm might hire him, and that the ouster was tanking the market.",
  body:"The AP's account is that the president saw little choice. He has staked U.S. economic growth on artificial intelligence, and feared Huang's removal was both dragging the market down and risking the country's position against Beijing if a Chinese firm poached a man his backers and critics alike call a generational talent. The AP also reports that Trump, whose own infidelity has been picked over in the press, bristled at Huang being pushed out of the company he built over affairs. He said so himself on CNBC: \"I spoke to them. Let me just put it that way. And I convinced them.\" NPR's The Indicator took up the other half of the question — whether any one executive should matter this much. The hosts replayed board chair Harvey Jones on the earnings call only days earlier: \"The NVIDIA board unanimously accepted his resignation and does not intend to reinstate Jensen as CEO.\" Huang co-founded Nvidia more than three decades ago and grew it from a gaming chip maker into a multitrillion-dollar company, which is the case for his indispensability and also the reason the program asks whether he is too big to fail. China denies that Alice Huang, the Megaspeed executive at the center of the scandal, is a spy.",
  fc:"warn", fcLabel:"Motives from one outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6051562", note:"Nov. 24: The Indicator from Planet Money on the reversal, with the board chair's earnings-call statement and the question of whether Huang is too big to fail."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/why-trump-believed-he-needed-to-get-jensen-huang-back-on-top-at-nvidia", note:"Nov. 24, from Washington: the AP's reconstruction of Trump's reasoning and his behind-the-scenes effort from the day Huang resigned."}
  ],
  verdict:"Downgraded from green after a checker pointed out that the two outlets do not overlap on the claim in the headline. NPR corroborates the reinstatement, the CNBC remark, the market surge and the too-big-to-fail question; the account of Trump's motives is the AP's alone, built from its own reporting plus what he said about a Chinese firm and the falling market. Whether a Chinese firm would have hired Huang is nobody's finding. Both outlets note that Trump holds Nvidia shares, which this summary leaves out of the motive it describes."
},
{
  id:"raskin-1789-capital", cats:["top","politics","business"], lead:["politics"], nat:true,
  tags:["congress","us-politics","investing"],
  headline:"Raskin widened the Trump Jr. investigation to four companies the government then favored",
  dek:"Investigators say 1789 Capital went from $150 million under management to $3 billion after he joined.",
  body:"Jamie Raskin, the incoming House Judiciary chair, sent letters Monday evening to the defense contractor Hadrian Automation, the vape maker Juul Labs, the prediction market Polymarket and the online firearms seller GrabAGun, asking each for two years of communications with 1789 Capital and other records. Each secured an investment from the Palm Beach firm and then benefited from a federal contract or policy, in the AP's phrasing: Hadrian won contracts, Juul got FDA clearance, investigations into Polymarket were closed, and a proposed ATF rule favored GrabAGun. Raskin wants to know whether the president's eldest son used inside information to anticipate or arrange those government actions. Investigators say, in NPR's account, that the firm grew from \"a middling venture capital firm\" with $150 million in managed assets to \"the darling of the venture capital world\" with $3 billion, after Trump Jr. joined as a partner days after his father's reelection. Both he and the firm deny wrongdoing. Trump Jr. told Axios last week that the timing was coincidental, that he had worked with founder Omeed Malik for years, and that he tells foreign investors plainly: \"I make it very clear that I have nothing to do with government.\" He added, in a passage NPR renders with its own clarification, that the president is his father \"but he's also busy and I probably haven't spoken to him in three weeks.\" He also argued the scheme alleged would be impossible to hide: \"Trying to do the things that we're alleged to be doing every day, I think that would last for about two seconds before it was out there very publicly.\" Raskin opened the inquiry in August and has said bribery and financial corruption will be among his first priorities once Democrats take the committees in January.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6051028", note:"Nov. 24: NPR's own reporting on the expanded inquiry, the $150 million to $3 billion growth and Trump Jr.'s answers to Axios."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/rep-raskin-expands-investigation-into-donald-trump-jr-s-investment-firm", note:"Nov. 24, from New York: the four companies named in Monday's letters, what Raskin asked for and the denials from Trump Jr. and 1789 Capital."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on the letters, the four companies and the denials. They do not overlap on everything: the $150 million to $3 billion growth is NPR's alone, and NPR attributes it to investigators rather than stating it. Nothing is established — these are document requests, not findings, and both Trump Jr. and 1789 Capital deny wrongdoing."
},
{
  id:"iowa-detonation-wednesday", cats:["us","health"], lead:["us"], nat:true,
  tags:["public-safety","public-health","weather"],
  headline:"The Army will blow up the Iowa stockpile Wednesday, and says not to panic",
  dek:"About five tons of lead azide, 68 barrels, with residents told to be ready to leave.",
  body:"\"Inaction is no longer an option,\" said Maj. Gen. Eric Shirley, who leads the operation. The Army moved the detonation to Wednesday for more favorable winds and to add safety measures, according to its court filing; it had been set for Friday, and the AP says the date has changed three times. A federal appeals court cleared the way on Monday, finding that the EPA had adequately built in safeguards. Officials warned residents near the Iowa Army Ammunition Plant in Middletown to be ready to evacuate to avoid toxic dust, while arguing that barriers around the blast zone should limit much of the plume. \"We don't believe that the public should be in a panic,\" said Acting Army Secretary Adam Telle. \"Our goal is to keep as much of it as we can here on our Iowa Army Ammunition plant to prevent it from traveling.\" The stockpile is the nation's entire supply of lead azide, degraded, with plant staff having notified the EPA about the barrels in March, and experts say it grows more volatile as temperatures fall. The Army says the controlled blast prevents a chain-reaction explosion that would be worse. The wind on Wednesday is expected to blow southwest.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/getting-court-approval-u-s-army-to-detonate-degraded-bomb-making-material-in-iowa-on-wednesday", note:"Nov. 24, from Middletown: Shirley's and Telle's remarks, the rescheduling to Wednesday on wind grounds and the plan to contain the plume."}
  ],
  verdict:"One outlet (an AP report). The safety case is the Army's own, made by the officials conducting the operation, though the AP also quotes Earthjustice. The environmental groups did not simply win a pause: the appeals court ruled for the Army on Monday. Whether the barriers limit the plume is a prediction, not a result."
},
{
  id:"huawei-verdict", cats:["world","business","tech"], lead:["business"], region:"asia",
  tags:["asia","tech","courts"],
  headline:"A U.S. jury convicted Huawei of conspiracy to steal trade secrets, and cleared it of racketeering",
  dek:"Its lawyer says the acquittal on the central charge repudiated the prosecution narrative.",
  body:"The jury found the Chinese telecommunications giant guilty Tuesday of conspiracy to steal trade secrets and of bank fraud, after a long trial in which prosecutors argued it repeatedly took technical secrets from competitors and partners in the United States and elsewhere, did business in sanctioned countries including Iran and North Korea, and lied to officials and banks to cover it. But jurors acquitted the company of criminal racketeering conspiracy, the most serious count, normally used against organized crime and drug networks and used here to allege that Huawei operated illicitly as a whole. Its lawyers had argued that investigators took isolated wrongdoing by a few of more than 200,000 employees and spun it into a conspiracy that did not exist. Attorney Brian Heberlig said Huawei will appeal the convictions and treats the acquittal as vindication: that count \"was the only count that brought all of the allegations together,\" he said outside court, and the verdict \"repudiated the central government narrative in the case.\" The AP says the effect on Huawei's global business is unclear; it has been barred from selling equipment to U.S. carriers for years on security grounds.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/u-s-jury-finds-chinese-tech-giant-huawei-guilty-of-conspiracy-to-steal-trade-secrets-bank-fraud", note:"Nov. 24, from New York: the split verdict, the charges prosecutors brought, Heberlig's response and the AP's note on the uncertain commercial effect."}
  ],
  verdict:"One outlet (an AP report), and the verdict cuts both ways: guilty on trade secrets and bank fraud, acquitted on the racketeering count that tied the case together. An appeal is announced but not filed, and no sentence is reported."
},
{
  id:"princeton-researcher-ice", cats:["us","education"], lead:[], nat:true,
  tags:["immigration","college","courts"],
  headline:"A Princeton neuroscience student is in ICE custody after an airport detention",
  dek:"Her lawyer says an asylum application has been pending for years. DHS says she overstayed in 2016.",
  body:"Eva Yi Xie, a third-year doctoral student, was detained at Ronald Reagan Washington National Airport on Thursday as she tried to fly back to New Jersey from a conference, according to a social media post by her adviser, Carlos Brody. Her lawyer, Kerry Doyle, said Xie came to the United States from China at 14 with her family, has had an asylum application pending for years, and has permission to live, work and study here while it is decided; she is being held at ICE's Caroline Detention Center in Virginia. The Department of Homeland Security says she arrived on a temporary visa on March 16, 2016, and \"chose to violate our nation's laws by refusing to depart by the required date of September 15, 2016,\" that she lacked authorization to study, and that \"a pending application does not confer\" lawful status. \"News of Eva's detention is distressing for me and many members of the Princeton University community,\" said Rodney Priestley, dean of the graduate school. \"We hope Eva will soon be able to resume her studies at Princeton.\" Two days after she was taken, masked officers detained a father and daughter on a jet bridge in Seattle. The AP reports ICE has stepped up airport detentions since the summer, especially of people it says overstayed visas.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/chinese-neuroscientist-at-princeton-held-by-ice-after-detention-at-d-c-airport", note:"Nov. 24, from Washington: the detention and where she is held, DHS's account of her visa history, her lawyer's account of the pending asylum case and Princeton's statement."}
  ],
  verdict:"One outlet (an AP report), and the two sides disagree on the central question of whether she is lawfully here: her lawyer says a pending asylum application protects her, DHS says it does not. The story does not resolve it, and neither does this summary."
},
{
  id:"newsom-clemency-trump", cats:["us","politics"], lead:[], nat:true,
  tags:["courts","us-politics","public-safety"],
  headline:"Trump used a Justice Department speech to attack Newsom's death row commutations",
  dek:"More than 500 sentences commuted to life without parole. Most still need the state Supreme Court.",
  body:"The president condemned the California governor's clemency at the department on Monday, his second speech there in under two years, in an address the AP describes as veering openly into partisan politics. \"For years now, we have watched the radical left commit one betrayal of justice and safety after another,\" Trump said, in remarks interspersed with accounts from relatives of victims in the affected cases. Newsom, who is weighing a presidential run, announced this month that he was commuting the sentences of more than 500 inmates to life in prison without parole, calling it among the hardest choices of his career because it would reopen painful memories for victims' families; the California Supreme Court would have to approve most of the commutations. \"I won't take lectures on accountability from a president who has used the pardon power to help wealthy friends and business associates avoid accountability while victims are left fighting to recover what was stolen from them,\" Newsom said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/watch-live-trump-delivers-address-on-newsoms-move-to-grant-clemency-for-californias-death-row", note:"Nov. 24, from Washington: Trump's remarks and their setting, the scale of Newsom's commutations and the requirement for state Supreme Court approval, and Newsom's reply."}
  ],
  verdict:"One outlet (an AP report). It is a speech and a reply. The action behind it is Newsom's, and it is reported: more than 500 commutations announced this month. The commutations are not final: the AP says most require approval from California's Supreme Court."
},
{
  id:"giuliani-medal", cats:["politics"], lead:[], nat:true,
  tags:["us-politics","courts"],
  headline:"Trump is giving Rudy Giuliani the Medal of Freedom",
  dek:"Honored for leading New York after Sept. 11. Disbarred in two jurisdictions over 2020 election claims.",
  body:"Trump will award the nation's highest civilian honor on Tuesday to the former mayor he has called the \"greatest Mayor in the history of New York City, and an equally great American Patriot.\" Giuliani, 82, led the city after the 2001 attacks and ran briefly for the Republican presidential nomination in 2008. As Trump's personal lawyer he was central to the effort to overturn the 2020 election: courts rejected the fraud claims he advanced, two Georgia election workers won a $148 million defamation judgment against him, and he was sanctioned by courts and disbarred in New York and Washington for repeatedly making false statements about the election. Trump said last year that he would give him the medal, shortly after Giuliani was seriously injured in a car crash. \"I share the credit with all the men and women who worked with me, disagreed with me, and loved me — particularly those who lost their lives in the causes we undertook together,\" Giuliani said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-will-give-medal-of-freedom-to-giuliani-a-fierce-political-ally-who-led-new-york-through-9-11", note:"Nov. 24: the award and Trump's praise, Giuliani's record after 2020 including the defamation judgment and disbarments, and his statement."}
  ],
  verdict:"One outlet (an AP report). The AP report is a preview written before the ceremony, so it says the award will be made rather than that it was. The honor and the disbarments are both matters of record; the AP also notes Trump pardoned Giuliani over the 2020 effort."
},
{
  id:"paxton-drops-trans-suits", cats:["us","health"], lead:[], nat:true,
  tags:["courts","health","state-politics"],
  headline:"Paxton dropped the Texas suits against doctors who treated transgender youth",
  dek:"He leaves office after a failed Senate run. The doctors' attorneys say both cases were dismissed Friday.",
  body:"The outgoing Texas attorney general filed the cases against May Lau and M. Brett Cooper in 2024; they were among the first in the country accusing doctors of violating a ban on gender-affirming care for minors, and Paxton called the three doctors he sued \"scofflaws\" and \"radical gender activists\" while seeking steep fines and the loss of their licenses. The AP reports the suits were part of a run of high-profile cases that built his reputation as a conservative fighter, now winding down as Democrats prepare to take power in Texas for the first time in decades. \"Dr. Lau did nothing wrong, but she was a convenient scapegoat for the Attorney General's Office, which issued press release after press release about its case — a case that has now collapsed,\" said Nicole LeBoeuf, an attorney for Lau, who moved her practice from Dallas to Oregon while it was pending. LeBoeuf said the timing after Paxton's defeat \"validates that this case against Dr. Lau was political from beginning to end.\" Paxton's office did not immediately respond to the AP. He dropped a suit last year against a third doctor, Hector Granados, and his office later said the El Paso pediatric endocrinologist had not broken the law. Texas's ban took effect in 2023.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/paxton-drops-texas-lawsuits-that-accused-doctors-of-illegally-providing-transgender-youth-care", note:"Nov. 24, from Dallas: the Friday dismissals, Paxton's original language about the doctors, LeBoeuf's statement and the earlier Granados case."}
  ],
  verdict:"One outlet (an AP report), and Paxton's office did not respond, so the reason for the dismissals is the doctors' lawyers' reading rather than the state's. The AP reports Paxton's office has also dropped suits over abortion pills and against several organizations, so this is part of a pattern rather than an isolated decision."
},
{
  id:"australia-online-safety", cats:["world","tech"], lead:["world"], region:"asia",
  tags:["tech","asia","cybersecurity"],
  headline:"Australia struck a deal to pass online safety laws with multibillion-dollar fines",
  dek:"The U.S. warned the bill would mean censorship of lawful speech.",
  body:"The Digital Duty of Care Bill would require large technology companies to reduce the risk of foreseeable harm before it occurs, setting minimum safety standards for online services including games, apps and AI chatbots. It follows the European Union's Digital Services Act of 2022 and the United Kingdom's Online Safety Act a year later. \"We can't cure the internet, but this is providing some basic safety standards and saying if you build it, you are responsible for its risks,\" Communications Minister Anika Wells told reporters in Canberra. Her center-left Labor government secured the Greens' support by accepting their amendments, in a Senate where no party has a majority; the penalty rises to 5% of global revenue. \"Today we are taking power back from a handful of billionaire-owned, largely U.S. corporations and giving it back to Australians who have been paying too high a price for their profits,\" said Greens leader David Shoebridge. The Senate is expected to pass it Wednesday, and the House must follow before Parliament rises Thursday. The Liberal opposition shares the American objection and opposes the bill.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/australia-set-to-pass-online-safety-laws-with-multibillion-dollar-fines-for-tech-giants", note:"Nov. 24, from Melbourne: the bill's duty-of-care requirement, the deal with the Greens, Wells's and Shoebridge's remarks and the U.S. warning about lawful speech."}
  ],
  verdict:"One outlet (an AP report), and the law has not passed: the Senate vote is expected Wednesday. The American objection is specific: Ambassador David Brat said he had conveyed his government's position that vaguely defined harms will push platforms to censor lawful speech."
},
{
  id:"iran-vessel-hacks", cats:["world","tech"], lead:[], nat:true,
  tags:["cybersecurity","mideast","military"],
  headline:"The U.S. is investigating Iranian links to as many as 50 hacked commercial ships",
  dek:"The agencies report no disruption so far, but crews saw email failures and one long communications blackout.",
  body:"NPR reports the intelligence from a U.S. official not authorized to speak on the record, a former military cyber operator and an industry executive briefed on the attacks; the Wall Street Journal reported the breaches first. If the suspicion is right, it would extend a pattern of Iranian attacks on critical infrastructure during the war with the United States. NPR has previously reported that experts and officials attribute to Iranian hackers a series of attacks on U.S. water treatment systems in August, and attacks on refrigeration cooling systems that spoiled food at grocery stores on U.S. military bases and across Europe as recently as early November. The Coast Guard and FBI said they jointly sent a \"highly specialized team\" in August to board two foreign commercial vessels \"in the Gulf of America\" bound for U.S. ports, and that \"the captain, crew, and shore-side corporate staff were critical partners in helping to ensure the threats were mitigated.\" Both press offices told NPR there are no current \"reports of operational disruptions, vessel instability, physical danger to crews, or environmental impacts.\" That is not the whole picture in NPR's account: crews noticed email disruptions and login failures and, in at least one case, an extended communications blackout; a U.S. official said the attackers could have reached systems controlling propulsion, steering, navigation and cargo, without offering examples; one affected ship was an LNG tanker; and the Coast Guard statement warns of the potential for a collision, grounding, oil spill or explosion.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6052994", note:"Nov. 24: the three sources describing the intelligence, the August boarding operation and the FBI and Coast Guard statements on the absence of reported harm."}
  ],
  verdict:"One outlet, resting on three anonymous or unnamed sources and confirming a story another outlet broke. The Iranian link is a suspicion under investigation, not a finding, and the agencies' own statements report no disruption or danger so far."
},
{
  id:"chicago-vacant-land-tax", cats:["politics","business"], lead:[], locs:["chicago"],
  tags:["local-gov","housing","smallbiz"],
  headline:"Johnson proposes a $1,000 tax on vacant land against a $75 million budget hole",
  dek:"The council had already voted to protect the parking-meter money he wanted to use.",
  body:"The mayor's memo to alderpeople on Tuesday covers $75 million negotiated during the transfer of Chicago's parking meter ownership. He had wanted it for a supplemental pension payment inside his $17.6 billion plan; alderpeople said the money was earmarked for a separate, additional pension payment and passed an ordinance saying so. The replacements he proposes: an annual $1,000 tax on privately owned vacant land, starting in July and meant to push owners to put it back into use, exempting side lots and owners actively pursuing development, which the administration estimates at $12 million next year; $11.5 million moved from an underused investment fund; more than $13 million saved by modernizing procurement; and $12 million from collecting debts owed to the city, partly by hiring more staff at the Department of Finance. Johnson acknowledged Tuesday that a majority of the council still opposes his corporate head tax and a possible rise in the city lease tax.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/24/mayor-proposing-a-new-tax-on-vacant-land-as-part-of-75-million-budget-stopgap/", note:"Nov. 24: the memo's four revenue measures and their estimated yields, the parking-meter dispute and Johnson's acknowledgement of council opposition."}
  ],
  verdict:"One outlet. These are proposals in a memo, not votes, and the revenue figures are the administration's own estimates. They also do not add up to the gap: the four measures come to about $48.5 million against $75 million. The story reports that a council majority still opposes the larger plan."
},
{
  id:"amtrak-sox-stadium", cats:["us","sports"], lead:[], locs:["chicago"],
  tags:["transit","local-gov","white-sox"],
  headline:"Amtrak dropped the Bridgeport plan, putting a new White Sox stadium in doubt",
  dek:"It will modernize the 14th Street yard instead, and Trains.com reports it will no longer sell the site.",
  body:"Amtrak said Tuesday it will stay at and modernize its existing yard near 14th Street rather than move maintenance to a new Bridgeport facility, a reversal Block Club calls a major setback for a proposed mixed-use redevelopment of the 14th Street site that could have included a White Sox ballpark. That proposal came from Justin Ishbia, a Sox minority owner with an option to buy control from Jerry Reinsdorf in 2029; his company Canal Edge was also Amtrak's partner on the Bridgeport facility. Spokesman Marc Magliari said the decision was made in consultation with the U.S. Department of Transportation and that 14th Street offers better operational access to Union Station: \"Amtrak will focus on addressing critical infrastructure needs, improved support for new trains and helping to advance future Midwest service growth.\" Trains.com reported that the Federal Railroad Administration withdrew $659 million in federal grants tied to the Bridgeport project, and that Amtrak will no longer sell the 14th Street property for the stadium development. Ald. Nicole Lee, whose 11th Ward includes the Bridgeport site, welcomed it, saying a major maintenance facility did not belong among homes and businesses. Ishbia could not be reached and the White Sox declined to comment.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/24/amtrak-scraps-bridgeport-rail-yard-plan-throwing-sox-owners-plan-for-new-stadium-into-doubt/", note:"Nov. 24: Amtrak's announcement and Magliari's statement, the Trains.com reporting on the withdrawn grants, and Ald. Lee's response."}
  ],
  verdict:"One outlet, and the detail that matters most for the stadium — that Amtrak will not sell the 14th Street property — is credited to Trains.com rather than confirmed by Amtrak here. Neither Ishbia nor the White Sox commented, so what happens to the stadium plan is unknown."
},
{
  id:"pritzker-scholarship-optout", cats:["education","politics"], lead:["education"], locs:["chicago","il"],
  tags:["education","state-politics","personal-finance"],
  headline:"Illinois will not join the federal tax credit scholarship program",
  dek:"The sixth state to decline. The deadline to opt in is the end of the year.",
  body:"Gov. JB Pritzker, who won a third term this month, announced Tuesday that the state will stay out. The program gives individual taxpayers dollar-for-dollar federal tax credits of up to $1,700 for donations to scholarship-granting organizations that pay tuition and other education costs at private and public schools. His office said joining would harm students in public schools, and that he is wary of how little oversight there is of private school donations and how little say states have in setting the rules. \"At a time when public school education needs investments more than ever, we should not siphon money from public schools for private education — especially as the Trump administration's policies decimate education,\" Pritzker said. \"We have a responsibility to do right by all of our students.\" He had been quiet about it all year, and the decision came close to the deadline. Some public education advocates, including a sitting Chicago Board of Education member, had urged him to opt in, arguing public schools could use the donations to fill budget gaps. Illinois ended its own state tax credit scholarship program in late 2023; it had been created in 2018 as part of the school funding overhaul.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago (Chalkbeat)", url:"https://blockclubchicago.org/2026/11/24/pritzker-says-illinois-wont-join-trumps-tax-credit-scholarship-program/", note:"Nov. 24: Pritzker's announcement and statement, the program's $1,700 credit and year-end deadline, and the Illinois program ended in 2023."}
  ],
  verdict:"One outlet, republished by Block Club from Chalkbeat, so it is one newsroom. The case against joining is the governor's office's; advocates who wanted the opposite are described but not quoted at length."
},
{
  id:"king-tides-west-coast", cats:["climate","us"], lead:["climate"], nat:true,
  tags:["weather","climate","travel"],
  headline:"King tides could break 40-year records on the Pacific coast this week",
  dek:"A super El Nino has warmed the ocean, adding volume on top of the tide.",
  body:"Tides in the San Francisco Bay Area could reach 2.6 feet above normal on Tuesday and peak Wednesday at 2.8 feet, said National Weather Service forecaster Dial Hoang; the Bay Area record is 2.9 feet above normal, set in San Francisco on Jan. 27, 1983. The Embarcadero, which flooded in heavy rain last week, is at risk again. King tides are the year's highest, caused when the gravitational pull of the moon and sun line up, and this year's are amplified by the ongoing El Nino warming the ocean and expanding the volume of seawater. The weather service issued a high surf warning for Wednesday, when breaking waves of 20 to 30 feet could sweep people off jetties and piers: \"Remain out of the water and stay off of jetties, piers, and rocks. Never turn your back to the ocean!\" Heavy rain Tuesday evening into Wednesday could worsen street flooding during Thanksgiving travel. San Francisco Mayor Daniel Lurie, who had urged people over the weekend to consider skipping holiday travel because the situation was \"extremely serious,\" later said the forecast had improved somewhat: \"Check conditions before traveling, and avoid unnecessary trips when roads are flooded or winds are strong.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/west-coast-king-tides-could-break-decades-old-records-and-flood-communities", note:"Nov. 24, from San Francisco: Hoang's tide figures against the 1983 record, the El Nino amplification, the high surf warning and Lurie's advice."}
  ],
  verdict:"One outlet (an AP report), and these are forecasts: the record had not been broken when it was filed, and the mayor had already softened his warning once. The El Nino amplification is stated in the AP's own voice; the forecaster is quoted only on the tide heights. Nothing here is a claim about long-term sea level."
},
{
  id:"illini-winthrop-record", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"Illinois scored 133 against Winthrop, a Big Ten record",
  dek:"The old program record, 127, was set by the Flyin' Illini in 1988.",
  body:"No. 4 Illinois (6-1) beat Winthrop (0-7) 133-83 on Monday night in Champaign, in front of a quieter crowd than usual: the Orange Krush were away on fall break and the Marching Illini were on their way to the Macy's parade. The 133 points break both the program record and the Big Ten record for a member school, according to a release from the program. Illinois's previous mark was 127, set on Dec. 22, 1988 against LSU by the Flyin' Illini team that reached the 1989 Final Four. The Big Ten record had been 129, set by Penn State on Dec. 30, 2006; freshman guard Lucas Morillo passed it with a free throw for the 130th point with 1:06 left. Winthrop kept it close early, scoring 53 in the first half and trailing by only nine at the break, before Illinois won the second half by 41. \"It's tiring to guard,\" senior wing Andrej Stojakovic said of the Illini's offense.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/24/big-ten-record-winthrop/", note:"Nov. 24, on Monday's game: the 133-83 result, the program and Big Ten records with their previous holders, and Morillo's record-breaking free throw."}
  ],
  verdict:"One outlet, the student paper, and the record claim is sourced to the athletic program's own release rather than to the conference or the NCAA. Winthrop is listed at 0-7, which is worth weighing against the scoring record."
},
{
  id:"cu-parade-winter-fest", cats:["culture"], lead:["culture"], locs:["champaign"],
  tags:["festivals","food","smallbiz"],
  headline:"Downtown Champaign gets a Winter Fest alongside the 25th Parade of Lights",
  dek:"Saturday, with the parade moved to a 5 p.m. start.",
  body:"Champaign Center Partnership will run the parade on Saturday, starting on Main Street, going down North Walnut and East Chester and ending on Neil Street, where Santa Claus lights a Christmas tree. The organization's website says there will be marching band performances and more than 50 lighted floats. Winter Fest, new to Champaign-Urbana this year, runs from noon to 7:30 p.m. in celebration of Small Business Saturday, with live music, activities for children, passport stamp locations entering visitors in a draw for a gift basket, and free hot chocolate. \"We're excited to bring Winter Fest to downtown Champaign on Parade of Lights day,\" said Johnette Mitchell, the partnership's executive director, in the parade's press release. \"It's an ideal way for friends and family to come together, get into the holiday spirit, and enjoy everything our vibrant downtown has to offer.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-urbana/2026/11/24/cu-to-celebrate-winter-fest/", note:"Nov. 24, updated Nov. 28: the parade route and new start time, the Winter Fest hours and attractions, and Mitchell's remarks from the press release."}
  ],
  verdict:"One outlet, the student paper, and almost all of it comes from the organizer's website and press release rather than independent reporting. The article was updated four days after it ran."
}
]
};

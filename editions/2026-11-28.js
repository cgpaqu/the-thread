/* The Thread, edition of Saturday, Nov 28, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-28",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The Macy's parade finally ran on Saturday, two days late, after marching bands raised more than a million dollars between them to stay in New York and seven withdrew anyway. The EPA's first lab results from the Iowa detonation show no rise in lead in the water, and the Supreme Court will decide whether assault weapons bans violate the Second Amendment.",
stories: [
{
  id:"macys-parade-doover", cats:["top","us","culture"], lead:["top","culture"], nat:true,
  tags:["festivals","music","weather"],
  headline:"The parade ran on Saturday, with 1,000 clowns and a million dollars raised to keep the bands there",
  dek:"Seven marching bands withdrew anyway. Alabama's Million Dollar Band was one of them.",
  body:"Macy's hundredth Thanksgiving parade stepped off on Saturday morning with the same balloons and floats, 1,000 clowns and most of the celebrities promised for Thursday, plus LL Cool J and Gloria Gaynor. \"Having experienced that storm here in the city on that day, I do believe that the decision was a wise one. Safety,\" Will Coss, vice president and executive producer of Macy's Studios, told the AP, calling the crisp, dry day worth waiting for. The cost fell on the students. NPR reports that hundreds of student musicians faced two extra days in the most expensive city in America, and that within roughly 48 hours donors had given more than a million dollars across the bands. It was not enough for everyone: the University of Alabama's Million Dollar Band was among seven bands that withdrew, and individual performers elsewhere dropped out too. The postponement, announced by city officials, the NYPD and Macy's over safety concerns during Thursday's storm, was the first in the event's century.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6056401", note:"Nov. 28, from New York: NPR's own reporting on the bands' fundraising, the more than $1 million raised in about 48 hours and the seven bands that withdrew."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/postponed-macys-100th-thanksgiving-day-parade-gets-a-do-over-with-100-balloons-and-1000-clowns", note:"Nov. 28, updated 2:30 p.m., from New York: the Saturday parade itself, the balloons, clowns and added performers, and Coss's defense of the postponement."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report. They cover different halves — the AP the parade, NPR the money — and agree on the postponement being the first in a century. The million-dollar figure is NPR's total across bands, not a verified accounting, and the judgement that the decision was wise is from Macy's own producer."
},
{
  id:"iowa-epa-results", cats:["top","us","health"], lead:["us","health"], nat:true,
  tags:["public-health","public-safety","nature"],
  headline:"The first Iowa lab results show no rise in lead in the water",
  dek:"Results from more than 3,200 samples are still arriving. Airborne lead was monitored for 30 straight hours.",
  body:"Initial laboratory results from the controlled detonation of roughly five tons of lead azide showed no elevation of lead in water sources around the plant, the EPA said Saturday, including the bodies of water that supply the area's drinking water. \"We will continue to provide updates in the coming days as new lab results for over 3,200 air, soil, dust and water samples (collected pre and post detonation) rapidly return and get validated,\" the agency posted — a total covering samples taken before and after the blast, some of whose results are already in. A team of 300 personnel and contractors spent the days after Wednesday's blast collecting samples, and monitored for airborne lead for 30 consecutive hours using Xact systems; about 300 people were in the field on Thursday sampling schools, playgrounds, churches and homes. More than 1,500 samples of air, water, soil and dust were taken before the detonation and hundreds afterwards. NPR notes what is at stake in the numbers still outstanding: lead is a toxic heavy metal that does not degrade over time, it is especially dangerous to children and pregnant people, and experts say there is no safe level of exposure.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6056359", note:"Nov. 28: NPR's own reporting on the initial water results, the EPA's post about the 3,200 outstanding samples and the 30 hours of airborne monitoring, with the context on lead toxicity."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/epa-says-no-rise-in-contamination-after-army-detonates-lead-azide-stockpile-in-iowa", note:"Nov. 28, updated 2:45 p.m.: the EPA's release of the post-detonation sampling results and the scale of the sampling before and after."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on what the EPA said. These are initial results for water only, and results from the 3,200-sample programme were still arriving, so the environmental question is not settled, and all of it is the EPA's own testing. The AP gives the skeptical side too: the Sierra Club's Wally Taylor said it was too early for firm conclusions, because the lead had to go somewhere."
},
{
  id:"scotus-assault-weapons", cats:["top","us","politics"], lead:["politics"], nat:true,
  tags:["courts","public-safety","us-politics"],
  headline:"The Supreme Court will decide whether assault weapons bans violate the Second Amendment",
  dek:"Nicole Hockley is going to Washington next week, with other families and survivors of mass shootings.",
  body:"Nicole Hockley carried a photograph of her six-year-old son Dylan to the Connecticut Capitol while still in a fog of grief; the image of his blue eyes and sweep of brown hair was marked with the year he was born and the year he was killed by shots from an AR-15-style rifle. She was part of the wave of people who helped persuade the state to widen its ban on firearms like the one used to kill 20 children, Dylan among them, and six staff at Sandy Hook Elementary School in 2012. More than a decade on she remains convinced the ban has helped prevent more mass school shootings. \"This isn't just about laws. This is about people, and this is about ensuring that people are protected,\" said Hockley, a co-founder of Sandy Hook Promise. She will be in Washington next week with other families and survivors of mass shootings as the conservative-majority court takes up the question, with arguments on Wednesday and a decision expected around the end of June. The other side is well represented in the AP's account: the administration backs the challengers, Bill Sack of the Second Amendment Foundation calls it the Super Bowl of gun rights, Americans own an estimated 40 million AR-15-type rifles, and two academics complicate Hockley's claim — James Alan Fox says most mass shootings do not involve semiautomatic rifles, and Adam Winkler does not think the case will have a big impact on public safety either way.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/the-supreme-court-will-decide-whether-assault-weapons-bans-violate-the-second-amendment", note:"Nov. 28, from Washington: the court taking up the question, Hockley's account of the Connecticut ban and her remarks, and the families travelling to Washington."}
  ],
  verdict:"One outlet (an AP report), and the case has not been heard. The belief that the ban has prevented shootings is Hockley's, not a finding; the piece leads with the families who support the bans, though it also carries the challengers and two academics who doubt the bans matter much either way."
},
{
  id:"trump-sticks-to-agenda", cats:["politics"], lead:[], nat:true,
  tags:["us-politics","economy","elections"],
  headline:"Voters delivered a rebuke, and the week's decisions ran the other way",
  dek:"Tariffs, Huang, and no answer on affordability, after Democrats took both chambers.",
  body:"The AP's reading is that the president is doubling down on positions voters say they dislike, which it calls a historically unusual response to a midterm defeat. In a single week he recommitted to tariffs, to tech billionaires and to autocrats, and did nothing to address the affordability pressures that turned voters against Republicans. He pushed successfully for Jensen Huang's reinstatement at Nvidia after seven in ten told the AP Voter Poll the economy has become rigged in favor of the wealthy. \"He is so happy to be going back. He calls it his second term,\" Trump said on Thursday of the ally who had been ousted over an affair with Alice Huang, a woman connected to the Chinese government; Beijing denies she was a spy. On Wednesday he rolled out another round of tariffs hitting China and others. He did not present it as defiance: he said he expects a “very bipartisan relationship” with Democrats, and answered a question about inflation by pointing to falling gas prices, which the AP notes the American Petroleum Institute attributes to cold weather.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/voters-delivered-a-rebuke-but-trump-is-sticking-to-his-agenda", note:"Nov. 28, from West Palm Beach: the AP's analysis of the week's decisions against the election result, the Voter Poll finding and Trump's remark about Huang."}
  ],
  verdict:"One outlet (an AP report), and an analysis piece: that this response is historically unique is the AP's judgement rather than a measured claim. The poll finding is the AP's own survey. No White House response appears in what is reported here."
},
{
  id:"aclu-unmask-ice-critics", cats:["us","politics"], lead:[], nat:true,
  tags:["immigration","courts","cybersecurity"],
  headline:"The ACLU says the government is using grand jury subpoenas to unmask ICE critics",
  dek:"Dozens of subpoenas, four unnamed plaintiffs, and an investigation whose scope is still unknown.",
  body:"A federal class action backed by the American Civil Liberties Union, in a court filing on Friday argues the administration is abusing the grand jury process to identify social media users who anonymously criticize its immigration enforcement. It asks the district court in Washington to enjoin the Justice Department and the Department of Homeland Security from what it calls a \"bad-faith investigation\" that violates the users' First Amendment rights. The ACLU says government lawyers have issued dozens of grand jury subpoenas seeking to identify critics and hand their personal information to ICE investigators, and is suing on behalf of four unnamed users, asking the court to block subpoenas for their account information. The AP says the scope of the investigation remains a mystery.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/aclu-seeks-court-order-blocking-trump-administrations-efforts-to-unmask-ice-critics-on-social-media", note:"Nov. 28, from Washington: the Friday filing and what it seeks, the ACLU's account of dozens of subpoenas, and the AP's note that the investigation's scope is unknown."}
  ],
  verdict:"One outlet (an AP report), and everything about the subpoenas comes from the plaintiffs' filing: the government's account is not in what is reported here, and no court has ruled. The AP says plainly that the investigation's scope is unknown."
},
{
  id:"democratic-ags", cats:["politics"], lead:["politics"], nat:true,
  tags:["elections","courts","state-politics"],
  headline:"Democrats won five Republican attorney general offices, and most states will soon have one",
  dek:"Georgia, Iowa, Kansas, Ohio and Texas flipped. Alaska's incoming governor named his own pick.",
  body:"A majority of states will soon have a Democrat as their top law enforcement officer. The flips came in Georgia, Iowa, Kansas, Ohio and Texas, and in Alaska the incoming Democratic governor announced his choice for attorney general in a state previously run by Republicans. NPR's point is that the offices carry wide discretion over which alleged crimes are investigated, which lawsuits are filed and which cases are heard, so the change could reshape the legal landscape well beyond those states. With roughly seven in ten Americans about to live in a state with a Democratic attorney general, the party will be able to bring many more actions than it could before — though NPR reports experts expect pressure from business communities and more bipartisan coalitions, which cuts the other way. The Republican Attorneys General Association's Piper called it the party's worst election since 1974 and argued its policies are still broadly supported but were overshadowed by the party's unpopularity.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-155837", note:"Nov. 28: NPR's own reporting on the five flipped states and the Alaska appointment, and on the discretion state attorneys general hold."}
  ],
  verdict:"One outlet. The consequences described are prospective: none of these officials has taken office, and what they will actually pursue is NPR's assessment of the discretion they will hold rather than anything announced."
},
{
  id:"afghanistan-school-explosion", cats:["world"], lead:["world"], region:"asia",
  tags:["asia","public-safety","education"],
  headline:"An explosion at an Afghan school killed 10 and wounded 110, most of them children",
  dek:"Officials say the blast appears to have started in a neighboring explosives depot.",
  body:"The explosion hit a primary and middle school on the outskirts of Asadabad, the capital of Kunar province in eastern Afghanistan, on Saturday. Kunar culture and information director Sami ul Haq Bayan said initial information indicated it was caused by negligence at a depot storing explosives belonging to mining companies, and that an investigation was underway. Interior ministry spokesman Abdul Mateen Qani put the toll at 10 dead and 110 wounded. Footage from a hospital ward showed young children, several with bandaged heads, some lying two to a bed.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6056284", note:"Nov. 28, updated 10:03 a.m., from Kabul: the casualty figures from the interior ministry, Bayan's account of the suspected cause and the hospital footage."}
  ],
  verdict:"One outlet (an AP report carried by NPR). The cause is officials' initial information with an investigation open, and the casualty figures are the interior ministry's; no independent count is reported."
},
{
  id:"msf-gaza-strike", cats:["world"], lead:[], region:"mideast",
  tags:["mideast","military","health"],
  headline:"Doctors Without Borders says an Israeli strike killed two of its watchmen in Gaza",
  dek:"The clinic was marked with its logos and its coordinates shared with the Israeli military.",
  body:"The organization said it was \"devastated and outraged\" by the deaths of two colleagues in a strike near one of its clinics in Gaza City late Friday. Both men worked as watchmen there, and MSF said the clinic was clearly marked and its coordinates had been shared with the Israeli military. The deaths bring to 17 the number of MSF colleagues killed in Gaza, the organization said. The Israeli military said on Saturday, without offering evidence according to the AP, that it had killed two Hamas militants who worked as security guards at the clinic, and accused the group of embedding itself within international organizations. A relative said the men were unarmed and wearing MSF uniforms, and an MSF employee said they were making their rounds. The same day, an airstrike on the Yemeni capital Sanaa wounded at least 15 people according to the Houthis, and another strike on a Red Sea port city set fire to a power plant.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/doctors-without-borders-condemns-israeli-strike-that-killed-2-gaza-staff-and-other-middle-east-news", note:"Nov. 28, updated 5:40 p.m.: MSF's statement and its account of the clinic's markings and shared coordinates, the running total of its colleagues killed, and the strikes in Yemen."}
  ],
  verdict:"One outlet (an AP report), and the account of the strike and the clinic is MSF's own. The AP notes the Israeli military responded without offering evidence, and its claim that the two were Hamas militants is directly contradicted by the family's account. The Yemen figures come from the Houthi-run health ministry, and the power plant fire from Houthi-aligned media."
},
{
  id:"un-hunger-hotspots", cats:["world","health"], lead:[], region:"africa",
  tags:["africa","mideast","public-health"],
  headline:"The U.N. expects hunger to worsen in 16 countries, with five at the gravest risk",
  dek:"Conflict, fuel costs tied to the Middle East war, and steep aid cuts.",
  body:"The Food and Agriculture Organization and the World Food Program's Hunger Hotspots report, published Friday and covering December through May, puts Sudan, Yemen, South Sudan, Somalia and northern Nigeria at the highest level of concern; all five have appeared repeatedly since 2022. The agencies attribute the deterioration to conflict, soaring fuel costs linked to the war in the Middle East, and sharp reductions in aid. In Sudan a risk of famine is expected to persist through January in 13 areas of North Darfur and South Kordofan. The Palestinian territories moved down a level after the October 2025 ceasefire in Gaza, though 67% of Gaza's population still faces crisis-level hunger or worse, and the report warns those gains are fragile.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/un-warns-hunger-will-deepen-in-the-middle-east-as-war-fuel-costs-and-aid-cuts-collide", note:"Nov. 28, from Cairo: the Hunger Hotspots report's period and highest-concern countries, the causes the agencies name, the Sudan famine risk and the Gaza figure."}
  ],
  verdict:"One outlet (an AP report) summarizing a U.N. report, so the outlook is the agencies' own, though it rests on measured figures too: food and nutrition assistance fell about 62% between 2022 and 2025, and 79% in Yemen. The report says major donors have pulled back funding without naming which."
},
{
  id:"peru-ecuador-floods", cats:["world","climate"], lead:["climate"], region:"americas",
  tags:["americas","weather","climate"],
  headline:"Rivers overflowed across northern Peru and coastal Ecuador as El Nino kept raining",
  dek:"At least 34 dead in Ecuador since late August. More than 2,000 families affected in Piura alone.",
  body:"Flooding stretched along the Pacific coast on Saturday from Ecuador's border with Colombia into northern Peru, prompting water rescues, evacuations and road closures after weeks of heavy rain driven by a particularly powerful El Nino — the warming of the tropical Pacific that shifts rainfall, temperature and storms worldwide. On coasts that are normally dry, the downpours have killed at least 34 people in Ecuador since late August, according to the country's risk management agency, two of them on Friday when a mudslide hit their homes. In Peru, Luis Vasquez of the National Civil Defense Institute said more than 2,000 families have been affected in the northern city of Piura alone. Forecasters warned of more rain and extended a red alert.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/rivers-overflow-in-peru-and-ecuador-as-a-powerful-el-nino-drenches-the-region", note:"Nov. 28, from Lima: the extent of the flooding, the Ecuadorean death toll since late August, the Piura figure from Vasquez and the extended red alert."}
  ],
  verdict:"One outlet (an AP report). The death toll and the affected-families figure are the two countries' own agencies', and the El Nino attribution is the AP's framing of weeks of rain rather than a study."
},
{
  id:"taiwan-local-elections", cats:["world"], lead:[], region:"asia",
  tags:["asia","elections","diplomacy"],
  headline:"Taiwan's opposition kept Taipei, and the ruling party claimed nine of 22 races",
  dek:"The KMT, which favors closer ties with Beijing, held 10 cities and counties.",
  body:"The ruling Democratic Progressive Party conceded the Taipei mayoral race on Saturday but declared victory in nine of the island's 22 cities and counties. The capital has traditionally belonged to the Nationalist Party, the KMT, which favors closer ties with China; the KMT also held neighboring New Taipei City, one of 10 it retained, according to the semi-official Central News Agency. Not all votes were counted, but enough for candidates to declare, with two counties too close to call on Saturday night. Chen Shihmin, a political scientist at National Taiwan University, called the overall results a modest victory for the DPP: \"This result will allow the DPP to be united in supporting President Lai Ching-te when he seeks another term in 2028.\" China claims Taiwan as its territory and has not ruled out using force to annex it.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/taiwans-opposition-keeps-control-of-taipei-in-local-elections-closely-watched-by-china", note:"Nov. 28, from Taipei: the Taipei concession and the nine-of-22 claim, the KMT's 10 cities and counties per the Central News Agency, and Chen's assessment."}
  ],
  verdict:"One outlet (an AP report), and the count was incomplete: two counties were too close to call, and the victory claims are the parties' own. Reading the result as a modest DPP win is one academic's view."
},
{
  id:"women-in-tech-silence", cats:["tech","business"], lead:["tech"], nat:true,
  tags:["ai","careers","tech"],
  headline:"NPR's labor correspondent spent a week trying to get women in tech to discuss Huang's return",
  dek:"A handful declined, many did not reply, two went on the record. She has met the same reluctance before.",
  body:"Andrea Hsu, NPR's labor and workplace correspondent, spent the past week trying to get women who work in technology to discuss the reinstatement of the Nvidia chief executive. A handful declined outright and many did not respond, though she found two willing to go on the record, along with an Nvidia employee who asked not to be named out of fear of retaliation. Bo Young Lee explained the reluctance: the industry is a tightly closed network, and speaking up earns what she called a scarlet letter. The program frames it against a pattern she has run into before. Reporting last year on federal workers laid off when Elon Musk's DOGE team cut hundreds of thousands of jobs, she described the same reluctance: \"People worry that, you know, if they're seen speaking to NPR, being critical of this administration somehow, that they will be targeted. I think there's a real fear of that right now.\" The episode's own material is about more than the silence: Freada Kapor Klein's view that all that matters is money, Betsy Atkins's view that the board erred by forcing Huang out too quickly, and Huang telling an all-hands meeting that it is sometimes “OK to forgive and forget.” Nvidia and the White House did not reply to NPR. The framing that the reticence itself is the story comes from the episode's title.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6055746", note:"Nov. 28: the Consider This episode with Hsu on her week of attempts, and her earlier remarks about the same reluctance among laid-off federal workers."}
  ],
  verdict:"One outlet. Nobody who declined is quoted explaining why, but others are: Bo Young Lee on the closed network and the scarlet letter, and an Nvidia employee who wanted anonymity for fear of retaliation. The comparison with the federal layoffs is NPR's own framing of two different situations. The scandal behind it is that Huang violated the company's code of conduct, including an affair with a direct report, and Nvidia's investigation of his relationship with a woman the U.S. government says was in contact with Chinese intelligence is still open."
},
{
  id:"champaign-sheriff-third-term", cats:["politics"], lead:[], locs:["champaign"],
  tags:["elections","public-safety","local-gov"],
  headline:"Champaign County's sheriff won a third term, and is one of five openly LGBTQ+ sheriffs in the country",
  dek:"Dustin Heuerman has held the office since 2018, the first Democrat in the role since 1934.",
  body:"Heuerman was reelected this Election Day for his third consecutive term, having first taken office in 2018 as the first Democrat in the role. He first ran in 2018 only because the Republican incumbent, his former supervisor, would otherwise have been unopposed. The Daily Illini sat down with him to discuss what the representation means in the job; by its account, and his own, he is one of five openly LGBTQ+ elected sheriffs in the United States, the fifth having been elected in Madison County, Alabama, this November.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-county/2026/11/28/champaign-county-sheriff-representation/", note:"Nov. 28, updated Nov. 30: the third-term reelection, Heuerman's record as the first Democrat in the office since 2018 and the count of five openly LGBTQ+ sheriffs nationally."}
  ],
  verdict:"One outlet, the student paper, and the figure of five openly LGBTQ+ sheriffs nationally comes from the paper and from Heuerman himself, without an independent source attached. The article was updated two days after it ran."
},
{
  id:"roblox-club", cats:["culture"], lead:[], locs:["champaign"],
  tags:["gaming","college","festivals"],
  headline:"A Roblox club started at Illinois this autumn and drew more than 100 to its first meeting",
  dek:"138 million daily users, and a platform that has been running over 20 years.",
  body:"The club held its first meeting on Oct. 26 with a little over 100 people. By November it was drawing far more: the paper reports more than 700 members in its Discord and 378 at a recent meeting in the Natural History Building's auditorium, playing across the platform on phones, tablets and computers, and it has run a food drive and a bake sale. The Daily Illini sets it in context: Roblox has about 138 million daily users, making it one of the most played games in the world, and its games — from Epic Minigames to Dress To Impress — have been online entertainment for more than two decades.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/life_and_culture-stories/profiles/rso-profiles/2026/11/28/roblox-club-takes-gaming-beyond-screen/", note:"Nov. 28: the club's first meeting on Oct. 26 and its attendance, the venue, and the figures for Roblox's daily users and its age as a platform."}
  ],
  verdict:"One outlet, the student paper, and the user and age figures for the platform are given without a source in the article. The attendance figures are the paper's own counts, and the venue and devices come from a photograph taken at a November meeting rather than the first one in October."
}
]
};

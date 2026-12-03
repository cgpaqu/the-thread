/* The Thread, edition of Saturday, Nov 21, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-21",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The AI trade turned: the Nasdaq fell 10% in its worst week since the start of the pandemic, and Anthropic gave back much of its debut gain to close near its offering price. The FBI is investigating an apparent hack of the national criminal justice database, and U.N. talks on autonomous weapons ended with two more years of discussion instead of binding rules.",
stories: [
{
  id:"ai-boom-bad-week", cats:["top","business","tech"], lead:["top","business"], nat:true,
  tags:["markets","ai","economy"],
  headline:"The AI boom had its worst week, and the whole market went with it",
  dek:"The Nasdaq fell 10%, its worst week since the pandemic lockdowns of March 2020.",
  body:"Investors had hoped Anthropic's debut would lift the market. Instead Friday brought a broad selloff: Anthropic itself, up 17% on its first day, slumped more than 8% to close near its IPO price, and both the S&P 500 and the Dow ended the day in correction, down 10% from recent highs. NPR puts it down to weeks of accumulating doubt about whether the AI trade is sustainable. In September the Federal Reserve raised interest rates for the first time in more than three years, which matters to companies that still need to borrow billions to build the data centers their technology runs on. Democrats then took both chambers of Congress promising tougher regulation and a slower data center build-out, which polls badly with voters, and won governorships in states central to that build-out, including Texas. On top of that came the turmoil at Nvidia, the leading AI chip company, whose chief executive resigned this month. NPR also carries the other reading: Hank Smith argued the selloff is more a readjustment to shed froth, and noted that Nvidia still posted strong results this week. \"These are not companies that are going out of business,\" he said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6048729", note:"Nov. 21: the weekly index moves, Anthropic's Friday slump and the four pressures NPR identifies behind the selloff."}
  ],
  verdict:"One outlet. The index figures are facts; the explanation of why is NPR's analysis, and a one-week drop is not by itself evidence that a bubble is bursting \u2014 an analyst in the same story argues it is froth coming off. NPR discloses that Anthropic is a financial supporter of NPR."
},
{
  id:"anthropic-humanity-first", cats:["business","tech"], lead:["tech"], nat:true,
  tags:["ai","tech","markets"],
  headline:"Anthropic says safety comes first. Being public is the test of that",
  dek:"Its own prospectus warns that advanced AI could pose \"catastrophic or existential risks.\"",
  body:"\"There is a gigantic difference between how AI will go if we pay little attention to safety versus how it will go if we are obsessed with safety,\" chief executive Dario Amodei said before ringing the opening bell at the Nasdaq on Thursday. \"And an obsession with safety and public benefit has been built into Anthropic's DNA from the start.\" The company raised a record $81.3 billion in the offering and a further $26 billion privately, passing SpaceX and joining the companies worth more than $1 trillion. It has built its reputation on the claim that developing AI safely matters more than winning commercially. Going public tests that: new investors, more scrutiny and pressure to deliver returns. Legal experts told NPR the commercial demands of a public company may cloud safety decisions that could hurt the share price, such as delaying a risky model's release. Amodei addressed the worry directly on Thursday: \"We will pace the training and deployment of AI systems, taking as long as is necessary to have confidence that they are safe and will remain under human control. We will not bend to either business nor political pressure.\" The company's own prospectus warns that \"sufficiently advanced AI systems could pose catastrophic or existential risks to society if not developed and deployed responsibly,\" and acknowledges it may ultimately lose control of its own models.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6048678", note:"Nov. 21: Amodei's remarks at the Nasdaq, the amounts raised, the prospectus warnings and legal experts' doubts about the pressure of being public."}
  ],
  verdict:"One outlet. Whether going public changes the company is a question, not a finding: nothing has happened yet to test it. The doubts are on the record from named academics, among them Roberto Tallarita of Harvard Law School. NPR discloses in this story that Anthropic is one of its financial supporters."
},
{
  id:"fbi-database-hack", cats:["top","us","tech"], lead:["tech"], nat:true,
  tags:["cybersecurity","public-safety","tech"],
  headline:"The FBI is investigating an apparent hack of the national criminal justice database",
  dek:"The NCIC holds records on fugitives, missing persons and criminal histories, and is available to local, state and federal law enforcement.",
  body:"A person familiar with the matter told the Associated Press on Saturday, after CNN first reported it; the FBI declined to comment and the scope was not immediately clear. The source was not authorized to speak by name. Asked about it on Saturday, Trump told Fox News: \"We just heard about it and I will say that it's not good.\" The news lands after a run of digital outages in government and the private sector that administration officials have attributed to routine upgrades and vulnerability patching rather than attack, and there was no immediate indication the FBI incident was connected to them. The bureau has often been a target: in September it said it was investigating a hack of its job portal.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/ap-source-fbi-investigating-apparent-hack-of-its-key-national-criminal-justice-database", note:"Nov. 21, from Washington: the anonymous source's confirmation, the FBI's refusal to comment, Trump's reaction and the lack of any established link to the outages."}
  ],
  verdict:"One outlet, and thin: the whole story rests on one anonymous source confirming another outlet's report, the FBI will not comment, and nobody has said what was taken or whether anything was."
},
{
  id:"killer-robots-un", cats:["world"], lead:["world"],
  tags:["military","diplomacy","ai"],
  headline:"U.N. talks on \"killer robots\" ended with two more years of discussion, not binding rules",
  dek:"The Red Cross had asked for legally binding rules within a year.",
  body:"Diplomats in Geneva agreed to start discussing options for regulating lethal autonomous weapons after a week of negotiations that ran into the small hours of Saturday. The compromise gives countries two years to propose regulations, which could be legally binding but could equally be optional. Negotiators argued it was better than nothing and showed the U.N.'s disarmament process still works; for many humanitarian organizations and many countries it falls well short. The International Committee of the Red Cross, guardian of the Geneva Conventions, had said before the talks that binding rules needed drafting within a year, a call backed by the U.N. secretary-general and by Pope Leo. Their concern comes from the wars now being fought: civilians are being killed by semi-autonomous drones in Ukraine, Sudan and Gaza, and the U.N. says drones caused 80% of civilian deaths in Sudan this year. Humans remain in control, however remotely, for now. Several of the most powerful countries, among them the United States, Russia and Israel, had signaled before the talks that they were reluctant to accept binding rules: Russia delayed proceedings on the first day by objecting to the agenda, and the United States proposed a five-year window to discuss nonbinding, optional guidelines.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6047916", note:"Nov. 21, from Geneva: the two-year compromise, the Red Cross's earlier demand and the U.N. figure on drone deaths in Sudan."}
  ],
  verdict:"One outlet. The agreement is to discuss options, not to regulate anything, and whether the result binds anyone is explicitly left open."
},
{
  id:"contractors-congress-order", cats:["politics"], lead:["politics"], nat:true,
  tags:["congress","us-politics","courts"],
  headline:"Trump ordered federal contractors to check with the White House before answering Congress",
  dek:"Companies that do not comply are warned their contracts could be terminated.",
  body:"The executive order, issued late Friday, directs contractors and subcontractors to consult the administration about inquiries they receive from Congress, to withhold any communications the White House considers privileged, and to coordinate with the White House and federal agencies on \"appropriate responses.\" Failure to comply could mean termination of their contracts and suspension from future federal work. It is the latest move to resist the oversight Democrats are expected to mount when they take over Congress in January, and government contracts are one of their stated priorities, given federal money flowing to companies linked with Trump's family, particularly at the Pentagon. The White House has already been tightening control over how agencies respond: Trump's counsel, Will Scharf, told federal agencies on Monday that they must get approval from his office and the Office of Legislative Affairs before agreeing to appear before Congress. Rep. Robert Garcia called the order part of the administration's \"blatant attack on Congress' constitutional right to conduct oversight,\" and said that despite the efforts \"we're just getting started.\" Rep. Jamie Raskin called it \"totally unprecedented and blatantly unlawful,\" saying contractors have a \"duty and a right to speak truthfully when Congress calls.\" The White House framed the requirement as protecting executive privilege, which the AP notes is far from absolute. The order covers all contractors and subcontractors, tens of thousands of businesses.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-orders-federal-contractors-to-check-with-white-house-before-responding-to-congress", note:"Nov. 21, from New York: the order's requirements, the threat to contracts and Scharf's earlier instruction to agencies."}
  ],
  verdict:"One outlet (an AP report). No contractor is quoted responding, though two House Democrats are. Whether an executive order can lawfully restrict what private companies tell Congress is asserted on both sides in the story rather than resolved."
},
{
  id:"bessent-nvidia-exports", cats:["politics","tech","business"], lead:[], nat:true,
  tags:["ai","tech","markets"],
  headline:"Bessent said no further limits are needed on older Nvidia chip sales to China",
  dek:"A day earlier, a House committee detailed approvals for more than 850,000 chips.",
  body:"\"The proper chip restrictions are in place,\" the Treasury Secretary told CNBC on Friday after returning from Asia with Trump. \"And the remote access has been curtailed.\" He was referring to the administration's move earlier in the week to block China's remote access to the newest semiconductors. Chinese firms' access to Nvidia technology came under scrutiny after Jensen Huang stepped down amid allegations of an affair with an executive at Megaspeed, a Singapore company that uses advanced chips to generate computing power Chinese firms reach remotely. Bessent spoke a day after the House Foreign Affairs Committee released details of Commerce Department approvals for sales of more than 850,000 chips from Nvidia and AMD to Chinese companies, some of which the Pentagon has identified as having ties to the Chinese military. The applications covered Nvidia's H200, one of its more powerful chips though not its most advanced, and AMD's roughly comparable MI325X.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/bessent-says-no-further-restrictions-are-needed-for-nvidia-chip-exports-to-china", note:"Nov. 21: Bessent's remarks to CNBC, the committee's disclosure of the 850,000 approvals and which chips were covered."}
  ],
  verdict:"One outlet (an AP report) relaying an interview given to a third outlet. That the restrictions are adequate is Bessent's assertion, and it sits against a congressional committee's disclosure the day before. The AP notes the approvals do not necessarily mean the sales went through."
},
{
  id:"cop31-overtime", cats:["climate","world"], lead:["climate"],
  tags:["climate","energy","diplomacy"],
  headline:"Climate talks went into an extra day with crews already packing up the venue",
  dek:"100 civil society groups wrote that the hosts were \"on course to preside over one of the most disappointing COPs.\"",
  body:"Negotiators in Antalya, Turkey, kept working on Saturday for a final agreement, but hopes were slim that the added day would produce concrete plans to cut fossil fuel use. The summit had already drawn strong condemnation for leaving fossil fuels unmentioned in a draft of the final agreement, the document meant to set out how the world will deal with climate change and the heat waves, floods and other disasters it drives. Experts say emissions from coal, oil and gas must be cut urgently and drastically to avert the worst warming. The letter from 100 civil society groups went to the co-hosts, Turkey and Australia, on Saturday, warning there were only hours left \"to save this COP from becoming a low point of three decades of climate negotiations.\" In the run-up, the U.N. said the world will likely pass the Paris Agreement goal of holding warming to 1.5 degrees Celsius.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/climate-talks-in-overtime-as-nations-wrestle-with-response-to-worsening-global-warming", note:"Nov. 21, from Antalya: the extra day, the civil society letter and the U.N.'s assessment of the 1.5-degree goal."}
  ],
  verdict:"One outlet (an AP report), and the talks had still not concluded when it was filed, so there is no outcome here to judge."
},
{
  id:"credit-card-cap", cats:["politics","business"], lead:[], nat:true,
  tags:["personal-finance","economy","congress"],
  headline:"Trump said he would work with Democrats to cap credit card interest at 10%",
  dek:"He promised it in 2024 and could not deliver, against industry pressure and his own party's lack of interest.",
  body:"\"I would do it. These credit card companies have made a lot,\" Trump told Fox News Channel's \"Saturday in America.\" Capping rates at 10% is the standard proposal, and both he and Democrats have backed it; the median credit card interest rate is roughly 22.2%, according to an August survey by the New York Federal Reserve, so a cap would substantially cut what companies can charge. He proposed it again in January as part of the White House's affordability push. Banks and credit card companies opposed it immediately and aggressively, saying any cap would force them to cancel cards for poorer and less creditworthy customers or sharply reduce spending rewards. It did not sit well with Republicans either, and there was little effort by the Republican-controlled Congress to advance it.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-vows-to-work-with-democrats-to-cap-credit-card-interest-rates-at-10", note:"Nov. 21, from New York: Trump's remarks to Fox News, the 22.2% median rate and the industry's and Republicans' earlier opposition."}
  ],
  verdict:"One outlet (an AP report) relaying a television interview. It is a stated intention with no bill of Trump's behind it, though Sen. Josh Hawley has proposed caps and urged Congress to pass his. The same idea went nowhere for most of a year under his own party."
},
{
  id:"electoral-college-compact", cats:["politics"], lead:[], nat:true,
  tags:["elections","us-politics","state-politics"],
  headline:"The effort to sidestep the Electoral College could reach the 270 votes it needs",
  dek:"Democrats will fully control five more states that could join the compact. No Republican-led state has.",
  body:"The National Popular Vote Interstate Compact is an agreement among states to award their presidential electors to the winner of the national popular vote rather than of their own state, and it only takes effect once states holding 270 electoral votes have joined. Eighteen Democratic-led states and the District of Columbia are in it. If the five states Democrats will fully control next year sign on, the threshold would be passed, which would be an end run around the Electoral College. It is a possible consequence of the party's large midterm wins. No Republican-led state has joined, and the party is largely not unified on the question. Plenty of political, practical and legal hurdles remain, though proponents are optimistic that many will be cleared, perhaps even before the next presidential election.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6044237", note:"Nov. 21: how the compact works, the states already in it, the five that could join and the hurdles that remain."}
  ],
  verdict:"One outlet. Nothing has happened yet: no new state has joined, and the optimism quoted is the proponents' own. Legal scholars in the story say the agreement could run afoul of the Constitution's compact clause, which bars states from entering compacts without the consent of Congress."
},
{
  id:"arlington-arch-families", cats:["politics","us"], lead:[], nat:true,
  tags:["military","us-politics","courts"],
  headline:"At Arlington, families of the dead say the arch has no place there",
  dek:"The 250-foot structure would stand about half a mile from the cemetery's main entrance.",
  body:"Cpl. Spencer Collart's headstone faces the rising sun and the Lincoln Memorial, with the Marine Corps War Memorial nearby, among thousands of uniform headstones each telling the story of the person beneath it. Trump's gilded arch could join them. The AP reports it could literally shade gravesites, disrupt solemn visits with construction noise and alter the carefully designed historic landscape of the capital. For many veterans, their families and the loved ones of others buried at the cemetery, it does not belong so close to the burial grounds. That opposition has produced lawsuits from veterans groups and others, including nine members of the Kennedy family, who argue the arch, to be built on a traffic circle about half a mile from Arlington's main entrance, would fundamentally change what it is like to visit the cemetery. Supporters say it completes a plan Congress mandated in 1925 to add a monument to the circle. \"It was always supposed to be a gateway to connect D.C. to Arlington,\" said Jared Craig of Veterans for America First, which joined a brief backing it. To the White House, the arch would serve \"as a visual reminder of the noble sacrifices borne by so many American heroes,\" spokesman Davis Ingle said. Federal judges in the District of Columbia and Virginia have temporarily blocked the project.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/for-families-of-the-fallen-trumps-proposed-arch-casts-a-shadow-over-arlington-national-cemetery", note:"Nov. 21, from Washington: the setting at Arlington, the objections from veterans and families and the lawsuits including the Kennedy family's."}
  ],
  verdict:"One outlet (an AP report), and it is a feature built around the people who object, though it quotes supporters and the White House as well. The shading and noise are described as potential effects rather than measured ones."
},
{
  id:"texas-execution-witness", cats:["us"], lead:["us"], nat:true,
  tags:["courts","public-safety"],
  headline:"Texas says an execution went as planned; the man's spiritual adviser says he was in \"tremendous distress\"",
  dek:"Reinaldo Dennes, 70, said \"Don't let me suffer like this\" after a struggle to find a vein.",
  body:"A Texas official defended on Friday how the state carried out the execution in Huntsville the day before. The Rev. Jeff Hood, Dennes's spiritual adviser and a death penalty opponent, had his hand on Dennes's shoulder in the death chamber and said he felt like he was holding a bucking bronco. \"Twice he said, 'It's not working. It's not working. It's not going how it's supposed to go. This isn't right.' Those types of words kept coming,\" Hood said, calling it torture. Amanda Hernandez, a spokesperson for the Texas Department of Criminal Justice, said initial attempts to place two IV lines in Dennes's hands and arms were unsuccessful. Hernandez said the state plans no additional inquiry and that there were reasons to suspect Dennes was exaggerating, noting that he complained before the lethal drugs were given and about pain in a leg with no IV line. The AP's own account says witnesses could not see when the drugs began to flow, and that it is not possible to know definitively what caused him to scream. It was the ninth execution this year in Texas. Executions across the country have drawn more attention since Christa Pike survived two doses of pentobarbital in Tennessee in September, when the drug did not enter her bloodstream correctly.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/texas-says-an-execution-went-as-planned-a-witness-says-screams-showed-tremendous-distress", note:"Nov. 21: the state's defense of the execution, Hood's account from inside the chamber and the department's account of the IV attempts."}
  ],
  verdict:"One outlet (an AP report), and the two accounts in it disagree about what happened. Hood is an opponent of the death penalty, and the department is defending its own conduct. The AP says plainly that it is not possible to know definitively what caused the screaming, which is the honest state of it."
},
{
  id:"el-chapo-isidro-captured", cats:["world"], lead:[], region:"americas",
  tags:["americas","public-safety","military"],
  headline:"Mexico captured the cartel boss \"El Chapo Isidro\" in a firefight that left at least 11 dead",
  dek:"Seven alleged gunmen and four soldiers died. He was on the FBI's ten most wanted list.",
  body:"Heavy gunfire, helicopters and burning trucks marked Sinaloa state on Saturday after authorities captured Fausto Isidro Meza Flores and flew him to Mexico City, following an overnight firefight that terrorized residents of Guasave. Mexico's Defense Ministry gave the death toll on Saturday afternoon. Meza Flores rose through the Beltrán Leyva cartel to lead it and later headed his own group, the Meza-Flores Transnational Criminal Organization; the United States had offered a $5 million reward for information leading to his arrest, and he was wanted for trafficking drugs into the U.S. and illegally carrying firearms. He was also a key ally of \"Los Mayos,\" a faction of the Sinaloa Cartel. Mexico's government said in a report early Saturday that intelligence from the Trump administration helped in the capture, but gave few details about how the two governments coordinated. An analyst cautioned that arrests of kingpins do not dismantle an organization: \"They arrested the No. 1 and No. 2, but the entire network of hit men, street-level drug dealers, businesses and political and police connections remains intact.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/mexico-detains-top-cartel-boss-el-chapo-isidro-setting-off-a-burst-of-violence-in-sinaloa", note:"Nov. 21, from Guasave: the capture, the Defense Ministry's death toll and the claim of U.S. intelligence help."}
  ],
  verdict:"One outlet (an AP report). The death toll is the Mexican military's own count, and the claim that U.S. intelligence helped comes from a government report with few details attached."
},
{
  id:"palisades-fire-conviction", cats:["us"], lead:[], nat:true,
  tags:["courts","weather","public-safety"],
  headline:"A federal jury convicted a man of starting the 2025 Palisades Fire",
  dek:"His first trial this year ended in a mistrial. The fire killed 12 people.",
  body:"Jurors found Jonathan Rinderknecht, 30, guilty on Friday of lighting a fire on Jan. 1, 2025, that burned undetected deep in root systems before flaring back up on Jan. 7 and becoming one of the most destructive wildfires in California history, incinerating entire neighborhoods in Los Angeles and Malibu. He had pleaded not guilty to federal charges of destruction of property by means of fire and arson; the first charge was narrowed to cover only the Jan. 1 blaze, known as the Lachman Fire, and the second addressed the Palisades Fire. He was convicted on both. The verdict came on the third day of deliberations, and he showed little apparent reaction, hugging his attorneys before leaving the courtroom. Bill Essayli, the top federal prosecutor in Los Angeles, called the verdict a \"testament of the hard work\" his team put into the case. His attorney, Steve Haney, said they were disappointed but respected the process: \"After a lengthy deliberation, they clearly gave this case a great deal of consideration.\" Prosecutors had pressed on after the first jury deadlocked 10 to 2 in favor of acquittal following a two-week trial in June, dropping a third charge when they filed a new indictment. Sentencing is set for March 17, 2027, and each count carries a mandatory minimum of five years and a maximum of 20.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6049625", note:"Nov. 21, from Los Angeles: the conviction on both counts, the fire's timeline and death toll and the prosecutor's response."}
  ],
  verdict:"One outlet (an AP report carried by NPR). The defense is quoted only briefly, and an appeal has not been decided: Haney said they would review the options at the right time. That the first jury split 10 to 2 for acquittal is worth weighing against this verdict."
},
{
  id:"illini-eiu-win", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"Illinois beat Eastern Illinois 114-52 on banner night, with a Big Ten record for threes",
  dek:"Twenty-three made threes, with three players out sick.",
  body:"The night opened by celebrating last season's Final Four run, and the current roster, now 5-1, answered by obliterating the Panthers, now 1-6. Illinois set the program record for threes in a game for the second time this season with 23, and the Big Ten record as well. Fifth-year center Zvonimir Ivišić and freshman guards Quentin Coleman and Lincoln Williams all missed the game with illness. \"We can't control guys being sick,\" head coach Brad Underwood said. \"We can't control guys being injured, and all we can control is what's in this locker room. And I feel great putting any of those guys out here, and it's the truth. We found a way, and the guys all responded in a really positive way.\" The offense looked different from the win at Duke, where Illinois scored 48 points in the paint behind Andrej Stojaković's career night; Underwood said Eastern Illinois sat in the gaps to cut off his driving lanes, so the Illini shot over them. It was the first of three buy games before No. 3 UConn at the United Center on Dec. 4.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/21/illinois-dominates-eiu/", note:"Nov. 21: the 114-52 result, the records for threes, the players out sick and Underwood's remarks."}
  ],
  verdict:"One outlet, the student paper that covered the game. It resolves yesterday's story, which was written before the game and could not say who would play."
},
{
  id:"trans-day-remembrance-vigil", cats:["culture","education"], lead:[], locs:["champaign"],
  tags:["college","festivals"],
  headline:"A campus vigil read the names of trans people who died this year",
  dek:"The Gender & Sexuality Resource Center moved it to Nov. 19 so students could attend before fall break.",
  body:"Transgender Day of Remembrance is usually observed on Nov. 20, and the center held its candlelight vigil the day before, following Transgender Awareness Week, to better accommodate students, who are the event's main audience, said Chris Schlarb, its associate director. The first Day of Remembrance was held in 1999 as a vigil for Rita Hester, a transgender woman murdered the year before, and it has since become a way to commemorate transgender people whose lives were lost to violence. Schlarb described the aims as raising awareness and community education: the event \"tries to educate the community around violence against the trans community, tries to educate folks on how to be an ally to queer people of color and trans people of color.\" Speakers read the names of trans people who died this year, with photographs and an altar of framed pictures and candles. Yolanda Williams-Goliday, the center's director, spoke to the significance of the reading.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/campus-events/2026/11/21/day-of-remembrance/", note:"Nov. 21, updated Nov. 22: the vigil, why it moved to Nov. 19 and the remarks from Schlarb and Williams-Goliday."}
  ],
  verdict:"One outlet, the student paper. Most of the account comes from the center's two staff members, though the article also quotes a student speaker. It was updated the day after it ran."
},
{
  id:"aces-grant-funding", cats:["education","tech"], lead:["education"], locs:["champaign"],
  tags:["education","college","ai"],
  headline:"Illinois researchers describe funding delays and pressure to change their language",
  dek:"An executive order replaces \"artificial intelligence\" with \"Super Intelligence\" in government documents.",
  body:"Executive Order 14434, which President Donald Trump signed a few months ago, calls for references to artificial intelligence in government documents and other applicable contexts to be replaced with the term Super Intelligence, or SI. It follows years in which the administration has sought to ban or flag words tied to climate change, diversity, equity and inclusion, gender expression and other topics; more than 900 words have now been banned or flagged by federal agencies, a list that now includes AI. Researchers in the College of Agricultural, Consumer and Environmental Sciences described to The Daily Illini how academic work, grant writing and research funding have shifted. Christopher Wirz, an ACES professor whose research is on using AI to help make environmental decisions and monitor climate, said academics face uncertainty and less access to resources than before. \"Technically, the numbers of funding dollars look flat or a little lower than normal, but they're being allocated in different ways and to different topics,\" he said, \"so it can become more challenging for certain fields to access resources.\" The delays are not confined to fields the new policies name: grants for NIH-funded projects have also been slow. Joy O'Keefe, an ACES professor and wildlife extension specialist who studies bats, said delays are the largest effect on her work and that a state grant renewal that once took up to two months is now almost eight months late. \"I am not sure what is going on,\" she said. \"I wonder if it relates to some of the federal challenges.\" McKenzie Johnson said researchers are told to just change their language: \"But when you're working on environmental justice, it's unethical to just change your language. And it's really hard to.\" Wirz said he would adapt to label changes without altering his work: \"I'm not going to not study something or change what I've set out to do, based on federal priorities.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/uncategorized/2026/11/21/aces-professors-discuss-grant-funding-changes-under-trump/", note:"Nov. 21: the executive order's renaming of AI, the count of banned or flagged words and Wirz's account of funding shifts."}
  ],
  verdict:"One outlet, the student paper. The effects on funding are described by the researchers affected, and the figure of more than 900 banned or flagged words is not sourced in the story. The article ties the funding shifts to Trump-era policies generally rather than to the renaming order alone."
}
]
};

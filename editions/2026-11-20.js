/* The Thread, edition of Friday, Nov 20, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-20",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Two Russian missiles and a suspected drone came down in Poland during European military exercises, in what Poland's prime minister said appeared to be an intentional provocation. A second federal judge blocked Trump's memorial arch, this time with no end date, and the U.N. climate talks in Turkey ran into overtime with the words \"fossil fuels\" missing from the draft deal.",
stories: [
{
  id:"nato-poland-missiles", cats:["top","world"], lead:["top","world"], region:"europe",
  tags:["europe","military","world"],
  headline:"Two Russian missiles came down in Poland during European military exercises",
  dek:"Poland's prime minister said it appeared to be \"an intentional provocation.\" Moscow had not commented.",
  body:"The missiles and what officials believe was a jet-powered drone fell on Friday while Russia was carrying out a major nighttime bombardment of Ukraine. One missile is thought to have crashed about 22 miles from where the exercises were being held; a Kh-101 cruise missile came down roughly 30 miles from the Ukrainian border, and the suspected drone about 20 miles from the border. No injuries or damage were reported immediately. \"We are dealing with an intentional provocation,\" Prime Minister Donald Tusk said it appeared. NATO called the incident a grave violation of allied airspace. European troops were in the second week of an unprecedented two-week exercise in southeastern Poland that began Nov. 9, preparing for a possible postwar mission in Ukraine to help stabilize the country and rebuild its military. European governments have said before that they believe Russia is trying to destabilize the continent. The incidents sharpen tensions between Europe and Moscow just as the United States tries to build momentum in the talks it is mediating, nearly five years into the war. There was no immediate comment from Moscow on the missiles, the drone or the drills.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/nato-calls-russian-missiles-landing-in-poland-a-grave-violation-of-airspace", note:"Nov. 20, from Nowa Deba, Poland: the three impacts and their distances, Tusk's assessment and the exercise under way."}
  ],
  verdict:"One outlet (an AP report). Whether this was deliberate is Tusk's reading, not an established fact, and Russia did not respond. The distances and the identification of the drone are attributed to officials who are not named."
},
{
  id:"cop31-draft-deal", cats:["top","climate","world"], lead:["climate"],
  tags:["climate","energy","diplomacy"],
  headline:"The U.N. climate talks ran into overtime with \"fossil fuels\" missing from the draft deal",
  dek:"Delegates pushed some decisions to next year. A protester interrupted the summit's president, shouting \"you are killing the future.\"",
  body:"The talks in Antalya, Turkey, known as COP31, stretched into overtime on Friday without agreement on several issues, and delegates passed a banner reading \"failure\" during a late-night session. \"We are close to the finish line but not there yet,\" said Turkish Environment Minister Murat Kurum, who is presiding. \"Yes, we are tired, and we have put in a great deal of effort — but we still have the capacity, right here in this hall, to convey truly meaningful messages to the world,\" he said on Friday night. \"By reaching a consensus, we can effect real change.\" The omission that caused the uproar was the absence of the term \"fossil fuels\" from the latest draft of the final agreement, even though burning coal, oil and natural gas is the chief cause of climate change. Such agreements are adopted by nearly 200 nations on a near-unanimous basis and are voluntary and nonbinding. Fossil fuels went unmentioned in these final decisions for more than 25 years until three years ago, mostly because Saudi Arabia objected, said Alden Meyer, a longtime analyst at the European think tank E3G; the world agreed language on them in Dubai in 2023. Kurum promised a third version of the final document on Saturday morning after overnight talks; the issues still dividing countries include fossil fuel language, carbon capture for industry and financial aid for poor countries.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/activists-leaders-criticize-cop31-climate-talks-as-fossil-fuels-go-unmentioned-in-draft-deal", note:"Nov. 20, from Antalya: the overtime session, Kurum's appeals, the missing term and Meyer's account of the history."}
  ],
  verdict:"One outlet (an AP report), and it describes a draft, not a result: the talks had not finished when the story was filed, so the final text could still differ."
},
{
  id:"myanmar-sanctions-calls", cats:["world"], lead:[], region:"asia",
  tags:["asia","courts","world"],
  headline:"Rights groups want sanctions on Myanmar after the genocide ruling, which Myanmar calls unfair",
  dek:"The court ordered reparations and prosecutions. Two Associated Press reports give death tolls that differ tenfold.",
  body:"Thursday's judgment orders Myanmar's military-backed government to let those who fled return safely, to pay reparations to the Rohingya and to prosecute those suspected of genocide, and the court has no power to enforce any of it beyond reporting noncompliance to the U.N. Security Council. Myanmar denies committing genocide and says it acted against insurgents; it is considered unlikely to comply. President Min Aung Hlaing, the former military leader, ran the 2017 operation. His spokeswoman, Khine Khine Soe, leaned on the split decision: \"Not all 15 judges agreed with the decision. So it was not a decision made unanimously. I would say that it was unfair.\" The Security Council, which can impose sanctions, scheduled closed consultations for next Wednesday and a private meeting on Dec. 7 at the request of the United Kingdom, which expelled Myanmar's defense attache after the ruling. Immediate action is unlikely, said Daniel Forti, the International Crisis Group's head of U.N. affairs: any move would probably be blocked by China and Russia, both permanent members with a veto. \"China has discouraged the Security Council from acting on the Myanmar file since 2021, as it is reluctant to cede any influence in its own backyard,\" he said. On the number killed, the two AP accounts do not agree: Friday's report says the court found Myanmar forces killed about 100,000 Rohingya, while Thursday's said about 10,000. The court's own quoted finding was that the forces \"killed thousands of Rohingya civilians.\"",
  fc:"bad", fcLabel:"Sources disagree",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/rights-groups-urge-sanctions-after-icj-finds-myanmar-guilty-of-genocide-against-rohingya", note:"Nov. 20, from the United Nations: the sanctions calls, Myanmar's response, the Security Council dates and a toll of about 100,000."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/uns-highest-court-finds-myanmar-responsible-for-genocide-in-historic-ruling", note:"Nov. 19, from The Hague: the ruling itself, the 9-6 vote and a toll of about 10,000."}
  ],
  verdict:"Red because the sources contradict each other on a central number: the same wire service reported the court's finding as about 10,000 Rohingya killed on Thursday and about 100,000 on Friday, a difference of a factor of ten. One of them is wrong and we cannot tell which, so this story gives both rather than choosing. Everything else here rests on a single wire service."
},
{
  id:"second-judge-blocks-arch", cats:["politics","us"], lead:["politics"], nat:true,
  tags:["courts","us-politics"],
  headline:"A second judge blocked Trump's arch, this time with no end date",
  dek:"The first order expires Dec. 3. This one holds while the case is heard, and the Justice Department will appeal.",
  body:"Judge Leonie Brinkema, sitting in Alexandria, Virginia, ruled from the bench on Friday in a suit brought by the Arlington County Board, which sued in October. NPR reported she said at the hearing that she would grant the county's request for a preliminary injunction; the AP described her as having issued the order, with no specified expiration. It came two days after Judge Tanya Chutkan in Washington extended her own, more temporary order to Dec. 3. \"We are pleased that the court has recognized the irreparable harm that will come to people who live and work in Arlington and stopped the massive vanity project while our case is heard,\" said Kate Talmor, senior counsel at Democracy Forward, which represents the plaintiffs. Justice Department spokesperson Matthew Nies told NPR it will appeal immediately. The 250-foot arch would stand in Memorial Circle, which is part of D.C. but sits on the Virginia side of the Potomac, near Arlington National Cemetery and Reagan National Airport. NPR's account is that Brinkema considered the government unlikely to succeed on the merits. Arlington argues the arch would increase noise and air pollution and clog roads needed by emergency vehicles.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6048675", note:"Nov. 20: Brinkema's decision, Talmor's statement, the Justice Department's plan to appeal and Arlington's arguments."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/second-federal-judge-blocks-construction-of-trumps-memorial-arch", note:"Nov. 20, from Washington: the order from the bench, its lack of an expiration date and how it relates to Chutkan's."}
  ],
  verdict:"Two independent outlets agreeing on the judge, the court and the effect. They word the act differently — NPR says she plans to issue the injunction, the AP says she issued it — so this story says both. In each, the indefinite hold reaches the reader through the plaintiffs' lawyers rather than from the order itself, which neither outlet quotes."
},
{
  id:"trump-summit-presser", cats:["politics","world"], lead:[], nat:true,
  tags:["diplomacy","world","us-politics"],
  headline:"Trump called his Asia trip a success, with one new announcement to show for it",
  dek:"The three-way meeting yielded only an agreement to keep talking about nuclear risks. Separately, he said he and Xi agreed to \"joint guardrails\" on AI.",
  body:"\"The United States entered this trip from a position of unmatched economic and diplomatic strength,\" Trump told reporters in the White House briefing room on Friday, with Vice President JD Vance and Secretary of State Marco Rubio behind him. It was his first time taking questions from the press since being in China. NPR's account is that the trip produced agreements to carry on talking rather than concrete change: the three-way meeting, historic as the first of its kind, ended only with an agreement to keep discussing how to reduce nuclear risks. In Manila, before China, Trump signed a trade agreement with Thailand, though details are still being finalized and the signed document marked a \"substantial conclusion\" to negotiations rather than a finished deal. The one significant change he announced, in the middle of his remarks, was that he and Xi have agreed to establish \"joint guardrails\" on artificial intelligence. NPR called that a new move from a president who has insisted that regulating the technology would inhibit U.S. innovation and help China lead the AI race; no further details were given. His opening statement ranged from the trip and the people he met to asides about Iran, the Federal Reserve, his wish for a Nobel Peace Prize and domestic manufacturing.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6047594", note:"Nov. 20: the briefing room remarks, the assessment that the trip produced talks rather than results and the Thailand agreement's status."}
  ],
  verdict:"One outlet. That the trip produced little is NPR's judgment, set against Trump's own account. The AI guardrails are the exception NPR itself names, and nothing was said about what they would cover, so there is no agreement to examine yet."
},
{
  id:"johnson-funding-iran", cats:["politics"], lead:[], nat:true,
  tags:["congress","mideast","military"],
  headline:"A Republican budget chairman rejected tying government funding to ending the Iran war",
  dek:"The shutdown deadline is Dec. 11, and Democrats are split on whether to use it.",
  body:"\"We're not going to shut down the war. That is President Trump's power. He's exercising his constitutional authority,\" Sen. Ron Johnson of Wisconsin, who chairs the Senate Budget Committee and has defended the war, told NPR's Morning Edition on Friday. Congress has until Dec. 11 to keep federal agencies running, which gives Democrats leverage in a Republican-controlled Senate where most legislation needs 60 votes. Both parties are divided: Democrats disagree about whether to use the deadline to force an end to the war, while Republicans weigh bipartisan negotiations against a party-line route to more military spending. Johnson said Republicans would rather negotiate a spending deal with Democrats than use budget reconciliation, which could let them approve defense funding without Democratic votes. \"I think we'll give them one more chance,\" he said of talks before the Thanksgiving recess.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6047473", note:"Nov. 20: Johnson's remarks to Morning Edition, the Dec. 11 deadline and the divisions in both parties."}
  ],
  verdict:"One outlet, and it is an interview: Johnson is one senator stating a position, not the Senate's decision. No Democrat is quoted in response."
},
{
  id:"cyber-chief-davies", cats:["tech","politics"], lead:["tech"], nat:true,
  tags:["cybersecurity","tech","us-politics"],
  headline:"The White House named a new national cyber director after the week of outages",
  dek:"Kirsten Davies, the Pentagon's chief information officer, replaces Sean Cairncross.",
  body:"The appointment was made on Thursday and became known through social media posts by several members of Trump's cabinet. \"Our nation stands in the crossroad of analog, digital, and quantum technologies, our American way of living increasingly interconnected,\" Davies wrote on X. \"Our opportunity is to dominate the cyber landscape for generations to come... but only if we modernize and drive resilience into the foundations our great nation runs on, as well as build cyber talent for our future.\" Secretary of State Marco Rubio had said on Tuesday there was \"zero\" information that the failures were related to each other or to a malign actor, and Trump, returning from Asia, played them down: \"things like that happen.\" The change follows a week in which Microsoft, Chase Bank, air traffic control and the National Security Agency were all affected by failures that snarled travel, cut off work, limited access to bank accounts and disrupted classified communications. Trump faced wide criticism over it, and the AP reports that even staunch allies accused the administration of lying to Americans or withholding what it knew about the causes.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/white-house-taps-kirsten-davies-as-cyber-chief-after-outages-rattle-americans", note:"Nov. 20: the appointment, Davies's statement and the run of outages that preceded it."}
  ],
  verdict:"One outlet (an AP report). The link between the outages and the appointment is the AP's framing; no official is quoted saying one caused the other, and the AP does not say why Cairncross is leaving."
},
{
  id:"alaska-suit-dropped", cats:["politics"], lead:[], nat:true,
  tags:["elections","courts","us-politics"],
  headline:"The administration moved to drop its suit against Alaska's Senate result",
  dek:"It had sought to block certification of Mary Peltola's win. Alaska's own Republican-run government objected to the move.",
  body:"The Justice Department asked an appeals court on Thursday to declare the case moot, two days after the race was decided, ending an effort by Trump to keep a political rival out of office. The suit turned on the presence of a second candidate with the same name as the incumbent, Republican Sen. Dan Sullivan; the Alaska Supreme Court had already ruled that the second Sullivan's candidacy was legal and that he could appear on the ballot. The case was filed before The New York Times reported on texts and other documents that appeared to show Peltola's campaign was involved in recruiting the retired schoolteacher; Dan J. Sullivan has long insisted he ran on his own, and Peltola has denied any involvement. Attorneys for the state, which Republicans control, called the administration's move legally \"meritless\" and filed papers to help get the original case dismissed. In their filing, Justice Department lawyers urged the 9th U.S. Circuit Court of Appeals to overturn the lower court's dismissal — erasing the loss — and then dismiss the case anyway, writing that the court \"should hold that this case is moot, vacate the underlying order, and remand for dismissal on that ground.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/trump-administration-moves-to-have-lawsuit-dismissed-in-challenge-to-alaskas-u-s-senate-race", note:"Nov. 20, from Juneau: the motion, the state's objection, the Alaska Supreme Court's earlier ruling and the text of the filing."}
  ],
  verdict:"One outlet (an AP report). That this ended a \"much-criticized gambit\" is the AP's characterization, which this summary partly adopts. The AP does not report a ruling on the motion."
},
{
  id:"trump-huang-second-chance", cats:["tech","business"], lead:[],
  tags:["ai","tech","markets"],
  headline:"Trump said he would like to see Jensen Huang given a second chance at Nvidia",
  dek:"Nvidia's board has already said it does not intend to bring him back.",
  body:"\"We have to protect our brilliant people. Jensen is one of them,\" Trump said at Friday's White House news conference, calling the former chief executive \"a good man,\" acknowledging his \"bad decisions\" and describing Nvidia as \"a very important company to us.\" Huang resigned last week after reports of extramarital affairs, one of which raised national security concerns: The New York Times reported that he had an affair with a businesswoman U.S. intelligence suspects of being a Chinese spy, which Beijing denies. Huang has since said he would be open to returning, an offer the company has rejected, and he has agreed to testify before Congress.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/watch-trump-says-he-would-love-former-nvidia-ceo-jensen-huang-to-be-given-a-second-chance", note:"Nov. 20: Trump's remarks at the news conference, the espionage allegation and Beijing's denial, and Nvidia's rejection of a return."}
  ],
  verdict:"One outlet (a short AP report built around video of the news conference). The espionage claim is New York Times reporting that this story relays rather than confirms, and Beijing denies it."
},
{
  id:"bayer-roundup-settlement", cats:["us","health","business"], lead:["health"], nat:true,
  tags:["health","courts","economy"],
  headline:"A judge approved Bayer's $7.25 billion Roundup settlement",
  dek:"Up to that much over two decades, for people with non-Hodgkin lymphoma who used the weed killer.",
  body:"The nationwide settlement, approved on Friday by a Missouri judge, resolves thousands of claims that Bayer should have warned people the weed killer could cause lymphoma. It covers both those already ill and people diagnosed in future years, and participants could receive an average of between $10,000 and $165,000 depending on how they used the product, their age at diagnosis and how severe their illness is. Bayer denies that Roundup causes cancer; the company, based in Germany, gets some financial certainty from the deal after litigation costs that had it considering pulling the product from U.S. agricultural markets, and it has already changed the formula sold to residential users. The people suing faced uncertainty of their own: while the settlement was pending, the U.S. Supreme Court ruled in June that Bayer cannot be sued in state courts for failing to warn about cancer, because federal regulations do not require such a warning, which undercut a central argument in the cases. Some attorneys for cancer patients contend the payouts are too small, while others argue the deal beats getting nothing, which grew likelier after that ruling. The decision could be appealed.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/court-approves-7-25-billion-bayer-settlement-over-claims-roundup-weed-killer-caused-cancer", note:"Nov. 20, from Jefferson City: the approval, the payment range, Bayer's denial and the June Supreme Court ruling."}
  ],
  verdict:"One outlet (an AP report). A settlement is not a finding: Bayer denies that Roundup causes cancer. The figure is a ceiling rather than a total \u2014 the source says up to $7.25 billion over as much as 21 years \u2014 and individual payouts would vary. Some lawyers for patients say the amounts are too small, and the decision could be appealed."
},
{
  id:"gta-sales", cats:["culture","business"], lead:["culture"],
  tags:["gaming","markets"],
  headline:"Grand Theft Auto VI has taken $2.36 billion since launch",
  dek:"About 24.6 million copies in roughly a day and a half, according to one market research firm.",
  body:"The game launched on Thursday, and the figures come from Sensor Tower, a research firm that tracks mobile apps, digital advertising and online consumer behavior. PlayStation said earlier this month that it was the most preordered game in the history of its store, and that because of the demand it was working with Rockstar Games to let players preload nine days early so they could play on launch day. It is the first new Grand Theft Auto in 13 years, returning to Vice City, the series' version of Miami, with a story centred on a couple trying to improve their circumstances through crime; early reviews noted a depth of relationship building beyond the stickups and bank robberies. The franchise has sold more than 470 million copies worldwide, according to its publisher, Take-Two Interactive.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/arts/sales-of-grand-theft-auto-vi-hit-more-than-2-3-billion-after-long-anticipated-release", note:"Nov. 20: the $2.36 billion and 24.6 million figures from Sensor Tower, the preorder record and the franchise total."}
  ],
  verdict:"One outlet, and the sales figures are an estimate from a market research firm rather than numbers released by Rockstar Games or its parent company. They are a running total as of Friday midday, not a first-day figure."
},
{
  id:"misericordia-shootings-update", cats:["us"], lead:[], locs:["chicago"],
  tags:["public-safety"],
  headline:"One of the two people killed in the linked North Side shootings was a Misericordia care worker",
  dek:"The medical examiner ruled the second death a suicide, and gave the man's age as 19, not 25.",
  body:"Bintou Salami, 24, was shot and killed late Wednesday as she returned home from work in Rogers Park, in what family members said was an attempted robbery. She had worked as a direct support professional at Misericordia for about four months, in one of the 16 residences at Sister Rosemary Connelly Park, helping seven women with disabilities through their daily routines, and a spokesperson said she was known for bringing a positive spirit to work. She leaves a son and family in Togo, according to a GoFundMe organized by her brother. Chicago police said on Friday that hers was one of three connected shootings over roughly three hours: a 35-year-old man was critically wounded on the bike trail near Belmont Harbor, Salami was killed on the 1400 block of West Chase Avenue, and a man was later found dead at the Morse Red Line station. On Friday afternoon the Cook County Medical Examiner's Office ruled that second man's death a suicide and listed his age as 19, where police had earlier given it as 25. The apparent link between the shootings comes from CWB Chicago, which reported that investigators believe the gunman took the first victim's scooter before switching to a Lime scooter, according to an officer who reviewed surveillance video.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/20/mom-who-worked-at-misericordia-among-2-killed-in-3-shootings-police-say-are-linked/", note:"Nov. 20, from Rogers Park: Salami's work and family, the police account of three connected shootings and the medical examiner's suicide ruling and corrected age."}
  ],
  verdict:"One outlet, and it corrects yesterday's edition on two points: the second death is now ruled a suicide and the man's age is given as 19 rather than 25. Police have not said publicly how the three are linked; the scooter account comes from CWB Chicago's reporting rather than Block Club's own, and rests on one officer's description of surveillance video."
},
{
  id:"peoples-gas-rate-cut", cats:["business"], lead:["business"], locs:["chicago","il"],
  tags:["energy","personal-finance","local-gov"],
  headline:"Regulators cut $103 million from Peoples Gas's rate increase request",
  dek:"The Illinois Commerce Commission approved $40.3 million of the $144 million asked for.",
  body:"The commission ruled on Thursday, and said Peoples Gas had failed to show its requested spending was reasonable and prudent, stressing the need for affordability. Granted in full, the increase would have added an average of $7 to $8 to monthly household bills; the company said afterward it was still working out the effect on bills, which will start in December. The order also set the return on equity for shareholders at 9.48%, up from 9.38% but below the 10.1% requested. Peoples Gas had originally asked for $202 million before reducing it to $144 million to reflect slower-than-expected progress retiring old pipes, and administrative law judges at the commission proposed cutting it to $66.2 million last month. \"The utility's profit quest on the backs of struggling Chicagoans was especially brazen given that Peoples has recorded record earnings in seven of the last nine years,\" said Sarah Moskowitz, executive director of the Citizens Utility Board. \"We hope today's decision by the ICC is a harbinger of even stricter limits on Peoples Gas in the future.\" Peoples Gas called the decision \"surprising and extremely disappointing,\" said the order would cut $25 million in \"critical day-to-day safety work\" and said it ignored the conclusions of the commission's own expert staff and administrative law judges.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago (Capitol News Illinois)", url:"https://blockclubchicago.org/2026/11/20/regulators-struck-103-million-from-peoples-gas-rate-hike-request/", note:"Nov. 20, from Chicago: the $40.3 million approved against the $144 million sought, the return on equity, the earlier proposals and Moskowitz's reaction."}
  ],
  verdict:"One piece of reporting, by Capitol News Illinois and republished by Block Club, so the two names are not two sources. Bills will still rise; what changed is by how much, and the company had not yet calculated the figure. The claim that safety work will be cut is the utility's, and the claim that it was overcharging is a consumer group's; neither is independently established here."
},
{
  id:"illinois-school-funding", cats:["education","politics"], lead:["education"], locs:["chicago","il"],
  tags:["education","state-politics","local-gov"],
  headline:"Illinois House leaders don't expect more school money this session, making CPS layoffs likely",
  dek:"More than 100 union members and advocates went to Springfield to ask for it anyway.",
  body:"Top House leaders say they do not expect public education to get extra funds during the legislature's veto session, which means midyear layoffs at Chicago Public Schools are likely. The advocates who went to the Capitol on Wednesday came from education unions and groups across the state, among them the Illinois Federation of Teachers, the Service Employees International Union and the Partnership for Equity and Education Rights Illinois. \"This is not asking for special treatment, but it's asking for a fair opportunity, which our students do deserve,\" said Joshua Webster, president of a school staff union in Madison, a city on the Illinois border with St. Louis. \"Our ZIP code should not determine how much funding our students get.\" Advocates had planned this push since the regular session ended in May, aiming at the veto session, which sits this week and the first week of December, said Cyndi Oberle-Dahm, executive vice president of the IFT, which also oversees the Chicago Teachers Union. Lawmakers are in Springfield mainly to consider the governor's vetoes, but can introduce new legislation. Rep. Michelle Mussman, who chairs the House education policy committee, told Chalkbeat that lawmakers are trying to be \"prudent\" given federal funding uncertainty, and that without a long-term plan her colleagues would be \"reluctant to artificially support\" schools with a one-time influx of cash.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago (Chalkbeat)", url:"https://blockclubchicago.org/2026/11/20/advocates-demand-more-money-for-schools-at-illinois-capitol-lawmakers-say-its-not-likely/", note:"Nov. 20, from Springfield: the leaders' expectation, the advocates' visit and the quotes from Webster and Oberle-Dahm."}
  ],
  verdict:"One piece of reporting, originally published by Chalkbeat and republished by Block Club, so the two names are not two sources. The CPS layoffs are described as likely, not decided, and the reason given for refusing the money is one committee chair's."
},
{
  id:"illini-eiu-flu", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"The flu hit Illinois basketball before its Final Four banner night",
  dek:"Three players were absent from Thursday's session, two days after the win at Duke.",
  body:"No. 10 Illinois, 4-1 after beating No. 5 Duke at Cameron Indoor Stadium on Tuesday, was to open a three-game homestand against Eastern Illinois, 1-5, with tip-off scheduled for 8 p.m. Friday. \"We've got a lot of guys sick,\" head coach Brad Underwood said on Thursday morning. \"Quentin Coleman, Lincoln Williams, Zvonimir Ivišić were nowhere in the building today. We've got multiple guys that are kind of on the tail end of some of this stuff. We'll see what availability looks like tomorrow night, but it's hit us pretty hard, and we'll have to overcome that.\" The evening was meant to be a celebration: a pregame ceremony to honor last season's Final Four team, with a banner raised and rings handed out in front of the home crowd. It was the program's first Final Four in 21 years. \"I think that's a pretty special feeling and something that I hope everybody remembers,\" Underwood said. \"You're obviously going to raise the banner, and that doesn't go away.\" He said winning it all is still the goal.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/20/illinois-eiu-matchup/", note:"Nov. 20: Underwood's remarks on the illness, the players named absent and the Final Four banner ceremony planned for the game."}
  ],
  verdict:"One outlet, the student paper, written before the game was played, so who actually played and what happened are not in it."
},
{
  id:"ink-shower-krannert", cats:["culture"], lead:[], locs:["champaign"],
  tags:["art","college"],
  headline:"Krannert Art Museum's new exhibit has 12 Taiwanese artists reworking tradition",
  dek:"\"Ink Shower\" runs through February 2027 and took two years to complete.",
  body:"The exhibit, \"Ink Shower: Contemporary Taiwanese Artists Reimagine Tradition,\" opened Nov. 5 in the museum's East Gallery and runs to Feb. 27, 2027, across seven rooms, with oil painting, printmaking and video installations among the techniques. It was organized by Kai-Ching Hsiao, a graduate student in art history and art criticism at Tainan National University of the Arts, who developed it for a dissertation about the intersection of soundscapes and multisensory experience, according to Maureen Warren, the museum's curator of European and American art and a co-curator of the show. Warren said an extensive team of advisers and artists worked to stay true to the curatorial vision, and that moving the work was its own problem: two people had to be with the art at all times, keeping it in temperature-controlled conditions. \"Almost all of the artwork is coming from Taiwan, so international shipping makes it especially complicated,\" she said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/life_and_culture-stories/arts-and-entertainment/2026/11/20/ink-shower-exhibit-taiwanese/", note:"Nov. 20: the exhibit's dates and contents, Hsiao's role and Warren's account of assembling and shipping the work."}
  ],
  verdict:"One outlet, the student paper, and the account of the exhibit comes from one of its curators."
}
]
};

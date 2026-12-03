/* The Thread, edition of Sunday, Nov 29, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-29",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Black Friday set an online record at $13.1 billion while fewer people went into the shops, and the White House economic adviser played down the chance that Nvidia's most advanced chips reached the wrong hands, stopping short of confirming that China now has them. Talks on an Israeli unity government ended after two hours with nothing agreed, leaving Netanyahu's hold on the job weaker.",
stories: [
{
  id:"black-friday-numbers", cats:["top","business"], lead:["top","business"], nat:true,
  tags:["economy","personal-finance","markets"],
  headline:"A record $13.1 billion spent online on Black Friday, with fewer people in the shops",
  dek:"Retail sales up 5.8% on last year. Global online sales reached a record $82.7 billion.",
  body:"Preliminary figures released Saturday show American consumers spent a record amount online while foot traffic fell on what is still the busiest day of the year for physical stores. Mastercard SpendingPulse, which tracks all payment forms including cash, put retail sales in stores and online up 5.8% on last year's Black Friday, excluding petrol and cars. Adobe Analytics, which tracks e-commerce, said the day's online total of $13.1 billion beat its own forecast and was up 11% in a year. Higher prices do not account for all of that: Salesforce reports the volume of orders, not just their value, rose 5% year on year, and global online sales hit a record $82.7 billion on Friday, also 5% up on last year. The AP notes that Americans have been vocal about prices as the war with Iran feeds through to petrol and some consumer goods. The in-store half of the day was not weak either: spending in physical stores rose 3.8%, the most since 2022, and they still account for the majority of all Black Friday sales, even though fewer people walked through the doors.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/u-s-shoppers-spent-billions-on-black-friday-while-seeking-wide-ranging-deals", note:"Nov. 29: the Mastercard SpendingPulse and Adobe Analytics figures, the Salesforce order-volume and global totals, and the note on prices and the Iran war."}
  ],
  verdict:"One outlet (an AP report), and every figure comes from a company with a commercial interest in holiday shopping data: Mastercard, Adobe and Salesforce. They are preliminary, and part of the rise is prices rather than volume — Mastercard's own economist expects about half of this season's predicted growth to come from inflation — which is why the Salesforce order count matters and is included here. Adobe and Salesforce use different data and give different U.S. online totals."
},
{
  id:"hassett-huang-security", cats:["top","politics","tech"], lead:["politics","tech"], nat:true,
  tags:["ai","tech","cybersecurity"],
  headline:"The White House played down the chip security risk, stopping short of confirming China has the technology",
  dek:"Kevin Hassett on two Sunday programs, days before Huang testifies.",
  body:"The president's top economic adviser defended the administration's handling of Nvidia while stopping short of confirming that China now has access to the most advanced American computing chips. \"To the extent that the greatest chips, the latest chips, did — a few of them — get over into bad hands or through data centers — that they indirectly got them into bad hands — is something that absolutely that has to be tightened up if that's true,\" Hassett said on CNN's \"State of the Union.\" His appearances were aimed at minimizing the consequences of Jensen Huang's reinstatement as Nvidia's chief executive after an affair with Alice Huang, an executive at the Singapore company Megaspeed whom U.S. officials suspect was a Chinese spy; Beijing denies it. Hassett's argument was that the race is still winnable, that the vast majority of the chips are sold in the United States, and that previous-generation chips reaching the wrong hands would amount to a short-term closing of a big advantage. The criticism in the AP's account is bipartisan: Rep. Jim Himes said we do not have all the facts, and Sen. Pete Ricketts spoke of chips that have apparently gone missing.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/top-trump-economic-adviser-downplays-security-risk-of-huang-affair-as-nvidia-ceo-heads-to-d-c", note:"Nov. 29, updated 6:04 p.m., from Washington: Hassett's remarks on two Sunday programs including the CNN quote, and the AP's note that he stopped short of confirming Chinese access."}
  ],
  verdict:"One outlet (an AP report) relaying two television interviews. Hassett's central answer is conditional — it would need tightening \"if that's true\" — so nothing is established about whether chips reached China. The AP's observation that he stopped short of confirming it is the report's own reading."
},
{
  id:"netanyahu-eisenkot-talks", cats:["top","world"], lead:["world"], region:"mideast",
  tags:["mideast","elections","diplomacy"],
  headline:"Two hours of talks, no unity government, and a weaker Netanyahu",
  dek:"He wanted a rotation with himself first. No further meetings are planned.",
  body:"Gadi Eisenkot, the opposition leader tasked with forming a government after inconclusive national elections, met the prime minister on Sunday morning for a meeting that began with a security briefing and ended without agreement. Netanyahu had hoped Eisenkot would accept a unity government with a rotating premiership in which he went first. No further meetings between them are planned, and the AP's assessment is that the lack of progress does not bode well for Israel's longest-serving prime minister staying in power. Eisenkot will keep trying to build a coalition without him, possibly announcing one as early as this week; the parties backing him disagree over whether to include Arab-led or ultra-Orthodox parties. Neither bloc won the 61 seats of the 120-member Knesset needed for a majority.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/israels-netanyahu-and-eisenkot-met-to-discuss-forming-national-unity-government", note:"Nov. 29, updated 3:13 p.m., from Tel Aviv: the two-hour meeting and its outcome, Netanyahu's rotation proposal, Eisenkot's continuing effort and the seat arithmetic."}
  ],
  verdict:"One outlet (an AP report). No government exists either way: Eisenkot has not announced a coalition and his own camp disagrees about who to include. Whether Netanyahu survives is the AP's assessment, not a result."
},
{
  id:"thanksgiving-travel-home", cats:["us","climate"], lead:["us"], nat:true,
  tags:["travel","weather","tech"],
  headline:"The travel weekend closed with more rain, and lingering unease about the tech failures",
  dek:"A low pressure system was spreading rain and thunderstorms east into Monday.",
  body:"Travelers heading home on Sunday faced the prospect of more foul weather and, the AP reports, continuing worries about the recent technology failures. The National Weather Service warned of rain and thunderstorms across the eastern United States into Monday, heavy rainfall possible along the West Coast and in parts of the South by Monday, and rain, gusty winds, possible snow and scattered thunderstorms across the Midwest. East Coast travelers who left late risked steady rain and snarled traffic. \"Pretty much wet and slippery,\" said Brian Hurley, a meteorologist at the service's Weather Prediction Center, naming heavy rainfall, some of it perhaps quite excessive across Southern California, as the main hazard.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/thanksgiving-travel-weekend-ends-with-foul-weather-in-the-forecast-in-some-areas", note:"Nov. 29, updated 6:40 p.m., from Portland, Maine: the Weather Service forecast for Sunday into Monday and Hurley's assessment of the main hazard."}
  ],
  verdict:"One outlet (an AP report), and mostly a forecast, though it also reports Sunday itself: more than 5,400 flight delays and more than 120 cancellations, with some San Francisco-bound flights held over three hours. The \"lingering worries\" about technology failures are the AP's characterization of travelers' mood, not a measured finding."
},
{
  id:"newsom-homelessness", cats:["us","health"], lead:["health"], nat:true,
  tags:["housing","health","state-politics"],
  headline:"Newsom directed about $40 billion to homelessness and housing, and California's crisis remains",
  dek:"\"I don't think homelessness can be solved. I know homelessness can be solved,\" he told lawmakers in 2020.",
  body:"When he became governor in 2019 the crisis was intensifying: people could not find stable, affordable housing, emergency shelters were overflowing, encampments were spreading, overdoses were rising and people living outside with chronic conditions were getting sicker. He took on a public health disaster that had historically been left to cities and counties, on the principle that housing is health care, and across two terms he directed more state money to homelessness and affordable housing than any governor in California's history — about $40 billion since 2019. As he leaves, the problem he promised to solve is still there: homelessness rose 20.3% between 2019 and 2025 by federal figures, with 64% of those people unsheltered, the highest share in the country. Newsom's administration counters with preliminary figures showing a 6% overall drop and a 12.8% fall in unsheltered homelessness, and points to more than 792,200 housing units; the reporting also notes a federal fraud investigation, a 2024 state audit and a poll in which 72% said he had handled homelessness poorly. He declined an interview request.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6053126", note:"Nov. 29: NPR's reporting on the conditions Newsom inherited, his 2020 remarks to lawmakers and the roughly $40 billion directed to homelessness and housing since 2019."}
  ],
  verdict:"One outlet, and an assessment of a record rather than a new event. This is KFF Health News reporting carried by NPR, not NPR's own, and Newsom declined to be interviewed for it. The $40 billion comes from the state's nonpartisan Legislative Analyst's Office, and what it bought is partly quantified: tens of thousands of beds, and more than 792,200 housing units by the administration's count."
},
{
  id:"voting-access-states", cats:["politics"], lead:[], nat:true,
  tags:["elections","state-politics","us-politics"],
  headline:"Democratic wins in the states open the door to expanding ballot access",
  dek:"Arizona, Pennsylvania and Wisconsin among the places where power consolidated.",
  body:"Voting access has broadly widened over recent decades, but the trend has been mixed in Republican-led states, and since 2020 a number of them have passed new restrictions, mostly on voter registration and mail voting. NPR's reporting is that this could change from next year in states where Democrats consolidated power in the midterms. Andrew Walchuk, senior policy director and counsel for voting and fair representation at Common Cause, a voting rights advocacy group, said the coming years could be \"transformative\" in many of those states, with newly elected Democrats who plan to expand access to the ballot, and that his organization's advocates on the ground are eager to act.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6047662", note:"Nov. 29: NPR's own reporting on the mixed state trends since 2020, the states where Democrats consolidated power and Walchuk's assessment for Common Cause."}
  ],
  verdict:"One outlet, and nothing has been enacted: these are possibilities, and all three voices assessing them — from Common Cause, the Voting Rights Lab and the Institute for Responsive Government — favor expanded access. No opposing view appears in the article at all."
},
{
  id:"colorado-republican-hurd", cats:["politics"], lead:[], nat:true,
  tags:["elections","congress","us-politics"],
  headline:"The last Republican in Colorado's delegation thinks being low drama saved him",
  dek:"A commentator once called Jeff Hurd as interesting as a bread sandwich. He and his supporters have adopted it.",
  body:"When Hurd first ran in 2024, a local liberal commentator wrote that the lawyer was as interesting as a bread sandwich — so lacking, the AP says, in the social-media razzle-dazzle of modern politics. After the party's midterm losses he is the only Republican left in Colorado's ten-member congressional delegation and one of its few national success stories. His 3rd District has been reliably conservative and covers roughly half the state, from Rocky Mountain to high desert communities and out to the Utah border. It is also the only U.S. House district Trump won by less than ten points two years ago where a Republican incumbent was reelected on Nov. 3. He won by two points, and he and his supporters have embraced the bread sandwich line as a possible road map for a reeling party. The AP's own account of why is narrower than the joke: he focused relentlessly on local issues, pushed back on Trump over tariffs and a vetoed water project — which briefly cost him the president's endorsement — and worked with Democrats, some of whom praised him afterwards.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/this-colorado-republican-sees-himself-as-low-drama-and-hard-working-it-might-have-saved-his-job", note:"Nov. 29, from Denver: the bread sandwich line and its adoption, Hurd's standing as the last Republican in the delegation, the district's profile and his two-point margin."}
  ],
  verdict:"One outlet (an AP report). That his manner is why he survived is hedged in the AP's own headline, which says it might have saved his job. The AP does weigh the alternative: Trump won the district by 9.7 points, and it says holding the seat would not be a remarkable achievement in a normal election."
},
{
  id:"pakistan-saudi-troops", cats:["world"], lead:[], region:"mideast",
  tags:["mideast","military","diplomacy"],
  headline:"Pakistan will send troops to Saudi Arabia against Houthi attacks",
  dek:"Its first known deployment under a defense agreement signed with Riyadh and Turkey in August.",
  body:"Pakistan's military announced on Sunday that it will help strengthen Saudi defenses against sustained attacks by Yemen's Iran-backed Houthi rebels. The statement did not disclose how many soldiers, their assignments, how long they would stay or when they would arrive. Saudi Arabia, a major U.S. ally, has been under mounting pressure since the Iran war began in February with American and Israeli strikes, and has turned to regional allies including Egypt and Syria to bolster its defenses against Houthi missile and drone attacks, some of them deadly. Pakistan has had an unspecified number of troops in Saudi Arabia since the early 1980s, and it rejected a Houthi claim that it had joined strikes in Yemen; the Houthis deny attacking Mecca and Medina. Later on Sunday a senior Houthi official said Oman, the longtime mediator, has presented an initiative for a ceasefire between the Houthis and Saudi Arabia, offering an end to strikes on Saudi targets in exchange for the reopening of an airport and ports. There was no immediate comment from Saudi Arabia or Oman.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses-after-houthi-attacks", note:"Nov. 29, updated 1:50 p.m., from Islamabad: Pakistan's announcement and the details it withheld, the August defense agreement, and the Houthi official's account of Oman's ceasefire initiative."}
  ],
  verdict:"One outlet (an AP report), and the deployment is an announcement with no size, timing or mission attached. The ceasefire initiative is described by a Houthi official rather than by Oman or Saudi Arabia."
},
{
  id:"icc-judge-vetting", cats:["world"], lead:[], region:"europe",
  tags:["courts","diplomacy","europe"],
  headline:"The ICC took complaints about half its judicial nominees, and finished vetting them too late",
  dek:"Complaints about seven of 14 nominees. Two went uninvestigated because the women did not want to be identified.",
  body:"One candidate for the International Criminal Court's bench was accused of workplace bullying and other inappropriate behavior; another of touching a colleague and then threatening to retaliate if reported. The complaints arrived through a new process for vetting nominees. The AP's reporting is that the court did not fully investigate those two, saying it could not reach conclusions because the women did not want their identities disclosed, and has not passed them to the nations voting on the nominations. It examined the other complaints more fully but still not in time for the committee, and in four cases said it was able to substantiate the allegations. The cause the AP identifies is the calendar: three deadline extensions left its oversight office about two weeks. An AP reporter nonetheless uncovered substantial new information about one of the accused candidates. In total the court received complaints about seven of the 14 nominees for a judicial election being held in the coming period. The gaps come despite the damage the court already took from the removal of its former chief prosecutor over accusations of workplace misconduct.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/the-international-criminal-court-came-up-short-in-vetting-judicial-candidates-ap-reporting-finds", note:"Nov. 29, from The Hague: the two sets of allegations, the court's stated reason for not investigating, the count of complaints against seven of 14 nominees and the AP's own findings."}
  ],
  verdict:"One outlet, and it is the AP's own investigation, so the finding and the reporting are the same source. The two complaints the AP focuses on were never investigated, while allegations against four other candidates were substantiated, so “unadjudicated” applies only to some. The AP chose not to name any nominee. Three of the 14 withdrew."
},
{
  id:"mike-love-dies", cats:["culture"], lead:["culture"], nat:true,
  tags:["music"],
  headline:"Mike Love, who co-founded the Beach Boys and co-wrote some of their biggest hits, has died at 85",
  dek:"\"Fun Fun Fun,\" \"I Get Around,\" \"Good Vibrations,\" \"California Girls.\"",
  body:"Love died on Saturday night. \"Mike Love died this evening, surrounded by family. An American cultural icon, he will be remembered for his singular talent and inspiration to generations of musicians,\" his publicist Katie Altman told NPR; no cause was given. He co-wrote songs that helped build the myth of sun-kissed California living, and sang lead on \"California Girls.\" \"Mike and I have always been girl watchers,\" his cousin and fellow Beach Boy Brian Wilson said in a 1998 interview for WHYY's Fresh Air about writing it. \"So it made it easy to write those lyrics.\" NPR describes him as tall, self-confident and usually in a baseball cap, a ladies man who married five times, who grew up making music with Wilson. The obituary does not leave out the friction: his 1988 Hall of Fame speech insulting other musicians, the 1990s suit over credits and royalties for songs including “California Girls” and “I Get Around” on which he was originally uncredited, and Wilson's criticism of his 2020 Trump benefit concerts. “Kokomo” gave the band a number one hit and a Grammy nomination.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6057076", note:"Nov. 29: the death and the publicist's statement, the songs Love co-wrote and sang, and Wilson's 1998 Fresh Air remarks about writing “California Girls.”"}
  ],
  verdict:"One outlet. No cause of death was given, and the characterization of Love is NPR's own in an obituary written on the night. It carries both sides of a contentious career rather than only the hits."
},
{
  id:"chicago-parking-ban", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov","weather"],
  headline:"Chicago's overnight winter parking ban starts Tuesday, with a steeper towing fee",
  dek:"107 miles of streets, 3 to 7 a.m., snow or no snow. The towing fee is up from $150 to $250.",
  body:"The ban runs Dec. 1 to April 1 and applies regardless of whether there is snow on the ground, so that Streets and Sanitation crews can plan plowing and salting. \"Having this consistent rule for overnight parking allows snow removal crews to plan and execute their operations more effectively,\" Commissioner Cole Stallard said, asking residents and visitors to follow the posted signs so critical routes can be cleared. Signs are permanent on the streets covered. A violation now costs a $60 ticket, a $250 towing fee and $50 a day in storage — up from $150 towing and $25 a day last year. City crews towed 227 cars on the first night of the ban last year, against about 65 a night across the season.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/29/chicagos-winter-overnight-parking-ban-starts-tuesday-heres-what-to-know/", note:"Nov. 29: the dates, hours and 107 miles covered, Stallard's statement, the new fee schedule against last year's and the 227 cars towed on the first night last year."}
  ],
  verdict:"One outlet, and the figures are the Department of Streets and Sanitation's own. Nobody affected by the fee increase is quoted, and the story does not say why the fees rose."
},
{
  id:"tasa-coffee-fundraiser", cats:["us","business"], lead:[], locs:["chicago"],
  tags:["immigration","smallbiz","local-gov"],
  headline:"More than $25,000 raised for the baristas of a coffee shop that closed over ICE allegations",
  dek:"Four baristas will share it, after giving a portion to a Humboldt Park rapid response group.",
  body:"Staff at Tasa Coffee Roasters at 4136 W. North Ave. walked off the job on Nov. 23 after accusations circulated online that Pierre Marquez, who helped start the business with his wife, was an agent with Immigration and Customs Enforcement. Amid protests and the walkout the shop put up a \"closed permanently\" sign on Tuesday, and owner Jackie Marquez confirmed the closure of the Latino-owned store on social media the next day. A person identifying themselves as Liz, the former manager, said in a statement on Saturday that staff had not heard from Jackie Marquez and learned they had permanently lost their jobs from her social media announcement. The accusation stems from a post on Reddit saying Marquez appears on ICE List, an unofficial database; he has not commented publicly or answered Block Club's requests. The GoFundMe for the workers has passed $25,000; four baristas will share it after donating a portion to a Humboldt Park rapid response group and community patrol.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/29/over-25000-raised-for-tasa-coffee-shop-workers-after-stores-closure-over-ice-allegations/", note:"Nov. 29, from West Humboldt Park: the walkout and its date, the closure and the owner's announcement, the former manager's statement and how the fund will be split."}
  ],
  verdict:"One outlet. The central allegation — that a co-founder works for ICE — rests on a Reddit post pointing to an unofficial database, and nothing here confirms or refutes it; Pierre Marquez has not commented, and Jackie Marquez's announcement did not address the accusation. The account of how staff learned they had lost their jobs is the former manager's."
},
{
  id:"riggs-christmas-market", cats:["culture"], lead:[], locs:["champaign"],
  tags:["festivals","food","smallbiz"],
  headline:"Riggs opened its German Christmas market with handmade goods and local food",
  dek:"Every weekend until Dec. 20.",
  body:"Vendors and shoppers filled the beer garden at Riggs Beer Company on Saturday for the first weekend of its annual German Christmas market. The Daily Illini sets the form in context: German Christmas markets, or Christkindlmarkets, are a German and European tradition traced to the first one held in Nuremberg in the 16th century. Riggs's version gives visitors handcrafted items and German food from small businesses in and around Champaign-Urbana, and runs every weekend until Dec. 20, with 27 vendors across the four weeks.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/buzz-stories/buzz-community/2026/11/29/riggs-beer-german-christmas-market/", note:"Nov. 29, on the Nov. 28 opening: the first weekend of the market, the Nuremberg origin of the tradition and the run of weekends to Dec. 20."}
  ],
  verdict:"One outlet, the student paper, reporting on the opening Saturday. It gives the vendor count for the run — 27 across four weeks — but no attendance figure for the day."
},
{
  id:"bears-winning-record", cats:["sports"], lead:["sports"], locs:["chicago"],
  tags:["nfl","bears"],
  headline:"A column argues the 9-2 Bears are hiding real flaws behind the record",
  dek:"Top of the NFC North under Ben Johnson, after going 5-12 in 2024.",
  body:"The Daily Illini's columnist notes the improvement plainly: at 9-2 Chicago sits atop the NFC North, a transformation under head coach Ben Johnson, who took over in January 2025, from a 2024 season that ended 5-12 and fourth in the division. The argument is that the record flatters the team, and that a playoff place is not yet secured with six regular-season games to go. The piece carries an unusual note at the top: it was written on Nov. 26 and will not reflect any games after that date.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/11/29/bears-winning-record/", note:"Nov. 29, written Nov. 26: the 9-2 record and NFC North position, Johnson's arrival in January 2025 against the 5-12 2024 season, and the column's own note about its cutoff."}
  ],
  verdict:"One outlet, the student paper, and explicitly a column: the claim that the record masks flaws is the writer's argument. It also says in its own text that it was written three days before publication and does not account for later games, so the record it cites may already be out of date."
}
]
};

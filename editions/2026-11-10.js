/* The Thread, edition of Tuesday, Nov 10, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-10",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The House voted 211 to 204 to shelve the impeachment of Defense Secretary Pete Hegseth, a day after it looked likely to go ahead, and consumer prices rose more than expected in October even as gas slipped below $4 a gallon. Closer to home, 28 Chicago alderpeople told Mayor Brandon Johnson his budget cannot pass, and Illinois is on track for its warmest fall on record.",
stories: [
{
  id:"hegseth-impeachment-shelved", cats:["top","politics","us"], lead:["top","politics"], nat:true,
  tags:["us-politics","congress","military"],
  headline:"The House shelved the Hegseth impeachment, 211 to 204",
  dek:"A day after a vote looked likely, the House sent the articles to committee, which almost certainly ends the effort before this Congress expires.",
  body:"Rep. Thomas Massie's eight articles accused the Defense Secretary over the war with Iran, strikes in Yemen and on alleged drug boats, the capture of Venezuelan President Nicolas Maduro, and the effort to punish Sen. Mark Kelly. Referring them to committee heads off a floor vote that could have come as early as Wednesday. PBS reported that Massie was the only Republican to back the effort. The White House sent a letter opposing it and worked the phones, NPR reported, and Republicans told PBS the articles were poorly written and would likely die in the Senate anyway. That morning Hegseth held his first news conference in six months, calling Massie \"a disgruntled and defeated congressman\" and saying he would carry out the operations again. President Trump gave him an \"A+++.\" Democrats have promised investigations of the Pentagon when they take the House majority in January.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6036813", note:"Nov. 10: the 211-204 vote, what referral to committee means, the White House letter and Hegseth's press conference."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/house-rejects-hegseth-impeachment-as-gop-selects-jordan-and-thune-as-leaders", note:"Nov. 10: Hegseth's first news conference in six months, Trump's grade, and why Republicans voted to send the articles back."}
  ],
  verdict:"Both outlets report the House sending the articles to committee and Hegseth's defiant news conference. The 211-204 count and the White House lobbying come from NPR; the report that Massie was the only Republican in favor comes from PBS."
},
{
  id:"gop-leaders", cats:["top","politics","us"], lead:[], nat:true,
  tags:["congress","us-politics"],
  headline:"House Republicans chose Jim Jordan to lead them in the minority, and Senate Republicans kept John Thune",
  dek:"Jordan beat Steve Scalise in a secret ballot after pitching a more combative approach. Thune ran unopposed.",
  body:"Jordan, 62, of Ohio, is a co-founder of the House Freedom Caucus and chairs the Judiciary Committee. He will succeed Speaker Mike Johnson as the top House Republican in January, after Democrats flipped more than 40 Republican seats. In a letter to colleagues he wrote that \"offense, not defense, wins elections.\" Scalise, the No. 2 House Republican since 2023, had promised a \"conservative and consensus-driven\" approach. It was a rematch of 2023, when both sought to succeed Kevin McCarthy and the job went to Johnson. In the Senate, Thune won a second term as leader despite Trump's criticism of him for refusing to end the filibuster. On the Democratic side, PBS reported that Sens. Bernie Sanders and Elissa Slotkin said Chuck Schumer does not represent what the election was about, and that six of the freshman senators he helped elect oppose him as leader. Schumer said he is confident he will be elected majority leader. Senate Democrats vote in December.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6030988", note:"Nov. 10: Jordan's win, the two candidates' letters, the 2023 rematch and Thune's unopposed reelection."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/house-rejects-hegseth-impeachment-as-gop-selects-jordan-and-thune-as-leaders", note:"Nov. 10: Jordan's victory over Scalise, Thune's reelection, and Sanders and Slotkin on Schumer."}
  ],
  verdict:"Both outlets report Jordan defeating Scalise and Thune's reelection. The quotes from the candidates' letters are NPR's; the Democratic objections to Schumer are reported only by PBS. The outlets differ there: NPR's morning report said Schumer was on track to remain leader, while PBS reported that evening that his position is unclear."
},
{
  id:"inflation-october", cats:["top","business","us"], lead:["business"], nat:true,
  tags:["economy","energy","personal-finance"],
  headline:"Prices rose 0.4% in October, more than expected, even as gas fell below $4",
  dek:"Housing accounted for about a third of the monthly increase. Gas averaged $3.98 a gallon, its first time under $4 in three months.",
  body:"The Labor Department's report showed a bigger monthly rise than forecasters had expected, with groceries, energy and rent driving much of it. This report has no year-over-year figure: last year's government shutdown meant October 2025 prices were never recorded. The Cleveland Fed estimated beforehand that prices were up 3.7% from a year ago, faster than average wage gains of 3.1%. Gas has fallen 38 cents in a month, according to AAA, but is still about a dollar higher than when the U.S. went to war with Iran, and diesel averages $6.15. Chicago Fed President Austan Goolsbee told PBS the report was \"borderline disturbing,\" saying services inflation is not coming down and that the data center build-out is adding demand. Fed Governor Chris Waller suggested rates may need to rise more aggressively than markets expect.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034518", note:"Nov. 10: the 0.4% rise, gas and diesel prices from AAA, the missing annual figure and Waller's speech."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/u-s-inflation-report-highlights-strain-of-rising-food-energy-and-housing-costs", note:"Nov. 10: the monthly rise, housing's share, and an interview with Austan Goolsbee."}
  ],
  verdict:"Both outlets report the 0.4% monthly rise and that housing was about a third of it. Neither has an official yearly figure. NPR cites a Cleveland Fed estimate of 3.7% for October and, on air, a rough estimate close to 4%; PBS says economists expect about 4% for the year."
},
{
  id:"car-prices", cats:["business"], lead:[], nat:true,
  tags:["personal-finance","economy"],
  headline:"The average new car now sells for a record $51,109",
  dek:"Kelley Blue Book says that is up 2.1% in a year, slower than inflation. Used cars average close to $27,000.",
  body:"The figure is about $500 above the previous record, set in December 2025. It is what buyers actually paid, including add-ons and minus discounts, but not loan interest: rates are about 11% for used vehicles and over 7% for new ones, according to Edmunds. Tariffs and a shift toward larger, fancier vehicles helped push prices up. Cox Automotive's Erin Keating said a 2.1% rise is below inflation; from 2012 to 2021, cars got 3.4% more expensive each year on average. Used cars, normally about two-thirds of sales, now average close to $27,000, 6% more than last year.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6026659", note:"Nov. 10: the Kelley Blue Book report, loan rates from Edmunds and used-car prices from Cox Automotive."}
  ],
  verdict:"One outlet, reporting an industry analytics firm's figures. The numbers come from Cox Automotive and Edmunds rather than government data."
},
{
  id:"scotus-agency-fines", cats:["us","politics"], lead:[], nat:true,
  tags:["courts","immigration"],
  headline:"The Supreme Court seemed split on whether agencies can fine companies on their own",
  dek:"A New Jersey orchard fined half a million dollars over farmworker conditions argues that only a court should impose penalties like that.",
  body:"The Labor Department fined Sun Valley Orchards under the farmworker visa program for unsafe drinking water, 20-bunk rooms, broken sinks and failing to pay promised wages. Sun Valley disputes the charges and says fines imposed through the agency's own proceedings are unconstitutional and deny it a jury trial. Chief Justice John Roberts suggested administrations have stretched executive power too far. The government's lawyer, Deputy Solicitor General Sarah Harris, called requiring courts to handle all penalties \"the nuclear option\" and said it could disrupt Medicare, Medicaid and federal student loans. Justice Brett Kavanaugh told Sun Valley's lawyer his proposal was \"at war with clarity,\" and Justice Ketanji Brown Jackson said he was fighting what Congress intended.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034950", note:"Nov. 10: the case, the fine, and the justices' questions at oral argument."}
  ],
  verdict:"One outlet. Questions at oral argument are not votes, so treat \"split\" as a reading of the room until the ruling."
},
{
  id:"epstein-report", cats:["us","politics"], lead:[], nat:true,
  tags:["congress","courts"],
  headline:"House Republicans' Epstein report says federal prosecutors failed his victims",
  dek:"After 15 months and 19 interviews, it found nothing implicating Trump. The likely incoming Democratic chair calls it partisan.",
  body:"The Oversight Committee concluded the federal government mishandled investigations of Jeffrey Epstein, and that his crimes after 2005 could have been prevented if not for failures by prosecutors in South Florida and Washington. Chair James Comer said Epstein \"operated with impunity.\" Those interviewed included Bill and Hillary Clinton, Bill Gates and Commerce Secretary Howard Lutnick; appearing before the committee is not necessarily a sign of criminal wrongdoing. The report found nothing suggesting Trump was implicated in Epstein's crimes, and it faults Trump's Justice Department for poor communication about releasing the files and for not protecting survivors' personal information. It leaves next steps to the department, including two men named by Epstein's former assistant Sarah Kellen. The Justice Department said the recommendations \"have already been addressed.\" Rep. Robert Garcia, expected to chair the committee in January, called it \"partisan\" and promised public hearings.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6036135", note:"Nov. 10: the report's findings, Comer's and Garcia's statements, and what it asks of the Justice Department."}
  ],
  verdict:"One outlet, describing a report written by one party. Its findings about Trump are the committee majority's conclusions, and the Democrats who take over in January dispute how complete the investigation was."
},
{
  id:"mississippi-senate", cats:["top","politics","us"], lead:["us"], nat:true,
  tags:["elections"],
  headline:"Mississippi's Senate race is still being counted, with the Democrat ahead by about 2,500 votes",
  dek:"Scott Colom would be the state's first Black senator since Reconstruction. Mail ballots were due Tuesday, and counties report by Friday.",
  body:"Colom, a district attorney, is challenging Republican Sen. Cindy Hyde-Smith. PBS reported his lead at about 0.3% after it widened slightly on Tuesday. More than 100,000 Mississippians voted absentee by mail, and thousands more cast affidavit ballots, also called provisional ballots, that must be confirmed before they count. Officials in all 82 counties have until Friday to report results to the secretary of state. Mississippi has no rules for an automatic recount, so the race could end up in court. Colom says his lead is insurmountable. Hyde-Smith says votes are still being counted and she still hopes to be reelected, and the state Republican Party says it will act if election laws were not followed. At the Hinds County courthouse, one voter told PBS he had been removed from the rolls without explanation, and another that her address had been mixed up.",
  fc:"warn", fcLabel:"One outlet for the details",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/mississippi-voters-reflect-on-surprising-senate-race-as-count-continues", note:"Nov. 10: the margin, the ballot deadlines, the recount rules and voters at the Hinds County courthouse."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6035008", note:"Nov. 10: that Black voter turnout may elect Mississippi's first Black senator since Reconstruction."}
  ],
  verdict:"NPR confirms the race could make history, but the margin, deadlines and recount rules come only from PBS. The count was still moving when this was written."
},
{
  id:"iran-plot-charges", cats:["top","world","us"], lead:[], region:"europe", nat:true,
  tags:["military","public-safety","mideast"],
  headline:"The U.S. charged three men as Iran-backed operatives planning attacks on Jewish communities",
  dek:"Authorities say they planned nearly 20 attacks in Europe and the U.S., plus one at a British air base used for strikes on Iran.",
  body:"The same day, officials said the U.S. Air Force moved aircraft out of RAF Mildenhall in England because of a security threat, which The Wall Street Journal reported was linked to Iran. Last month the U.S. withdrew some bombers from another British base, RAF Fairford, after a suspected security incident involving Iran. Tehran has not commented. Separately, British counterterrorism police arrested an unnamed 41-year-old member of the U.S. Army on suspicion of spying for Russia.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-u-s-charges-3-with-plotting-attacks-at-air-base-and-jewish-communities", note:"Nov. 10 news wrap: the charges, the aircraft moves at RAF Mildenhall and RAF Fairford, and the arrest in Britain."}
  ],
  verdict:"A short news-wrap item from one outlet, and these are charges, not convictions. The link between the Mildenhall threat and Iran is The Wall Street Journal's reporting, which PBS passed on."
},
{
  id:"ukraine-talks", cats:["top","world"], lead:["world"], region:"europe",
  tags:["diplomacy","europe","military"],
  headline:"Russia and Ukraine held their first peace talks in nine months, in Abu Dhabi",
  dek:"Jared Kushner and Steve Witkoff led nearly four hours of talks. Moscow says it will not accept a temporary ceasefire while they go on.",
  body:"Ukrainian President Volodymyr Zelenskyy, who did not take part, called the meeting \"quite substantive\" during a visit to Denmark. Secretary of State Marco Rubio, at a G7 gathering in Paris, called the talks very productive but said the war is not \"on the verge of being solved in the next 24 hours,\" and that it matters that Europeans are at the table. Russia's foreign minister, Sergey Lavrov, pushed back on European involvement: \"Let the Europeans stay at the hotel.\" The talks were set to resume for a second day on Wednesday. NPR found Ukrainians putting little stock in the talks but sensing optimism after the U.S. midterms. In Russia, the independent newspaper Novaya Gazeta is shutting down after more than 30 years.",
  fc:"warn", fcLabel:"Two outlets, different parts",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-u-s-charges-3-with-plotting-attacks-at-air-base-and-jewish-communities", note:"Nov. 10 news wrap: who led the talks, Zelenskyy, Rubio and Lavrov."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6036822", note:"Nov. 10 podcast summary: Ukrainian views of the talks and the closing of Novaya Gazeta."}
  ],
  verdict:"Both outlets place the talks in Abu Dhabi, but NPR's page is only a short podcast summary. The details of the talks come from PBS alone."
},
{
  id:"israel-knesset", cats:["world"], lead:[], region:"mideast",
  tags:["mideast"],
  headline:"Israel's new parliament was sworn in with no government in place",
  dek:"No party won a majority last month. Former military chief Gadi Eisenkot has been asked to form a government.",
  body:"Eisenkot and his allies introduced bills aimed at unwinding some of Prime Minister Benjamin Netanyahu's policies. In a speech after the ceremony, Netanyahu called for unity while attacking his opponents, and his address turned contentious when he demanded an inquiry into alleged foreign election funding. In Gaza, local authorities said Israeli attacks killed at least seven people across the territory over two days, including at least three in a fire after a strike hit a metal factory in Gaza City. The Israeli military said it targeted militants in one attack and gave no details on the others.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-u-s-charges-3-with-plotting-attacks-at-air-base-and-jewish-communities", note:"Nov. 10 news wrap: the swearing-in, Eisenkot's task, Netanyahu's speech and the Gaza strikes."}
  ],
  verdict:"A short news-wrap item from one outlet. The Gaza death toll comes from local authorities, and the Israeli military explained only one of the attacks."
},
{
  id:"un-rights-review", cats:["world","politics"], lead:[],
  tags:["diplomacy","world"],
  headline:"The U.S. skipped its U.N. human rights review again, the first country ever to miss two",
  dek:"The review is required of all 193 member states. Until the U.N. decides what to do, a process seen as a last resort for victims of rights violations is not available to Americans.",
  body:"The universal periodic review looks at every country's record every four to five years. The ACLU's Jamil Dakwar said the administration continues to violate human rights, citing the treatment of immigrants, student protesters and LGBTQ people. In a written response, the State Department noted that the U.S. already withdrew from the U.N. Human Rights Council, which it accuses of \"pushing anti-American rhetoric,\" though leaving the council does not exempt a country from the review. Israel skipped one review in 2013 and returned nine months later. Member states had prepared questions on the death penalty and abortion restrictions. The U.N. has put off deciding what to do until early next year, worried that holding the review without the U.S. could set a precedent.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034998", note:"Nov. 10, from Geneva: the empty chair, the ACLU's case, the State Department's response and the U.N.'s options."}
  ],
  verdict:"One outlet. The administration's position appears only in a short written statement, while the rights groups are quoted at length."
},
{
  id:"indonesia-vp", cats:["world"], lead:[], region:"asia",
  tags:["asia"],
  headline:"Indonesia's vice president offered to resign over questions about his education",
  dek:"Gibran Rakabuming Raka, the son of former President Joko Widodo, met President Prabowo Subianto for more than two hours. It is not clear whether Prabowo accepted.",
  body:"Last month Indonesia's Supreme Court ruled that the documents Raka, 39, submitted about his overseas education did not meet election requirements, and some lawmakers have called for his impeachment. Prabowo advised him to keep pursuing legal avenues to defend his documents, a minister said. Leaving his office, Raka said he did not want the situation \"to become a prolonged political controversy\" and did not address the offer. It was apparently unrelated to an investigation into whether top police officials, including Prabowo's chief of staff, were involved in wiretapping the president. The two leaders have been drifting apart; Widodo separately denies allegations that he used a fake university diploma.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (from The Associated Press)", url:"https://text.npr.org/g-s1-152788", note:"Nov. 10, from Jakarta: the resignation offer, the court ruling and the wiretap investigation."}
  ],
  verdict:"One wire story, carried by NPR. Whether the resignation takes effect was unknown when it was written."
},
{
  id:"snap-eligibility", cats:["us","health","politics"], lead:[], nat:true,
  tags:["food","personal-finance","us-politics"],
  headline:"A Trump administration proposal to tighten SNAP food aid could affect about 6.3 million more people",
  dek:"It would end automatic eligibility for households that already get another kind of government assistance.",
  body:"PBS reported that the estimated 6.3 million would come on top of more than five million people who have already lost benefits under a tax law enacted last year. Supporters say the change would reduce government spending on assistance programs; critics say it would make it harder for struggling families to put food on the table. It is a proposal, not yet a final rule.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-u-s-charges-3-with-plotting-attacks-at-air-base-and-jewish-communities", note:"Nov. 10 news wrap: the proposed change and the estimate of who could be affected."}
  ],
  verdict:"A brief news-wrap item from one outlet. It does not say who produced the 6.3 million estimate."
},
{
  id:"measles-amish", cats:["health","us"], lead:["health"], nat:true,
  tags:["public-health","health"],
  headline:"In Pennsylvania's Amish country, a county nurse is fighting measles with house calls",
  dek:"The U.S. has nearly 5,200 cases this year, its worst outbreak in 35 years. Six of the eight deaths have been in Pennsylvania.",
  body:"Since August, Dale Weiser of the Chester County Health Department has given more than 400 doses of the measles, mumps and rubella vaccine in Amish homes, often after a family hears from a neighbor that she was down the street. It is part of a deliberately quiet, word-of-mouth campaign to win the trust of a community hit especially hard: surveys suggest only about a third of Amish families in the region vaccinate their children. There is no religious rule against it, Weiser says; families often lack health insurance, rarely use mainstream medicine, and had not seen measles for 30 years. Pennsylvania has confirmed more than 1,500 cases, likely an undercount. The U.S. eliminated measles 26 years ago and is now at risk of losing that status.",
  fc:"warn", fcLabel:"One newsroom",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6021511", note:"Nov. 10: the house-call campaign, vaccination rates and Pennsylvania's cases and deaths."},
    {name:"NPR Consider This", url:"https://text.npr.org/nx-s1-6035710", note:"Nov. 10: the national case count and deaths, from the CDC and states."}
  ],
  verdict:"Two pieces by the same newsroom, so not independent. The national figures come from the CDC and state health departments, as reported by NPR."
},
{
  id:"fire-drones", cats:["tech","climate"], lead:["tech"],
  tags:["ai","weather","science"],
  headline:"Aspen's fire department is testing AI-guided drones meant to put out fires",
  dek:"Five of the bug-like drones can carry as much foam as a small fire engine. Aspen could be the first department to run them on its own, as early as next year.",
  body:"The drones, made by the California company Seneca, are about 10 by 12 feet and fly in a swarm, carrying 500 to 1,000 gallons of foam among five of them, with a range of five to ten miles. Sensors gauge distance and wind before they release water or retardant; Seneca's founder calls them \"almost like a flying Waymo.\" Aspen's deputy chief wants to send them to remote lightning strikes before crews arrive. The department will pay about $2.5 million over five years, covered by private donors. Seneca says they will not replace air tankers on big fires. So far they have been used only on prescribed burns in California, and a veteran incident commander told NPR he has not seen results yet.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6030962", note:"Nov. 10: the Aspen tests, the drones' specifications, the cost and an outside firefighter's view."}
  ],
  verdict:"One outlet. The performance claims come from the manufacturer, and the drones have not yet been tested on a real wildfire."
},
{
  id:"school-girls-broadway", cats:["culture"], lead:["culture"],
  tags:["theater"],
  headline:"Jocelyn Bioh's School Girls is ending its Broadway run with livestreams, free for high schoolers",
  dek:"The play, subtitled The African Mean Girls Play, follows a 1986 race to be crowned Miss Ghana at a girls' boarding school.",
  body:"At the Aburi Girls Boarding School, queen bee Paulina belittles her friends over their looks while she prepares for a visit from a pageant recruiter. Then a lighter-skinned transfer student arrives from Ohio, setting off a clash between the headmistress and the pageant director over beauty and who could win. NPR says it treats girlhood and impossible beauty standards with humor. Bioh, a Tony nominee, says she was not thinking of the 2004 film Mean Girls when she wrote it. The livestreams on The League of Live Stream Theater's website cost a fee for most viewers.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-152641", note:"Nov. 10: the play, its closing and the livestreams."}
  ],
  verdict:"One outlet, and a feature rather than a review. Check the livestream site for dates and prices."
},
{
  id:"chicago-budget-standoff", cats:["politics"], lead:["politics"], locs:["chicago"],
  tags:["local-gov","state-politics"],
  headline:"28 Chicago alderpeople told Mayor Johnson his budget can't pass and to start over",
  dek:"They object to his corporate head tax. He says the budget \"cannot be balanced off the backs of working people.\"",
  body:"The open letter, signed by a majority of the 50-member City Council on the last day of budget hearings, says the 26 votes needed \"do not exist.\" Johnson's $17.6 billion plan would close an $882 million shortfall partly with a $25 monthly tax per employee on businesses with at least 125 workers, a 15-cent tax on delivered packages, and a higher lease tax on things like cloud computing. Johnson said he would work \"collaboratively\" and is evaluating the alderpeople's revenue ideas, and his own letter hinted at changes to the lease tax, but he did not say whether he would change the head tax. He has pointed to last week's advisory referendum in parts of four South and West Side wards, where about 88% backed a nonbinding question on taxing corporations with 500 or more employees; three of those four wards' alderpeople signed the letter. Last year the council passed its own alternative budget.",
  fc:"warn", fcLabel:"One newsroom",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/10/city-budget-hits-latest-stalemate-as-council-bloc-demands-mayor-go-back-to-the-drawing-board/", note:"Nov. 10: the letter, the budget's taxes and Johnson's response."},
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/10/weds-mayor-touts-voter-support-for-corporate-head-tax-in-4-wards-but-alders-still-not-convinced/", note:"Nov. 10: the referendum results and which alderpeople signed."}
  ],
  verdict:"Two articles from one newsroom, so not independent. The two pieces describe the shortfall slightly differently (almost $900 million and $882 million)."
},
{
  id:"illinois-hemp-delay", cats:["business","us"], lead:[], locs:["il","chicago"],
  tags:["state-politics","smallbiz","courts"],
  headline:"Illinois paused its hemp THC ban for about 250 businesses suing over it",
  dek:"The new law, due to take effect Thursday, would move most hemp THC products out of regular stores and into licensed dispensaries.",
  body:"The state agreed not to enforce the Illinois Hemp Act against the plaintiffs through Nov. 19, according to a joint court filing. They include the Illinois Healthy Alternatives Association, which represents around 250 hemp businesses, and five companies that sued on Nov. 5, arguing the law unconstitutionally restricts interstate commerce. Under the law, products with more than 0.4 milligrams of total THC per container would be regulated as cannabis. A federal judge will hear arguments for a temporary restraining order on Nov. 19.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/10/illinois-delays-hemp-thc-ban-for-250-businesses-that-sued-over-it/", note:"Nov. 10: the agreement, the lawsuit and the hearing date."}
  ],
  verdict:"One outlet, based on court filings. The state's side of the case is not described."
},
{
  id:"morgan-park-walkout", cats:["education","sports"], lead:[], locs:["chicago"],
  tags:["education"],
  headline:"Hundreds of Morgan Park High School students walked out after their football coach was fired",
  dek:"Chris James led the Mustangs for nine years. Players say they lost their last games and their access to game film for college recruiters.",
  body:"James, an alum, went 55-24, according to the Sun-Times. After a state playoff loss to Providence on Saturday, the principal announced Monday that the season was over and the team's leadership would change, players said. On Tuesday students left class at 10:45 a.m. with signs, joined by parents. Players said they were locked out of the locker room and denied access to the team's Hudl account, which seniors use to share highlight film with recruiters. James said his vision \"did not align\" with the administration's. The principal told the Sun-Times that James made decisions that made his position \"no longer viable\"; the school and Chicago Public Schools did not immediately respond to Block Club.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/10/morgan-park-h-s-students-stage-walkout-after-football-coach-abruptly-fired/", note:"Nov. 10: the walkout, the players' account and statements from James and the principal."}
  ],
  verdict:"One outlet, which relies on the Sun-Times for the principal's side. The school has not said what decisions led to the firing."
},
{
  id:"illinois-warm-fall", cats:["climate"], lead:["climate"], locs:["il","champaign"],
  tags:["climate","weather"],
  headline:"Illinois is on track for its warmest fall on record",
  dek:"September averaged 73 degrees, more than six above the 20th-century average, and October was the third warmest on record.",
  body:"State Climatologist Trent Ford, a UI researcher, said \"warm has been the word of the season.\" Meteorological fall runs Sept. 1 to Nov. 30, and the season has also been 2.5 to 3 inches drier than average, a typical El Niño pattern. Maple and hickory trees are dropping their leaves later than usual, and some lilacs on campus have bloomed again instead of going dormant. Ford warned that warmer winters can let species like ticks expand their range, and that summer weather is likely to keep stretching into fall. November is still underway; Ford said it could also come in warmer than normal.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/science-technology/2026/11/10/illinois-fall-warmest-on-record/", note:"Nov. 10: the state climatologist on September, October and the season so far."}
  ],
  verdict:"One outlet quoting the state climatologist. \"On track\" is a projection: November is not over."
},
{
  id:"campus-parking", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","transit","local-gov"],
  headline:"A record year of Champaign construction is eating into campus parking",
  dek:"Contractors are renting meters for equipment, and students say the red tow-away covers keep spreading.",
  body:"The city has issued a record $458 million in building permits this year, said Kris Koester of Champaign Public Works, and with limited parking, developers have had to rent meters and permit spaces. Students told The Daily Illini they are seeing more reserved spots on the Champaign side of campus, one named Third Street and the area near the Illini Union Bookstore. One said she recently skipped class because she could not find a spot, and that the reserved spaces often sit empty. A student who parks in Urbana said she had not noticed a change.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/around-campus/2026/11/10/construction-limits-parking/", note:"Nov. 10: the city's explanation, the permit total and students' experiences."}
  ],
  verdict:"One outlet. The rise in reserved spots is what students report; the paper gives no count of meter rentals."
},
{
  id:"illini-texas-tech", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini"],
  headline:"No. 3 Illinois played its first road game Tuesday night, at No. 16 Texas Tech",
  dek:"Both teams were 2-0. It is the return game of a series the Illini won by 4 points in Champaign last year.",
  body:"Brad Underwood called the Red Raiders a guard-heavy team that shoots a lot of threes and defends well. Their backcourt includes Hofstra transfer Cruz Davis, last season's Coastal Athletic Association Player of the Year, who scored 15 in each of his first two games, and Damarion Dennis from Wyoming, who scored 22 in his debut. Shooter Donovan Atwell, a 45.8% three-point shooter last season, has started 3 for 18. Former Illini guard Dra Gibbs-Lawhorn faces his old team for the first time. This preview was written before the game; check for the result.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/10/illinois-showdowntexas-tech-lubbock/", note:"Nov. 10: the game preview and Underwood's comments."}
  ],
  verdict:"One outlet, and a preview, not a result."
},
{
  id:"illini-volleyball", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini"],
  headline:"Illinois volleyball swept No. 21 Indiana, and Chris Tamas moved to third in program wins",
  dek:"It was the Illini's fifth win over a ranked team this season, the most since 2018. Next is undefeated No. 1 Nebraska.",
  body:"Coming off a four-set loss to UCLA, Illinois (17-8, 9-5 Big Ten) had three players in double-digit kills: Madi Miles and Alyssa Aguayo with 15 each, and Paityn Chapman with 14 kills and 11 digs for her 11th double-double. The Illini held Indiana to a .167 hitting percentage. Sophomore Gabriella Pitcel, who had one career kill coming in, added two kills, three aces and her first career block. The win was Tamas's 179th.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/volleyball/2026/11/10/illinois-indiana-sweep/", note:"Nov. 10: the match statistics and Tamas's record."}
  ],
  verdict:"One outlet, the student paper."
}
]
};

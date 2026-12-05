/* The Thread, edition of Wednesday, Dec 2, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-02",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The Senate passed the second Epstein files bill without objection, a day after the House, and it now goes to a president who has not said whether he will sign it. The Supreme Court took up a major gun case, on whether states and Cook County can ban AR-15-style rifles, and a Brookings study says the U.S. population is likely to shrink this year for the first time in its history.",
stories: [
{
  id:"epstein-bill-to-trump", cats:["top","politics"], lead:["top","politics"], nat:true,
  tags:["congress","courts"],
  headline:"The second Epstein files bill passed the Senate unanimously and goes to Trump",
  dek:"It would let survivors and state attorneys general sue the Justice Department for the records. The White House won't say whether he will sign.",
  body:"The Senate approved the Epstein Files Transparency Act II on Wednesday by voice vote, without a single objection, a day after the House passed it 419-4. Sen. Jeff Merkley of Oregon fast-tracked the vote while survivors watched from the chamber, and named them as he thanked them; its co-sponsor, Sen. Ben Ray Luján, said he is hopeful Trump will sign it. The bill would let survivors, state attorneys general and members of Congress sue the department if it withholds or mishandles Epstein records, give survivors unredacted files about themselves, and require unredacted records for state and local prosecutors. Asked whether the president would sign, White House spokeswoman Lauren Bis did not answer, saying instead that \"President Trump has done more for Epstein's victims than anyone before him.\" The Justice Department, which says it already complied with last year's law, calls the bill deeply flawed and says it would \"punish career attorneys for doing their jobs.\" Rep. Thomas Massie, its House sponsor, answered that if attorneys think their job is to break the law, \"then they will be punished,\" and said Attorney General Todd Blanche is worried because \"there are actually teeth in this bill.\" Survivor Dani Bensky said last year's vote felt momentous and this one felt like \"necessity.\" Last year Trump signed the first bill in a reversal of his earlier position.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6061936", note:"Dec. 2, updated 3:38 p.m. ET: NPR's own report on the vote, the White House response, Massie's and Merkley's comments and a survivor in the chamber."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/senate-passes-bill-allowing-states-and-victims-to-sue-for-epstein-files-and-sends-it-to-trump", note:"Dec. 2, 12:10 p.m. ET: a short AP report on the voice vote and that it is unclear whether Trump will sign."}
  ],
  verdict:"Two independent outlets, NPR's own report and the AP's, agree that the Senate passed it without objection, that it goes to the president, and that it is unclear whether he will sign. The AP's report is a brief early version; the quotes and the survivors in the chamber are NPR's alone."
},
{
  id:"scotus-ar15-bans", cats:["top","us","politics"], lead:["us"], nat:true, locs:["chicago"],
  tags:["courts","public-safety"],
  headline:"The Supreme Court took up whether states, and Cook County, can ban AR-15-style rifles",
  dek:"About a dozen states and several big cities have such bans. A ruling is expected by the end of June.",
  body:"The justices were set to hear two challenges on Wednesday: Connecticut's ban, expanded after the 2012 Sandy Hook shooting, and a Cook County ordinance first passed in the early 1990s to address Chicago's gun violence. A federal ban on certain semi-automatic weapons, including the AR-15, passed in 1994 and expired in 2004; states and cities, many of them large and dense, then passed their own, which lower courts have largely upheld. The case turns on two of the court's own precedents. In 2008 Justice Antonin Scalia wrote that the Second Amendment protects a handgun at home and that weapons may be regulated if they are \"dangerous and unusual,\" and in 2022 the court required gun laws to have a historical analogue from the founding era. The challengers' lawyer, Peter Patterson, argues that AR-15s are unquestionably in common use today and so cannot be banned, and the Trump administration agrees; gun rights groups say the weapons are owned by some 26 million people and account for a small share of gun violence. Former Solicitor General Donald Verrilli Jr. argues they are unusually dangerous — \"a military weapon that has just been downgraded a little bit,\" able to fire 100 rounds a minute — and that striking the bans would reward manufacturers who flood the market before lawmakers act. NPR notes that Scalia's 2008 opinion misquoted the 18th-century scholar William Blackstone, who wrote \"dangerous or unusual.\" UCLA law professor Adam Winkler told PBS the ruling matters beyond these bans because it will shape how courts judge other gun laws, such as background checks.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037796", note:"Dec. 2, 5 a.m. ET: Nina Totenberg's preview of the argument, with both sides' lawyers and the history of the 1994 ban."},
    {name:"Block Club Chicago (AP)", url:"https://blockclubchicago.org/2026/12/02/supreme-court-weighs-assault-weapons-bans-in-major-second-amendment-showdown/", note:"Dec. 2: an AP report, carried by Block Club, on the two laws at issue, including Cook County's."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/supreme-court-to-weigh-whether-ar-15-bans-violate-second-amendment", note:"Dec. 1: Stephanie Sy's preview the night before, with Sandy Hook parent Nicole Hockley, the Second Amendment Foundation and Adam Winkler."}
  ],
  verdict:"Three independent outlets agree on the two laws at issue, the 2008 and 2022 precedents and both sides' arguments. All three are previews written before the argument, so no account of the argument itself is available yet, and nothing here reports what the justices said or how they leaned. The AP cites gun rights groups' figure of some 26 million owners; PBS cites a Georgetown study of some 40 million rifles in civilian hands."
},
{
  id:"us-population-decline", cats:["top","us"], lead:[], nat:true,
  tags:["immigration","economy"],
  headline:"The U.S. population is likely to shrink this year for the first time, a study says",
  dek:"Brookings puts the main cause on the immigration crackdown. The White House says it is working as intended.",
  body:"For the first time since census data began in 1790, the population appears likely to fall in 2026, according to a Brookings Institution study released Tuesday. In its worst case the country loses as many as 390,000 residents this year, with annual losses that could reach 700,000 in 2027 and 2028, and as many as 890,000 fewer immigrants living in the U.S. by the end of the year, reflecting ICE enforcement and deportations, the stripping of legal status from refugees and fewer people choosing to come. Watson said ICE detentions and deportations are \"not the biggest part of the story numerically speaking\": far fewer people are arriving through humanitarian parole and refugee programs. With birthrates at record lows, the decline is expected to continue. \"That means fewer consumers, fewer people inventing new things,\" and slower growth, said Tara Watson, one of the authors, who believes the country's reputation as a destination has been eroded \"to a significant extent.\" White House officials acknowledge slower population growth will mean lower employment growth, but spokeswoman Lauren Bis said the crackdown has led to \"reverse migration\" and that deportations are lowering rents and raising wages; many economists dispute that, and NPR cites a 2024 Congressional Budget Office report and a Cato Institute study finding immigration strengthened the economy. The Census Bureau reported in January that growth in 2025 was the lowest since the pandemic, with population already falling in five states: California, Hawaii, New Mexico, Vermont and West Virginia. Watson pointed to school districts already deciding which schools to close.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060320", note:"Dec. 2, 5 a.m. ET: Brian Mann's report on the Brookings study, with one of its authors and the White House response."}
  ],
  verdict:"One outlet, reporting one study, and 390,000 is its worst case, not a count. The economic effects are argued both ways, and NPR gives both."
},
{
  id:"socal-storm-aftermath", cats:["climate","us"], lead:["climate"], nat:true,
  tags:["weather","climate"],
  headline:"One person is presumed dead after the storm stalled over Ventura County",
  dek:"Some places got nearly 10 inches of rain in a day. Crews used helicopters, boats and ladders to reach people.",
  body:"The storm that swamped Southern California on Tuesday moved more slowly than expected and stalled over Ventura County, northwest of Los Angeles. Some areas recorded nearly 10 inches of rain in 24 hours, and Thousand Oaks had more than 10 inches in 48 hours, about half its yearly average, when officials had expected around 4.5. Mayor Mikey Taylor told NPR the city's drainage is built for a severe storm, \"but this one is extraordinary.\" In Lake Sherwood, fire officials told the AP, a resident was reported missing after a debris flow struck their home. NPR reports that a 72-year-old man whose home was almost engulfed in mud remains missing, and the Ventura County Sheriff's Office says it believes he was swept away; the search has become a recovery. Dozens of people were rescued across Los Angeles and Ventura counties, including 16 people and 11 pets in one incident in Camarillo, and in Orange County crews reached a man trapped in the Santa Ana River beneath Interstate 405 by lowering a rescuer with a life jacket and helmet. Mud, boulders and debris spilled onto the Pacific Coast Highway, and evacuation orders below the January 2025 burn scars stayed in place until Wednesday morning. The storm moved south to San Diego, where students towed surfboards behind a truck through flooded streets, and as far inland as Las Vegas. Los Angeles's fire chief warned that saturated soil could still bring down trees and power lines.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/massive-southern-california-storm-unleashes-mudslides-and-widespread-flooding", note:"Dec. 2, 10:39 a.m. ET: the AP's updated account, with rainfall, rescues, the missing resident and the storm's path."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6061788", note:"Dec. 2, 11:07 a.m. ET: a photo story with NPR's own interview with the Thousand Oaks mayor and the sheriff's statement on the missing man."}
  ],
  verdict:"Two independent outlets, the AP and NPR's own reporting, agree on the stalled storm, the flooding and mudslides, and one person missing and presumed dead after a debris flow. The man's age and the sheriff's recovery statement are NPR's; the rescue counts are the AP's. Damage totals were not yet known."
},
{
  id:"russia-strikes-kharkiv-kyiv", cats:["world"], lead:["world"], region:"europe",
  tags:["europe","military","world"],
  headline:"Russian strikes killed 14 people in Kyiv and Kharkiv, including at a bus station",
  dek:"Six died as people waited for buses. Rubio warned the risk of the war spreading has grown to an alarming degree.",
  body:"A strike on a bus station in Kharkiv, Ukraine's second-largest city, killed six people and wounded 12 as they waited for their journeys, and damaged 13 buses and 23 other vehicles; Ukrainian officials said the weapon was a Banderol, a new jet-powered hybrid of a cruise missile and a drone. In Kyiv, President Volodymyr Zelenskyy said, Shahed drone attacks through the day killed eight people (the city's military administration put the toll at two dead and at least 27 injured), hit the historic center near the National Opera and damaged the German Embassy, days after the British ambassador's residence was damaged. Three more people were killed elsewhere, 17 across the country. Zelenskyy called it \"a completely deliberate, brazen, and despicable act of Russian terror\" and asked allies for air defense, F-16 ammunition and more interceptor drones; the AP reports Ukraine faces a severe shortage of U.S.-made systems that can stop ballistic missiles, and that U.S.-mediated peace talks have stalled. At a NATO meeting in Brussels, Secretary of State Marco Rubio said the risk of the war spreading has grown to an alarming degree, and Poland, where three Russian missiles landed last month, urged allies to consider destroying Russian missiles and drones before they reach Europe. Russia said it shot down 852 Ukrainian drones overnight, and Moscow's mayor said more than 400 were launched toward the capital region.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/russian-attacks-in-the-cities-of-kyiv-and-kharkiv-kill-a-total-of-14-people-ukrainian-officials-say", note:"Dec. 2, 12:56 p.m. ET, from Kyiv: the AP's report on the day's strikes, Rubio's remarks and Russian claims."}
  ],
  verdict:"One outlet, the AP, and the casualty figures come from Ukrainian officials during a day of continuing attacks, so they may change. Russia's drone counts are its own claims. For Kyiv the AP prints two very different tolls, Zelenskyy's eight dead and the city administration's two, a sign the numbers were still moving."
},
{
  id:"eisenkot-48-seats", cats:["world"], lead:[], region:"mideast",
  tags:["mideast","world","elections"],
  headline:"Eisenkot says he is close to governing Israel, but has 48 of the 61 seats he needs",
  dek:"Every path to a majority runs through Arab-led or ultra-Orthodox parties, and each would cost him something.",
  body:"Gadi Eisenkot, the retired general trying to unseat Benjamin Netanyahu, has signed agreements with parties from right, left and center, including staunch supporters of West Bank settlements and some who want to revive peace talks with the Palestinians, which gives him 48 seats in the 120-seat Knesset. Netanyahu's coalition has fallen to 53. The remaining 19 belong to Arab-led parties, after massive turnout by Israel's Palestinian citizens, and the two ultra-Orthodox parties hold 13. Partnering with all the Arab-led parties would give Eisenkot a 67-seat majority, but the AP calls that almost inconceivable: the Joint List, with 11 seats, calls for a Palestinian state and rejects the state's Jewish character, which would drive away his partners on the right, and Netanyahu has falsely accused Arab lawmakers of supporting terrorism. The ultra-Orthodox parties have long backed Netanyahu in exchange for military-service exemptions that Eisenkot promised to end; United Torah Judaism, with seven seats, says talks are under way. Israel's rules may offer a way through: a government is approved if more lawmakers vote for it than against, so abstentions lower the bar. Ra'am's leader, Mansour Abbas, whose party has eight seats, said he would vote for an Eisenkot government if it is good for Arab citizens. Any such government would be a minority one, vulnerable to collapse and another election. Eisenkot faces a Dec. 6 deadline but could seek a two-week extension; if he fails, Netanyahu could get a chance, and if he also falls short, elections would be held early next year.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/eisenkot-says-hes-close-to-forming-an-israeli-government-there-are-still-obstacles", note:"Dec. 2, 11:32 a.m. ET: an AP analysis of the seat arithmetic and each possible partner."}
  ],
  verdict:"One outlet, an AP analysis. The seat counts are a matter of record; \"almost inconceivable\" and the other judgments about which partnerships could work are the AP's reading of Israeli politics, not reported events."
},
{
  id:"xi-kim-cooperation", cats:["world"], lead:[], region:"asia",
  tags:["asia","world","diplomacy"],
  headline:"Xi and Kim agreed to deepen ties on the North Korean leader's first state visit to China",
  dek:"Kim has leaned toward Russia in recent years. A Brookings scholar says China is the more consequential partner.",
  body:"On the second day of Kim Jong Un's visit, his seventh trip to China but his first state visit, he and Xi Jinping had tea with their wives at Zhongnanhai, the leadership compound in Beijing, and Xi said they had reached \"a new and important consensus\" on high-level exchanges, practical cooperation and ties between their peoples, according to China's state broadcaster. North Korean state media quoted Kim as calling the \"most special, sincere and durable strategic relations\" with China a top priority of his foreign policy. He also visited the Chinese Communist Party's central Party School. China has long been North Korea's main backer and economic lifeline, but questions arose as Kim prioritized Russia, supplying weapons and troops for its war in Ukraine. Ties have been warming: Xi made a rare trip to North Korea in June, and a new bridge between the countries opened four months later. Andrew Yeo of the Brookings Institution said Beijing is \"the more consequential of the two\" partners in the long run, and expects more trade, investment and Chinese tourism to the North; the open question, he said, is how China handles South Korea as it grows closer to Pyongyang.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6061713", note:"Dec. 2, 5:22 a.m. ET, from Beijing: the AP's report, drawing on Chinese and North Korean state media."}
  ],
  verdict:"One outlet, an AP report, and what the two leaders said comes from their own governments' state media, which describe only what each side chose to publicize. The report gives no details of any agreement."
},
{
  id:"congo-ebola-vaccine-trial", cats:["health","world"], lead:["health"], region:"africa",
  tags:["public-health","health","africa"],
  headline:"The first vaccine designed for Congo's strain of Ebola has begun testing there",
  dek:"The outbreak has killed more than 6,000 people, the deadliest in the country's history.",
  body:"The first participants were vaccinated Monday in Bunia, in Ituri Province, the outbreak's epicenter, in a trial of a vaccine developed by the University of Oxford and the Serum Institute of India. It is the first designed specifically against the Bundibugyo virus, the member of the Ebola family behind this outbreak, which was declared in May and has infected more than 12,000 people in eastern Congo, the fastest-growing Ebola outbreak in history. There is no specific treatment, only care for symptoms. Other options are in the pipeline: Ervebo, which worked against the more common Ebola virus in past outbreaks, is already in a trial because lab and animal tests suggest some cross-protection; Moderna said last month it is preparing to test its own vaccine; and a trial is testing whether Gilead's experimental pill obeldesivir can prevent illness after exposure. Anything that works would go first to health workers, who have struggled to slow the spread in a remote region where they have also faced violence. The WHO's director-general called the trial \"science and partnership in action.\" It is not clear how long testing will take, and Doctors Without Borders urged that any approved vaccine be affordable and available in sufficient quantities, a common problem in past outbreaks in Africa.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/science/a-new-vaccine-being-tested-in-congo-aims-to-halt-the-spread-of-ebola-which-has-killed-more-than-6000-people", note:"Dec. 1, 6:02 p.m. ET, from Ituri and Lagos: the AP's report on the trial's start."}
  ],
  verdict:"One outlet. A trial starting is not evidence the vaccine works; that is what the trial is for, and the report says no timeline is known."
},
{
  id:"michael-caine-dies", cats:["culture"], lead:["culture"], nat:true,
  tags:["movies"],
  headline:"Michael Caine, the Cockney who became a knight and a two-time Oscar winner, has died at 93",
  dek:"From \"Alfie\" to Alfred the butler, he made so many films a comedian joked he'd seen him in a wedding video.",
  body:"Caine died at his home in London, his family said Tuesday, \"peacefully this morning as he would have wished,\" surrounded by his wife, Shakira, his children and grandchildren. He was nominated four times for best actor, for \"Alfie,\" \"Sleuth,\" \"Educating Rita\" and \"The Quiet American,\" and won best supporting actor twice, for Woody Allen's \"Hannah and Her Sisters\" and \"The Cider House Rules\"; he missed collecting the first because he was filming \"Jaws: The Revenge,\" which he later said he never got around to seeing. He said yes to the great and the forgettable alike, sometimes three or four films a year, and some younger fans knew him best as Alfred in Christopher Nolan's Batman films. Born Maurice Joseph Micklewhite in a poor part of South London, the son of a fish loader and a mother who scrubbed floors, he left school at 16, was sent to the Korean War as a conscript and worked in a butter company and a steel factory before the stage. He refused to give up his Cockney accent in a business where, he said, he was \"from the wrong side of town with the wrong accent.\" He took his name from a marquee for \"The Caine Mutiny\" while on a pay phone, and was knighted in 2000.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/arts/michael-caine-oscar-winning-actor-whose-career-spanned-nearly-8-decades-dies-at-93", note:"Dec. 1, updated 1:02 p.m. ET: the AP obituary, with the family's statement."}
  ],
  verdict:"One outlet, an AP obituary, and the death rests on the family's statement. It was published Tuesday afternoon and missed by the Dec. 1 edition."
},
{
  id:"chicago-package-tax", cats:["business","politics"], lead:["business"], locs:["chicago"],
  tags:["local-gov","personal-finance"],
  headline:"Alderpeople moved to kill Mayor Johnson's 15-cent package tax, and to cut 2,274 vacant jobs",
  dek:"The council has until the end of the year to pass a balanced budget, and a council majority still opposes the head tax.",
  body:"Eleven alderpeople introduced a measure Wednesday to strip the per-package tax from Johnson's $17.6 billion 2027 budget, and a larger group introduced one to eliminate more than 2,200 vacant positions, including police and fire jobs, which they say would save at least $200 million without new taxes or fees. Both need a committee and the full council. The administration says the tax, modeled on the city's 15-cent bag tax and expected to raise $9 million in 2027, targets online-shopping waste, with exemptions for medications, medical supplies and takeout containers. Ald. Scott Waguespack said it hits busy working families and local merchants who ship; the mayor's press secretary called it \"an incredibly modest, unobtrusive fee\" that would steer shoppers to brick-and-mortar stores. A majority of the council still opposes Johnson's corporate head tax and a higher lease tax, which together account for more than $300 million of next year's projected revenue. Ald. Brendan Reilly called the moves an opening salvo: \"There are 28 more days left in this month.\" Johnson said late last month that there is no example anywhere \"where you can cut your way towards a prosperous existence.\" The vacancy plan includes no layoffs, but Block Club reports it is likely a nonstarter with the mayor.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/02/mayors-package-tax-a-non-starter-group-of-alders-say/", note:"Dec. 2: the two council measures, the administration's response and the wider budget fight."}
  ],
  verdict:"One outlet, with both the alderpeople's and the mayor's office's positions. The $200 million savings is the opponents' own estimate, and the administration did not respond to questions about the vacancy plan."
},
{
  id:"broadview-six-hearing", cats:["us","politics"], lead:[], locs:["chicago"],
  tags:["courts","immigration","local-gov"],
  headline:"Chicago's top federal prosecutor testified that charging the \"Broadview Six\" was his office's call",
  dek:"A judge is examining possible misconduct in the failed case against protesters at the Broadview ICE facility.",
  body:"U.S. Attorney Andrew Boutros told District Judge April Perry on Wednesday that \"there was no direction from anyone outside of the Chicago U.S. Attorney's Office\" on whom to charge in the case against six protesters accused of conspiring to impede an officer at the Broadview holding facility during last year's immigration crackdown. He said he made his superiors aware of the case, as is standard, and discussed it verbally once or twice; his office may have made \"good faith honest errors,\" but did not try to deceive the court. The defendants included local officials and a Democratic congressional candidate. A grand jury twice declined to indict them and changed its mind only after a rare address from Boutros himself, and the charges were later dropped. The judge, who has called the office \"cagey\" about what it discussed with Justice Department leaders, is looking at whether it broke rules and whether involvement by senior officials, including the FBI director and the attorney general, amounted to selective or vindictive prosecution; she says the prosecutor Sheri Mecklenburg acted improperly before the grand jury. Both Mecklenburg, who resigned in September, and the former head of the Chicago FBI office, Douglas DePodesta, who is suing Boutros, say he made them scapegoats, and DePodesta says he knows of several meetings Boutros held with Justice Department leaders on the case. Perry did not plan to rule immediately.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/02/a-failed-case-against-ice-protesters-puts-trumps-top-chicago-prosecutor-under-scrutiny/", note:"Dec. 2: Boutros's testimony and the background of the case and the judge's inquiry."}
  ],
  verdict:"One outlet. Boutros's account and DePodesta's are in tension on how involved Washington was, and the judge has not ruled; the story presents both without settling it."
},
{
  id:"pilsen-little-village-trail", cats:["us","climate"], lead:[], locs:["chicago"],
  tags:["transit","local-gov","nature"],
  headline:"The city floated a trail on an abandoned railroad from Pilsen into Little Village",
  dek:"It could run from 16th and Sangamon to 32nd and Central Park, but the city hasn't bought the Little Village stretch.",
  body:"At a community meeting on Nov. 17, the Chicago Department of Transportation presented early plans to turn the abandoned Burlington Northern Santa Fe line into walking and biking trails with green space, plazas, art, seating and murals. The full route is far from certain: the city has not bought the Little Village stretch, talks with the railroad are ongoing with no price set, and it would need federal funding for a project built in three phases. The Pilsen section, from 16th and Sangamon to Cermak and Laflin, which the city does own and which has been discussed for years as El Paseo Trail, is moving ahead. Neighbors asked for native plants, gathering spaces, safer crossings at Morgan, Cermak and Canalport, and ways to limit health effects from nearby industry, and the city wants to connect the trail to a planned affordable housing development at 18th and Peoria. Residents also raised concerns that the trail could reduce affordable housing and speed gentrification; officials from the planning and housing departments attended to hear them. \"We want to make sure we're doing it right,\" said CDOT's project manager, Jamie Osborne.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/02/could-a-railroad-trail-connect-pilsen-and-little-village-city-shares-ambitious-proposal/", note:"Dec. 2: the plans presented at the Nov. 17 meeting and CDOT's statement on the land."}
  ],
  verdict:"One outlet, and the plan is a proposal: the land, the cost and the federal money are all still unsettled, by the city's own account."
},
{
  id:"ammons-trial-dec7", cats:["politics"], lead:[], locs:["champaign"],
  tags:["state-politics","courts","local-gov"],
  headline:"State Rep. Carol Ammons and County Clerk Aaron Ammons go on trial Dec. 7 on corruption charges",
  dek:"Both won their races in November. Both have pleaded not guilty.",
  body:"A federal grand jury indicted the Democratic state representative and her husband in July. Carol Ammons is charged with wire fraud, making a false statement and conspiracy to obstruct justice; Aaron Ammons with conspiracy to obstruct justice and obstruction of justice. The indictment alleges she used campaign contributions for personal use and falsified disclosure forms, helped organizations obtain state grants that benefited her and her daughter, and told an FBI agent she knew nothing about a conflict of interest when people had discussed it with her. It alleges he advised potential witnesses to talk in code words and told one to \"muddy the waters\" of the FBI investigation. The trial, first set for Sept. 22 and then Nov. 17, was moved because Nov. 17 was the last day to count ballots. Carol Ammons has asked U.S. District Judge Colleen Lawless to dismiss the charges as vague and a violation of federalism and due process, and Aaron Ammons has asked to delay the trial to late April or early May, citing his duties as clerk and his attorney's availability; the judge has ruled on neither. Separately, an Illinois House special investigating committee plans to hear from four witnesses about her actions, on a date not yet set.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/champaign-county/2026/12/02/carol-aaron-ammons-corruption-charges/", note:"Dec. 2: the charges, the indictment's allegations and the pending motions."}
  ],
  verdict:"One outlet, the student paper, working from the indictment. Everything described is an allegation; both have pleaded not guilty, and pending motions could still delay or end the trial."
},
{
  id:"lunney-extension", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Illinois kept offensive coordinator Barry Lunney Jr. through 2029",
  dek:"He has drawn head-coaching interest. Bowl assignments come Sunday.",
  body:"The program announced a three-year extension Tuesday for Lunney, who arrived in 2022 and also coaches quarterbacks. Among the 14 Big Ten teams in the conference all four seasons, Illinois has ranked fifth in points and passing yards and fourth in passing touchdowns since then, and he has produced eight NFL draft picks on offense, during the program's winningest five-year stretch since 1905: 38 wins and four bowl appearances. Bret Bielema called him \"a head coach figure on the offensive side of the ball.\" The extension gives stability heading into an offseason in which Bielema says he will have more money to work with than ever. \"My family and I are thrilled to be staying home in Champaign-Urbana,\" Lunney said. Signing day is Wednesday, and Illinois learns its bowl on Sunday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/12/01/barry-lunney-jr-illini-agree-contract-extension/", note:"Dec. 1: the extension and the offense's record under Lunney."}
  ],
  verdict:"One outlet, the student paper, relying on the program's announcement and statistics. No contract terms beyond the length were reported."
},
{
  id:"illini-women-6-0", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini"],
  headline:"No. 20 Illinois women beat Saint Joseph's to start 6-0, with 24 from Berry Wallace",
  dek:"It was the Illini's toughest test yet. Big Ten play starts Saturday at Wisconsin.",
  body:"Illinois beat Saint Joseph's, the preseason favorite in the Atlantic 10, 73-59, its third 6-0 start under coach Shauna Green. It was the first game this season in which the Illini trailed more than once. Junior forward Berry Wallace, on the Wooden and Naismith preseason watch lists, scored 24 on 9-of-17 shooting with eight rebounds; down two with under three minutes left in the half, she drew free throws and hit a three to start a 14-0 run that carried into the third quarter. Sophomore Cearah Parchment had 14 points and four blocks, and sophomore guard Destiny Jackson, back from a two-game absence, had 10 points and four steals in 15 minutes. \"This (is) the best team we've played so far,\" Green said. Illinois opens Big Ten play Dec. 5 at Wisconsin.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/basketball-womens-sports/2026/12/01/illinois-win-over-saint-josephs/", note:"Dec. 1: the game story, with postgame radio quotes."}
  ],
  verdict:"One outlet, the student paper. A box-score story; nothing contested."
}
],
/* The day's quiz, shown at the end of For You. Each question is answered by the
   linked story's summary; answer is the index of the right choice. */
quiz: [
{
  story:"epstein-bill-to-trump",
  question:"How did the Senate pass the second Epstein files bill?",
  choices:["52-48, along party lines", "By voice vote, without a single objection", "67-33, a veto-proof margin", "It hasn't: a filibuster stalled it"],
  answer:1,
  why:"It passed by voice vote a day after the House approved it 419-4. It now goes to Trump, and the White House won't say whether he will sign."
},
{
  story:"scotus-ar15-bans",
  question:"Which Illinois gun law is part of the Supreme Court case heard Wednesday?",
  choices:["Illinois's concealed-carry permit rules", "Chicago's handgun registry", "Cook County's ban on AR-15-style rifles", "Champaign's ban on ghost guns"],
  answer:2,
  why:"The court heard challenges to Connecticut's ban and to a Cook County ordinance from the early 1990s. A ruling is expected by the end of June."
},
{
  story:"us-population-decline",
  question:"What does the Brookings study see as the main reason the U.S. population is likely to shrink this year?",
  choices:["Far fewer immigrants coming and staying", "A spike in deaths from a bad flu season", "Americans moving abroad in record numbers", "A change in how the census counts people"],
  answer:0,
  why:"The immigration crackdown is the main cause: deportations, lost legal status and, above all, far fewer people arriving through parole and refugee programs. Record-low birthrates add to it."
},
{
  story:"michael-caine-dies",
  question:"Michael Caine died at 93. Which role did some younger fans know him best for?",
  choices:["Q in the James Bond films", "Dumbledore in the Harry Potter films", "Gandalf in The Lord of the Rings", "Alfred the butler in Christopher Nolan's Batman films"],
  answer:3,
  why:"He played Alfred in Nolan's Batman films. He won two Oscars, for \"Hannah and Her Sisters\" and \"The Cider House Rules,\" and was knighted in 2000."
},
{
  story:"ammons-trial-dec7",
  question:"When does the corruption trial of State Rep. Carol Ammons and County Clerk Aaron Ammons begin?",
  choices:["It already began on Nov. 17", "Dec. 7", "Late April, as Aaron Ammons asked", "It was dismissed"],
  answer:1,
  why:"The trial was first set for Sept. 22, then Nov. 17, and moved because Nov. 17 was the last day to count ballots. The judge hasn't ruled on the motions to dismiss or delay."
}
]
};

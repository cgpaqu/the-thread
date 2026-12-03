/* The Thread, edition of Monday, Nov 9, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-09",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Six days after a blowout midterm, Congress came back to Washington and could vote this week on impeaching Defense Secretary Pete Hegseth, while Nvidia's board opened an investigation into its chief executive's relationship with a woman the New York Times describes as a Chinese spy. On campus, the university shelved a minority-business program after a civil rights complaint, and Illinois beat Nebraska on Dads Weekend to clinch a bowl spot.",
stories: [
{
  id:"hegseth-impeachment", cats:["top","politics","us"], lead:["top","politics"], nat:true,
  tags:["us-politics","congress","military"],
  headline:"The House could vote this week on impeaching Defense Secretary Pete Hegseth",
  dek:"Rep. Thomas Massie, a Republican who lost his primary, refiled eight articles. House rules put a vote within two legislative days.",
  body:"The articles accuse Hegseth of high crimes and misdemeanors over military action taken without congressional authorization: three counts concern the war with Iran, one Yemen, and one the capture of Venezuelan President Nicolas Maduro. Others cover strikes on alleged drug boats in the Caribbean and Eastern Pacific, disregard for laws limiting civilian casualties, and an effort to punish Sen. Mark Kelly for a video urging troops to refuse illegal orders. Massie tried this before the midterms, but Speaker Mike Johnson called an early recess and the measure expired. Incoming Speaker Hakeem Jeffries is a firm yes; GOP leadership sources told PBS the votes are likely there, which would take at least three Republicans. Conviction needs 67 senators and is not expected. Hegseth calls it a sham, and Trump says he stands by him.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034483", note:"Nov. 9: the eight articles, the timing, and reaction from Massie, Hegseth and Trump."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/hegseth-faces-impeachment-push-as-congress-returns-to-washington", note:"Nov. 9: vote math, the two-legislative-day rule, and that only two Cabinet secretaries have ever been impeached."}
  ],
  verdict:"Both outlets describe the same charges and timing. They differ on how certain the vote count is: NPR says the House could have the votes, PBS reports GOP leadership sources believe they are there. Treat the count as an estimate until a vote happens."
},
{
  id:"nvidia-huang", cats:["top","business","tech"], lead:["tech"], nat:true,
  tags:["tech","ai","markets","investing"],
  headline:"Nvidia's board is investigating its chief executive's relationship with an alleged Chinese agent",
  dek:"Jensen Huang told employees he was unfaithful to his wife. The board says it has no reason to believe secrets were compromised.",
  body:"The New York Times reported that Huang had a close relationship with Alice Huang, a Singapore-based executive at Megaspeed, one of Nvidia's largest customers. According to the Financial Times and other outlets, U.S. intelligence reports say she was recruited by China's Ministry of State Security to collect information on the company. The two are not related. Her firm reportedly bought close to $5 billion in Nvidia chip technology, and the reporting suggests she may have helped route advanced AI chips around U.S. export limits. Huang emailed staff on Sunday acknowledging the relationship and apologizing, and said he will cooperate. Three Republican committee chairmen have asked him to brief Congress privately. China's foreign ministry calls the allegations groundless. Trump defended Huang, saying the FBI is involved and that Huang told him he did not know.",
  fc:"ok", fcLabel:"Two outlets",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034036", note:"Nov. 9: the board's statement, Huang's email, the congressional request and Beijing's denial."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/nvidias-jensen-huang-faces-scrutiny-over-alleged-affair-with-chinese-spy", note:"Nov. 9: Megaspeed's role, the Financial Times reporting and Trump's response."}
  ],
  verdict:"The admission of the relationship and the board's investigation are confirmed by both outlets. The espionage claim is not: it rests on New York Times and Financial Times reporting citing unnamed intelligence, and China denies it. Nothing here establishes that chips or secrets actually moved."
},
{
  id:"congress-returns", cats:["politics","us"], lead:["us"], nat:true,
  tags:["congress","us-politics","elections"],
  headline:"A lame-duck Congress returns with a funding deadline and little time",
  dek:"Republicans hold both chambers until Jan. 3. Government funding runs out Dec. 11.",
  body:"Lawmakers are expected to pass another short-term continuing resolution rather than the twelve appropriations bills, and the National Defense Authorization Act is stalled over opposition to the war with Iran, which most Americans tell pollsters they oppose. Senate Republicans may use the weeks left to confirm judges and appointees. A college-athlete compensation bill and a bipartisan energy permitting overhaul are likely to wait for the new Congress. Democrats gained 42 House seats and are poised to flip about four more, for roughly 258 seats, and won the national House vote by about 12 points, the widest margin since the Watergate era. Seven or more Senate seats changed hands, with Mississippi and Alaska still uncalled.",
  fc:"warn", fcLabel:"Two outlets, different parts",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6030633", note:"Nov. 9: the Dec. 11 funding deadline, the stalled defense bill and what gets deferred."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/hegseth-faces-impeachment-push-as-congress-returns-to-washington", note:"Nov. 9: seat counts, the popular-vote margin and the uncalled races."}
  ],
  verdict:"Two outlets, but each covers a different part: NPR the funding deadline and the stalled bills, PBS the seat counts and the popular vote. No single fact here is confirmed by both. Seat totals are still moving while races are called, so the numbers are as of Nov. 9 and will change."
},
{
  id:"miller-chief-of-staff", cats:["politics","us"], nat:true,
  tags:["us-politics","immigration"],
  headline:"Stephen Miller started as White House chief of staff, replacing Susie Wiles",
  dek:"The architect of the immigration crackdown takes over days after the midterm defeat.",
  body:"Trump announced the change after the election, saying Wiles is stepping down. She was the first woman in the job and his longest-serving chief of staff. Miller, previously deputy chief of staff, shaped the first-term travel ban and the zero-tolerance policy that separated families, and his portfolio has grown to include national security. PBS reports the pick signals a doubling down on immigration enforcement, which turned from a political strength into a liability after two years of mass detentions and armed agents in American cities. Hakeem Jeffries called Miller a reckless extremist, and Rep. Robert Garcia, the incoming House Oversight chair, says his committee intends to keep investigating him.",
  fc:"warn", fcLabel:"One outlet for the details",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/what-trump-picking-stephen-miller-for-chief-of-staff-signals-about-his-agenda", note:"Nov. 6: the announcement, Miller's record and reaction."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/hegseth-faces-impeachment-push-as-congress-returns-to-washington", note:"Nov. 9: notes that Monday was Miller's first day in the job."}
  ],
  verdict:"Both links are PBS, so this is one newsroom. The second, PBS's Hegseth story, mentions Miller's first day as chief of staff in passing, which supports the appointment but not the analysis of what it means."
},
{
  id:"grocery-prices", cats:["business","us"], lead:["business"], nat:true,
  tags:["economy","personal-finance","food"],
  headline:"Democrats won on affordability. Lowering your grocery bill is harder than winning on it",
  dek:"Tariffs, the war and farm labor shortages are all pushing food prices up, and Trump can veto.",
  body:"Senate Democrats will not have a filibuster-proof majority, so the party's federal options are limited: rolling back tariffs, defending SNAP and WIC, banning dynamic pricing in grocery stores, and blocking food-industry mergers. Tariffs raised the cost of imported food, packaging and machine parts; the war with Iran raised transport costs and cut off much of the global fertilizer trade when the Strait of Hormuz closed; and the immigration crackdown left farms short of workers. More may happen in the states, where at least 28 governors will be Democrats next year and ten legislative chambers flipped. Proposals there include suspending local grocery sales taxes in Georgia and outlawing surveillance pricing in Texas. A September poll found nearly half of respondents want lower grocery bills within six months.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6030830", note:"Nov. 9: federal and state proposals, the causes of high food prices and the Kitchen Table Project poll."}
  ],
  verdict:"One outlet, and the poll it cites comes from a public policy group, the Kitchen Table Project, with Global Strategy Group. The price causes are widely reported elsewhere; the political predictions are not facts yet."
},
{
  id:"scotus-border-wall", cats:["us","top"], lead:["us"], nat:true,
  tags:["courts","immigration","nature"],
  headline:"The Supreme Court let border wall construction resume in west Texas",
  dek:"An unsigned five-page order says the El Paso judge who blocked it lacked the authority. Justice Jackson dissented alone.",
  body:"The plans cover hundreds of miles of barriers, patrol roads and surveillance systems, including land in and around Big Bend National Park, and the injunction had halted work on 30-foot steel barriers. The court wrote that the injunction impedes the government's compelling interests in border security, and noted that federal law lets the homeland security secretary waive environmental and conservation protections. The Center for Biological Diversity sued along with a nonprofit that preserves a historic church and a landowner facing the loss of property. The Big Bend sector runs nearly 500 miles, more than a quarter of the southern border, and records the fewest border encounters in Texas. The plan has drawn opposition from both parties over wildlife, tourism and cultural sites.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6019424", note:"Nov. 9: the order, Jackson's dissent, the lawsuit and CBP encounter data for the sector."}
  ],
  verdict:"One outlet. The order itself is public and can be read on supremecourt.gov, which is worth doing since this is a procedural ruling, not a decision on whether the plan is lawful."
},
{
  id:"ca-billionaire-tax", cats:["us","politics"], locs:["ca"],
  tags:["elections","economy","state-politics"],
  headline:"California voters rejected a one-time 5% tax on billionaire wealth",
  dek:"Prop 40 split the party: Sanders and the state Democratic Party for it, Newsom against.",
  body:"The measure was led by the SEIU-UHW healthcare workers union, which estimated it would raise about $100 billion for healthcare and argued that wealthy Californians should fill gaps left by federal cuts. Opponents said it would drive wealthy residents out of the state. Google co-founder Sergey Brin led the spending against it, and at least five times more was spent opposing the measure than supporting it; Brin also backed two other measures designed to stop it taking effect even if it passed. Gov. Gavin Newsom said a national tax on the wealthy would be better, and a leading teachers union opposed it because little of the money would reach schools. The Associated Press called the race.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-151625", note:"Nov. 9: the AP race call, the spending gap and the split among Democrats."}
  ],
  verdict:"One outlet reporting an AP race call. The $100 billion figure is the campaign's own estimate, not an independent one."
},
{
  id:"iran-fridge-hack", cats:["world","tech"], lead:["world"], region:"europe",
  tags:["cybersecurity","mideast","europe"],
  headline:"France says Iranian hackers spoiled food at 700 shops by taking over refrigeration",
  dek:"ANSSI blames an IRGC-linked unit. The Paris prosecutor is seeking international arrest warrants.",
  body:"France's national cybersecurity agency says attackers seized refrigeration controllers at about 700 retail sites in October, from supermarkets to butcher shops, and raised temperatures overnight, spoiling millions of euros of food. Several small hydroelectric plants were hit with what the agency calls moderate effects. Foreign Minister Jean-Noel Barrot called the campaign unprecedented in scale and aggression. Similar attacks have hit refrigeration systems this year in Sweden, Ireland, Israel and at U.S. military base commissaries, and staff at a major French blood bank had to act fast to save blood samples when its refrigeration system was hit. Researchers say this kind of equipment is often old, hard to patch and sometimes exposed to the internet through vendor contracts. The Pentagon has not attributed the commissary failures to anyone. Update, Nov. 10: Iran's Foreign Ministry rejected what it called baseless and malicious allegations.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/g-s1-152724", note:"Nov. 9: ANSSI's findings, the prosecutor's investigation, the pattern of attacks and analysts on why this equipment is vulnerable."}
  ],
  verdict:"One outlet, but it rests on a named government agency's public attribution. Attribution in cyberattacks is often disputed later, and Iran denied it on Nov. 10, the day after this edition (NPR updated its story)."
},
{
  id:"cop31", cats:["climate","world"], lead:["climate"],
  tags:["climate","energy","diplomacy"],
  headline:"U.N. climate talks opened in Turkey with the energy shock in the foreground",
  dek:"COP31 runs two weeks in Antalya. The United States is not sending a delegation.",
  body:"The ninth month of the war with Iran, and the closure of the Strait of Hormuz, have pushed oil and gas prices up worldwide. Analysts at the think tank Ember argue this shock differs from earlier ones because cheap alternatives now exist, and the conference will push a goal of raising global electrification from about 23% today to about 35% by 2035, leaning on solar, wind, batteries and electric vehicles, which China dominates as a producer. Many countries say the process still avoids the main driver of warming: Saudi Arabia and Russia have blocked fossil fuel language in final texts, and more than 25 countries are drafting a binding phase-out treaty. The State Department says it will skip the talks, as it did last year, though Sen. Sheldon Whitehouse and other Democrats plan to attend.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6026787", note:"Nov. 9: the agenda, the electrification target, the U.S. absence and quotes from negotiators and analysts."}
  ],
  verdict:"One outlet, written as a preview before the talks began. Targets discussed at a conference are not commitments."
},
{
  id:"medicaid-work-rules", cats:["health","us"], lead:["health"], nat:true,
  tags:["health","public-health","personal-finance"],
  headline:"A Nebraska man with kidney cancer was told he had lost Medicaid. His tumor grew while he sorted it out",
  dek:"The state says he had no gap in coverage. Work requirements reach more than 40 states next year.",
  body:"Eli McCreary, 64 at the time and living in Omaha, was diagnosed in June. A hospital told him his coverage had ended and that appointments would be canceled unless he paid; a call center representative told him he had to work to stay on. Nebraska's health department says he had no lapse and that he aged into Medicare at 65 before the requirements could have applied to him. He rescheduled, his cancer had grown, and he had his right kidney removed in early November. Nebraska started requirements on May 1, about eight months ahead of most states; roughly 70,000 adults must show 80 hours a month of work or qualifying activity. The state says 93% of existing enrollees kept coverage. Call volume rose 66% from May to August and average waits nearly doubled from May to July, from about 13 minutes to 26, before easing in August. The Congressional Budget Office estimates 5.3 million more people uninsured by 2034.",
  fc:"warn", fcLabel:"Single outlet, disputed account",
  sources:[
    {name:"KFF Health News, via NPR", url:"https://text.npr.org/nx-s1-6032732", note:"Nov. 9: McCreary's account, the state's response, Nebraska's rollout figures and the CBO estimate."}
  ],
  verdict:"One newsroom, and the central account is contested: McCreary says he was told he lost coverage over work requirements, the state says he never lost it. The program figures come from the state, and the 5.3 million estimate from the CBO, which is nonpartisan."
},
{
  id:"booker-prize", cats:["culture"], lead:["culture"],
  tags:["books"],
  headline:"M. John Harrison won the Booker Prize for a satirical apocalypse called The End of Everything",
  dek:"At 81 he is the oldest winner, and the first the foundation describes as coming from science fiction.",
  body:"His thirteenth novel follows Philip, who hunts for artifacts on the Kent coast with his aunt Marnie while shape-shifting iGhetti invade. Chair of judges Mary Beard said the book turns readers upside down and leaves a surprising twinge of optimism. Harrison said he drew on current events and asked what happens when our explanations of the world become an ongoing disaster. His 2006 novel Nova Swing won the Arthur C. Clarke and Philip K. Dick awards. The prize is 50,000 pounds, about $67,000. Marlon James and Elizabeth Strout were also shortlisted. David Szalay won last year for Flesh.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6028700", note:"Nov. 9: the win, the judges' comments, the shortlist and the prize money."}
  ],
  verdict:"One outlet reporting a publicly announced prize. The winner is announced on thebookerprizes.com if you want it first-hand."
},
{
  id:"russell-brand", cats:["world","culture"], region:"europe",
  tags:["courts","tv"],
  headline:"Russell Brand was sentenced to 10 and a half years for rape and sexual assault",
  dek:"A London jury convicted him on four of seven counts involving four women between 2004 and 2009.",
  body:"The rape conviction concerns a woman he met at one of his shows and assaulted at his home in 2009. The three sexual assault convictions involve three other women, at a bar, a radio station and a television studio. Judge Bennathan called the comedian, now 51, a sexual predator and praised the women's determination and bravery. Six women testified over about four weeks, and four gave victim impact statements, one from behind a curtain. None has been named publicly. Prosecutors cited aggravating factors in the rape case, including that Brand removed a condom. The defence argued he is a fundamentally different person now. Brand denies all the charges and says he never had non-consensual sex.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034335", note:"Nov. 9: the sentence, the counts, the judge's remarks and the complainants' statements."}
  ],
  verdict:"One outlet covering a public court proceeding, which is the kind of single source that is usually reliable on what was said in the room."
},
{
  id:"pritzker-ai", cats:["tech","politics"], locs:["il","chicago"],
  tags:["ai","state-politics","datacenters"],
  headline:"Pritzker wants the new Congress to regulate AI, privacy and data centers",
  dek:"It is part of a 200-point national agenda the governor released for the incoming Democratic Congress.",
  body:"The proposal has three parts: durable federal privacy law, federal requirements that AI systems be risk-assessed, tested and monitored, and rules making data centers energy- and water-efficient. Pritzker says federal law should build on state laws rather than override them. Illinois passed frontier AI regulation in July, the third state after New York and California, aimed at models earning more than $500 million a year and defining catastrophic risk as a foreseeable risk of death or serious injury to more than 50 people, or more than $1 million in property damage, from one incident. Illinois also requires an annual third-party audit of frontier models. Industry groups warn that 50 different state laws would raise compliance costs; a DePaul researcher counters that the Illinois law targets big developers and misses downstream harms like surveillance and discrimination. Whether Trump would sign any of it is unclear.",
  fc:"warn", fcLabel:"One newsroom, republished",
  sources:[
    {name:"Capitol News Illinois", url:"https://capitolnewsillinois.com/news/with-new-democratic-congress-incoming-pritzker-calls-for-federal-ai-regulations/", note:"Nov. 9: the three proposals, Illinois' existing law and interviews with legislators, industry and researchers."},
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/09/with-new-democratic-congress-incoming-pritzker-calls-for-federal-ai-regulations/", note:"Nov. 9: the same story, carried under the same headline."}
  ],
  verdict:"Two outlets ran this, but it is one piece of reporting: Block Club carries Capitol News Illinois stories, so the second link is not independent confirmation. Counting it as two would overstate how well checked this is."
},
{
  id:"chicago-gunshot-detection", cats:["us","politics"], locs:["chicago"],
  tags:["public-safety","local-gov","elections"],
  headline:"Chicago voters want gunshot detection back, and the mayor says he never opposed it",
  dek:"More than 72% backed a non-binding referendum. Nine companies have bid; no contract has been awarded.",
  body:"Mayor Brandon Johnson ended the city's ShotSpotter contract in 2024, pointing to findings from the Cook County State's Attorney's Office and the city's inspector general that it did not make communities safer or help prosecutors bring cases. After the Nov. 3 vote he said his position has always been in favor of gunshot detection, and that any replacement has to protect privacy and prove it works before the city signs a long-term deal. The city is preparing a six-month pilot of violence-interruption and public safety technology in six police districts, without naming the companies involved, and has been running a separate gunshot detection pilot using ZeroEyes for about a year. The referendum does not require the city to do anything.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/09/mayor-says-hes-always-favored-gunshot-detection-technology-as-voters-back-its-return/", note:"Nov. 9: the referendum result, Johnson's remarks and the status of the pilots."}
  ],
  verdict:"One outlet. The referendum result is a public record at the Chicago Board of Elections; the mayor's account of his own past position is his own characterization."
},
{
  id:"ui-microboom", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","smallbiz"],
  headline:"UI paused a minority-business program after a civil rights complaint",
  dek:"Project MicroBoom promoted 16 spots for minority-, Black- and women-owned businesses before the university had signed off.",
  body:"The four-week Champaign County program was promoted in September through the Campus-Community Compact and a consulting agency, Just Our Tech, and tied to the College of Media, but the university had not formally approved it. On Sept. 18 Mark Perry, a former University of Michigan-Flint professor who has filed more than 100 civil rights complaints against universities, filed Title VI and Title IX complaints with the Department of Education's Denver office and sent a courtesy copy to university counsel. Campus legal counsel replied that the university would not proceed unless the eligibility rules complied with federal nondiscrimination law; Perry says the website came down within hours. A university spokesperson said the information had been published before any agreement was signed. The first cohort had been set for Oct. 6. Whether the program continues on its own is unclear.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/2026/11/09/business-program-complaints/", note:"Nov. 9: the complaint, the university's reply and the program's timeline."}
  ],
  verdict:"One outlet. The program's organizers did not respond to the paper, and a College of Media administrator declined to comment, so one side of this is missing."
},
{
  id:"ui-flock", cats:["education","tech"], locs:["champaign"],
  tags:["college","cybersecurity","public-safety"],
  headline:"The UI Senate wants the university's license plate reader contracts reviewed",
  dek:"A non-binding resolution asks for a review, not removal. The university runs 20 Flock cameras.",
  body:"The resolution, passed Oct. 19, asks the administration to review its contracts with Flock Safety, report back to the Senate, consult Senate committees before signing future surveillance agreements, and strengthen rules on collecting data and sharing student data with third parties. A crowd-sourced map counts more than 100 Flock cameras across Champaign-Urbana. Student senator Patrick Holt, who sponsored it, said some sponsors wanted the contracts canceled but changed course, in part because other institutions have had trouble ending Flock contracts early. University officials told WBEZ in September that the cameras had helped in cases involving sexual assault, robbery, missing people, battery and stolen vehicles. A UNC researcher who studies Flock on campuses called the resolution's language tepid and suggested halting use, requiring warrants and publishing audit logs.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/administration/2026/11/05/ui-senate-flock-review/", note:"Nov. 5, updated Nov. 8: the resolution's text, camera counts and interviews with its sponsor and critics."}
  ],
  verdict:"One outlet, which reports that the university's communications office did not respond to it. The police-use claims come from the university's earlier statements to WBEZ, not from records."
},
{
  id:"illinois-leads", cats:["education"], locs:["champaign"],
  tags:["college","education"],
  headline:"Chancellor Isbell calls the new Illinois Leads plan a living document",
  dek:"Two of the 16 people on the steering committee were students.",
  body:"The strategic plan, introduced at the start of the academic year, names four challenges the university means to work on: technological transformation that puts people first, health and wellbeing, a sustainable future, and public trust, democracy and civic life. Five goals sit under them, including preparing future leaders, shaping the future with research and developing economies. Isbell called the plan a living document and a beginning rather than an end, not just a set of static goals, and that state support for public higher education is what lets Illinois take big swings. The university has 61,060 students and a $748.7 million state operating budget for FY27. The plan arrives amid federal pressure on higher education and student complaints about overenrollment that some say administrators have not addressed.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/administration/2026/11/09/illinois-leads-development/", note:"Nov. 9: an interview with Isbell, the plan's challenges and goals, and enrollment and budget figures."}
  ],
  verdict:"One outlet, built on an interview with the chancellor. The plan itself is published by the university if you want the primary document."
},
{
  id:"illini-football", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Illinois beat Nebraska 24-13 on Dads Weekend, with a fake field goal called Charlie Brown",
  body:"In the third quarter punter Lars Rau took the snap, pulled the ball away from kicker Ethan Moczulski and ran 29 yards to the 3-yard line behind a block from tight end Davin Stoffel. Illinois scored three plays later and led the rest of the way. Head coach Bret Bielema said he took the play from a Peanuts clip and had run it at Wisconsin in 2009. Rau also pinned Nebraska at its 2-yard line with a 49-yard punt; he has landed 10 of 27 punts inside the 20 this season. Receiver Collin Dixon broke the school's single-season record for receiving touchdowns in the same game. Illinois is 6-3, 4-2 in the Big Ten, and bowl eligible for a third straight season.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/11/08/illinois-borrows-from-charlie-brown/", note:"Nov. 8 game story from the Friday night win."}
  ],
  verdict:"One outlet. Scores and records are easy to check against the Big Ten's own box scores."
},
{
  id:"robot-day", cats:["tech","education"], locs:["champaign"],
  tags:["college","science","tech"],
  headline:"Combat robots and a lunar rover filled the ECE Building for Robot Day",
  body:"iRobotics held its annual open house Saturday from noon to 5 p.m., with projects from 11 student groups and the Design.Print.Destroy combat robot tournament. About two hours in, a one-pound robot named Gooseling was knocked onto the arena roof for the day's first ceiling-shot. The tournament was won by a junior from the University of Chicago, whose combat robotics team grew after iRobotics donated its old one-pound cage. Illinois Robotics In Space showed the lunar rover it builds for NASA's Lunabotics Challenge, letting children shovel candy instead of lunar soil, and the Illini Solar Car team demonstrated how panel output changes with light. The event started in 2018 with the Orpheum Children's Science Museum to interest children in science.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/around-campus/2026/11/09/irobotics-champions-2026/", note:"Nov. 9: the tournament, the exhibits and interviews with student organizers and visitors."}
  ],
  verdict:"One outlet covering a campus event, with nothing contested in it."
}
]
};

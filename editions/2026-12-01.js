/* The Thread, edition of Tuesday, Dec 1, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-01",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Warren Buffett, who spent six decades turning a failing textile mill into Berkshire Hathaway, died Tuesday at 96. On a crowded day in Congress, Jensen Huang testified for nearly 12 hours behind closed doors, Senate Democrats kept Chuck Schumer as their leader, and the House sent a sweeping permitting overhaul to President Trump.",
stories: [
{
  id:"buffett-dies", cats:["top","business"], lead:["top","business"], nat:true,
  tags:["investing","markets","economy"],
  headline:"Warren Buffett, the \"Oracle of Omaha,\" has died at 96",
  dek:"He never invented anything. He bought good businesses at the right price, for 60 years, and gave much of the money away.",
  body:"Berkshire Hathaway announced Tuesday that Buffett had died. He took over the company in 1965, when it was a struggling textile business, and turned it into one of the world's largest companies, owning everything from insurance and railroads to Dairy Queen and Duracell and holding big stakes in Coca-Cola, Apple and American Express. He stepped down as chief executive at the end of 2025, at 95, and as chair earlier this year. His method was famously plain: buy a piece of a business with a good future and honest, able management, at the right price, and ignore market fads; he called derivatives \"financial weapons of mass destruction\" and never believed in bitcoin. His biographer Alice Schroeder told NPR he made most of his money as a deal maker rather than a stock picker. He ran it all from a modest office in Omaha, ate hamburgers and lived for decades in the same house, though Schroeder said he also moved in very high social and political circles. In 2008 his $5 billion investment in Goldman Sachs is credited with helping shore up confidence in Wall Street. He angered some conservatives by pointing out that he paid a lower tax rate than his secretary, which gave its name to the Buffett rule, and in May 2025 he told shareholders that \"trade should not be a weapon\" as President Trump's tariffs rattled markets. He disliked dynastic wealth and started the Giving Pledge with Bill Gates and Melinda French Gates; the AP reports he had given away at least $66 billion in stock and left plans for his three children to give all his remaining Berkshire shares to charity.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-1001421", note:"Dec. 1, 6:20 p.m. ET: NPR's obituary, with Berkshire's announcement, his career and interviews with his biographer and others who knew him."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/warren-buffett-billionaire-philanthropist-and-longtime-head-of-berkshire-hathaway-dies-at-96", note:"Dec. 1, 6:24 p.m. ET, from Omaha: the AP obituary, with the $66 billion he gave away and his plans for the rest."}
  ],
  verdict:"Two independent outlets, NPR's own obituary and the AP's, and both rest the death on Berkshire Hathaway's announcement and give his age as 96. The giving figures are the AP's alone; the details of his career and the interviews are NPR's. Much of any obituary is judgement — \"the world's greatest investor,\" the credit for steadying Wall Street in 2008 — and is presented here as how he was regarded, not as a measured fact."
},
{
  id:"huang-testifies", cats:["top","tech","politics"], lead:["tech"], nat:true,
  tags:["ai","tech","congress"],
  headline:"After nearly 12 hours of questions, lawmakers say Huang raised more than he answered",
  dek:"The reinstated Nvidia chief said he never thought Alice Huang was a spy. The House Foreign Affairs chairman accused him of \"willful blindness\" about national security and his chips.",
  body:"Jensen Huang testified under oath on Tuesday to the leaders of the House Foreign Affairs Committee and the House Select Committee on the Chinese Communist Party, from morning until just before 9 p.m. Eastern; lawmakers say they will release a transcript. In prepared remarks he said he did not believe Alice Huang, the executive U.S. officials say had contact with a Chinese spy agency, was an intelligence asset, that he never received a defensive intelligence briefing about her, and that Nvidia complies with export law; he also said that to his knowledge Megaspeed, the Singapore company where she was an executive, \"did not divert chips to China,\" though the Justice and Commerce Departments say Nvidia itself put Megaspeed on a \"no sell\" list in June 2025, and the Justice Department is investigating it for possible smuggling. Republican Brian Mast, who chairs Foreign Affairs, said the phrase he heard most was \"I do not recall\" or \"I don't know.\" According to Rep. Gregory Meeks, the committee's top Democrat, Huang acknowledged that some American AI chips had been diverted to China, which he had previously denied, though not specifically Nvidia's; said he left his phone and devices in a room with Alice Huang but had no reason to think anything was taken; and said the White House had given him guidance on his testimony. NPR reports Huang also said he had been regularly deleting messaging-app correspondence, including with the president, and would now preserve it. Mast said Huang told them the White House solicited Nvidia's reported $25 million donation to Trump's ballroom, which Huang called an \"honor.\" President Trump called Huang's statement \"very truthful.\" The House Intelligence Committee was not part of Tuesday's session; its top Democrat, Jim Himes, said its Republican chairman had excluded it, and a member told PBS it expects to call Huang within a week or two. Nvidia's general counsel testifies Wednesday and Huang goes before the Senate Banking Committee in public Thursday. A Republican senator says Commerce Secretary Howard Lutnick has backed out of testifying next week; Sen. John Kennedy wants to subpoena him if he does not appear.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6059384", note:"Dec. 1, updated 11:07 p.m. ET: NPR's own reporting after the session ended, with Mast's and Meeks's accounts of the testimony, Huang's prepared remarks and Nvidia's statement."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/huang-tells-congress-he-didnt-believe-affair-partner-was-chinese-spy", note:"Dec. 1: Lisa Desjardins reporting from the Capitol while the session was still going, with Trump's comments, the Intelligence Committee's plans and Lutnick."}
  ],
  verdict:"Two independent outlets, each with its own reporter at the Capitol, and both have Huang's prepared statement that he did not think Alice Huang was a spy and never got a defensive briefing, and Republicans saying he often did not recall. Almost everything else about what was said inside comes from what lawmakers chose to tell reporters afterward — the transcript is not out — and the details from Meeks and Mast are NPR's alone, while the Intelligence Committee's plans and Lutnick's withdrawal are PBS's alone."
},
{
  id:"schumer-majority-leader", cats:["top","politics"], lead:["politics"], nat:true,
  tags:["congress","us-politics"],
  headline:"Senate Democrats kept Chuck Schumer, who will lead the new majority in January",
  dek:"He beat back Chris Van Hollen's challenge in a secret ballot, and the two pledged unity afterward.",
  body:"Schumer, 76, who has led Senate Democrats for nearly a decade, won Tuesday's closed-door vote against Maryland's Chris Van Hollen, 67, and will be majority leader when the 56-seat majority takes over. Van Hollen argued that the midterms showed voters want change, including in Congress's leadership, and had the backing of several progressive incoming senators, among them Troy Jackson, Peggy Flanagan and Abdul El-Sayed. Schumer had more public endorsements, and his allies' argument was simple: Democrats gained nine Senate seats under him, so why change course after a win? Afterward the two spoke to reporters together. Schumer said he was \"humbled and gratified\" and that Democrats are already united \"on a policy of economic populism\"; Van Hollen said the race \"was never about one person\" and that he was ready to work alongside Schumer \"from ending the war to lowering costs.\" Schumer has pledged to focus on affordability and government accountability, the issues central to the campaign. The contest mattered beyond the Senate: with no unifying national Democratic figure ahead of a big presidential primary, NPR's Barbara Sprunt said, the leadership race was also a proxy for what the party stands for.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6058069", note:"Dec. 1, updated 12:30 p.m. ET: NPR's own report on the vote, both candidates' cases and their statements afterward."}
  ],
  verdict:"One outlet, NPR's own reporting. The result is not in doubt, but the ballot was secret and no vote count is given, and nothing is reported about what, if anything, Schumer promised in return for support."
},
{
  id:"permitting-bill-passes", cats:["top","climate","politics"], lead:["climate"], nat:true,
  tags:["energy","climate","congress","datacenters"],
  headline:"Congress passed a sweeping permitting overhaul that splits environmentalists",
  dek:"It makes building easier, from transmission lines to gas plants, and critics say it guts bedrock environmental laws. Trump has signaled he will sign it.",
  body:"The House voted 249 to 176 on Tuesday to pass the Bipartisan American Affordability and Jobs Act, known as BAAJA, which cleared the Senate in November. It would streamline federal approval for every kind of energy and infrastructure project — data centers, gas-fired plants, wind and solar farms — and both sides agree on part of it, such as speeding up transmission lines and shifting more of their cost onto data centers. The Natural Resources Defense Council's Christy Goldfuss called that about a quarter of the bill and said the rest rewrites bedrock laws including the National Environmental Policy Act, the Clean Water Act and the Endangered Species Act; critics, including tribal, environmental and historic preservation groups and prominent climate scientists, also say it cuts tribal and public participation and was rushed. A \"project certainty\" provision would make approved projects hard for courts or later administrations to undo, which could shield clean energy and fossil fuel projects alike. Supporters, including some environmental groups and many big tech and energy companies, call it an imperfect but now-or-never fix. Hannah Safford of the Federation of American Scientists said the bill is agnostic about what gets built, and each side is betting its own projects will win. The American Petroleum Institute called it historic; Goldfuss warned it could lock in more fossil fuel development over the next two years. House Minority Leader Hakeem Jeffries said the overwhelming majority of House Democrats have real concerns with it. It is poised to become law weeks before Democrats take control of Congress.",
  fc:"warn", fcLabel:"One outlet for the vote",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060144", note:"Dec. 1, updated 6:48 p.m. ET: NPR's own report on the vote, the provisions, and supporters and critics including the NRDC, the Federation of American Scientists and API."},
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/whats-in-the-bill-aimed-at-overhauling-u-s-energy-development", note:"Dec. 1: William Brangham's segment the night it passed, an interview with one supporter, Jane Flegal, on why she backs it."}
  ],
  verdict:"The vote, the provisions and nearly all of both sides' arguments come from NPR's own report. The PBS segment confirms only that the House had just passed the bill and that it would have data centers pay for grid upgrades, and it is an interview with a supporter, so it does not stand as a second account of the criticism. Whether the bill favors clean energy or fossil fuels is genuinely unsettled; the people quoted are predicting."
},
{
  id:"faa-ground-stop-cause", cats:["us","politics"], lead:["us"], nat:true,
  tags:["travel","transit","congress"],
  headline:"The FAA chief says a router forced onto a faulty line caused November's ground stop",
  dek:"A contractor's technician in Arkansas pushed the change through despite a fault in the fiber. The agency now wants $50 billion.",
  body:"Testifying to a House aviation subcommittee on Tuesday, FAA Administrator Bryan Bedford gave his first detailed account of the Nov. 13 nationwide ground stop. A technician for the contractor L3Harris Technologies first tried and failed to install new communications equipment in El Dorado, Arkansas, on Oct. 21, as part of modernizing air traffic control. On Nov. 13 the technician came back and forced the change through, not realizing the primary fiber line had a fault, and that set off what Bedford called a \"firestorm\" of signals on a backup copper line that flooded the network and shut it down. L3Harris blamed an incompatibility between two kinds of routers, worsened by a recent copper-to-fiber upgrade. The AP reports the stop halted thousands of flights and was the longest nationwide one since Sept. 11, 2001. Bedford said the old telecommunications system \"breaks every day\" somewhere and asked lawmakers to stop the blame game and fix it, promising better surveillance of contractors. Much of the hearing was about money: the administration raised its request from $30 billion to $50 billion after the meltdown. Rep. Jesús García of Illinois asked why the figure rose by $20 billion in five days, and Bedford said that was \"above my pay grade.\" Rep. Rick Larsen, in line to chair the House transportation committee next year, said the agency was asking for \"a bigger bite than you can chew.\" Transportation Secretary Sean Duffy testifies to a Senate panel Wednesday.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060121", note:"Dec. 1, 7:05 p.m. ET: NPR's own report on Bedford's testimony, L3Harris's statement and lawmakers' questions about the $50 billion."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/watch-live-duffy-expected-to-testify-in-senate-hearing-on-preventing-the-next-ground-stop", note:"Dec. 1, 7:02 p.m. ET: an AP report on the same testimony, ahead of Duffy's Wednesday hearing."}
  ],
  verdict:"Two independent outlets — NPR's own reporting and an AP report — agree on the Oct. 21 failed attempt, the forced installation on Nov. 13, the flawed fiber line, L3Harris's router explanation and the $50 billion request. The cause is still the FAA's and the contractor's own account; no outside investigation is cited. The comparison with Sept. 11 is the AP's alone."
},
{
  id:"epstein-files-bill", cats:["politics","us"], lead:[], nat:true,
  tags:["congress","courts"],
  headline:"The House voted 419-4 to let Epstein survivors sue the Justice Department over the files",
  dek:"Survivors say the release left their personal information visible while hiding possible co-conspirators. The department calls the bill deeply flawed.",
  body:"The Epstein Files Transparency Act II, introduced by Rep. Thomas Massie, a Kentucky Republican, and forced to a vote around GOP leadership with a discharge petition, would let survivors, state attorneys and members of Congress sue the department for withholding, redacting, delaying or failing to publish Epstein records. It would also let survivors see unredacted files about themselves or their families, and require the department to give state and local prosecutors unredacted records; Rep. Teresa Leger Fernández of New Mexico said that would help her state's attorney general investigate what happened at Epstein's ranch there. The first transparency law, passed over a year ago, compelled the release of millions of files, but survivors say it left their personal information visible while redacting names of possible co-conspirators, and the department admitted redaction errors in February. Massie says more than 3 million files are still being withheld. The department said Tuesday it complied with the law, that the new bill would have it violate court orders and unredact victims' names, and that every member of Congress has had access to the unredacted files for a year. Survivor Liz Stein said she wants to see what the government knows about the crimes against her, and that survivors want more, including the right to sue for privacy violations. Speaker Mike Johnson did not ask Republicans to vote against it but called it \"unnecessary\" and a political move to \"get the president,\" the AP reports, and 17 state attorneys general had urged its passage. Massie, who lost his reelection bid to a Trump-backed challenger in May, is serving his final weeks. Last year's bill cleared the Senate three hours after the House; this one did not, but Sen. Jeff Merkley plans to bring it up Wednesday.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060151", note:"Dec. 1, updated 11:31 p.m. ET: the vote, the bill's provisions, the Justice Department's response and an interview with a survivor."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/house-overwhelmingly-passes-bill-to-compel-the-release-of-more-epstein-records", note:"Dec. 1, 6:23 p.m. ET: the AP's report on the vote, with Johnson's and Massie's comments and the attorneys general's letter."}
  ],
  verdict:"Two independent outlets, NPR's own report and the AP's, agree on the 419-4 vote, the discharge petition, the right to sue, Massie's figure of about 3 million unreleased files and the New Mexico attorney general's role. The disputes are not settled: the 3 million is Massie's claim, which the department answers by saying it complied with the law. The survivor interview and the department's statement are NPR's; Johnson's comments are the AP's."
},
{
  id:"israel-eisenkot-coalition", cats:["world"], lead:["world"], region:"mideast",
  tags:["mideast","world","military"],
  headline:"Eisenkot says his bloc is nearly ready to replace Netanyahu",
  dek:"He still needs Arab or ultra-Orthodox lawmakers. A U.S. official says Netanyahu has been pushing \"a lot\" for help to strike Iran.",
  body:"Opposition leader Gadi Eisenkot said Tuesday he had nearly finished negotiations within his bloc and felt on solid enough ground to approach the Knesset soon; a simple majority there would make him prime minister and unseat Benjamin Netanyahu, Israel's longest-serving leader. His coalition did not win a majority in the October election, so he needs support from Arab or ultra-Orthodox lawmakers, and which Arab parties he will rely on is not settled. Netanyahu's supporters rallied outside the Knesset Tuesday night against Arab support for Eisenkot, pointing out that one Arab party does not describe Hamas as terrorists; Eisenkot accused Netanyahu of using the rally to \"inflame hatred.\" The AP reports he faces a Sunday deadline, which Israel's president can extend to Dec. 20. A senior U.S. official told PBS's Nick Schifrin that Netanyahu has been pushing \"a lot\" for U.S. support to strike Iran, and Israeli military officials have briefed that he has pushed to restart the war with or without the U.S., while senior officers resisted doing so during the coalition talks. The AP, citing officials from two Middle Eastern countries, reported that Netanyahu sought U.S. permission to strike this week and was discouraged; his office called that report fake news. President Trump, who endorsed Netanyahu before the election and has so far resisted restarting the war, said after his first call with Eisenkot that they were \"on the same wavelength\": \"You cannot let Iran have a nuclear weapon.\" Israeli settlers also firebombed several churches in the West Bank, attacks that were widely condemned.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/israeli-opposition-leader-says-bloc-ready-to-form-new-government", note:"Dec. 1: Nick Schifrin's report on Eisenkot's announcement, the rally, Trump's remark and what a senior U.S. official said about Netanyahu and Iran."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/trump-says-he-and-israeli-opposition-leader-eisenkot-are-on-same-wavelength-on-iran", note:"Dec. 1, 2:17 p.m. ET: the AP on Trump's call with Eisenkot, the coalition deadline and Netanyahu's request to strike Iran."}
  ],
  verdict:"Two independent reports, PBS's own and the AP's, agree that Eisenkot says his bloc is ready to go to the Knesset, that Trump called them \"on the same wavelength,\" and that Netanyahu has pressed the U.S. to back new strikes on Iran. That last point rests entirely on unnamed officials in both, and Netanyahu's office denies the AP's version. The rally and the churches are PBS's alone; the deadline is the AP's."
},
{
  id:"estonia-closes-border", cats:["world"], lead:[], region:"europe",
  tags:["europe","military","world"],
  headline:"Estonia sealed its border with Russia, blaming Moscow for sabotage and arson",
  dek:"All its crossings along nearly 200 miles are closed indefinitely.",
  body:"Estonia closed every one of its border crossings into Russia on Tuesday, indefinitely, after accusing Moscow of a string of sabotage and arson attacks. Estonian officials say the suspicious incidents targeted defense companies that have helped Ukraine. At one checkpoint, guarded by soldiers and razor wire, cranes moved anti-tank barriers in the morning. Prime Minister Kristen Michal said Russia and Belarus are ratcheting up tensions through continuous sabotage, that \"we are rapidly sharing information, identifying those behind these attacks, and coordinating our countermeasures,\" and urged stronger defense across the region. Russia kept up its strikes on Ukraine the same day: in Kyiv a drone tore out the wall of a nursery school where children were sheltering, and none were hurt, but authorities say strikes across the country killed at least six people.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/show/news-wrap-powerful-storm-brings-flash-floods-to-southern-california", note:"Dec. 1: an item in the evening news wrap, with Michal's remarks."}
  ],
  verdict:"One outlet, and a brief one: a few sentences in a news wrap. The sabotage accusations are Estonia's; the item gives no Russian response and no details of the incidents."
},
{
  id:"socal-storm-floods", cats:["climate","us"], lead:[], nat:true,
  tags:["weather","climate"],
  headline:"A powerful storm flooded Los Angeles streets, and burn scars raised the risk of mudslides",
  dek:"Millions were under flood warnings or watches. A few hundred homeowners below burn scars were ordered out.",
  body:"The storm swamped the Los Angeles region with torrential rain on Tuesday, stranding people in submerged streets and raging rivers; in Thousand Oaks cars were under water to their rooftops. Firefighters rescued five people and a dog stranded for hours on a mound in the Santa Clara River, and crews hoisted two people to safety after their tractor-trailer fell off a freeway bridge into fast-moving water. By mid-morning parts of Ventura County had 4 inches of rain, and a few spots up to 7 in 24 hours. Millions were under flood warnings or watches, and the weather service issued a rare high-risk warning for excessive rainfall across the region. The biggest worry was the hillsides burned in the January 2025 wildfires, where mud and debris can slide: a few hundred homeowners there were ordered to evacuate Monday, many more were told to be ready to leave, and Altadena, where the Eaton Fire destroyed thousands of homes, was under a flash flood warning, as were Malibu, Santa Clarita and Thousand Oaks. Rockslides closed roads through the Santa Monica Mountains. The Los Angeles Unified School District kept most campuses open but excused absences. NPR's Consider This asked whether the city's work in recent years to turn itself from impermeable concrete into something \"a bit spongier\" is paying off in a storm like this one.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/storm-starts-pounding-southern-california-with-potential-for-deadly-flash-flooding", note:"Dec. 1, updated 2:58 p.m. ET, from Thousand Oaks: the AP's report on the flooding, rescues, rainfall and evacuations."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060291", note:"Dec. 1, 5:04 p.m. ET: the page for a Consider This podcast episode, with a two-paragraph description."}
  ],
  verdict:"Effectively one outlet. The flooding, rescues and evacuations are from an AP report filed Tuesday afternoon, while the storm was still arriving; NPR's page only describes a podcast episode and confirms nothing beyond extreme rain in Los Angeles. Final rain totals, damage and any casualties were not yet known."
},
{
  id:"anthropic-lattice-attack", cats:["tech"], lead:[], nat:true,
  tags:["ai","cybersecurity","science"],
  headline:"Anthropic found a theoretical attack on encryption meant to resist quantum computers",
  dek:"It would need a quantum computer with more atoms than the observable universe. One reviewer still called it a surprise.",
  body:"Anthropic released a set of papers Monday night, one of which describes a way to attack lattice-based encryption, a method touted in recent years as safe even from future quantum computers. Days of speculation that AI companies might be sitting on something that could break modern cryptography proved unfounded: the attack does not affect widely used methods such as RSA, a relatively simple change to closely related lattice schemes could protect against it, and three independent researchers who reviewed it told NPR it is completely impractical, needing a quantum computer of at least 2^1000 qubits. Anthropic said the results have no practical consequences for today's security systems, are part of its effort to evaluate its models, and were shared in draft with independent cryptographers and the U.S. government. Still, one reviewer said that as a theoretical matter it \"does come as a surprise.\" MIT's Vinod Vaikuntanathan praised the company for testing the limits and said there is no cause for panic about banking or other systems. The University of Texas's Scott Aaronson was more worried that it points to a weakness technology may one day exploit, given how fast AI is producing results in mathematics: \"I think we are in a period of enormous volatility for cryptography.\" Anthropic is a financial supporter of NPR.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6058206", note:"Nov. 30, updated 9:57 p.m. ET: NPR, which reported the paper first, with three unnamed reviewers and two named cryptographers."}
  ],
  verdict:"One outlet. NPR did its own reporting, with three unnamed researchers who had seen the paper before release and two named cryptographers. NPR discloses that Anthropic is one of its financial supporters, and Anthropic did not respond to NPR's request for comment."
},
{
  id:"scotus-beer-plane", cats:["us","politics"], lead:[], nat:true,
  tags:["courts"],
  headline:"The Supreme Court seemed split on whether Alaska can keep a pilot's plane over beer",
  dek:"A bush pilot lost his $95,000 Cessna for flying beer toward a dry village. He has fought for 14 years to get it back.",
  body:"Alaska lets remote villages ban alcohol and requires forfeiture of any plane, vehicle or boat used to break those bans. Ken Jouppi, now 83, was stopped at the Fairbanks airport before taking off for Beaver, a village of 48 people, with a six-pack on top of his passenger's belongings and more beer hidden in luggage; his passenger pleaded guilty, but Jouppi went to trial, was convicted and lost the plane. On Tuesday the justices heard his argument that the forfeiture violates the Constitution's ban on excessive fines, and they divided in unusual ways. Chief Justice John Roberts, Justice Elena Kagan, Justice Brett Kavanaugh and Justice Samuel Alito all spoke of Alaska's isolated villages and the legislature's judgment; Kagan noted the view that \"every six pack can kill somebody.\" Justices Neil Gorsuch, Sonia Sotomayor and Clarence Thomas pushed the other way. Gorsuch, his voice rising, summed up the state court's position as \"one beer and you lose your plane and your livelihood forever,\" and asked whether the clause \"we fought a revolution for\" has nothing to say about it, and Thomas called it \"the most dangerous six pack in history.\" Kavanaugh and Justice Amy Coney Barrett then asked whether more facts were needed, such as what Jouppi knew was on board. If the case goes back to Alaska's courts, Jouppi will likely wait a year or more.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6060224", note:"Dec. 1, 6:33 p.m. ET: Nina Totenberg's account of the argument, with the justices' questions."}
  ],
  verdict:"One outlet. The facts of the case are not in dispute; how the justices leaned is NPR's reading of the argument, and questions at argument do not reliably predict a ruling."
},
{
  id:"mlb-lockout-begins", cats:["sports","business"], lead:["sports"],
  tags:["mlb","cubs","white-sox"],
  headline:"Baseball's owners are locking out the players over a salary cap",
  dek:"Talks broke off hours before the contract expired. The 10th work stoppage in the sport's history threatens opening day.",
  body:"Commissioner Rob Manfred announced Tuesday that owners would lock players out when the collective bargaining agreement expired at 11:59 p.m. Eastern, after negotiators left the 25th bargaining session in Scottsdale, Arizona, about 8 1/2 hours earlier. It is the sport's second lockout in five years, and the AP reports it threatens the March 24 opener and possibly the whole 2027 season. In a letter to fans Manfred said the step is meant to push both sides together in the offseason and avoid a repeat of 1994, when a midseason strike wiped out the World Series, and that small and medium markets operate at a \"profound disadvantage.\" The players see it differently. Agent Scott Boras called competitive balance a smokescreen and said private equity's interest in franchise values is driving the push for a cap; he asserted that every one of the 30 owners is now a billionaire. Giants reliever Kenley Jansen said holding to a cap \"is going to hurt the fans.\" This year's World Series, between champion Milwaukee and Tampa Bay, was the first since 1991 between two teams with bottom-half payrolls. Teams rushed to finish deals before an expected transaction freeze, committing more than $2.1 billion to free agents through Monday evening. No real movement is expected before spring training in mid-February.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/mlb-says-it-is-locking-out-players-advancing-labor-fight-that-could-risk-2027-season", note:"Dec. 1, 7:22 p.m. ET, from Scottsdale: Manfred's announcement and letter, the end of talks, and players' and Boras's responses."}
  ],
  verdict:"One outlet, an AP report, written before the deadline passed: the lockout was announced but had not yet begun. Each side's case is its own — Manfred's on competitive balance, Boras's on private equity — and the AP gives both."
},
{
  id:"chicago-parking-ban-tows", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov","weather"],
  headline:"Chicago towed 192 cars on the first night of its winter parking ban, with no snow yet",
  dek:"The fees went up this year: a minimum of $250 for a tow and $50 a day in storage.",
  body:"The overnight ban took effect early Tuesday on 107 miles of major streets, from 3 to 7 a.m. every day through April 1, whether or not it snows, so crews have room to salt and plow. City crews towed 192 cars, the Department of Streets and Sanitation said: fewer than the 227 on last year's first night, the same as 2021, and far more than the ban's nightly average of 65. Drivers caught this winter pay more: the minimum towing fee rose from $150 to $250, storage from $25 to $50 a day, plus a $60 ticket. Towed cars go to Pound 2 at 10301 S. Doty Ave. or Pound 6 at 701 N. Sacramento Blvd., and chicagoshovels.org or 311 will say whether a car was towed. A separate ban on 500 more miles of streets applies whenever more than 2 inches of snow falls. That has not happened: Chicago has yet to see snow this season and is on track to break its record for the latest first snowfall, Dec. 5, 1999, with temperatures expected in the upper 50s Thursday and Friday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/01/nearly-200-cars-towed-on-1st-night-of-chicagos-winter-overnight-parking-ban/", note:"Dec. 1: the city's tow count, past years' figures, the fees and where towed cars go."}
  ],
  verdict:"One outlet, reporting figures from the city's Department of Streets and Sanitation. A plain count of tows with past years for comparison; nothing in it is disputed."
},
{
  id:"logan-square-cta-canopy", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov"],
  headline:"The Logan Square Blue Line station gets its first new canopy in more than 50 years",
  dek:"The $19.7 million rebuild runs until next December. The main entrance closes Dec. 10-23.",
  body:"Construction fencing went up Monday around the station at Milwaukee and Kedzie, the last piece of a larger project that included this summer's redesign of the neighborhood traffic circle. The city will rebuild the main control house at 2650 N. Kedzie Ave. with a larger canopy for more shelter, better lighting and clearer sight lines, add a sculpture under it through a selection process run by the Department of Cultural Affairs and Special Events, and build a gazebo in La Placita, the new plaza across from the station. The project, delayed several times and in the works since at least 2023, costs $19.7 million in TIF money and is expected to finish next December. Riders should know three dates: the main entrance closes Dec. 10-23 for demolition, with the Milwaukee Avenue and Spaulding entrances staying open; the elevator closes on and off Dec. 14-18; and bus stops for the 56, 76 and 93 have already moved. Milwaukee and Kedzie avenues should not be affected, but parts of the sidewalk-level bike lanes through the station will close, with riders directed into a shared lane in the road.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/01/logan-square-cta-station-getting-new-canopy-in-1st-revamp-in-50-years/", note:"Dec. 1: the city's plans, cost and closure dates, from the Chicago Department of Transportation and Ald. Anthony Quezada's office."}
  ],
  verdict:"One outlet, and the dates and cost come from the city itself. Construction schedules on this project have already slipped, so next December is an estimate."
},
{
  id:"park-district-fest-rule", cats:["us","culture"], lead:[], locs:["chicago"],
  tags:["festivals","local-gov","music"],
  headline:"Chicago's Park District dropped the board vote it required for big festivals",
  dek:"The rule came after Riot Fest and others left parks muddy and fenced off. Nobody commented on ending it.",
  body:"Since 2022, permits for events drawing 10,000 or more people a day needed approval from the Park District's Board of Commissioners, a rule that mostly affected events not governed by multiyear contracts, as Lollapalooza and NASCAR are. The rule followed complaints about private festivals such as Riot Fest, Summer Smash and ARC Music Festival roping off parks for weeks and leaving grounds damaged, and the public's 52 comments on it at the time were overwhelmingly in favor. Commissioners repealed it at their Nov. 18 meeting after a 45-day comment period drew no comments at all. A spokesperson, Irene Tostado, said the change streamlines routine administration while keeping community input: organizers must still hold community meetings, which she called one of the most effective parts of the 2022 reforms, and the board will get reports at least quarterly and can still intervene. Events also still need approval from city agencies including the fire and police departments. Taykhoom Biviji of the new Douglass Park Advisory Council, which formed Nov. 16 and did not know about the proposal, said that without the board vote \"our park would be overrun by megafests every year,\" and asked who now has the final say. Ald. Brendan Reilly, whose ward includes parts of Grant Park, said he expects little change and possibly faster decisions.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/30/chicago-park-district-scraps-board-approval-requirement-for-large-scale-fests-and-events/", note:"Nov. 30: the repeal, its history, the Park District's explanation, and reactions from Douglass Park and Ald. Reilly."}
  ],
  verdict:"One outlet. It gives the Park District's reasons and two reactions on either side. Whether more festivals end up in neighborhood parks is unsettled: Biviji fears megafests every year without the board's process but also says it is hard to tell, and Reilly expects little change."
},
{
  id:"ui-winter-bike-storage", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["college","transit"],
  headline:"UI will store 150 students' bikes for free over the winter, for the first time",
  dek:"The program is open to residence hall students, first come, first served, through the end of the semester.",
  body:"Facilities & Services is offering free winter storage to students in University Housing: fill out a form, then F&S schedules a drop-off. The locked, ventilated containers have room for 150 users, and about 25 students had already asked, according to Sarthak Prasad, its sustainable transportation assistant. In this first year it is limited to residence hall students, he said, since those in apartments could possibly keep bikes in their rooms or buildings. Bikes must be registered, which costs $10; e-bikes, scooters and other battery-powered devices are not accepted. Student fees pay for it, through a grant from the Student Sustainability Committee and the Bicycle Programs and Infrastructure Fee. Pickup by appointment starts Feb. 1, and the last day is March 31; a bike left after that goes into the summer roundup, and if its orange tag is still on June 24 it is impounded. The university holds silver status as a Bicycle Friendly University and hopes to reach gold when it applies in August, part of why it started the program. \"It is for sure coming back next year,\" Prasad said.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/2026/12/01/ui-free-winter-bike-storage/", note:"Dec. 1: the program's rules and dates, from F&S."}
  ],
  verdict:"One outlet, the student paper, relying on the program's own coordinator. Practical details from the university; nothing contested."
},
{
  id:"ui-evacuation-petition", cats:["education","health"], lead:[], locs:["champaign"],
  tags:["college","public-safety"],
  headline:"A petition asks UI to give disabled students evacuation chairs instead of waiting for rescue",
  dek:"More than 500 people have signed. The university cites safety, cost and liability.",
  body:"When a building is evacuated, the university's policy is for wheelchair users and others with mobility issues to wait in an Area of Rescue Assistance, a protected spot where trained responders such as firefighters can reach them. Lily Wells, a junior in social work, calls that \"almost archaic\" and wants evacuation chairs, which let a person evacuate a building safely with assistance, installed in all of the university's main buildings. Her fellow advocate Hannah Gallivan, a junior in media, said the current plan leaves people as \"sitting ducks,\" waiting and hoping someone realizes they need help. Kiara Drake, the university's ADA coordinator, wrote that in buildings with sprinklers the rescue areas are the safest option, and that the university has not adopted chairs because of safety, cost and liability: trained staff cannot be guaranteed on site in an emergency, training would have to be repeated regularly, and buying and maintaining enough chairs would be expensive. Gallivan said that money excuse \"seems very hollow\" next to what is at stake. The pair learned about evacuation protocols through a 2021 program of the Disability EmpowHer Network and began the campaign in spring 2025.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/2026/11/30/petition-evacuation-procedures/", note:"Nov. 30: the petition, interviews with its two organizers, and the university's written response."}
  ],
  verdict:"One outlet, the student paper, and it gives both the petitioners and the university's reasons. The case for the chairs is an advocacy position, and the university's safety claim about sprinklered buildings is its own; neither is tested against outside evidence here."
},
{
  id:"illini-volleyball-ncaa", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini"],
  headline:"Illinois volleyball is back in the NCAA tournament, as a No. 7 seed",
  dek:"The Illini open Friday against Colorado in Dallas, after a losing 2025.",
  body:"Illinois (19-11, 10-7 in the Big Ten) returns to the tournament for the first time since 2024 and faces Colorado (20-8) on Friday in Dallas; the winner meets No. 2 SMU or Incarnate Word on Saturday. In a two-reporter column, the Daily Illini's Sofia Boddy and Kacper Rajwa credit bench depth and a team that never wavered through a changing hitting rotation and a late-season setter shuffle. The Illini rank seventh in the Big Ten in hitting percentage and fifth in kills, but Boddy notes blocking is still a weakness, 16th in the conference in blocks per set. Illinois also comes in on a three-set losing streak after its Big Ten tournament loss to Penn State. A record 11 Big Ten teams were seeded, which Boddy says highlights that Illinois has been battle-tested, though she adds the road back likely won't be easy. Their best recent tournament finish was a regional semifinal in 2021.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/volleyball/2026/12/01/illinois-set-to-dance-in-ncaa-tournament/", note:"Dec. 1: a column by two sports reporters on the seeding and the matchup."}
  ],
  verdict:"One outlet, and a column: the seed, records and schedule are facts, but the reasons for the turnaround and the team's chances are two student reporters' opinions."
}
],
/* The day's quiz, shown at the end of For You. Each question is answered by the
   linked story's summary; answer is the index of the right choice. */
quiz: [
{
  story:"buffett-dies",
  question:"What was Berkshire Hathaway when Warren Buffett took it over in 1965?",
  choices:["A struggling textile business", "A small Omaha bank", "A failing railroad", "A regional ice-cream chain"],
  answer:0,
  why:"He took over a struggling textile business and turned it into one of the world's largest companies, owning everything from insurance and railroads to Dairy Queen and Duracell."
},
{
  story:"anthropic-lattice-attack",
  question:"How practical is the attack on lattice-based encryption that Anthropic described, according to the researchers who reviewed it?",
  choices:["It could break bank encryption within a year", "It breaks RSA, but lattice schemes are still safe", "Completely impractical: it needs a quantum computer of at least 2^1000 qubits", "Practical, but only for governments with quantum computers"],
  answer:2,
  why:"Three independent reviewers told NPR it is completely impractical, needing a quantum computer of at least 2^1000 qubits, and it does not affect widely used methods such as RSA."
},
{
  story:"faa-ground-stop-cause",
  question:"What did the FAA chief say caused the Nov. 13 nationwide ground stop?",
  choices:["A cyberattack on air traffic control computers", "A snowstorm that knocked out radar in Arkansas", "A walkout by air traffic controllers", "A technician forcing a router change onto a fiber line with a fault"],
  answer:3,
  why:"A contractor's technician in El Dorado, Arkansas, forced new equipment through without realizing the fiber line had a fault, setting off a flood of signals on a backup copper line that shut the network down."
},
{
  story:"chicago-parking-ban-tows",
  question:"How many cars did Chicago tow on the first night of its winter overnight parking ban?",
  choices:["227", "192", "65", "41"],
  answer:1,
  why:"Crews towed 192 cars, fewer than the 227 on last year's first night but far more than the ban's nightly average of 65, even though no snow had fallen yet."
},
{
  story:"ui-winter-bike-storage",
  question:"Who can use UI's new free winter bike storage this year?",
  choices:["Any student, as long as the bike is an e-bike", "Only graduate students who live off campus", "Students in University Housing residence halls", "Anyone in Champaign-Urbana with a bike"],
  answer:2,
  why:"In its first year the program is limited to residence hall students, first come, first served; e-bikes, scooters and other battery-powered devices are not accepted."
}
]
};

/* The Thread, edition of Tuesday, Dec 8, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-12-08",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Alexandria Ocasio-Cortez will run for Chuck Schumer's Senate seat in 2028 rather than for president, and lawmakers in Saxony-Anhalt made a far-right party's candidate governor, the first time one will lead a German state since the Nazi era. President Trump posted that if a shutdown begins Friday his administration \"will not be in a position\" to give further foreign aid, Ukraine's included, and the Justice Department unsealed an indictment accusing a Chinese executive of diverting Nvidia chips to China for Megaspeed.",
stories: [
{
  id:"aoc-senate-run", cats:["top","us","politics"], lead:["top","politics"], nat:true,
  tags:["elections","congress","us-politics"],
  headline:"Ocasio-Cortez will run for the Senate in 2028 instead of for president",
  dek:"She announced it in a video recorded at a Jackson Heights restaurant, two days after Chuck Schumer said he would not seek reelection.",
  body:"\"Today I am declaring my intention to run for the United States Senate in 2028,\" Ocasio-Cortez said. \"I do not make this decision lightly, and I want every New Yorker from the Bronx to Buffalo and beyond to know that I do not take a single measure of support for granted.\" The Associated Press reports she is forgoing a presidential campaign, which reshapes both the race for Schumer's seat and the field of possible 2028 Democratic candidates; she had weighed a White House bid as an heir to the progressive movement Bernie Sanders built, and her choice leaves an opening on the party's left. The AP writes that the decision will disappoint some progressives: \"AOC announced an intention, not a final decision -- and she should reconsider,\" posted Adam Green, who leads the Progressive Change Campaign Committee, while the New York City chapter of the Democratic Socialists of America said that although it had hoped she would run for president, she \"is capable of inspiring millions to raise their expectations.\" Ocasio-Cortez, 37, recorded the video in her own district, a nod to 2018, when she ran at 28 as a first-time candidate and democratic socialist and unseated a longtime Democratic incumbent. She is the first candidate in the race. Ariel Eckblad, her first legislative director and later her chief of staff until 2021, told NPR she has been skilled at \"being unequivocal about the ultimate goal, but also learning the institution that she's operating in.\" In this year's midterms she campaigned and raised money for Democrats, rallying for Abdul El-Sayed in Michigan and giving his Senate campaign $1 million.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6069286/alexandria-ocasio-cortez-to-run-for-senate", note:"Dec. 8: NPR's own reporting on the announcement, her quote and her role in the midterms."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/ocasio-cortez-announces-2028-senate-campaign-to-replace-schumer", note:"Dec. 8, from New York: that she is forgoing a presidential run, and what it means for 2028."}
  ],
  verdict:"Two independent reports: NPR's own, and a separate Associated Press report carried by PBS. They agree on the announcement, and the AP adds the presidential decision."
},
{
  id:"shutdown-ukraine-aid", cats:["top","world","politics"], lead:["top","world"], region:"europe",
  tags:["europe","military","congress","diplomacy"],
  headline:"Zelenskyy asked Washington to press Russia after Trump threatened Ukraine's aid over the funding deadline",
  dek:"Trump posted that if Congress does not fund the government by Friday, his administration \"will be forced\" to move troops and will give no further foreign aid, Ukraine included.",
  body:"Zelenskyy was in Helsinki for a summit on bomb shelters and winter preparation as Russian strikes hit Ukraine's power grid. Standing with Finnish Prime Minister Petteri Orpo, he said, \"It's time to switch on something for Russia, to pressure Russia. It doesn't work to pressure us because we support peace, we want peace. We are victims, and Russia is the aggressor.\" Ukraine depends on American weapons and intelligence and has repeatedly asked for more Patriot interceptors. In a Truth Social post Monday, Trump said a shutdown would force his administration to move U.S. troops from Asia, Africa and Europe, \"including Ukraine and NATO,\" and added, \"we will not be in a position to give any further Foreign Aid, including to Ukraine.\" Speaking to reporters Monday night he said Ukraine \"will not be able to be funded if they (Congress) don't give us the money,\" and that Japan and South Korea could be affected too. Lawmakers have not agreed on a funding bill, and some Democrats have floated limiting money for the Iran war as part of a deal. Earlier Tuesday Zelenskyy asked on X whether Ukraine can count on all its partners to pressure Russia, and criticized leaders whose strategy \"seems to be to seek dialogue\" with Putin, which he said has pulled him out of political isolation. He noted that Putin has been invited to next week's G20 in Florida; the AP says Putin is not expected to attend, and the Kremlin says Foreign Minister Sergey Lavrov will lead Russia's delegation. A coalition of 25 European countries and international organizations pledged 115 million euros ($124 million) for bunkers and mobile shelters.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/zelenskyy-urges-u-s-to-pressure-russia-after-trump-threatens-to-cut-aid-to-ukraine", note:"Dec. 8, from Kyiv: Trump's posts and remarks, Zelenskyy's answer and the shelter pledge."}
  ],
  verdict:"One outlet, an Associated Press report. No other outlet we read covered Tuesday's exchange, and no funding bill had passed when this was written."
},
{
  id:"megaspeed-indictment", cats:["top","tech","business","us"], lead:["tech"], nat:true,
  tags:["tech","ai","courts"],
  headline:"A new indictment accuses a Chinese executive of diverting Nvidia AI chips to China for Megaspeed",
  dek:"The Justice Department calls Megaspeed a company that \"purports to provide legitimate cloud computing services but also facilitates the diversion\" of Nvidia technology.",
  body:"The updated indictment, unsealed Tuesday, accuses Shuwei \"Sam\" Shao, the chief executive and owner of a Chinese electronics company, of financing Megaspeed's purchases of servers holding Nvidia's high-powered AI chips and coordinating their shipment to China. Court papers do not name his company but say it is affiliated with both Megaspeed and the Chinese military. Shao is believed to be in China and is not in U.S. custody. He is charged alongside two men indicted in March over an alleged diversion of $2.5 billion in Nvidia technology, Yih-Shyan \"Wally\" Liaw and Ruei-Tsang \"Steven\" Chang, both affiliated with Super Micro Computer. The AP calls it the administration's most definitive allegation yet that Megaspeed, the Singapore cloud company once led by the businesswoman with whom then-Nvidia chief Jensen Huang was having an affair, helped smuggle chips. It is the first known chip diversion prosecution tied to Nvidia since that relationship became public, led to Huang's resignation and then, after Trump's intervention, his reinstatement less than two weeks later. Attorney General Todd Blanche said the department \"will investigate and prosecute those who violate our export controls,\" and said in television interviews Sunday that it has no evidence Huang broke the law. The indictment does not name Alice Huang or accuse her of wrongdoing, though the AP says it refers repeatedly to an \"Owner-1\" who \"appears to match her description.\" She has been reported to be a Chinese intelligence asset; China calls \"the so-called Chinese spy allegation\" unsubstantiated and \"nothing but smears against China.\" Huang told lawmakers last week that Nvidia had not developed evidence Megaspeed diverted its chips but pledged to \"get to the bottom\" of it; Megaspeed says it is running its own inquiry and operates a \"legitimate and lawful business.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/chinese-ceo-working-on-behalf-of-megaspeed-diverted-nvidia-ai-chips-to-china-u-s-indictment-alleges", note:"Dec. 8, from Washington: the unsealed indictment, Blanche's statement and Megaspeed's response."}
  ],
  verdict:"One outlet, an Associated Press report, which says it first reported the new indictment. These are charges, not findings; Shao is not in custody, and the AP says it was unclear whether he had a lawyer who could speak for him."
},
{
  id:"afd-saxony-anhalt", cats:["top","world"], lead:["world"], region:"europe",
  tags:["europe","elections","immigration"],
  headline:"A far-right party will govern a German state for the first time since the Nazi era",
  dek:"Lawmakers in Saxony-Anhalt elected the AfD's Ulrich Siegmund governor on a second, secret ballot. Chancellor Friedrich Merz called it \"a profound turning point.\"",
  body:"Siegmund lost the first round by a single vote and won the second with 44. His party holds 39 of the 83 seats, so if every AfD member backed him he also won over five lawmakers from other parties, breaking what German parties call the \"firewall\" against working with the AfD. Several lawmakers turned their backs as he was sworn in and others walked out, and a false fire alarm interrupted the session; more than 2,000 people protested outside the parliament in Magdeburg. \"Many people are worried today. Some are afraid,\" Merz said. \"Our state is strong; our liberal democracy is strong.\" Siegmund, 36, has been a state lawmaker for 10 years and led the party to its best-ever result in September; his regional branch is one of several the domestic intelligence agency classifies as \"proven right-wing extremist,\" which the AfD rejects as politically motivated. The state controls policing, schools and deportation enforcement, and he has promised a \"deportation offensive.\" NPR reported from Halle a day earlier on the people organizing against him: immigrant business owners closed their shops for a day to show how much the aging state depends on immigrant workers. Wassem al-Eed, who fled Syria 11 years ago and is now a German citizen, said everyday racism is more brazen than when he arrived, and that his nine-year-old daughter is told at school that \"all Arabs have to go home now.\" Hanna Henke, a pastor in the city's highest-AfD-voting neighborhood, said that in the first days after September's state election \"it was really like a horrible change in the tone within society.\"",
  fc:"warn", fcLabel:"Wire report plus own reporting",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/a-far-right-party-will-lead-a-german-state-for-the-1st-time-since-the-nazi-era", note:"Dec. 8, from Magdeburg: the two ballots, the protests and Merz's statement."},
    {name:"NPR", url:"https://www.npr.org/2026/12/07/g-s1-156830/germany-afd-saxony-anhalt-ulrich-siegmund", note:"Dec. 7, from Halle: NPR's own reporting on the people mobilizing against the incoming government."}
  ],
  verdict:"Two outlets, but only one covers Tuesday's vote, and that account is a single Associated Press report. NPR's own reporting, published the day before, supports the opposition described at the end rather than the vote itself."
},
{
  id:"eeoc-eeo1-rescinded", cats:["us","politics","business"], lead:["us"], nat:true,
  tags:["careers","us-politics","courts"],
  headline:"The EEOC voted to end the 1966 rule requiring large companies to report workers' race and sex",
  dek:"The 2-1 vote ends the annual EEO-1 collection, which investigators used to find where people of color and women were not being hired or promoted.",
  body:"Chair Andrea Lucas said the reports \"are not supported by the Constitution or, at a minimum, present serious constitutional concerns.\" She has argued the collection is unnecessary for enforcing anti-discrimination law and may encourage employers to discriminate against people not counted as minorities, and that the agency can still subpoena demographic data during an investigation. She told NPR that companies have misused the data, including in ways that hurt white people and men, and that only a company's lawyers and human resources staff should know its employees' race and sex. The commission's only Democrat, Kalpana Kotagal, voted no: \"Erasing data won't erase discrimination. It will make it harder to prove.\" The data alone usually cannot prove discrimination, but it is often one of the first things investigators look at. Karla Gilbride, the EEOC's general counsel under President Biden, said losing it will make enforcement \"more difficult, more time consuming, more laborious and less efficient.\" In a separate 2-1 vote Monday, finalized over the objections of many civil rights groups and former EEOC officials, the commission rewrote how federal employees bring discrimination claims: they may still request a hearing before an administrative judge but are no longer guaranteed one, and the agency will no longer take class-action claims, which must now go to federal court. Lucas said the change speeds up a process that, by the agency's own figures, takes an average of 442 days to play out and 962 days for successful complainants to get relief. Kotagal dissented there too: \"These changes don't repair a broken process. They rig the process to systematically disadvantage federal workers.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6069289/eeoc-data-discrimination-employment", note:"Dec. 8: NPR's own reporting on Tuesday's vote, both commissioners' arguments and Monday's separate rule."}
  ],
  verdict:"One outlet, NPR's own reporting, which quotes the chair, the dissenting commissioner and a former general counsel. No other outlet we read covered the vote."
},
{
  id:"scotus-arizona-voter-rolls", cats:["politics","us"], lead:["politics"], nat:true,
  tags:["elections","courts","us-politics"],
  headline:"The Supreme Court heard a case on how far a state can go in registering voters and purging its rolls",
  dek:"RNC v. Mi Familia Vota tests two Arizona laws: documentary proof of citizenship on the state registration form, and monthly database checks that could remove voters close to Election Day.",
  body:"Lower courts found both provisions violate the National Voter Registration Act, the 1993 law Congress passed to make signing up for federal elections easier for every eligible citizen. A panel of the 9th U.S. Circuit Court of Appeals called Arizona's proof requirements \"unlawful measures of voter suppression,\" and found the monthly comparisons carry \"an unduly high risk that voter registrations will be inaccurately cancelled.\" Voting rights groups say the law does let a state form ask for information the federal form does not, but that the flexibility does not extend to the standards for federal voter registration. The Republican National Committee, which is helping defend the laws, argues the courts misread the statute's words \"equivalent\" and \"necessary,\" and that the law's 90-day quiet period before an election does not apply because \"ineligible voters\" does not cover noncitizens. The Trump administration backs that argument, with the Justice Department noting Arizona adopted the provisions \"in order to address the risk of noncitizen voting\"; NPR notes that multiple studies and audits find noncitizen voting remains extremely rare. For now, a lower court order still blocks the monthly purges during the law's 90-day quiet period, while a 2024 Supreme Court order lets Arizona reject state forms filed without citizenship documents. A decision could come as late as the end of the term in June.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6065568/supreme-court-rnc-mi-familia-vota-republican", note:"Dec. 8: both Arizona provisions, each side's argument and what is in effect while the case is pending."}
  ],
  verdict:"One outlet. NPR published this on the morning of the argument, so it explains the case rather than how the hearing went."
},
{
  id:"population-decline-celebrated", cats:["us","politics","business"], lead:[], nat:true,
  tags:["immigration","economy","us-politics"],
  headline:"The White House calls a coming U.S. population decline a \"major win.\" Economists disagree",
  dek:"A Brookings analysis says the immigration crackdown and falling birthrates could mean roughly 1.7 million fewer people by 2029, and slower growth than expected.",
  body:"\"Once seen as impossible, the U.S. population is on the brink of historic population decline for the first time since census records began,\" White House officials wrote on social media, and a separate post called falling population a \"major win.\" The Brookings analysis, released last week, found that unless immigration rebounds the country is likely to see slower than expected GDP growth, and warned the trend threatens the stability of programs for older Americans. \"We don't have the same number of working age people that we used to to support the older population with programs like Social Security and Medicare, and this is accelerating that problem,\" said Tara Watson, a Brookings economist and one of the report's lead authors. David Bier of the libertarian Cato Institute said a smaller population \"ultimately means the United States is going to be a less powerful and [less] prosperous country in the future.\" Administration officials acknowledge that a smaller population will likely mean slower jobs growth, but spokeswoman Lauren Bis wrote to NPR that the trend is \"a massive win for American workers and families,\" saying deportations have contributed to falling violent crime, lower rents and rising wages. NPR notes that, contrary to those claims, researchers have found immigrants commit fewer crimes and use less welfare per person than U.S. citizens. The U.S. would join China, Germany, Italy, Japan and South Korea among developed countries facing an aging and shrinking population.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6068029/trump-administration-celebrates-us-population-decline", note:"Dec. 8: the White House posts, the Brookings analysis and the administration's written answer to NPR."}
  ],
  verdict:"One outlet, NPR's own reporting, which quotes the administration alongside Brookings, the Cato Institute and the Federation for American Immigration Reform, which favors sharp cuts to immigration. The figures are projections rather than a count, and the Brookings analysis and the White House posts are not linked directly here."
},
{
  id:"uk-under-16-social-ban", cats:["world","tech"], lead:[], region:"europe",
  tags:["europe","tech","family"],
  headline:"Britain will bar children under 16 from holding social media accounts, starting in May",
  dek:"The rules cover Instagram, Snapchat, TikTok, YouTube, X, Facebook, Pinterest, Reddit and Twitch, and put the duty to check ages on the companies.",
  body:"The government told Parliament on Tuesday that the rules target services with harmful content and addictive features: endless scrolling, \"likes\" and time-limited content that keeps users engaged. Companies are responsible for closing or pausing young users' accounts from the end of May, and lawmakers are expected to debate and vote before the rules take effect. \"We're not going to be penalizing children, parents or families,\" Culture Secretary Lisa Nandy told the BBC. \"The onus is on the technology companies to get their house in order, and if they can't, they will be subject to the full force of the law.\" The media regulator, Ofcom, gets 20 million pounds ($26 million) to enforce it and can fine a company up to 18 million pounds ($23 million) or 10% of worldwide revenue, whichever is larger. Overnight curfews and further rules on risky features are planned. Educational platforms, music services such as Spotify and messaging apps such as WhatsApp stay available, and a platform can seek an exemption by removing harmful features by May. Many parents and campaigners support the plan, but critics doubt blanket bans work, and campaigners have asked officials to address gaming platforms such as Roblox too. Ian Murray, the government's own minister for online safety, acknowledged a child could pass an age check using a parent's passport but said he hoped for a \"cultural shift.\" The Molly Rose Foundation argues the focus should be on making products safe rather than on a ban. YouTube and Meta warn a ban could push children onto unregulated services. Australia passed the first such law in 2024, and researchers there have found age checks hard to enforce.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/uk-announces-ban-on-social-media-for-children-under-16", note:"Dec. 8, from London: the rules, the penalties, the exemptions and the objections."}
  ],
  verdict:"One outlet, an Associated Press report. Parliament has not voted yet, and the full list of covered platforms is not due until May."
},
{
  id:"kenya-health-deal-void", cats:["world","health"], lead:[], region:"africa",
  tags:["africa","health","diplomacy"],
  headline:"A Kenyan court threw out the Trump administration's $2.45 billion \"America First\" health deal",
  dek:"Justice Patricia Nyaundi found the agreement skipped the public participation Kenya's Constitution requires, and that its data-sharing terms were unconstitutional.",
  body:"The deal, signed in December 2025, was the first under Trump's \"America First\" global health funding policy, with the United States committing $1.6 billion and Kenya $850 million. It covered prevention and treatment of diseases including HIV/AIDS, malaria and tuberculosis, with an emphasis on faith-based providers, and, according to U.S. officials, all clinics and hospitals in Kenya's health insurance system would have been eligible for funding. It drew criticism for a stipulation that would have given the U.S. access to Kenyans' medical records. The court refused the government's request to suspend the ruling for 30 days for diplomatic and legislative consultations. Health Minister Aden Duale said the government would \"comply with the orders of the court\" but appeal, and said Kenyans' health data remains protected under the Constitution. Civil society groups brought the case. Okiya Omtatah, an activist turned senator and one of the petitioners, called the ruling \"refreshing\" and told the AP, \"It's time the Americans respect local laws when signing these deals. They should not assume American law rules the world.\" The agreement was meant to replace health programs the U.S. Agency for International Development had run for decades, until the administration dismantled it in 2025.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/health/kenyan-court-nullifies-2-5b-america-first-health-deal-with-trump-administration", note:"Dec. 8, from Nairobi: the ruling, the health minister's response and a petitioner's reaction."}
  ],
  verdict:"One outlet, an Associated Press report. Kenya says it will appeal, so the ruling may not stand."
},
{
  id:"uae-sudan-mercenaries", cats:["world"], lead:[], region:"africa",
  tags:["africa","military","diplomacy"],
  headline:"Human Rights Watch says the UAE hired and trained Colombian mercenaries to fight with Sudan's RSF",
  dek:"The report lands as the Security Council prepares to vote again on the next U.N. secretary-general, with a senior Emirati diplomat among the favorites.",
  body:"Joey Shea, the group's UAE expert, said a UAE-based company has been deploying private military contractors from Colombia to fight alongside the Rapid Support Forces on the front lines, and that Human Rights Watch has documented the RSF \"committing grave atrocities, including widespread killings and rapes.\" She said the contractors were present during some of the worst violence, at sites in Darfur where U.N. investigators say the attacks bear \"the hallmarks of genocide,\" with civilians targeted for their ethnicity: they were there \"looking on and not intervening.\" The UAE denies supporting the RSF, and human rights groups and U.N. investigators have raised that support repeatedly before. NPR's correspondent said it is no coincidence that Human Rights Watch is releasing the report now. The candidate, senior Emirati diplomat Lana Nusseibeh, has said that if elected she would make resolving the conflict in Sudan a priority; rights groups argue a country tied to a conflict with grave violations should not hold the U.N.'s top job. NPR reported that the United States and Russia are thought to be backing her, that China and France were doubtful but have apparently withdrawn their objections, and that Britain, which has led demands for accountability in Sudan, is the one left. A candidate needs the backing of all five permanent members.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6068163/uae-trained-colombian-mercenaries-to-fight-sudans-rsf-militia-report-finds", note:"Dec. 8, from Geneva: the Human Rights Watch findings, the UAE's denial and the Security Council vote."}
  ],
  verdict:"One outlet, and it is reporting a Human Rights Watch report rather than its own investigation. The UAE denies the support, and NPR's account of which countries back the candidate is hedged as what is \"thought\" and \"apparently\" true."
},
{
  id:"measles-death-definition", cats:["health","us"], lead:["health"], nat:true,
  tags:["public-health","health","family"],
  headline:"Epidemiologists set a national definition for a measles death, after a fight over the count",
  dek:"The CDC's dashboard lists 12 deaths this year; the states have reported 17.",
  body:"The Council of State and Territorial Epidemiologists, which sets the national definitions for diseases tracked across the country, voted Monday. Under it, a death counts if it happened within 30 days of illness with no other obvious cause, and can count past 30 days if the person died of a measles complication such as pneumonia or brain swelling. The dispute began in August, when Pennsylvania reported two infant deaths and Health Secretary Robert F. Kennedy Jr. first suggested the state might have \"fabricated\" them; the CDC, which Kennedy oversees, then made what NPR calls the unprecedented move of changing how it counts measles deaths, leaving the gap between its 12 and the states' 17. \"Parents are deciding right now whether to vaccinate,\" said Jake Scott, an infectious disease doctor at Stanford University. \"And when the official number is lower than the real one, then they, you know, might hear that measles is less dangerous than it is.\" The council recommended the CDC accept the counts the states have already reported this year and update its site; the agency told NPR by email that it is reviewing the definition and the recommendation. The United States lost its measles elimination status last month, and the CDC issued a measles alert for clinicians on Friday night, the first in 21 months according to Patsy Stinchfield of the Measles Collaborative, who said levels are the highest in 35 years. Two infants died of congenital measles last week, in Indiana and in Wisconsin. Some experts had expected the CDC's alert to focus on measles in pregnancy, since cases are rising and the medical literature is thin, but NPR reports it \"didn't actually say much\" about it, and the Democratic governors of six states published an opinion piece in STAT News calling on federal health officials to say and do more.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6068167/public-health-group-releases-new-definition-for-measles-related-death", note:"Dec. 8: a Morning Edition interview with NPR's health correspondent on the definition, the counts and the reaction."}
  ],
  verdict:"One outlet, and the story is an interview with its own correspondent rather than a written report. The CDC has not said whether it will adopt the definition."
},
{
  id:"arctic-report-card", cats:["climate","tech"], lead:["climate"], nat:true,
  tags:["climate","science","nature"],
  headline:"NOAA dropped the Arctic Report Card. The scientists published it anyway",
  dek:"About 100 researchers finished this year's report with help from the American Geophysical Union, after the agency ended a 20-year partnership in August.",
  body:"Rick Thoman, a climate scientist at the University of Alaska Fairbanks and this year's lead editor, said NOAA cut off support during a routine check-in call with editors, effective immediately. \"So, that was a short call,\" he said. \"There wasn't really much discussion.\" He said NOAA gave no reason, and the agency did not answer NPR's request for one either. The American Geophysical Union, the largest professional society for Earth and space scientists, offered to get the report finished; \"with the federal government leaving a vacuum like that, we knew we had to step in,\" said its president, Brandon Jones. NPR notes the wider context: Trump has slashed funding for climate science and stopped work on the National Climate Assessment. The report, out Tuesday, finds the Arctic still warming faster than anywhere else on the planet. Sea ice reached its lowest maximum extent since satellites began tracking it in 1979. Polar bears rely on that ice to travel, breed and hunt seals. \"When you take the Arctic sea ice away, it's pretty hard to be a polar bear,\" said Kristin Laidre of the University of Washington, who wrote that chapter, though she said a few subpopulations are likely stable or growing where food is plentiful. The Greenland ice sheet lost about 228 gigatons of ice, continuing a three-decade trend, and the meltwater may weaken the Atlantic circulation that moderates the global climate, which Thoman called \"the big kahuna.\" Arctic wildfires have intensified, with record fires in Canada and Siberia this year and one in Tok, Alaska, that damaged or destroyed 40 homes. Private funding covers the next two reports, and after that a new administration could decide whether to restore federal money.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://www.npr.org/2026/12/08/nx-s1-6065986/trump-stopped-funding-climate-report-scientists-arctic", note:"Dec. 8: NPR's own reporting on how the report was paid for this year, and its findings on ice, bears and fire."}
  ],
  verdict:"One outlet, NPR's own reporting, which quotes the report's lead editor and two of its chapter authors. NPR says NOAA did not answer its question about why the partnership ended."
},
{
  id:"frank-miller-dies", cats:["culture"], lead:["culture"],
  tags:["books","movies","art"],
  headline:"Frank Miller, whose hard-edged 'Sin City' and 'The Dark Knight Returns' reshaped comics, died at 69",
  dek:"He died Sunday in a New York hospital of atherosclerotic cardiovascular disease, according to a statement from his brother Steve.",
  body:"Raised in Montpelier, Vermont, Miller was a lifelong comics fan who drew on influences from manga to Clint Eastwood movies. His hundreds of credits with Marvel, DC Comics and his own Frank Miller Presents include \"Wolverine,\" \"The Amazing Spider-Man,\" \"Daredevil\" and \"Ronin,\" and his memoir, \"Push the Wall,\" came out earlier this year. He co-directed the 2005 film of \"Sin City\" with Robert Rodriguez, with a brief contribution from Quentin Tarantino, and told the AP around its release: \"'Sin City's my baby. I didn't want to just throw her in the river, let her roll down the way. And Robert had to hunt me down and coax me and cajole me and seduce me and all of that. And he did a beautiful job and he showed me that he could do it.\" His illustrations have been exhibited from the Louvre to the Lucas Museum of Narrative Art. Silenn Thomas, who runs his company Frank Miller Ink, said he had \"a singular artistic vision that transcended any one medium or form,\" and that there is a reason so many people \"affectionately refer to him as sensei.\" His brother said he announced his life's work at five, took on New York at 19, and at 26 told him he had achieved his goal: \"My little brother showed me how dreams are accomplished.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/arts/comic-book-icon-frank-miller-creator-of-sin-city-and-300-dies-at-69", note:"Dec. 8, from New York: the cause of death, his career and the statements from his brother and his company."}
  ],
  verdict:"One outlet, an Associated Press report built on statements from his family and his company."
},
{
  id:"cpl-vacancies", cats:["us"], lead:[], locs:["chicago"],
  tags:["local-gov","books","family"],
  headline:"Chicago's libraries have left more than 100 budgeted jobs unfilled as holds pile up",
  dek:"Vacancies stood at 111 on Nov. 30, and the library's own 2026 hiring plan marked 53 positions \"not to be filled.\"",
  body:"Block Club found the pattern goes back years in full-time budgeted positions: 134 empty at the start of 2024, down to 91 by early 2025, the lowest in seven years, and rising again since, even though the City Council raised the library's property tax levy at the end of last year to avoid cutting vacant positions. The empty jobs include librarian posts, and the 2026 plan was submitted by department officials in January and approved by the city's budget office. Neither library officials nor the mayor's office would say exactly why jobs approved in the city budget have gone unfilled; a library spokesperson pointed to the city's finances, saying the plan balances \"long-term sustainability within the context of the City's broader fiscal environment.\" The library says it has hired more than 150 staff this year, 105 of them part-time, that \"retirements, resignations, transfers and internal promotions\" are part of why full-time posts stay open, and that a working group informed by Ernst & Young is reviewing its staffing. A city budget office spokesperson said the library itself picked the positions marked not to be filled. Officials said they filled key jobs after the spring delays, which they attributed to a sudden shortage of library delivery drivers, and cut hold waits from nearly a month to about 14 days. A spokesperson for Mayor Brandon Johnson said he is committed to fully funding Chicago's public institutions but did not answer specific questions. Ald. Daniel La Spata (1st), who pushed for the tax increase for what he called \"essential positions,\" said the slow pace is \"in no way related to the funds being available.\" The delays have a cost: one South Side parent said the waits for her 14-year-old's manga holds were sometimes \"insane\" and the books arrived out of order, and that her daughter now uses the library far less. Amanda Margis, a children's librarian at Englewood's Kelly branch until June, said it sometimes ran with three employees and recalled a patron's medical emergency in a section no one was covering: \"It's not a safe situation when we have such low staffing.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/08/why-has-the-chicago-public-library-left-100-positions-unfilled-for-years-as-problems-pile-up/", note:"Dec. 8: Block Club's own count of vacancies from department reports, the hiring plan and the library's response."}
  ],
  verdict:"One outlet, reporting its own analysis of department records. Block Club says the library and the mayor's office would not say why the jobs are unfilled."
},
{
  id:"divvy-contract-stalls", cats:["us"], lead:[], locs:["chicago"],
  tags:["transit","local-gov"],
  headline:"Four alderpeople delayed the City Council vote on extending Lyft's Divvy contract to 2033",
  dek:"The measure was deferred and published on Tuesday, a parliamentary move that stops a final vote but can be taken up again at a later meeting.",
  body:"Lyft has run the publicly owned Divvy bike and scooter system since 2019, and in September Mayor Brandon Johnson proposed extending its contract from 2028 to January 2033. Alds. Brian Hopkins (2nd), Raymond Lopez (15th), Brendan Reilly (42nd) and Bennett Lawson (44th) used the maneuver a week after the council's pedestrian safety committee advanced the measure. Under the extension Lyft would add 4,000 e-bikes and scooters and thousands of parking docks next year, and has promised discounted memberships through 2027 and cheaper rides on the South and West sides. Lime, the city's only other e-scooter operator, opposes it vehemently, arguing it would hand Divvy a \"de-facto\" monopoly: the amended contract expands Divvy's \"core area\" from around downtown to run from Rogers Park to 79th Street along the lakefront, and later west to Kedzie Avenue, and Lime would be allowed to put only 4% of its scooter fleet inside it. Some alderpeople have used the debate to raise safety complaints and bikes and scooters cluttering sidewalks; others see it as a way to grow a publicly owned system. Both services keep growing. Divvy logged 6.86 million trips in 2025, an all-time high, and has already passed that with 7.5 million through November, including a record 47,726 rides on Aug. 8. Lime says its Chicago users took about 6.1 million rides last year, all on scooters, and more than 6.2 million so far this year.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/12/08/divvy-contract-extension-stalls-ahead-of-final-council-vote/", note:"Dec. 8, from City Hall: the deferral, the contract terms, Lime's objection and both systems' ride counts."}
  ],
  verdict:"One outlet. The vote was delayed rather than defeated, and Lime's ride figures come from Lime."
},
{
  id:"woodruff-ui-president", cats:["education","us"], lead:["education"], locs:["champaign","il"],
  tags:["college","education"],
  headline:"The U. of I. System's next president says she will fight to restore research funding",
  dek:"Trustees approved Teresa Woodruff's appointment Monday. She succeeds Timothy Killeen on July 1, 2027, as the first woman to lead the system in its almost 160 years.",
  body:"Woodruff is a reproductive science scholar who has held positions at Northwestern and Michigan State, including interim president of Michigan State from 2022 to 2024, and she will stay on the Michigan State faculty until July. In a Q&A with The Daily Illini she said advocacy has to run \"across different length scales\" -- the state, Washington and private foundations -- because \"we can't just be the NIH.\" As a researcher who holds grants herself, she said, \"I will be very, very determined to make the arguments that are necessary to restore funding -- full funding -- for the research that is, every day, enabling healthier communities.\" On being the system's first woman president, she said she is humbled, and hopes others \"see (the) line of sight\" and decide they would like to lead too. She praised Killeen's record on economic development, naming nearly $25 billion in impact for Illinois, and on international students, research and the arts, and on student numbers, affordability and opportunity. She said Urbana chancellor Charles Lee Isbell Jr. sets the agenda on that campus and makes persuasive arguments for engineering and quantum, and that balancing the sciences with the humanities is a priority \"without a doubt.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/administration/2026/12/07/qa-woodruff-president/", note:"Dec. 7: the trustees' approval and the paper's own interview, which it says it edited for length and clarity."}
  ],
  verdict:"One outlet, the student paper's own interview. Her answers describe plans, not decisions, and the interview was edited by the paper."
},
{
  id:"ivisic-shoulder", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"Illinois center Zvonimir Ivišić will miss the Big Ten opener at Minnesota with a shoulder injury",
  dek:"Brad Underwood said Monday that a shoulder injury will sideline the fifth-year center \"for a short time, I think.\" He left Friday's win over UConn after four minutes and came back to the bench in a sling.",
  body:"\"He's got a shoulder injury that will sideline him for a short time, I think,\" Underwood said before practice. \"We'll see how it progresses.\" Ivišić is averaging 4.4 points, 4.5 rebounds and 1.4 blocks in 12.9 minutes a game off the bench, and his shooting has been cold: he has made 2 of 18 three-point attempts this season. The injury comes right after sophomore forward David Mirković got back on the court. Underwood said Mirković is fully healthy and \"feels good\" after his season debut, and Illinois used him at center against UConn once Ivišić was out, which may continue while the backup five is hurt. \"I think the one thing that (Mirković playing center) does is create some different matchup opportunities,\" Underwood said. \"He's very solid defensively, so I don't ever worry on that end... he's a 40% 3-point shooter, so you kind of have to pick your poison.\" Illinois was due to tip off at Minnesota at 6 p.m. Tuesday, after this edition was written.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/12/07/zvonimir-ivisic-right-shoulder-injury/", note:"Dec. 7: Underwood's remarks before practice, Ivišić's numbers and Mirković's return."}
  ],
  verdict:"One outlet, the student paper, quoting the coach directly. No return date was given, and the Minnesota game had not been played when either the story or this edition was written."
},
{
  id:"dixon-all-big-ten", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Collin Dixon made All-Big Ten first team after breaking Illinois's season receiving touchdown record",
  dek:"The senior receiver's 14 receiving touchdowns passed Pat Bryant, Brandon Lloyd and David Williams.",
  body:"Both the coaches and the media picked Dixon for the first team. He finished second in the conference in receptions, tied for second in touchdowns and third in yards. His 1,179 receiving yards rank third in Illinois history and his 88 catches fourth for a single season. He scored seven touchdowns in the first three games, which The Daily Illini reports no Big Ten receiver had done since 2004, and his three against Duke tied the program record for one game; his seventh, against Southern Illinois, broke the record for receiving touchdowns at Gies Memorial Stadium. He is one of 13 semifinalists for the Biletnikoff Award, given each year to the best receiver in college football, and ranks in the national top 10 in yards, touchdowns and receptions. He joins Ohio State's Jeremiah Smith and Indiana's Charlie Becker as first-team receivers. Smith led the Big Ten in nearly every receiving category, and Becker edged Dixon in yards and matched his 14 touchdowns after scoring in the Big Ten Championship game.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/12/08/collin-dixon-all-big-ten/", note:"Dec. 8: the first-team selection and Dixon's season and program records."}
  ],
  verdict:"One outlet, the student paper, using conference honors and program records."
}
],
quiz: [
{
  story:"aoc-senate-run",
  question:"What did Alexandria Ocasio-Cortez give up by running for the Senate in 2028?",
  choices:["Her House seat, which she resigned the same day", "A presidential campaign she had been weighing", "A run for governor of New York", "Her role as Democratic Caucus vice chair"],
  answer:1,
  why:"The AP reports she is forgoing a presidential campaign, which leaves an opening on the party's left. She is the first candidate in the race for Chuck Schumer's seat."
},
{
  story:"afd-saxony-anhalt",
  question:"How did the AfD's Ulrich Siegmund become governor of Saxony-Anhalt with only 39 of the parliament's 83 seats?",
  choices:["A coalition deal with Chancellor Merz's party", "A court ordered the parliament to seat him", "Five lawmakers from other parties voted for him in a secret ballot", "The other parties fielded no candidate against him"],
  answer:2,
  why:"He lost the first round by a single vote and won the second with 44, so if all 39 AfD members backed him he also won over five lawmakers from other parties. Other parties did field candidates against him."
},
{
  story:"eeoc-eeo1-rescinded",
  question:"What did the EEOC vote 2-1 to stop collecting?",
  choices:["The race, ethnicity and sex of large companies' workers, by job category", "Every company's full payroll records", "The names of workers who file discrimination complaints", "Union membership rolls at federal agencies"],
  answer:0,
  why:"The annual EEO-1 collection began in 1966 and was used to find where people of color and women were not being hired or promoted. Chair Andrea Lucas says the agency can still subpoena demographic data during an investigation."
},
{
  story:"cpl-vacancies",
  question:"How many full-time budgeted jobs were unfilled at the Chicago Public Library on Nov. 30?",
  choices:["Nine", "53", "111", "Just over 300"],
  answer:2,
  why:"Vacancies stood at 111, and the library's own 2026 hiring plan had marked 53 positions \"not to be filled.\" The library says it has hired more than 150 staff this year, 105 of them part-time."
},
{
  story:"arctic-report-card",
  question:"Who paid to finish this year's Arctic Report Card after NOAA ended its 20-year partnership?",
  choices:["The state of Alaska", "The American Geophysical Union", "NASA, which took over the contract", "Nobody: the report was not published this year"],
  answer:1,
  why:"The American Geophysical Union stepped in, and its president said that \"with the federal government leaving a vacuum like that, we knew we had to step in.\" The report came out Tuesday, and private funding covers the next two."
}
]
};

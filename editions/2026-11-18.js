/* The Thread, edition of Wednesday, Nov 18, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-18",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Iran widened its Gulf attacks to a U.S. air base in Kuwait while Trump landed in Shenzhen and added a one-on-one with Putin to his meetings with Xi, with a series of U.S. computer outages overshadowing the trip. At home, House Democrats nominated Hakeem Jeffries for speaker and Anthropic priced the largest initial public offering on record.",
stories: [
{
  id:"iran-gulf-attacks", cats:["top","world"], lead:["top","world"], region:"mideast",
  tags:["mideast","military","energy"],
  headline:"Iran widened its Gulf attacks to a U.S. air base in Kuwait and sites in Bahrain",
  dek:"They appeared to answer a U.S. fighter jet's attack on a Revolutionary Guard missile site in the Strait of Hormuz the day before.",
  body:"Iran's military fired at air defense systems and at drone and missile launch platforms at the Ali Al Salem air base in Kuwait early Wednesday, according to a report on Iran's state broadcaster. Kuwait's military said its air defenses intercepted drone attacks and did not immediately report damage; the Kuwaiti Foreign Ministry called the repeated attacks \"criminal.\" Bahrain's Interior Ministry twice told people to take shelter before issuing an all clear, and its military said it intercepted a number of attacks without giving details on damage or casualties. The U.S. strike that preceded it hit a missile launch site on Qeshm Island on Tuesday, itself retaliation for an Iranian attack on an American radar installation in Bahrain earlier that day. The war is nearly nine months old. Iran said its recent attacks, including earlier ones on U.S. facilities in Bahrain, were a response to American drone surveillance and an attack on Iranian communications towers. Danny Citrinowicz of Israel's Institute for National Security Studies wrote that Iran \"appears to be pursuing a strategy of deliberate, calibrated escalation\" whose objective is \"not necessarily to trigger an all-out war\" but to raise the military, economic and political cost of the U.S. naval blockade. Trump has said new strikes are highly unlikely while sending a third aircraft carrier and thousands more troops to the region.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/iran-widens-gulf-attacks-by-targeting-u-s-air-base-in-kuwait-and-sites-in-bahrain", note:"Nov. 18, from Cairo: the attacks on Kuwait and Bahrain, each government's account and two analysts' assessments."}
  ],
  verdict:"One outlet (an AP report). What was fired and what was hit comes from Iran's state broadcaster and from the Kuwaiti and Bahraini militaries, each describing its own side, and neither has given a damage assessment. The AP describes the strikes only as appearing to be retaliation, and Iran gives reasons of its own. The pattern of escalation is an analyst's reading, not a fact."
},
{
  id:"trump-shenzhen-putin", cats:["top","world","politics"], lead:[], region:"asia",
  tags:["world","diplomacy","military"],
  headline:"Trump landed in Shenzhen and added a one-on-one with Putin to his meetings with Xi",
  dek:"It would be their first talks since Alaska last year. A U.S. official confirmed it anonymously.",
  body:"The separate meeting is planned for Thursday, on top of an already scheduled three-way meeting with Xi Jinping, and the exact timing was unclear. Trump said he plans to use the joint meeting to discuss limiting nuclear weapons and ending the war in Ukraine. His aides had told reporters before the trip that Ukraine would not be on the agenda, but Trump said Tuesday that the deaths of tens of thousands of Russian troops every month had created an opening: \"I think it's very close to getting it done.\" Analysts expect no substantive breakthroughs. Xi greeted Trump on the tarmac in a handshake that became a hug, reciprocating a gesture from Xi's September state visit to Washington; he did not greet Putin at the airport. The trip has been overshadowed by outages at Microsoft, the FAA, JPMorgan Chase and the National Security Agency's communications network. Trump had called them \"fine,\" a consequence of being a country that is \"big and powerful,\" before Secretary of State Marco Rubio said there was \"zero\" evidence they were connected or tied to rival nations or criminals.",
  fc:"warn", fcLabel:"Same wire service",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6045518", note:"Nov. 18, from Shenzhen: the added Putin meeting, Trump's remarks and Rubio on the outages."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/trump-plans-to-meet-separately-with-putin-on-his-china-trip-in-addition-to-their-3-way-talks-with-xi", note:"Nov. 18: the same AP report, carrying the same quotes and the APEC arrival."}
  ],
  verdict:"Two outlets, but not independent: NPR is carrying the same Associated Press story PBS ran, so this is one source. The Putin meeting itself rests on a U.S. official who spoke anonymously because the plans were not yet public."
},
{
  id:"jeffries-nominated-speaker", cats:["top","politics"], lead:["politics"], nat:true,
  tags:["congress","us-politics"],
  headline:"House Democrats nominated Hakeem Jeffries for speaker, 251 to 11",
  dek:"He ran unopposed and would be the first Black speaker. The floor vote comes Jan. 3.",
  body:"Wednesday's closed-door vote starts the formal process; the full House votes when the new Congress convenes. Jeffries built his remarks around the cost of living, saying Democrats would fight to lower the price of groceries, gas, housing and health care, and promised oversight in the face of what he called \"unprecedented corruption\" — \"not for partisan reasons but for patriotic ones.\" The 11 votes against him included newly elected members, some backed by the Democratic Socialists of America, who said in a statement that talks with Jeffries on their priorities had made \"meaningful progress\" but were unfinished: \"our vote in caucus today was no.\" Some in the party's left-most flank have pushed for votes on Medicare for All and on blocking offensive weapons transfers to Israel. Democrats are set to control at least 257 seats, a margin that gives Jeffries room to lose some of his own side — unlike House Republicans four years ago, when multiple candidates failed to secure a majority before the party settled on Mike Johnson. He would lead a trio of firsts with Katherine Clark as majority leader and Pete Aguilar as majority whip, both also unopposed.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6043183", note:"Nov. 18: the 251-11 tally, Jeffries's remarks and the members who voted against him."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/democrats-nominate-hakeem-jeffries-to-become-house-speaker-a-historic-first", note:"Nov. 18: the nomination, the Jan. 3 floor vote and the Clark and Aguilar nominations."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an Associated Press report, agree that Jeffries was nominated unopposed and that the floor vote is Jan. 3. The 251-11 tally, the statement from the members who voted no and the 257-seat figure come from NPR alone, and several races are still undecided."
},
{
  id:"anthropic-ipo", cats:["top","business","tech"], lead:["business","tech"], nat:true,
  tags:["markets","ai","tech"],
  headline:"Anthropic priced the biggest IPO on record at $83 a share",
  dek:"About $81 billion raised in all, at a valuation of $1.5 trillion. Trading starts Thursday as ANT.",
  body:"The company sold more than 956 million shares, raising around $79.4 billion, and selling stockholders sold more than 23 million more, bringing the total past $81 billion. That is above the roughly $75 billion SpaceX raised in June. Both the price and the number of shares beat the plan in the listing prospectus, which targeted 825 million shares at $70 to $78, and the offering was oversubscribed despite worry about an AI bubble and volatility in tech stocks. \"The pricing shows strong demand among investors,\" said Dan Ives of Yorkville Ives & Co. The filings also show the strain underneath: Anthropic has taken on $6.2 billion in debt it calls \"substantial,\" is unprofitable under standard accounting rules, and has signed leases and other deals committing it to $900 billion on computing power and infrastructure in coming years, $70 billion of that in the next 12 months. An IPO raises money without borrowing more, and borrowing has grown more expensive. Its rival OpenAI does not plan to go public until next year.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6046212", note:"Nov. 18: the share count and price, the $79.4 billion and $81.3 billion figures and the comparison with SpaceX."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/anthropic-prices-its-ipo-at-83-per-share-valuing-the-ai-giant-at-1-5-trillion", note:"Nov. 18, from Oakland: the $1.5 trillion valuation, the debt and spending commitments and Ives's comment."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an Associated Press report, and they agree on the price and the record. NPR discloses in its story that Anthropic is one of its financial supporters. The totals differ slightly between them ($81.3 billion and $81 billion), and the $1.5 trillion valuation is the AP's figure."
},
{
  id:"peltola-wins-alaska", cats:["politics","us"], lead:[], nat:true,
  tags:["elections","us-politics"],
  headline:"Mary Peltola won Alaska's Senate seat, the last Senate race to be settled",
  dek:"Democrats end the midterms with 56 seats after flipping nine held by Republicans.",
  body:"Peltola beat two-term Republican Sen. Dan Sullivan in a state Trump won repeatedly by wide margins, completing a comeback after she lost Alaska's lone House seat in 2024. She was the first Alaska Native to serve in Congress. Her party also won in South Carolina, Texas, Kansas and Mississippi. \"Over the course of this campaign I've spoken with elders in tears about empty fish racks; families struggling to find housing they can afford; and parents in the Bush faced with the impossible choice of heating their homes or putting food on the table,\" she said in a statement. In the campaign's final stretch she faced an allegation, first reported by The New York Times, that her team helped recruit a retired teacher named Dan J. Sullivan to run and siphon votes from the incumbent. Peltola denied knowing of any other candidate, and Dan J. Sullivan denied any contact with her campaign. Trump called for her prosecution, and the Justice Department filed a suit he said he ordered, seeking to block certification if the incumbent lost; Peltola called it \"flagrant corruption.\" A federal judge dismissed that case and the department appealed, and it has confirmed a criminal investigation without saying what crimes it is looking into. Alaskans also elected a Democratic governor for the first time since 1998.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/democrat-mary-peltola-wins-alaska-senate-seat-beating-republican-incumbent-dan-sullivan", note:"Nov. 18, from Juneau: the result, the 56-44 Senate, Peltola's statement and the recruitment allegation."}
  ],
  verdict:"One outlet (an AP report). The recruitment allegation is unproven, rests on New York Times reporting built partly on a fired campaign manager who later tried to recant, and is denied by both people named. Sullivan's campaign did not respond to the AP."
},
{
  id:"duffy-blames-l3harris", cats:["us","politics"], lead:["us"], nat:true,
  tags:["travel","transit","public-safety"],
  headline:"Duffy kept blaming the FAA's contractor for the ground stop, though the cause is still unknown",
  dek:"The FAA's own administrator told people to blame him instead.",
  body:"Transportation Secretary Sean Duffy said on Wednesday that a contractor failed to identify and isolate the router problem quickly enough. \"The monitoring of the network matters,\" he said. L3Harris owns and maintains the FAA's telecommunications network and was replacing a section of old copper wire in Arkansas with fiber. Officials have said a Juniper router installed at El Dorado began sending thousands of inquiries every few seconds, overwhelming older parts of the network and leaving radar and communications signals inconsistent at 17 of the 22 key air traffic control centers, so the FAA grounded flights for more than four hours — only the second nationwide ground stop since Sept. 11, 2001. New installations of the same routers are paused and the function linked to the outage has been disabled. But the FAA gave no update on its investigation, and it is still unexplained why this device behaved differently from those in 68 completed copper-to-fiber projects. Officials have suggested the router may have been configured incorrectly, though FAA Administrator Bryan Bedford has said the technician who did the work was a highly trained Air Force veteran who had done the same job dozens of times. Bedford also took a different line from Duffy on blame: \"I am the chief accountability officer. I take full responsibility for it. I wish people would lay off the secretary.\" L3Harris declined to say more.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/dot-secretary-sean-duffy-keeps-blaming-l3harris-after-faa-ground-stop-even-as-cause-remains-unknown", note:"Nov. 18: Duffy's remarks, Bedford's response, the router account and the unanswered questions."}
  ],
  verdict:"One outlet (an AP report). No root cause has been determined: the misconfiguration theory is a suggestion by officials, and the contractor has not answered it publicly."
},
{
  id:"nvidia-board-rejects-huang", cats:["tech","business"], lead:[],
  tags:["ai","tech","markets"],
  headline:"Nvidia's chairman said the board does not intend to bring Jensen Huang back",
  dek:"Hours earlier, Huang had said he would return if the board invited him.",
  body:"Chairman Harvey Jones said on Tuesday that the board of directors does not intend to reinstate Huang as chief executive. It came the same day as Huang's first public statement since he abruptly left the company last week, after revelations of an extramarital affair with a woman alleged to be a Chinese spy. In a social media post he said that if the board decided his return was in the best interest of shareholders, employees, the company and the country, he would be \"honored to answer these calls,\" and he acknowledged making \"serious mistakes\" in his personal life. Also on Tuesday, key House lawmakers said Huang had voluntarily agreed to sit for transcribed interviews.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/nvidia-chair-says-board-does-not-intend-to-reinstate-jensen-huang-as-ceo", note:"Nov. 17: Jones's statement, Huang's post and the agreement to be interviewed by House lawmakers."}
  ],
  verdict:"One outlet (a short AP report), and it is a statement of intent rather than a decision taken. That the woman was a Chinese agent remains an allegation, and this short report carries no response from her or from Beijing."
},
{
  id:"hegseth-venezuela-deal", cats:["world","politics"], lead:[], region:"americas",
  tags:["americas","military","energy"],
  headline:"Hegseth said the U.S. and Venezuela signed a deal to restore military ties",
  dek:"Joint training, intelligence sharing and equipment — with almost no details given.",
  body:"The Defense Secretary announced the agreement in Caracas on Wednesday while visiting Venezuela's interim leaders, and said the country \"has gone from our most aggressive regional threat to a compliant security partner\" since U.S. forces captured then-President Nicolás Maduro in January. He praised \"close cooperation\" with acting President Delcy Rodríguez that let officials \"stabilize Venezuela and rid it of narco-terrorists once and for all.\" He offered few specifics on what the agreement would entail, going no further than the two militaries \"training together, partnering together, sharing intelligence, more defense equipment and capabilities together,\" and the Pentagon did not immediately offer more. Rodríguez said she hoped cooperation \"can be brought to its highest possible level.\" He also praised the separate oil deal, which Trump said in August that Hegseth had helped broker, under which the U.S. takes control of some Venezuelan reserves, saying it \"makes the Strait of Hormuz a non-factor for the Western Hemisphere.\" Rodr\u00edguez, a Maduro ally, took over after Maduro's capture and has gone on acting as head of state even though her court-allowed term expired in July. In the audience was Alejandro Betancourt, whose North American Blue Energy Partners is the second-largest oil operator in Venezuela and a party to that agreement.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/hegseth-meets-with-venezuelan-interim-leaders-in-latest-trump-cabinet-visit-since-maduros-ouster", note:"Nov. 18, from Caracas: the announcement, Hegseth's and Rodríguez's remarks and the oil deal context."}
  ],
  verdict:"One outlet (an AP report). The deal's terms have not been released and the Pentagon would not expand on them, so the only description of it is Hegseth's, and the Pentagon had not offered more when the story was filed. His account of Venezuela's transformation is the U.S. government's characterization."
},
{
  id:"overdose-deaths-credit", cats:["health"], lead:["health"], nat:true,
  tags:["health","public-health"],
  headline:"Overdose deaths are at a decade low, and the White House overstated its share of the credit",
  dek:"The decline began in 2023 and has run for at least 39 months, not the 18 the White House claimed.",
  body:"CDC data show U.S. drug deaths at their lowest in roughly a decade, which the White House said amounts to nearly 50,000 lives saved a year. \"The historic decline in drug overdose deaths demonstrates that America is unequivocally winning the fight against illicit drugs,\" said Sara Carter, who directs the Office of National Drug Control Policy, crediting tighter border security and the dismantling of \"narco-terrorist\" organizations and citing a roughly 41.5% drop from the peak under the previous administration. Drug policy researchers say the claim about timing and cause is misleading: the fall started under Biden, and most of it happened before Trump returned to office. \"Since the spring of 2023, we have seen a steady decline in overdose deaths,\" said Vanda Felbab-Brown of the Brookings Institution. \"The fact that it has been sustained is very important.\" By the time Biden left office, fatal overdoses had already dropped by about a third. Nabarun Dasgupta, a street drug researcher at the University of North Carolina at Chapel Hill and among the first to spot the decline, said it began in some regions as early as 2021 and fell fastest from early 2024 through spring 2025. Both researchers said the improvement has continued under Trump, and they put the biggest gains down to better medical care and wider access to the overdose reversal drug naloxone. Carter, for her part, blamed Biden for the surge in fentanyl deaths and said his administration deserves no credit for its public health response.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6044209", note:"Nov. 18: the CDC figures, Carter's statement and two researchers' accounts of when the decline began."}
  ],
  verdict:"One outlet. The dispute is over credit and timing; nobody quoted questions that deaths have fallen. The 39-month figure and the comparison with the White House's 18 months are NPR's reading of CDC data."
},
{
  id:"voyager-light-day", cats:["tech"], lead:[],
  tags:["space","science"],
  headline:"Voyager 1 became the first human-made object a light-day from Earth",
  dek:"Sixteen billion miles, nearly 50 years after it launched.",
  body:"NASA's probe passed the mark on Wednesday. \"To put this in some perspective, the sun is about eight light-minutes away from the Earth,\" said Jason Rhodes, chief scientist for astrophysics at NASA's Jet Propulsion Laboratory. Voyager 1 and its sister craft Voyager 2 left in 1977 to study Jupiter, Saturn, Uranus and Neptune and their moons; a rare planetary alignment let NASA plot a route that needed little fuel, using the planets' gravity to slingshot the probes onward. They sent back the first close images of the outer planets and revealed, among much else, that Jupiter's Great Red Spot is an enormous storm system. The two parted ways in 1980 after Saturn, Voyager 2 going on to Uranus and Neptune while Voyager 1 began the long trip out of the solar system that it is still making. Each carries a Golden Record, a 12-inch phonograph record of images and sounds of Earth.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour", url:"https://www.pbs.org/newshour/science/voyager-1-is-now-a-light-day-from-earth-heres-what-to-know-about-nasas-longest-running-mission", note:"Nov. 18: the milestone, Rhodes's comparison and the mission's history."}
  ],
  verdict:"One outlet. This is a milestone rather than a discovery: nothing new was found, and the only expert quoted works for NASA's Jet Propulsion Laboratory."
},
{
  id:"gta-vi-arrives", cats:["culture","tech"], lead:["culture"],
  tags:["gaming","tech"],
  headline:"Grand Theft Auto VI arrived after a 13-year wait",
  dek:"A 212-gigabyte download, unlocking at midnight local time, with New Zealand among the first to play.",
  body:"The game became playable at midnight in each time zone on PlayStation 5 and Xbox Series X|S, so players in Asia and the Pacific started hours before the United States. Internet providers braced for the traffic. \"The game file size at 212 gigabytes is unprecedented,\" said Kurt Rodgers, network strategy manager for Chorus New Zealand — more than a quarter of an average household's data for a whole month, arriving at once. In Wellington, Adam Simmons, 50, started it in his living room with the volume down to avoid waking his wife and daughters, and came away impressed after half an hour: \"You really feel like you are in a world.\" The release tests whether Rockstar Games can follow one of the bestselling games ever made with another. NPR's reviewer, Jason Sheehan, called it at once a grounded love story, a gonzo crime thriller and a gaming triumph, following Lucia Caminos and a second lead around Vice City.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/arts/grand-theft-auto-vi-arrives-with-enormous-hype-and-expectations-after-13-year-wait", note:"Nov. 18, from Los Angeles: the release timing, the file size and the players interviewed in New Zealand."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040326", note:"Nov. 18: NPR's own review, including the setting and the two lead characters."}
  ],
  verdict:"Two independent outlets: an Associated Press report on the release and NPR's own review. What the game is like is one critic's judgment, not a fact two outlets confirmed."
},
{
  id:"chicago-millionaires-tax", cats:["politics","business"], lead:[], locs:["chicago","il"],
  tags:["state-politics","local-gov","economy"],
  headline:"The City Council unanimously asked Springfield for a millionaires tax",
  dek:"The resolution is symbolic: changing the state income tax needs a constitutional amendment.",
  body:"The unanimous vote on Wednesday calls on the Illinois General Assembly to adopt a statewide tax on income over $1 million, two weeks after Chicago voters backed the idea in non-binding referendums. Eighty percent of voters supported a Cook County-wide question on Nov. 3 asking whether the state should impose a 3% millionaire \"surcharge\" and split the proceeds between property tax relief and school funding; a separate question from the Chicago school board, asking more broadly whether millionaires should be taxed more, also passed. None of it changes the law. Altering the state's income tax structure requires lawmakers to propose a constitutional amendment, which then has to win a binding statewide referendum — the route a graduated income tax took in 2020, when voters rejected it. A billionaires tax in California was voted down this month. The idea has been discussed in Illinois for years and has gained support recently, but an attempt to move it in Springfield earlier this year went nowhere, and legislative leaders have not signaled that they plan to take up debate on it during the veto session, which runs to early December. Mayor Brandon Johnson said that if alderpeople were serious about new revenue from the wealthy they could act immediately on the corporate head tax in his 2027 budget, and Ald. Rossana Rodr\u00edguez-S\u00e1nchez called the vote \"an opportunistic attempt for my colleagues to brand themselves as progressive... without actually having to do it.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/18/millionaires-tax-passes-council-50-0-weeks-after-voters-give-it-overwhelming-approval/", note:"Nov. 18, from City Hall: the vote, the referendum results and what it would take to change the tax."}
  ],
  verdict:"One outlet. Block Club says plainly that the vote triggers no action on its own, and no state lawmaker is quoted committing to the idea."
},
{
  id:"chicago-finance-probe", cats:["politics"], lead:[], locs:["chicago"],
  tags:["local-gov","economy"],
  headline:"Alderpeople voted 45-5 for an outside review of Chicago's finances",
  dek:"The city's chief financial officer resigned five days earlier, saying staying would compromise her integrity.",
  body:"The measure lets the council's finance chair, Ald. Pat Dowell (3rd), hire \"professional services firms\" to review \"statements regarding the city's financial condition.\" Chief Financial Officer Ashlee Gabrysch quit on Friday after three months in the job, saying that \"to continue in this role would be to compromise my integrity and professional obligations\" after she disagreed with Mayor Brandon Johnson's characterizations of his proposed budget fixes. \"As my mother used to say, 'Where there's smoke, there's fire,'\" Dowell said. \"The City Council must know the unvarnished truth about our city's finances and operations.\" The five votes against came from Alds. William Hall (6th), David Moore (17th), Byron Sigcho-Lopez (25th), Jason Ervin (28th) and Rossana Rodriguez-Sanchez (33rd). Gabrysch was the third person in the job in under a year, and she left in the middle of a stalemate between Johnson and a council majority set on blocking parts of his 2027 budget, with Gabrysch and other administration officials at odds over how much of his plan is a structural fix rather than a one-time one. The mayor's office said she had been \"largely absent\" while the budget was prepared and had tried to make a $75 million pension payment without \"proper legal authority\"; Gabrysch called that an attempt to deflect, and told the Sun-Times she made the payment after the council approved it and that the administration knew what she was doing. Johnson called her departure a personnel decision that did not work out: \"This clearly was not the right fit.\" Dowell stressed the review will not be a comprehensive audit, while signaling the council could use subpoenas to make officials testify.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"Block Club Chicago", url:"https://blockclubchicago.org/2026/11/18/council-approves-probe-of-city-finances-after-johnsons-top-financial-officer-quits-in-protest/", note:"Nov. 18, from City Hall: the 45-5 vote, Gabrysch's resignation statement, Dowell's remarks and the mayor's office's response."}
  ],
  verdict:"One outlet. Why Gabrysch left is contested, and the story carries both sides' statements; no independent account of the city's finances exists yet, which is what the review is for."
},
{
  id:"illini-stojakovic-duke", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini","college"],
  headline:"Andrej Stojaković scored 46 as No. 10 Illinois beat No. 5 Duke 99-78",
  dek:"The most points any visiting player has scored at Cameron Indoor Stadium.",
  body:"Illinois, now 4-1, won at Duke, now 3-2, on Tuesday night in front of a sold-out crowd. The senior wing shot 14-for-21 from the field, turned the ball over twice in 34 minutes and took 20 free throws. \"For us it was a must-win,\" Stojaković said. \"The way we approached the Texas Tech game (was) completely different, and this is how it needs to be the rest of the year: this high standard.\" Freshman guard Quentin Coleman took 15 free throws of his own; both players drove at the rim and hunted one-on-one matchups instead of the fast-paced, ball-swinging offense Illinois usually runs. \"It's a night we didn't set any ball screens and hunted matchups and opportunities,\" Brad Underwood said. \"And it's something we haven't been doing, is getting to the foul line.\" Illinois also out-rebounded Duke by 20, including 18 to 10 on the offensive glass, holding Duke's Patrick Ngongba II and Joaquim Boumtje Boumtje to nine rebounds between them.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/18/stojakovics-46-over-duke/", note:"Nov. 18: the score, Stojaković's shooting line, the rebounding margin and remarks from Stojaković and Underwood."}
  ],
  verdict:"One outlet, the student paper that covered the game. The Cameron Indoor scoring record is the paper's claim and is not sourced in the story."
},
{
  id:"bashir-uw-madison", cats:["education"], lead:["education"], locs:["champaign"],
  tags:["education","college"],
  headline:"Illinois's engineering dean, Rashid Bashir, will be UW-Madison's next chancellor",
  dek:"He starts around Feb. 15, 2027, chosen over Illinois's own provost and UConn's president.",
  body:"The University of Wisconsin-Madison announced the appointment on Wednesday, and its Board of Regents met that morning and approved it unanimously. The other finalists were University of Illinois Provost John Coleman and University of Connecticut President Radenka Maric. Interim chancellor Eric Wilcots stays until Bashir arrives. \"Dr. Bashir is exactly the leader for this moment,\" Regent Amy Bogost said in the press release. \"He is an exceptional scientist and accomplished leader whose own journey embodies the promise of the American Dream.\" Bashir said he wanted to \"give back... through service leadership, with empathy, kindness and community-building.\" He is originally from Pakistan and moved to the United States at 15, and took his bachelor's degree at Texas Tech and his master's and doctorate at Purdue, all in electrical engineering. He came to Illinois in 2007 to run the Holonyak Micro and Nanotechnology Laboratory and has since been head of bioengineering, vice chancellor for Chicago strategic partnerships and dean of engineering. He holds more than 65 patents and has written or co-written more than 340 journal papers. Undergraduate enrollment in his college is up 35% since 2018 and research spending 61.9%, and he helped launch the Carle Illinois College of Medicine.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/administration/2026/11/18/dean-bashir-uw-madison/", note:"Nov. 18: the appointment, the other finalists, the start date and Bashir's background and record as dean."}
  ],
  verdict:"One outlet, the student paper. The quotes from Bogost and Bashir come from UW-Madison's press release; the paper does not say where the patent count or the growth figures come from."
}
]
};

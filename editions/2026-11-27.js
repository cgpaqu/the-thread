/* The Thread, edition of Friday, Nov 27, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-27",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "The Thanksgiving storm peaked at more than 980,000 customers without power before crews began restoring it, and the Macy's parade was being set up for Saturday. The Supreme Court will soon consider whether a president can suspend asylum on his own, after nearly two years in which the administration has barred claims at the border and cancelled thousands of pending applications.",
stories: [
{
  id:"trump-asylum-supreme-court", cats:["top","us","politics"], lead:["top","politics"], nat:true,
  tags:["immigration","courts","us-politics"],
  headline:"Critics say asylum has effectively stopped. The Supreme Court will consider whether it was lawful",
  dek:"Claims barred at the border, thousands of pending applications cancelled, the immigration courts remade by mass firings.",
  body:"For nearly two years the administration has prohibited asylum claims at the U.S.-Mexico border, cancelled thousands of pending applications and overhauled the immigration court system with mass firings. Critics say the combination has shut down what was a vital route for people fleeing persecution or danger, stripped asylum seekers of basic due process and turned the immigration courts into a deportation arm of Immigration and Customs Enforcement. The case now heading for the high court challenges the proclamation that took effect within hours of Trump returning to office, and the question it puts is narrow and large at once: whether a president can go around Congress and existing federal immigration law to suspend access to asylum on his own. In its filings the administration has argued the proclamation is necessary. Two lower federal courts have already rejected the administration's argument, and the ban has stayed largely in place meanwhile. It is the latest of several challenges to the administration's immigration policy to reach the court. NPR also reports the other side of the ledger: Border Patrol apprehensions have fallen to a record low, a 95% decline, and the Heritage Foundation's Simon Hankinson argues most arrivals do not qualify for asylum anyway.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037854", note:"Nov. 27: NPR's own reporting on the scope of the changes over two years, the question the Supreme Court will take up and the administration's position in its filings."}
  ],
  verdict:"One outlet. The characterization that asylum has effectively ended is critics' and NPR's, not a finding: the same article reports a 94% denial rate in June, so approvals are very low rather than zero. The administration says the proclamation is a necessary protection against what it calls an invasion. The court has not heard the case, so nothing here is decided."
},
{
  id:"storm-cleanup", cats:["top","us","climate"], lead:["us","climate"], nat:true,
  tags:["weather","travel","climate"],
  headline:"The storm peaked near a million customers without power, and the cleanup began",
  dek:"More than 400 flights cancelled and over 2,000 delayed on Thursday. Water rescues from New York to Virginia.",
  body:"At the peak more than 980,000 people in New York, Pennsylvania, New Jersey and elsewhere had no electricity, and Missouri also suffered blackouts after heavy snow; power was partly restored by early Friday, and the AP says outages had fallen by half by Friday afternoon. NPR reports more than 400 flights cancelled and more than two thousand delayed on Thursday, in one of the busiest travel weeks of the year, with driving made hard by heavy rain, snow and ice. Flooding hit Old Town Alexandria in Virginia and Atlantic City, where city authorities said some low-lying areas took close to two to three feet of water. The AP reports the storms downed trees and power lines and prompted water rescues from New York to Virginia, that wet snow fell as far south as the Tennessee Valley and freezing rain crossed northern New England, and that another system brought rain to coastal Oregon with more snow forecast in the Cascades and the mountain passes of Montana and Wyoming. Conditions were expected to improve across the eastern United States on Friday, though the National Weather Service said \"this huge system will take some time to weaken,\" with coastal flood warnings still posted. In New York, crews were preparing to run the Macy's parade on Saturday after what the AP calls an unprecedented postponement.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6054884", note:"Nov. 27: NPR's own account of the peak outage figure, the flight cancellations and delays, and the flooding in Alexandria and Atlantic City."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/heavy-rain-winds-down-as-power-remains-out-for-hundreds-of-thousands-on-the-east-coast", note:"Nov. 27, updated 4:02 p.m.: the water rescues, the snow and freezing rain across other regions, the Weather Service assessment and the parade preparations."}
  ],
  verdict:"Two independent outlets, NPR's own reporting and an AP report, agreeing on the scale and the recovery. The outage figures are peaks rather than current counts, and the two outlets differ on the peak: NPR says more than 980,000 and the AP, citing poweroutage.us, more than 900,000. The flight numbers are Thursday's, and both were filed while coastal flood warnings were still in force."
},
{
  id:"black-friday-record", cats:["top","business"], lead:["business"], nat:true,
  tags:["economy","personal-finance","smallbiz"],
  headline:"A line formed at Macy's before sunrise, with weeks of discounts already gone by",
  dek:"Black Friday still draws more foot traffic than any other day, according to a retail technology firm.",
  body:"Shoppers moved from Thanksgiving tables to the shops despite the weather that had delayed the Macy's parade in New York and set off flood alerts in Southern California. The AP calls Black Friday the industry's Super Bowl: it produces more foot traffic in physical stores than any other day of the year, according to Sensormatic Solutions, even against e-commerce and the steep online discounts brands now roll out weeks ahead. Enough traditionalists still want to be there early that a line formed outside Macy's Herald Square in Manhattan before sunrise. Among them were Nita Lawrence and her two nieces, visiting from Miami and disappointed that the parade had moved to Saturday because of Thursday's high wind warnings; they took consolation in exploring promotions that included handbags at 25% to 40% off and sneakers down 20% to 50%. The AP's wider context is the economy around the shopping: Adobe recorded $7.1 billion spent online on Thanksgiving, the National Retail Federation forecasts $1.01 trillion for the season, and inflation and gas prices tied to the war with Iran are pressing on shoppers, some of whom told the AP there was nothing left to save. One shopper who expected mayhem at Macy's found the crowds calm.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/economy/before-sunrise-at-macys-a-familiar-black-friday-ritual-returns-despite-weeks-of-online-deals", note:"Nov. 27, updated 1:06 p.m., from New York: the Sensormatic claim about foot traffic, the pre-dawn line at Herald Square and the shoppers' account of the discounts."}
  ],
  verdict:"One outlet (an AP report). The claim of record spending in the AP's own headline is a projection rather than a result, and the foot-traffic claim comes from a retail technology company, which the AP does not describe further. The scene is one store in one city."
},
{
  id:"iowa-detonation-aftermath", cats:["us","health"], lead:[], nat:true,
  tags:["public-safety","public-health","nature"],
  headline:"No airborne lead detected since the Iowa blast, and lingering anger about the warning",
  dek:"About 300 people spent Thursday sampling schools, playgrounds, churches and homes.",
  body:"The EPA says there has been \"zero\" airborne lead detected in the region since Wednesday's controlled detonation. More than 1,500 samples of air, water, soil and dust were taken beforehand, and hundreds more afterwards from homes, parks and drinking water; about 300 people were in the field on Thursday sampling schools, playgrounds, churches and homes, with results expected in the coming days. The Army has deemed the operation a success. What has not settled is the question of notice: residents and some elected officials have criticized the Army for not being more transparent and for giving less warning once it determined the stockpile was unstable. A notice that plant managers planned to neutralize the material was posted on a government website; growing concern led to a publicized plant closure in March, and there was a public meeting in October. Middletown itself takes a different view: the AP reports residents there said they were anything but blindsided, and the mayor believes the Army did its job. The sharper criticism comes from downwind communities, environmentalists and officials.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/army-deems-lead-azide-detonation-a-success-but-criticism-lingers-over-notification", note:"Nov. 27: the EPA's sampling programme and its zero airborne lead finding, the Army's assessment and the criticism of how the plans were communicated."}
  ],
  verdict:"One outlet (an AP report). \"Zero airborne lead\" is the EPA's own monitoring and covers air only; the soil, dust and water results were still to come when this was filed, so the environmental question is open rather than answered."
},
{
  id:"republicans-rethink-tariffs", cats:["politics","business"], lead:["politics"], nat:true,
  tags:["economy","congress","us-politics"],
  headline:"Republicans are talking about revisiting tariffs, which gives Democrats an opening",
  dek:"Most of more than half a dozen interviewed are open to reviewing them case by case, and reluctant to curb the president's powers broadly.",
  body:"After election losses that turned on rising costs, the AP interviewed more than half a dozen congressional Republicans and found most open to reviewing at least some tariffs, on a case-by-case basis. They said they want predictability and that Congress could reclaim its constitutional authority over tariffs. They were also reluctant to curb the president's tariff powers broadly, and acknowledged he could veto any repeal, which the AP calls the most formidable hurdle; an override would need 67 senators. Sen. Mike Rounds went further than most, saying there is nothing wrong with Congress taking a second look at whether those authorities should be withdrawn, modified or limited, while Sen. Josh Hawley warned against a dramatic pendulum swing. The concrete test the AP identifies is Canada: Sen. John Kennedy distinguishes those tariffs from the ones on China that he supports. The administration proposed another round on Wednesday, on China, the European Union, Japan, South Korea, Taiwan and nine other major trading partners. The AP's framing is that whether Republicans actually break with Trump on this could signal how much the election losses and his lame-duck status have shaken what had been nearly lockstep fealty — and that Democrats, who retake Congress next year, are eager to score some early bipartisan wins.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/politics/republicans-rethink-tariffs-giving-democrats-an-opening-to-challenge-trump", note:"Nov. 27, from Washington: the interviews with more than half a dozen Republicans, what they would and would not support, and the new tariffs proposed on Wednesday."}
  ],
  verdict:"One outlet (an AP report). The openness it describes is hedged in every direction: case by case, not a broad curb, and with a veto acknowledged that would need 67 senators to override. Several members are named and quoted — among them Todd Young, Michael Guest, John Kennedy, Mike Rounds, Steve Womack, Josh Hawley and Rand Paul — and some of them support the China tariffs while questioning others."
},
{
  id:"zelenskyy-my-friend", cats:["world"], lead:["world"], region:"europe",
  tags:["europe","diplomacy","military"],
  headline:"Zelenskyy called Trump's \"my friend\" remark about Putin strange",
  dek:"He likened it to calling Hitler a friend during the Second World War.",
  body:"In an interview with the BBC broadcast Friday, the Ukrainian president said he wants the United States to put more pressure on Putin to stop an invasion that is nearly five years old and grinding on despite Trump's efforts to broker a deal. He called the \"my friend\" description, used at the recent summit in China, strange, because Putin is \"an aggressor and a killer.\" \"He can't be a friend,\" he told the broadcaster in Kyiv, comparing the remark to someone calling Adolf Hitler a friend during the Second World War. The White House did not respond to the AP's request for comment, but Trump defended the phrase on Thursday: \"We want to make a deal. We want to stop the killing.\" He argued that opening with hostility would leave the same problem in place. The AP presents it as another sign of deepening tension between Kyiv and Washington, arriving alongside new questions about Europe's financial commitments.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/zelenskyy-urges-the-u-s-to-pressure-putin-calling-trumps-my-friend-remark-strange", note:"Nov. 27, updated 2:07 p.m., from Kyiv: Zelenskyy's remarks to the BBC including the Hitler comparison, and Trump's defense of the phrase on Thursday."}
  ],
  verdict:"One outlet (an AP report) relaying a BBC interview. It is an exchange of words: no change in American policy is reported, and the White House did not comment on the remarks themselves."
},
{
  id:"eu-budget-ukraine-loan", cats:["world","business"], lead:[], region:"europe",
  tags:["europe","diplomacy","economy"],
  headline:"EU budget talks stalled after 12 hours, leaving a Ukraine loan in limbo",
  dek:"\"We didn't reach an agreement,\" the European Council president said. They try again in three weeks.",
  body:"Antonio Costa faced reporters early Friday after more than 12 hours of negotiation among the 27 leaders, who failed even to settle the size of the 2028-2034 budget, let alone how to spend it. A new 45 billion-euro loan for Ukraine, about $49.4 billion, to meet Kyiv's economic and military needs was caught in the wrangling; Costa said 24 of the 27 member states support it, with Bulgaria wanting its share limited to economic needs and the Czech Republic, Hungary and Slovakia still to be won over. The package is small next to national budgets, around 1% to 1.2% of gross national income, but the AP's point is that it carries how the world's biggest trading bloc sees itself. Costa said \"some member states asked for further reductions\" in their contributions under his latest proposals, while most were \"opposed to further cuts, and some even proposed to reverse some cuts.\" The AP describes a day of brinkmanship with leaders playing to national audiences. They will try again at a summit on Dec. 17-18, with elections approaching in some key countries and the prospect of new hardline governments or shaky coalitions raising the stakes. Costa wants a deal by the end of the year, and Emmanuel Macron says he will not reopen talks after Dec. 31 and that France will not accept more cuts.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/a-ukraine-loan-is-in-limbo-after-eu-budget-talks-stall-leaders-will-try-again", note:"Nov. 27, from Brussels: Costa's statement and his account of which states wanted cuts, the budget's size relative to national income and the three-week timetable."}
  ],
  verdict:"One outlet (an AP report). The loan is caught up in the talks rather than cancelled, and most member states back it: Costa put the support at 24 of 27. Costa himself described the day as useful for finding the parameters of a possible landing zone, so stalled is the right word rather than collapsed."
},
{
  id:"iran-blockade-ship", cats:["world"], lead:[], region:"mideast",
  tags:["mideast","military","trucking"],
  headline:"The U.S. disabled another ship running its blockade of Iranian ports",
  dek:"Precision munitions to the stern of a Palau-flagged vessel. The crew was unharmed.",
  body:"U.S. Central Command said Friday that a military aircraft fired on the stern of the M/V Pacific Archer in the Gulf of Oman on Thursday, and that the \"ship's propulsion was ultimately disabled and the civilian crew was unharmed.\" By its account the vessel had left the Iranian port of Bandar Abbas before attempting to run the blockade; ship tracking sites list its destination as Singapore. Iran's navy commander, Shahram Irani, said on state television Friday that Iran will carry out operations \"that will not only break the naval blockade but also drive the enemy out of the region's waters.\" The AP places the strike against an administration still weighing its options in a war that began at the end of February and has settled into a quiet stalemate for several months. It also reports that officials in the region told it earlier in November that Benjamin Netanyahu was pressing the United States to restart the war or let Israel launch airstrikes. The AP counts this as at least the fifteenth disclosed vessel disabled and the sixth since the blockade resumed, and recalls a June strike on the Settebello that killed three Indian sailors.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/u-s-military-says-it-disabled-another-ship-that-tried-to-breach-naval-blockade-on-iranian-ports", note:"Nov. 27, updated 4:10 p.m., from Washington: Central Command's statement on the strike and the crew, the tracking data on the vessel's destination and the Iranian navy commander's response."}
  ],
  verdict:"One outlet (an AP report), and the account of what happened is the U.S. military's own: that the crew was unharmed is its statement, with no independent confirmation reported, and a June strike in the same campaign killed three sailors. The ship's owner and crew are not quoted, and a Revolutionary Guard claim about mines could not be independently verified."
},
{
  id:"quebec-religious-symbols", cats:["world"], lead:[], region:"americas",
  tags:["americas","courts","religion"],
  headline:"Canada's Supreme Court largely upheld Quebec's ban on religious symbols at work",
  dek:"Bill 21 covers headscarves, turbans, skullcaps and crosses for public employees in authority.",
  body:"The court ruled Friday for most of the 2019 law, which bars public schoolteachers, police officers and other public employees in positions of authority from wearing religious symbols at work. It also affirmed Quebec's use of the \"notwithstanding clause,\" which lets lawmakers override certain rights — including religious freedom and equality — that are protected by the Charter of Rights and Freedoms, Canada's equivalent of the Bill of Rights. Quebec Premier Paul St-Pierre Plamondon welcomed it as \"a victory for secularism\" and for the province's ability to make different choices from the rest of the country. The AP notes the tension the case sits in: Canada has long encouraged people to keep their cultural and religious identities, while supporters of the ban argue that public officials should avoid religious symbols to demonstrate government neutrality. Opponents say it discriminates against religious minorities, especially Muslim women. “Quebec is still telling qualified people that they must set aside their faith,” said Mehramat Kaur of the World Sikh Organization, and Manitoba Premier Wab Kinew called it legislated discrimination and said his province would never use the override. Mark Carney said he respects the ruling but pledged not to use the clause. The court also held that judges can still declare rights violations, and the override must be renewed every five years.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/world/canadas-supreme-court-largely-upholds-a-quebec-ban-on-religious-symbols-for-public-servants", note:"Nov. 27, from Toronto: the ruling and which workers the law covers, the affirmation of the notwithstanding clause and Plamondon's response."}
  ],
  verdict:"One outlet (an AP report). The ruling is described as upholding most of the law, and this summary does not say which part was not upheld, because the excerpt does not. Both sides are quoted, including the World Sikh Organization against it and the Quebec premier for it."
},
{
  id:"eagles-cowboys", cats:["sports"], lead:["sports"], nat:true,
  tags:["nfl","cowboys"],
  headline:"The Eagles came back from 21 down to beat Dallas 39-38, with a quarterback Dallas let go",
  dek:"Joe Milton, signed off the Cowboys' practice squad on Oct. 16, threw three touchdowns and ran for one. Jake Elliott won it from 59 yards.",
  body:"In his third start for Philadelphia, Milton — Dak Prescott's backup all last season — threw 50- and 45-yard touchdowns to DeVonta Smith against his former team, ran 15 yards for a score in the fourth quarter and threw a 24-yard touchdown to Makai Lemon. The first of those long throws, with Milton rolling left while waving Smith toward the end zone, was the kind of ball the Cowboys always knew he could throw. \"The guy's a rock star,\" said Eagles tackle Jordan Mailata. \"True example of being cool, calm, collected, and just keep playing the next play, no matter what the outcome.\" Jake Elliott settled it with a 59-yard field goal with two seconds left, after a holding call on Mailata wiped out a tying two-point try; Milton finished with a career-best 331 yards and Smith with 11 catches for 200. Philadelphia had signed Milton because Jalen Hurts's season was over with blood clots. Of the deep passes Mailata added: \"We've seen it in practice a couple of times. The oohs and aahs were still there, but not as much. It was just like you know he can get that throw done.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (AP)", url:"https://text.npr.org/nx-s1-6055519", note:"Nov. 27, from Arlington: the 39-38 result and the 21-point comeback, Milton's four touchdowns and his history with Dallas, and Mailata's remarks."}
  ],
  verdict:"One outlet (an AP report carried by NPR). It is a game report: the score and the plays are facts, and the reading of Milton as the story is the writer's and his teammate's. The AP does not say Dallas cut him — he lost the backup job and stayed on its practice squad until Philadelphia signed him."
},
{
  id:"marching-illini-funded", cats:["education","culture"], lead:["education"], locs:["champaign"],
  tags:["college","music","festivals"],
  headline:"The Marching Illini raised more than $350,000, passing their goal in a day",
  dek:"3,800 donors, against an estimated $175,000 in extra costs. The band says it is \"fully funded\".",
  body:"The band said on Instagram that it is fully funded for its extra days in New York after 3,800 donors gave more than $350,000, passing its goal a day after launching the appeal. The fundraiser began when Macy's postponed the Thanksgiving parade to Saturday ahead of a severe storm — the first weather-related rescheduling in the parade's 100-year history — leaving the band with an estimated $175,000 in additional costs for hotel rooms, charter buses and meals.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/student-organizations/2026/11/27/marching-illini-macys-parade/", note:"Nov. 27: the band's Instagram announcement that it is fully funded, the $350,000 from 3,800 donors and the $175,000 estimate the appeal was built on."}
  ],
  verdict:"One outlet, the student paper, and both figures come from the band's own Instagram posts: the $350,000 raised and the $175,000 it said it needed. The article never states the fundraising goal, so how far past it they went is not something it reports; what happens to any surplus is not addressed either, beyond the band saying the donations will cover the expenses. Its director did not respond to the paper's request for comment."
},
{
  id:"illini-women-marquette", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini","college"],
  headline:"Illinois women beat Marquette 88-61 in the Bahamas to go 5-0",
  dek:"Every win this season by 27 points or more.",
  body:"No. 20 Illinois (5-0) beat Marquette (5-3) in Nassau for the third 5-0 start of Shauna Green's time as head coach, and all five wins have come by at least 27 points. Senior guard Maddie Webber put it down to how long the group has been together, mostly returning players. \"Our connection is so good,\" Webber said. \"Having a year under our belt with each other helps so much … It's all good vibes when we're on the court, and I think it shows when we play.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/basketball-womens-sports/2026/11/27/illinois-marquette-basketball/", note:"Nov. 27: the 88-61 result in Nassau, both records, the third 5-0 start under Green and Webber's remarks about the returning group."}
  ],
  verdict:"One outlet, the student paper. The scores and the streak are facts; the explanation that continuity is behind it is a player's own, after a win."
},
{
  id:"i-bagels-campus", cats:["business"], lead:[], locs:["champaign"],
  tags:["smallbiz","food","college"],
  headline:"Two sophomores bake bagels on Sunday mornings, and friends deliver them",
  dek:"Orders open Monday, close Saturday at 11 p.m. Delivery from 9 to noon.",
  body:"Lev Linderman and Matthew Harfield started I Bagels as a pop-up delivery service on campus this fall. They bake on Sunday morning and their friends and family take the orders out between 9 a.m. and noon. Customers choose from three kinds of bagel and can add cream cheese, egg, bacon or cheddar. Ordering opens on Mondays and closes at 11 p.m. on Saturdays for Sunday delivery.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/news-features/2026/11/27/i-bagels-brings-breakfast-to-campus/", note:"Nov. 27, updated Nov. 29: the two founders, the Sunday baking and delivery window, the menu and the ordering schedule."}
  ],
  verdict:"One outlet, the student paper, and a business profile drawn from the founders. The article gives Harfield's course differently in its photo caption and its text, so this summary names neither student's major. It was updated two days after it ran."
}
]
};

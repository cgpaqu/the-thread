/* The Thread, edition of Saturday, Nov 14, 2026. */
/*
 Story fields:
 cats: sections it appears in; lead: sections where it leads; region: world region;
 locs: local desks; nat: affects people nationwide (shown on every U.S. Local page); tags: interest ids
*/
window.COMPASS_EDITION = {
date: "2026-11-14",
/* One or two sentences on the day's biggest news, shown at the top of For You. */
summary: "Friday's nationwide ground stop began when a contractor's routine upgrade of old FAA phone lines went wrong, officials said, and tens of thousands of travelers were still stranded Saturday. Researchers say global health authorities have concluded the U.S. is no longer a country where measles is eliminated, and closer to home, Illinois basketball beat Sam Houston while the football team lost at No. 4 UCLA.",
stories: [
{
  id:"ground-stop-cause", cats:["top","us","tech"], lead:["top","us","tech"], nat:true,
  tags:["travel","transit","cybersecurity"],
  headline:"A contractor's routine upgrade set off Friday's nationwide ground stop, officials say",
  dek:"Nearly 25,000 flights were delayed and more than 9,000 canceled Friday, and the FAA says schedules should be back to normal by Sunday evening.",
  body:"Transportation Secretary Sean Duffy said FAA contractor L3Harris was replacing old copper telephone lines with fiber optics at a remote site when equipment at that site began flooding the air traffic control network with \"over 1,000 connection attempts every 4 to 5 seconds.\" That caused gaps in radar and in communication with planes, and the FAA grounded flights nationwide at 3:44 p.m. Eastern for more than four hours, one of the biggest disruptions since Sept. 11, 2001. The FAA is still investigating the exact error, including whether it was installer error or a faulty router, and FAA Administrator Bryan Bedford said there was no evidence of anything nefarious or of an AI problem. L3Harris said it is supporting the investigation. Duffy used the briefing to press Congress for more money beyond the $12.5 billion it approved last year to modernize the system. Passengers will be rebooked or get a full refund, Bedford said, but should contact their airlines directly.",
  fc:"ok", fcLabel:"Corroborated",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040952", note:"Nov. 14: Duffy's briefing, L3Harris's statement, flight numbers and stranded travelers."},
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040942", note:"Nov. 14, All Things Considered: when the ground stop began and an air traffic controller's account."},
    {name:"PBS NewsHour (AP)", url:"https://www.pbs.org/newshour/nation/why-a-problem-on-the-ground-can-affect-flights-thousands-of-miles-away-among-other-issues", note:"Nov. 14: the router's connection attempts and how regional control centers work."}
  ],
  verdict:"NPR and the Associated Press (via PBS) independently report the same account of the briefing. The cause is still the administration's preliminary explanation; the investigation is not finished."
},
{
  id:"ground-stop-football", cats:["sports"], lead:[], nat:true,
  tags:["college-football","travel"],
  headline:"The ground stop pushed back college football games, and Ole Miss at Oklahoma moved to Sunday",
  dek:"Teams were sitting in airports Friday when flights were grounded. NFL teams were largely unaffected.",
  body:"Ole Miss, ranked No. 19, couldn't fly to Oklahoma on Friday, so its game against the Sooners will be played Sunday at 1 p.m. Eastern, up against NFL games. No. 2 Utah's game at Arizona started three hours late, Auburn and Mississippi State kicked off more than four hours late, and Florida Atlantic's game at Tulsa moved to the evening. Oklahoma is letting its students in free for the rescheduled game.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041115", note:"Nov. 14: the delayed and moved games."}
  ],
  verdict:"One outlet. The new Ole Miss kickoff time comes from the Southeastern Conference."
},
{
  id:"measles-elimination-lost", cats:["top","health"], lead:["health"], nat:true,
  tags:["public-health","health"],
  headline:"The U.S. has lost its measles elimination status, researchers say, a quarter century after earning it",
  dek:"The Pan American Health Organization concluded this week that measles is spreading continuously in the country again.",
  body:"A country counts as measles-free when its outbreaks end within a year; researchers expected this after a Utah outbreak passed that mark in June. PAHO had planned to announce the decision on Nov. 17, researchers told KFF Health News. Over the past two years more than 8,000 people have been sickened and over 830 hospitalized, and states have reported 13 measles-associated deaths, including infants too young to be vaccinated. Two doses of the MMR vaccine prevent about 97% of infections. An HHS spokesperson blamed vaccination gaps that opened before this administration, while many scientists also blame the administration for spreading vaccine misinformation and cutting immunization programs.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR (KFF Health News)", url:"https://text.npr.org/nx-s1-6041119", note:"Nov. 14: PAHO's conclusion, the case counts and both sides on who is to blame."}
  ],
  verdict:"One outlet, from KFF Health News, citing researchers with knowledge of PAHO's deliberations. PAHO had not announced it publicly yet."
},
{
  id:"hegseth-democrats-warning", cats:["politics"], lead:["politics"], nat:true,
  tags:["congress","us-politics"],
  headline:"Hegseth's failed impeachment was a warning for Democrats about to take the House",
  dek:"Eleven Democrats missed the vote. If they had been there and no more Republicans had shown up, the effort would have gone forward, NPR's analysis says.",
  body:"Nancy Pelosi was one of the 11; she had flown home to San Francisco for a veterans' event. NPR's Domenico Montanaro asks whether the vote would have been allowed to fail under her famously disciplined leadership, and notes that Hakeem Jeffries will lead the largest House majority since the early 1990s. A Reuters/Ipsos poll found 8 in 10 people want Democrats to focus first on the cost of living. Only 40% said investigating the Trump administration should be an early priority, though 71% of Democrats did.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040299", note:"Nov. 14: Domenico Montanaro's analysis of the vote and the post-election poll."}
  ],
  verdict:"One outlet, and an analysis rather than straight news; the poll is Reuters/Ipsos's."
},
{
  id:"democrats-denver", cats:["politics","us"], lead:[], nat:true,
  tags:["us-politics","elections"],
  headline:"Democrats met in Denver to celebrate their wins and talk about keeping voters' trust",
  dek:"Speakers at the \"What's Next\" conference warned that voters haven't fully embraced the party.",
  body:"Rep. Jason Crow of Colorado said it took decades for the party to push people away and will take more than one election to earn their trust back. North Carolina's party chair, Anderson Clayton, said Democrats should invest more in the South, rural America and Black voters. Hakeem Jeffries, expected to be the next speaker, previewed an agenda that includes reversing Medicaid cuts and banning stock trading by members of Congress. Several possible 2028 candidates spoke, including Pete Buttigieg and Josh Shapiro; none announced a run.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6037777", note:"Nov. 14, from Denver: the speeches and Jeffries's agenda."}
  ],
  verdict:"One outlet. The conference was hosted by a Democratic group, so the views are all from within the party."
},
{
  id:"alaska-ranked-choice", cats:["politics","us"], lead:[],
  tags:["elections","state-politics"],
  headline:"Alaska voters kept ranked choice voting and top-four primaries, again",
  dek:"A repeal measure failed for the second time since voters adopted the system in 2020; the 2024 attempt failed narrowly.",
  body:"The Associated Press called the result overnight. The system drew national attention this year because two candidates named Dan Sullivan, the Republican incumbent and an independent, were on the four-person Senate ballot; opponents said the independent was a Democratic-backed spoiler, which Democrats deny. That race looks likely to go to a ranked-choice count.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6034952", note:"Nov. 14: the AP call and the two Dan Sullivans."}
  ],
  verdict:"One outlet reporting an AP race call."
},
{
  id:"chile-kast-fuel", cats:["world"], lead:["world"], region:"americas",
  tags:["americas","energy","economy"],
  headline:"Fuel prices and protests have Chile's far-right president on the back foot",
  dek:"Eight months into his term, José Antonio Kast has 24% approval, and his government backed down to end a truckers' strike.",
  body:"Fuel prices rose after the U.S.-Israeli war with Iran, and in July Kast's government chose not to use a tool that eases price increases. This week truckers' unions blockaded two major highways; on Friday the government sent Congress a bill reversing planned fuel price rises, ending the strike. Anger also grew after his government cut the sentences of 56 prisoners, including people convicted of raping children or of dictatorship-era human rights violations, which Kast has called an \"error.\" Police fired water cannons at protesters in Santiago on Friday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6040144", note:"Nov. 14, from Santiago: the approval rating, the strike and the protests."}
  ],
  verdict:"One outlet. The government's side is given only through Kast's admission of an error."
},
{
  id:"delray-beach-parade", cats:["us","culture"], lead:["culture"],
  tags:["festivals","state-politics"],
  headline:"A Florida city canceled its St. Patrick's Day parade, citing the state's new anti-DEI law",
  dek:"Delray Beach has held the parade since 1970. It will also stop sponsoring Pride events in June.",
  body:"The law, backed by Gov. Ron DeSantis, takes effect Jan. 1 and bars taxpayer money from going to diversity initiatives. The city's lawyer told Mayor Tom Carney that government-sponsored celebrations of culture, ethnicity or heritage that aren't national holidays could break it, so he made what he called a difficult decision to cancel one of the city's signature events. He said the city would gladly hand the parade and Pride to a private sponsor. DeSantis accused the city of \"malicious compliance,\" writing that \"what they are doing is not mandated by Florida law.\"",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6041093", note:"Nov. 14: the city's decision and the law behind it."}
  ],
  verdict:"One outlet. The governor and the city disagree on whether the law requires canceling the parade."
},
{
  id:"organ-nrp-policy", cats:["health"], lead:[], nat:true,
  tags:["health"],
  headline:"A first national policy for a disputed organ-donation procedure has critics alarmed",
  dek:"Normothermic regional perfusion restarts blood flow after a donor is declared dead, to keep organs healthy.",
  body:"The procedure, called NRP, can be used after a family decides to withdraw care. Federal transplant officials say it could help ease the organ shortage: more than 109,000 Americans are waiting for a transplant, and about 12 die every day. Critics say restarting circulation breaks the rule that organs may be taken only from the dead, and one transplant surgeon said she has seen signs of life when blood reached the brain during some cases. The new guidelines are meant to protect donors, but critics say they do little.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"NPR", url:"https://text.npr.org/nx-s1-6032604", note:"Nov. 14: the policy, federal officials and critics."}
  ],
  verdict:"One outlet, an NPR exclusive that gives both the agency's and the critics' views."
},
{
  id:"illini-beat-sam-houston", cats:["sports"], lead:["sports"], locs:["champaign"],
  tags:["illini"],
  headline:"No. 3 Illinois pulled away from Sam Houston, 108-86, before its trip to No. 2 Duke",
  dek:"The Illini led by just 5 at halftime, then scored 63 points in the second half.",
  body:"Center Tomislav Ivišić set a career high with 28 points, including six threes, and Andrej Stojaković added 26. Illinois forced 14 turnovers and scored 19 points off them, a turnaround from Tuesday's loss at Texas Tech. Brad Underwood said the defense still needs better communication, especially from the freshmen. Illinois (3-1) plays at Duke on Tuesday.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/men-basketball/2026/11/14/tomislav-ivisic-stojakovic-illinois-sam-houston/", note:"Nov. 14: the game recap. (A photo caption gives Ivišić 26 points; the story gives 28.)"}
  ],
  verdict:"One outlet. The article's caption and text disagree on Ivišić's total; this summary uses the text."
},
{
  id:"illini-fall-ucla", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini","college-football"],
  headline:"Illinois football lost 22-14 at unbeaten No. 4 UCLA",
  dek:"The Illini were scoreless at halftime, and quarterback Katin Houser threw three interceptions in his homecoming.",
  body:"UCLA, still unbeaten, scored on a 54-yard pass less than three minutes in and added a safety in the third quarter. Houser, from Anaheim, threw touchdowns to Kaden Feagin late in the third quarter and Collin Dixon in the fourth, then threw an interception with under three minutes left and later left the game bloodied after a hit. The defense held UCLA to its fewest points since mid-October. Illinois (6-4, 4-3) hosts No. 16 Iowa for Senior Day.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/mens-sports/football/2026/11/14/illinois-falls/", note:"Nov. 14: the game recap from Los Angeles."}
  ],
  verdict:"One outlet. Friday's Thread said Illinois needed to win out to reach the Big Ten title game; the recap doesn't say what this loss means for that."
},
{
  id:"ui-midterm-reactions", cats:["education","politics"], lead:["education"], locs:["champaign"],
  tags:["college","elections"],
  headline:"UI history professors weigh in on the midterms' \"Blue Wave\"",
  dek:"Democrats took both the Senate and the House. Shifts away from the party in power are typical, Marsha Barrett said, but the amount of change was surprising.",
  body:"Barrett pointed to the many firsts among new officials, including women of color and younger candidates, and called the results a reflection of particular policies such as tariffs. Marco Jaimes said Senate results in Mississippi, Kansas and South Carolina surprised him, and that Europe watches U.S. elections closely because the U.S. has become the center of the international community.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/news-stories/university-news/faculty/2026/11/14/professors-students-react-blue-wave-midterms/", note:"Nov. 14: interviews with professors and students."}
  ],
  verdict:"One outlet, built on interviews with two professors and two students."
},
{
  id:"illini-volleyball-nebraska", cats:["sports"], lead:[], locs:["champaign"],
  tags:["illini"],
  headline:"No. 1 Nebraska swept Illinois volleyball",
  dek:"The Illini led the first set 18-13 before an 8-point Nebraska run.",
  body:"Unbeaten Nebraska (27-0) hit .483 to Illinois's .200 and won in three sets, with the Illini losing the first by 2 and the third by 13. Paityn Chapman led Illinois with 11 kills. Illinois is 17-10 and 9-7 in the Big Ten.",
  fc:"warn", fcLabel:"Single outlet",
  sources:[
    {name:"The Daily Illini", url:"https://dailyillini.com/sports-stories/womens-sports/volleyball/2026/11/14/illinois-nebraska-3/", note:"Nov. 14: the match recap."}
  ],
  verdict:"One outlet."
}
]
};

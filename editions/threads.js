/* Developing stories: each thread links one story per edition it appeared in, oldest first.
   Only stories that ran in two or more editions belong here. A thread ends on the most
   recent day it was covered, so that day's note should read as a fair place to stop;
   if a later edition picks the story up again, add the new day to its list.

   title: as short as possible, one to three words ("Nvidia", "Ukraine talks"). It is shown only
     at the top of the thread pop-up.
   cat: the section whose color the thread is drawn in (the same codes as the tabs).
   days: date of the edition and the id of the story in it, then:
     sources, front: how many sources the story cited and whether it ran in Top Stories.
       The Tapestry ranks each day's threads by these, most sources first.
     label: a few words (five at most), shown inside the thread's dot in The Tapestry. The dot has
       no title, so the label must say what story it is ("Huang resigns from Nvidia");
     note: one sentence, shown on hover;
     summary: two sentences, shown when the day is open in the thread pop-up.
   The texts are all taken from the story's own fact-checked text. */
window.COMPASS_THREADS = [
  {
    id:"hegseth-impeachment", title:"Hegseth", cat:"politics",
    days:[
      {date:"2026-11-09", story:"hegseth-impeachment", sources:2, front:true,
       label:"Hegseth articles refiled",
       note:"Rep. Thomas Massie refiled eight articles of impeachment against the Defense Secretary, and House rules put a vote within two legislative days.",
       summary:"Rep. Thomas Massie, a Republican who lost his primary, refiled eight articles of impeachment accusing Defense Secretary Pete Hegseth of military action without congressional authorization, from the war with Iran to the capture of Venezuela's president. House rules put a vote within two legislative days, and GOP leadership sources told PBS the votes were likely there."},
      {date:"2026-11-10", story:"hegseth-impeachment-shelved", sources:2, front:true,
       label:"Hegseth impeachment shelved",
       note:"The House voted 211 to 204 to send the articles to committee, almost certainly ending the effort before Democrats take the majority in January.",
       summary:"A day after a vote looked likely, the House voted 211 to 204 to send the articles to committee, almost certainly ending the effort before this Congress expires. PBS reported that Massie was the only Republican to back it, and NPR reported that the White House worked the phones against it."},
      {date:"2026-11-11", story:"hegseth-tomb-sentinel", sources:1, front:false,
       label:"Sentinel scolds Hegseth's group",
       note:"An Army sentinel scolded Hegseth's group for laughing and talking at the Tomb of the Unknown Soldier on Veterans Day.",
       summary:"It was Hegseth's first public outing since narrowly surviving the impeachment effort the night before. PBS reported that 18 lawmakers missed that vote, though the outcome would have been the same."},
      {date:"2026-11-13", story:"hegseth-medal", sources:1, front:false,
       label:"Hegseth honors the sentinel",
       note:"Hegseth gave the soldier who scolded his group, Spc. Thomas Iglesias, a commendation medal at the Pentagon.",
       summary:"The video had spread online and drawn criticism from Rep. Gwen Moore and former GOP Rep. Adam Kinzinger. In a post about the medal, Hegseth wrote, \"We love standards.\""},
      {date:"2026-11-14", story:"hegseth-democrats-warning", sources:1, front:false,
       label:"A warning for Democrats",
       note:"NPR's analysis found the impeachment effort would have advanced if the 11 Democrats who missed the vote had been there.",
       summary:"Nancy Pelosi was one of the 11 absent Democrats, and Hakeem Jeffries will lead the largest House majority since the early 1990s. A post-election poll found most voters want Democrats to focus first on the cost of living, not investigations."}
    ]
  },
  {
    id:"brazil-election", title:"Brazil election", cat:"world",
    days:[
      {date:"2026-09-29", story:"brazil", sources:2, front:false,
       label:"Brazil election tied",
       note:"Two weeks before the first round, President Lula and Sen. Flávio Bolsonaro were in a statistical tie, and a runoff looked likely.",
       summary:"Two weeks before the Oct. 4 first round, President Luiz Inácio Lula da Silva, 80, and Sen. Flávio Bolsonaro were in a statistical tie, each rejected by about half of voters. Flávio's father, former President Jair Bolsonaro, is barred from running after being convicted of plotting a coup."},
      {date:"2026-10-29", story:"brazil-lula", sources:3, front:false,
       label:"Lula wins Brazil runoff",
       note:"Lula came from behind to win the Oct. 25 runoff with about 51.8% of the vote, while Bolsonaro asked for the result to be annulled.",
       summary:"Lula won the Oct. 25 runoff with about 51.8% of the vote, the first candidate since Brazil returned to democracy to win a runoff after trailing in the first round. Bolsonaro is asking for the result to be annulled, a bid that follows a decision to extend voting hours after counting had begun."}
    ]
  },
  {
    id:"december-funding", title:"Funding deadline", cat:"politics",
    days:[
      {date:"2026-09-29", story:"congress", sources:2, front:false,
       label:"Shutdown deadline: Dec. 11",
       note:"The House left Washington to campaign for the midterms, with government funding set to run out on Dec. 11.",
       summary:"House Republican leaders canceled two voting weeks so members could campaign before the Nov. 3 midterms. There was no shutdown deadline on Oct. 1, because government funding runs to Dec. 11."},
      {date:"2026-11-09", story:"congress-returns", sources:2, front:false,
       label:"Congress eyes stopgap funding",
       note:"The lame-duck Congress came back with the Dec. 11 deadline still ahead and is expected to pass another short-term funding bill.",
       summary:"Lawmakers are expected to pass another short-term continuing resolution before the Dec. 11 deadline rather than the twelve appropriations bills. The defense authorization bill is stalled over opposition to the war with Iran, and Republicans hold both chambers only until Jan. 3."}
    ]
  },
  {
    id:"mississippi-senate", title:"Mississippi Senate", cat:"politics",
    days:[
      {date:"2026-11-08", story:"mississippi-senate-count", sources:2, front:true,
       label:"Colom narrowly ahead",
       note:"Democrat Scott Colom led Sen. Cindy Hyde-Smith by fewer than 2,000 votes while counties examined absentee and affidavit ballots.",
       summary:"Mississippi has no statewide recount, so both campaigns have lawyers watching the count. Colom would be the state's first Black senator since Reconstruction."},
      {date:"2026-11-10", story:"mississippi-senate", sources:2, front:true,
       label:"Mississippi count too close",
       note:"Democrat Scott Colom led Sen. Cindy Hyde-Smith by about 2,500 votes while absentee and affidavit ballots were still being counted.",
       summary:"With mail ballots due Tuesday and counties reporting by Friday, Colom's lead was about 0.3%. Mississippi has no rules for an automatic recount, so the race could end up in court."},
      {date:"2026-11-11", story:"mississippi-colom-wins", sources:2, front:true,
       label:"Colom wins Mississippi",
       note:"The Associated Press called the race for Colom, the first Democrat elected to the Senate from Mississippi since 1982.",
       summary:"Late ballots pushed his lead to nearly 5,000 votes, and NPR reported that Hyde-Smith has called to concede. He will be the state's first Black senator since Reconstruction, and Democrats will hold at least 55 Senate seats."},
      {date:"2026-11-12", story:"colom-how-he-won", sources:1, front:false,
       label:"How Colom won Mississippi",
       note:"NPR traced Colom's win to door-to-door campaigning and gains in Republican counties like Forrest County.",
       summary:"Colom, a district attorney since 2016, campaigned on affordability and said he won support festival to festival rather than with big money. He carried Hinds County and flipped places Trump won easily in 2024."}
    ]
  },
  {
    id:"nvidia-huang", title:"Nvidia", cat:"tech",
    days:[
      {date:"2026-11-09", story:"nvidia-huang", sources:2, front:true,
       label:"Nvidia board investigates Huang",
       note:"Nvidia's board began investigating Jensen Huang's relationship with a woman reported to be a Chinese agent, and Huang told employees he had been unfaithful.",
       summary:"The New York Times and Financial Times reported that U.S. intelligence says she was recruited by China's Ministry of State Security, which China denies. The board says it has no reason to believe secrets were compromised."},
      {date:"2026-11-12", story:"huang-resigns", sources:2, front:true,
       label:"Huang resigns from Nvidia",
       note:"Jensen Huang resigned as Nvidia's chief executive after reports of the affair and a separate relationship with a company executive.",
       summary:"The espionage claims rest on New York Times reporting that NPR has not independently confirmed, and China calls them smears. Lawmakers want investigations, and an analyst told PBS the bigger question is whether advanced chips were smuggled to China."},
      {date:"2026-11-13", story:"nvidia-kress-interim", sources:1, front:true,
       label:"Kress named Nvidia's interim CEO",
       note:"Longtime finance chief Colette Kress took over as interim CEO, inheriting Nvidia's big AI bets and possible investigations.",
       summary:"An AI researcher told NPR that Nvidia has acted like a bank for the AI industry, investing in companies that then buy its chips. Kress comes from finance rather than engineering and appears more cautious about such bets."},
      {date:"2026-11-15", story:"nvidia-megaspeed", sources:1, front:false,
       label:"Megaspeed opens internal probe",
       note:"Megaspeed, the Singapore company accused of routing Nvidia chips to China, said Alice Huang left in 2025 and opened an internal investigation.",
       summary:"Treasury Secretary Scott Bessent said whether she is a spy matters less than whether Nvidia followed export rules. He said Nvidia's board should look outside the company for a new CEO."},
      {date:"2026-11-16", story:"ai-remote-access-rule", sources:2, front:true,
       label:"U.S. closes chip loophole",
       note:"The Commerce Department closed the loophole that let companies in China rent American AI chips through data centers in other countries.",
       summary:"The rule took effect immediately and requires overseas data centers serving China, Russia, Iran or Cuba to identify who is actually using the chips. Until the Nvidia scandal the administration had resisted new restrictions of this kind."},
      {date:"2026-11-18", story:"nvidia-board-rejects-huang", sources:1, front:false,
       label:"Board rejects Huang's return",
       note:"Nvidia's chairman said the board does not intend to reinstate Jensen Huang, hours after Huang said he would come back if invited.",
       summary:"It was Huang's first public statement since he abruptly left the company, and he acknowledged making \"serious mistakes\" in his personal life. House lawmakers said he has voluntarily agreed to sit for transcribed interviews."},
      {date:"2026-11-20", story:"trump-huang-second-chance", sources:1, front:false,
       label:"Trump backs Huang's return",
       note:"Trump said he would like to see Jensen Huang given a second chance at Nvidia, calling him a good man.",
       summary:"Huang has said he would be open to returning, an offer the company has rejected. He has agreed to testify before Congress."},
      {date:"2026-11-21", story:"bessent-nvidia-exports", sources:1, front:false,
       label:"Bessent: chip limits sufficient",
       note:"The Treasury Secretary said no further restrictions are needed on sales of older Nvidia chips to China.",
       summary:"He spoke a day after a House committee disclosed Commerce Department approvals for more than 850,000 Nvidia and AMD chips bound for Chinese companies. The Pentagon has identified some of those companies as having ties to the Chinese military."},
      {date:"2026-11-23", story:"huang-reinstated", sources:2, front:true,
       label:"Board reinstates Huang",
       note:"Nvidia's board reversed itself and reinstated Jensen Huang unanimously, six days after saying it did not intend to, and Trump took credit for convincing them.",
       summary:"The shares rose 33% at the opening bell and pulled the S&P, Nasdaq and Dow up with them, ending a seven-day losing streak. The board said it took input from senior levels of government and is confident the return poses no national security risk, while its own investigation continues."},
      {date:"2026-11-24", story:"huang-why-trump", sources:2, front:true,
       label:"Why Trump pushed for it",
       note:"The AP reconstructed Trump's reasoning: a falling market, and a fear that a Chinese firm would hire Huang if he stayed out.",
       summary:"Trump said on CNBC that he spoke to the board and convinced them. NPR's Indicator asked the other half of the question, whether any one executive should matter this much to a multitrillion-dollar company."},
      {date:"2026-11-25", story:"huang-fitzpatrick-briefings", sources:1, front:false,
       label:"Republican wants FBI answers",
       note:"Rep. Brian Fitzpatrick said he wants to hear from the FBI and CIA about what they knew before Jensen Huang testifies next week.",
       summary:"Intelligence officials told congressional staff there is no evidence Alice Huang was a spy or began the affair to collect intelligence, but believe she passed information once it started. Fitzpatrick, a former FBI agent, asked what briefings the agencies gave and when."},
      {date:"2026-11-26", story:"nvidia-comeback-debate", sources:1, front:false,
       label:"A debate about second chances",
       note:"The AP set Huang's reinstatement against executives pushed out over similar allegations, and reported fears of a return to impunity for the rich and powerful.",
       summary:"Huang has acknowledged violating Nvidia's code of conduct, which warns against personal relationships that may create conflicts of interest. The AP notes the board's statement made no mention of the sexual misconduct allegations."},
      {date:"2026-11-28", story:"women-in-tech-silence", sources:1, front:false,
       label:"Women in tech stay quiet",
       note:"NPR's labor correspondent spent a week trying to get women who work in technology to discuss Huang's reinstatement, and found them unwilling.",
       summary:"She has run into the same reluctance before, reporting on federal workers laid off by the DOGE cuts, who feared being targeted for speaking to NPR. The episode's argument is that the silence itself says something about what the reinstatement signals."},
      {date:"2026-11-29", story:"hassett-huang-security", sources:1, front:true,
       label:"Adviser plays down chip risk",
       note:"Kevin Hassett defended the administration on two Sunday programs while stopping short of confirming that China now has the most advanced American chips.",
       summary:"He said any chips that reached bad hands through data centers would have to be tightened up, if that is true. His argument was that the race is still winnable."},
      {date:"2026-11-30", story:"huang-returns-hearings", sources:2, front:true,
       label:"Huang back, faces Congress",
       note:"Reinstated as Nvidia's chief executive after 11 days away, Jensen Huang goes before three House panels and a Senate committee this week.",
       summary:"Lawmakers of both parties say the questions about chip smuggling and Chinese access that were open when he resigned are still open. Trump says he intervened with the board to bring Huang back, and House Democrats have given the president until Dec. 8 to answer whether he put an ally ahead of national security."},
      {date:"2026-12-01", story:"huang-testifies", sources:2, front:true,
       label:"Huang testifies for 12 hours",
       note:"Huang told House committee leaders behind closed doors that he never believed Alice Huang was a spy, and lawmakers said the testimony raised more questions than it answered.",
       summary:"The House Foreign Affairs chairman said the phrase he heard most was \"I do not recall.\" Nvidia's general counsel testifies next, and Huang goes before the Senate Banking Committee in public on Thursday."},
      {date:"2026-12-03", story:"huang-senate-hearing", sources:3, front:true,
       label:"Huang admits chips smuggled",
       note:"At his first public hearing, Huang told senators he now believes computers with Nvidia chips are being smuggled into China, after long saying there was no evidence.",
       summary:"Senators from both parties questioned his credibility, and Chairman Tim Scott told him he could be part of the cleanup crew or the cover-up crew. They called for subpoenas of Nvidia's board and of Commerce Secretary Howard Lutnick, who is due before the committee Dec. 17."},
      {date:"2026-12-04", story:"nvidia-sec-filing", sources:1, front:false,
       label:"Nvidia misses SEC deadline",
       note:"Nvidia delayed its quarterly report, saying Huang's conduct and a former executive's showed material weaknesses in its financial controls.",
       summary:"Outside counsel is investigating Huang's affair, his relationships with several employees and a former executive's ties to a Super Micro sales leader. Energy Secretary Chris Wright said Huang's revoked security clearance will not be restored."},
      {date:"2026-12-05", story:"huang-house-transcript", sources:2, front:true,
       label:"Huang transcript released",
       note:"The House committees released the transcript of Huang's closed-door interview, in which he said \"I do not recall\" 138 times and \"I don't know\" 122 times.",
       summary:"The two chairmen said it shows a willful blindness to his role in national security, and urged Congress to pass export control legislation before the end of the year. Nvidia separately told the SEC it had found material weaknesses in its financial controls and was delaying its quarterly filings."},
      {date:"2026-12-07", story:"huang-house-intel", sources:2, front:true,
       label:"Third hearing, closed doors",
       note:"Huang is due before the House Intelligence Committee on Thursday in a closed session, his third appearance before lawmakers over the China chip sales.",
       summary:"Members of both parties have said they were not satisfied with his earlier answers, and the frustration has exposed fractures among Republicans because Trump has stood by him. Senators threatened to subpoena Commerce Secretary Howard Lutnick over why his department changed which chips could go to China, and he now says he has nothing to hide."},
      {date:"2026-12-08", story:"megaspeed-indictment", sources:1, front:true,
       label:"Indictment names a CEO",
       note:"An unsealed indictment accuses a Chinese electronics executive of financing and shipping servers of Nvidia AI chips to China for Megaspeed.",
       summary:"The AP calls it the administration's most definitive allegation yet that Megaspeed helped smuggle Nvidia chips, and the first such prosecution since Jensen Huang's resignation and reinstatement. Attorney General Todd Blanche said Sunday that the department has no evidence Huang broke the law, and the indictment does not name Alice Huang or accuse her of wrongdoing."}
    ]
  },
  {
    id:"ukraine-talks", title:"Ukraine talks", cat:"world",
    days:[
      {date:"2026-11-10", story:"ukraine-talks", sources:2, front:true,
       label:"Ukraine peace talks resume",
       note:"Russia and Ukraine held their first peace talks in nine months, led by U.S. envoys Jared Kushner and Steve Witkoff.",
       summary:"Zelenskyy called the meeting quite substantive, while Russia's foreign minister pushed back on any role for Europe. Moscow said it would not accept a temporary ceasefire while the talks go on."},
      {date:"2026-11-11", story:"ukraine-prisoner-swap", sources:2, front:true,
       label:"Russia, Ukraine agree prisoner swap",
       note:"The talks ended with a large prisoner swap agreed in principle but no breakthrough on ending the war.",
       summary:"The sides remain far apart on occupied territory, security guarantees and Europe's role. The U.S. envoys planned to take the talks to Putin in Moscow and then to Zelenskyy."},
      {date:"2026-11-12", story:"ukraine-putin-dublin", sources:1, front:true,
       label:"U.S. envoys meet Putin, Zelenskyy",
       note:"The U.S. envoys met Putin in Moscow and Zelenskyy in Dublin and said Europe would join the next round of talks.",
       summary:"Kushner said one goal in Moscow was Putin's blessing for European representatives, whom Russia has resisted. Zelenskyy said Europe would be part of the negotiating team next time."},
      {date:"2026-11-16", story:"eu-russia-stalling", sources:1, front:false,
       label:"EU says Russia is stalling",
       note:"EU foreign ministers accused Russia of dragging out the talks while bombing Ukraine's power plants, and sanctioned nearly 50 Russian banks.",
       summary:"Kaja Kallas said a ceasefire has to come first and called Russia's demand for a new European security framework \"really absurd.\" After more than a year of U.S. mediation, the only concrete result has been prisoner exchanges."},
      {date:"2026-11-19", story:"kushner-ukraine-guarantees", sources:1, front:false,
       label:"Kushner: Russia comfortable",
       note:"Jared Kushner said in Berlin that Russia is comfortable with NATO-like security guarantees for Ukraine to end the war.",
       summary:"He spoke hours after Ukraine struck the Kerch Bridge for the third time in four days, halting rail traffic. Putin promised to respond and said the bridge's road side was seriously damaged but would be rebuilt."},
      {date:"2026-11-26", story:"zelenskyy-grid-warning", sources:1, front:false,
       label:"Warning on the power grid",
       note:"Zelenskyy said Russia was preparing another major attack on Ukraine's energy infrastructure, and a strike with 113 drones followed the same night.",
       summary:"On the same day, U.S. envoy Jared Kushner said Putin has shown restraint by agreeing not to use nuclear weapons, and that he believes the Russian leader wants peace. Kushner also said the talks have hit a little bit of a deadlock over Ukrainian territory."},
      {date:"2026-11-27", story:"zelenskyy-my-friend", sources:1, front:false,
       label:"Zelenskyy calls it strange",
       note:"Zelenskyy told the BBC that Trump calling Putin his friend was strange, because the Russian leader is an aggressor and a killer.",
       summary:"He likened it to someone calling Adolf Hitler a friend during the Second World War, and asked the United States to put more pressure on Putin. Trump defended the phrase, saying he wants a deal and wants the killing stopped."},
      {date:"2026-12-08", story:"shutdown-ukraine-aid", sources:1, front:true,
       label:"Trump ties aid to shutdown",
       note:"Trump said that if Congress does not fund the government by Friday, his administration will give no further foreign aid, Ukraine's included.",
       summary:"Zelenskyy, in Helsinki for a summit on bomb shelters, again asked Washington to pressure Russia instead: \"It doesn't work to pressure us because we support peace.\" A coalition of 25 European countries and organizations pledged 115 million euros for bunkers and mobile shelters."}
    ]
  },
  {
    id:"indonesia-vp", title:"Indonesia VP", cat:"world",
    days:[
      {date:"2026-11-10", story:"indonesia-vp", sources:1, front:false,
       label:"Indonesia's VP offers to resign",
       note:"Vice President Gibran Rakabuming Raka offered to resign after a court ruled his education documents did not meet election requirements.",
       summary:"He met President Prabowo Subianto for more than two hours, and it was not clear whether Prabowo accepted. Raka said he did not want the situation to become a prolonged political controversy."},
      {date:"2026-11-12", story:"indonesia-vp-resigns", sources:1, front:false,
       label:"Indonesia's VP resigns",
       note:"Raka formally resigned, and Prabowo accepted it with what he called a heavy heart.",
       summary:"Lawmakers had begun moving to impeach him, and he is the first vice president to resign before the end of a term since 1998. His father, former President Joko Widodo, said political positions are temporary."}
    ]
  },
  {
    id:"iran-plot", title:"Iran plots", cat:"world",
    days:[
      {date:"2026-11-10", story:"iran-plot-charges", sources:1, front:true,
       label:"Three charged in Iran plot",
       note:"The U.S. charged three men as Iran-backed operatives planning nearly 20 attacks, including on Jewish communities and a British air base.",
       summary:"The same day, U.S. aircraft were moved out of RAF Mildenhall over a security threat The Wall Street Journal linked to Iran. Tehran did not comment."},
      {date:"2026-11-11", story:"iran-plot-indictment", sources:2, front:true,
       label:"Indictment details Iran plot",
       note:"The indictment ties the men to Iran's Revolutionary Guard and an Iraqi militia and describes a foiled plot against RAF Fairford.",
       summary:"PBS reported the alleged organizer kept directing militants in Britain from a Brooklyn jail, though NPR's account differs on who directed the plot. Iran warned it would strike U.S. bases in Europe if airstrikes resume."}
    ]
  },
  {
    id:"oversight-fight", title:"Oversight fight", cat:"politics",
    days:[
      {date:"2026-11-11", story:"white-house-oversight-letter", sources:1, front:false,
       label:"White House warns Democrats",
       note:"The White House's top lawyer warned that aggressive oversight by House Democrats may cross the line into criminality.",
       summary:"The letter went to Rep. Robert Garcia, the likely next Oversight chair. A New York Times reporter told PBS it means little legally but signals the White House will fight every subpoena."},
      {date:"2026-11-12", story:"garcia-oversight", sources:1, front:false,
       label:"Garcia vows to keep investigating",
       note:"Rep. Robert Garcia said Democrats will not be intimidated and named his priorities for investigations.",
       summary:"He wants to examine a $2 billion Saudi investment in Jared Kushner's firm and possible pay-to-play schemes involving former Homeland Security officials. He also said the push to impeach Pete Hegseth has not ended."},
      {date:"2026-11-24", story:"raskin-1789-capital", sources:2, front:true,
       label:"Raskin widens Trump Jr. inquiry",
       note:"Jamie Raskin demanded records from four companies that secured an investment from Donald Trump Jr.'s firm and then won federal contracts or favorable policy.",
       summary:"1789 Capital grew from $150 million under management to $3 billion after the president's son joined as a partner. Both he and the firm deny wrongdoing, and Raskin cannot compel anything until Democrats take the committees in January."}
    ]
  },
  {
    id:"schumer-leadership", title:"Schumer challenge", cat:"politics",
    days:[
      {date:"2026-11-10", story:"gop-leaders", sources:2, front:true,
       label:"Sanders, Slotkin oppose Schumer",
       note:"As Republicans picked their leaders, PBS reported that Sens. Bernie Sanders and Elissa Slotkin said Chuck Schumer does not represent what the election was about.",
       summary:"PBS also reported that six of the freshman senators Schumer helped elect oppose him as leader. Schumer said he is confident he will be elected majority leader."},
      {date:"2026-11-12", story:"van-hollen-schumer", sources:1, front:false,
       label:"Van Hollen challenges Schumer",
       note:"Sen. Chris Van Hollen announced he will challenge Chuck Schumer for Senate majority leader.",
       summary:"Van Hollen calls himself the underdog but claims support from more than 10 senators, while Schumer says he has the votes. Democrats vote by secret ballot in early December."},
      {date:"2026-11-16", story:"van-hollen-momentum", sources:1, front:false,
       label:"Van Hollen goes public",
       note:"Sen. Chris Van Hollen took a normally private leadership race onto television and told NPR he is gaining ground on Chuck Schumer.",
       summary:"He argued the midterms were a populist rejection of Trump rather than a win engineered by Washington Democrats, and named two senators-elect he says Schumer opposed. He needs close to 30 votes in a secret ballot, and Schumer says he already has them."},
      {date:"2026-11-23", story:"senate-leadership-vote", sources:1, front:false,
       label:"Thirteen newcomers must choose",
       note:"The Dec. 1 secret ballot between Chuck Schumer and Chris Van Hollen puts the largest incoming Senate class in decades on the spot.",
       summary:"Progressives including Abdul El-Sayed and Peggy Flanagan back Van Hollen, and Sherrod Brown backs Schumer, but the newcomers from Republican states who delivered the majority have mostly stayed out of it. Schumer's advantage is the campaign group he runs, which funded many of their races."},
      {date:"2026-11-25", story:"senate-freshman-leadership", sources:1, front:false,
       label:"Six want a freshman seat",
       note:"Six senators elected in 2024 proposed creating a Freshman Representative to Leadership, elected by the incoming class and confirmed by the conference.",
       summary:"The letter, signed by Adam Schiff, Angela Alsobrooks, Elissa Slotkin, Ruben Gallego, Lisa Blunt Rochester and Andy Kim, says the newcomers who delivered the majority deserve a seat at the table. They say they intend to request a vote."},
      {date:"2026-12-01", story:"schumer-majority-leader", sources:1, front:true,
       label:"Schumer wins the vote",
       note:"Senate Democrats chose Chuck Schumer over Chris Van Hollen in a secret ballot, and he will lead the 56-seat majority in January.",
       summary:"Van Hollen had argued the midterms showed voters want new leadership; Schumer's allies asked why change course after gaining nine seats. The two appeared together afterward and pledged to work as one."},
      {date:"2026-12-07", story:"schumer-retirement", sources:2, front:true,
       label:"Schumer will retire in 2028",
       note:"A week after winning another term as leader, Schumer announced he will not seek reelection when his term ends in two years.",
       summary:"He had refused before the leadership vote to say whether this would be his last term, telling colleagues he wanted to win on his own terms. The next day he told the AP the new majority will open with bills on official stock trading, Affordable Care Act tax credits and repealing Trump's tariffs."},
      {date:"2026-12-08", story:"aoc-senate-run", sources:2, front:true,
       label:"Ocasio-Cortez runs for the seat",
       note:"Two days after Schumer's announcement, Alexandria Ocasio-Cortez said she will run for his Senate seat in 2028 rather than for president.",
       summary:"She is the first candidate in the race, and announced it in a video recorded at a restaurant in her own district. The AP reports the choice reshapes the 2028 presidential field as well, since she had weighed a White House bid as an heir to Bernie Sanders's movement."}
    ]
  },
  {
    id:"cop31", title:"Climate talks", cat:"climate",
    days:[
      {date:"2026-11-09", story:"cop31", sources:1, front:false,
       label:"U.N. climate talks open",
       note:"The COP31 climate talks opened in Antalya, Turkey, with the Iran war's energy shock in the foreground and no U.S. delegation.",
       summary:"The conference will push a goal of raising global electrification from about 23% to about 35% by 2035. Many countries say the process still avoids fossil fuels, the main driver of warming."},
      {date:"2026-11-13", story:"cop31-fraction-degree", sources:1, front:false,
       label:"Scientists: every degree fraction matters",
       note:"As the talks went on, scientists stressed that every fraction of a degree matters now that the 1.5-degree goal is out of reach.",
       summary:"A U.N. study puts the best case at 1.7 or 1.8 degrees Celsius of warming, and countries are not expected to make major new commitments. Coral reefs are near the edge, with a fifth global bleaching event likely under way."},
      {date:"2026-11-16", story:"cop31-colombia", sources:1, front:false,
       label:"Colombia quits its own coalition",
       note:"The coalition for moving off fossil fuels is going on without Colombia, the country that founded it, with Ireland and Tuvalu taking over.",
       summary:"Colombia withdrew after a new president took office promising to revive oil and gas exploration. A climate scientist called the voluntary road map the talks produced \"more a transitioning mood board than a map.\""},
      {date:"2026-11-20", story:"cop31-draft-deal", sources:1, front:true,
       label:"Fossil fuels missing from draft",
       note:"The climate talks ran into overtime with the term \"fossil fuels\" absent from the latest draft of the final agreement.",
       summary:"Delegates passed a banner reading \"failure\" during a late-night session and put some decisions off to next year. The summit's president promised a third version of the text on Saturday morning."},
      {date:"2026-11-21", story:"cop31-overtime", sources:1, front:false,
       label:"Talks run an extra day",
       note:"Negotiators kept working into an extra day as work crews boxed up the venue around them.",
       summary:"A hundred civil society groups wrote to the hosts warning they were on course to preside over one of the most disappointing COPs the U.N. has held. Hopes were slim that the added day would produce concrete plans to cut fossil fuel use."},
      {date:"2026-11-22", story:"cop31-collapse", sources:2, front:true,
       label:"Climate talks collapse",
       note:"COP31 ended after more than 50 hours of overtime with no overarching agreement, because the final text never mentioned fossil fuels.",
       summary:"The European Union walked out rather than accept it, joined in objecting by Panama, Belize, Vanuatu and the Marshall Islands, while Russia and Saudi Arabia worked to keep the words out. Turkey's electrification pledge passed separately, but the main decision died."}
    ]
  },
  {
    id:"illini-basketball", title:"Illini basketball", cat:"sports",
    days:[
      {date:"2026-11-10", story:"illini-texas-tech", sources:1, front:false,
       label:"Illini visit Texas Tech",
       note:"No. 3 Illinois played its first road game of the season at No. 16 Texas Tech.",
       summary:"Brad Underwood called the Red Raiders a guard-heavy team that shoots a lot of threes and defends well. Former Illini guard Dra Gibbs-Lawhorn faced his old team for the first time."},
      {date:"2026-11-11", story:"illini-lose-texas-tech", sources:1, front:false,
       label:"Illini lose at Texas Tech",
       note:"Illinois took its first loss of the season, 84-78, after trailing by 20 at halftime.",
       summary:"The comeback fell short on free throws and defensive rebounding. Freshman guard Quentin Coleman scored 19 on 7-for-9 shooting."},
      {date:"2026-11-13", story:"illini-sam-houston", sources:1, front:false,
       label:"Illini host Sam Houston",
       note:"Illinois hosts Sam Houston at State Farm Center, less than a week before it plays No. 2 Duke.",
       summary:"Underwood pointed to a six-minute stretch of mistakes that left the Illini down 20 at halftime in Lubbock. A Daily Illini column called the game a chance to reset."},
      {date:"2026-11-14", story:"illini-beat-sam-houston", sources:1, front:false,
       label:"Illini beat Sam Houston",
       note:"Illinois beat Sam Houston 108-86 after leading by just 5 at halftime, ahead of its trip to No. 2 Duke.",
       summary:"Tomislav Ivišić scored a career-high 28 points and Andrej Stojaković added 26. Illinois forced 14 turnovers, a turnaround from its loss at Texas Tech."},
      {date:"2026-11-18", story:"illini-stojakovic-duke", sources:1, front:false,
       label:"Stojaković's 46 sinks Duke",
       note:"Andrej Stojaković scored 46 as No. 10 Illinois won 99-78 at No. 5 Duke.",
       summary:"He shot 14-for-21 and took 20 free throws, and Illinois out-rebounded Duke by 20. \"For us it was a must-win,\" Stojaković said."},
      {date:"2026-11-20", story:"illini-eiu-flu", sources:1, front:false,
       label:"Flu hits Illini before banner",
       note:"The flu hit Illinois basketball before its Final Four banner night, with three players absent from Thursday's session.",
       summary:"Brad Underwood said Quentin Coleman, Lincoln Williams and Zvonimir Ivišić were nowhere in the building. The team was due to raise its Final Four banner and hand out rings before Friday's game."},
      {date:"2026-11-21", story:"illini-eiu-win", sources:1, front:false,
       label:"Illini rout EIU 114-52",
       note:"Illinois beat Eastern Illinois 114-52 on the night it raised its Final Four banner, setting a Big Ten record for threes.",
       summary:"The Illini made 23 threes with three players out sick, tying their own program record for the second time this season. It was the first of three buy games before No. 3 UConn on Dec. 4."},
      {date:"2026-11-24", story:"illini-winthrop-record", sources:1, front:false,
       label:"Illini set Big Ten record",
       note:"No. 4 Illinois beat Winthrop 133-83, breaking both the program and the Big Ten single-game scoring records.",
       summary:"The old Illinois mark of 127 was set by the Flyin' Illini in 1988, and the Big Ten mark of 129 by Penn State in 2006. Winthrop came in at 0-7."},
      {date:"2026-11-25", story:"illini-brown-surgery", sources:1, front:false,
       label:"Brown breaks his nose",
       note:"Freshman point guard Ethan Brown had surgery on a nose broken in five or six places against Winthrop.",
       summary:"Brad Underwood said he had no update beyond the operation, and Brown's status for Friday had not been released. Brown had become the starting point guard, averaging 12.1 points on 62% shooting."},
      {date:"2026-11-30", story:"illini-wku-win", sources:1, front:false,
       label:"Illini beat Western Kentucky",
       note:"No. 4 Illinois won 116-76 over Western Kentucky for Brad Underwood's 200th win with the program.",
       summary:"It was the sixth 100-point game of a season that is eight games old, and the Illini's fifth straight win. Ethan Brown scored 22 in a facemask four days after surgery on a broken nose."},
      {date:"2026-12-05", story:"illini-uconn-win", sources:1, front:false,
       label:"Illini beat UConn 90-68",
       note:"No. 4 Illinois beat No. 16 UConn 90-68 at a sold-out United Center, ending three straight losses to the Huskies.",
       summary:"David Mirković returned from left foot surgery and an appendectomy to score 13 in his first game of the season. Stefan Vaaks and Andrej Stojaković scored 19 each, and six Illini reached double figures."},
      {date:"2026-12-08", story:"ivisic-shoulder", sources:1, front:false,
       label:"Ivišić out with a shoulder",
       note:"Brad Underwood said a shoulder injury will sideline fifth-year center Zvonimir Ivišić \"for a short time,\" starting with the Big Ten opener at Minnesota.",
       summary:"Ivišić left Friday's win over UConn after four minutes and returned to the bench in a sling. David Mirković, healthy again after his season debut, played center in his place and may keep doing so."}
    ]
  },
  {
    id:"illini-football", title:"Illini football", cat:"sports",
    days:[
      {date:"2026-11-09", story:"illini-football", sources:1, front:false,
       label:"Illini beat Nebraska",
       note:"Illinois beat Nebraska 24-13 on Dads Weekend, helped by a fake field goal called Charlie Brown.",
       summary:"Punter Lars Rau ran 29 yards on the fake to set up a touchdown, and Illinois led the rest of the way. The win put the Illini at 6-3 and 4-2 in the Big Ten."},
      {date:"2026-11-13", story:"illini-football-climb", sources:1, front:false,
       label:"Illini's long-shot title path",
       note:"Illinois is tied for third in the Big Ten and has a long-shot path to what could be the last conference title game.",
       summary:"The Illini must win out, starting with unbeaten No. 4 UCLA, and need several other teams to lose. With a 24-team playoff approved, this year's title game could be the last for at least five years."},
      {date:"2026-11-14", story:"illini-fall-ucla", sources:1, front:false,
       label:"Illini lose at UCLA",
       note:"Illinois lost 22-14 at unbeaten No. 4 UCLA, its fourth loss of the season.",
       summary:"The Illini were scoreless at halftime, and Katin Houser threw three interceptions in his homecoming. Illinois (6-4, 4-3) hosts No. 16 Iowa for Senior Day."},
      {date:"2026-11-22", story:"illini-iowa-loss", sources:1, front:false,
       label:"Illini fall to Iowa",
       note:"Illinois was level with No. 13 Iowa at halftime on Senior Day and lost 34-17, scoring nothing after the break.",
       summary:"Katin Houser threw for a season-high 318 yards but also two interceptions, the second returned for a touchdown. The running game managed 28 yards, a third straight game under 85."},
      {date:"2026-11-30", story:"illini-northwestern-loss", sources:1, front:false,
       label:"Illini finish 6-6",
       note:"Illinois ended the regular season at 6-6 with a 31-17 loss to Northwestern, in which a freshman quarterback threw his first college passes.",
       summary:"Dane Eisenmenger came off the bench and threw two touchdowns in his first appearance, to Collin Dixon and BJ Thurman. Bret Bielema called him consistent and confident."},
      {date:"2026-12-02", story:"lunney-extension", sources:1, front:false,
       label:"Lunney stays through 2029",
       note:"Illinois gave offensive coordinator Barry Lunney Jr., who has drawn head-coaching interest, a three-year extension.",
       summary:"Bret Bielema called him a head coach figure on the offensive side of the ball. Illinois learns its bowl on Sunday."},
      {date:"2026-12-06", story:"illini-mayo-bowl", sources:1, front:false,
       label:"Mayo Bowl vs. North Carolina",
       note:"Illinois will play North Carolina in the Duke's Mayo Bowl in Charlotte on Dec. 26, its third straight bowl game.",
       summary:"It is a matchup with Bill Belichick, in his first bowl with the Tar Heels. A win would give Bret Bielema three bowl wins, the most by any Illinois coach."},
      {date:"2026-12-08", story:"dixon-all-big-ten", sources:1, front:false,
       label:"Dixon on the first team",
       note:"Senior receiver Collin Dixon was picked for the All-Big Ten first team by both the coaches and the media after breaking the Illinois season record for receiving touchdowns.",
       summary:"His 14 touchdowns passed Pat Bryant, Brandon Lloyd and David Williams, and his 1,179 yards rank third in program history. He is one of 13 semifinalists for the Biletnikoff Award, given to the best receiver in college football."}
    ]
  }
  ,{
    id:"ground-stop", title:"Ground stop", cat:"us",
    days:[
      {date:"2026-11-14", story:"ground-stop-cause", sources:3, front:true,
       label:"Contractor upgrade grounds flights",
       note:"Officials said a contractor's routine upgrade of old FAA phone lines set off Friday's nationwide ground stop.",
       summary:"Equipment at a remote site flooded the air traffic control network, causing radar and communication gaps, and flights were grounded for more than four hours. The FAA is still investigating whether the cause was installer error or a faulty router."},
      {date:"2026-11-15", story:"ground-stop-routers", sources:2, front:true,
       label:"Two routers under examination",
       note:"Investigators are examining routers from FAA sites in Arkansas and Texas, and Trump asked Congress for air traffic control money.",
       summary:"Transportation Secretary Sean Duffy said flights should be at full capacity by Monday and that the administration feels \"pretty good\" it wasn't a hack. Trump, silent on the ground stop since Friday, said the upgrade shouldn't be done in \"drips and drabs.\""},
      {date:"2026-11-16", story:"ground-stop-monday", sources:2, front:false,
       label:"Rebooking drags into Monday",
       note:"Three days after the ground stop, more than 2,300 flights had been canceled and Congress began arguing over whether the FAA needs more money or should spend what it has.",
       summary:"Transportation Secretary Sean Duffy expected normal service by the end of Monday and again blamed faulty maintenance by the contractor L3Harris. Two House Democrats said only $1 billion of the $12.5 billion Congress approved in 2025 has actually been spent."},
      {date:"2026-11-18", story:"duffy-blames-l3harris", sources:1, front:false,
       label:"Duffy blames the contractor",
       note:"Duffy kept blaming the FAA's contractor for Friday's ground stop even though investigators still have not determined the cause.",
       summary:"Officials have suggested the Juniper router installed in Arkansas may have been configured incorrectly, though the FAA administrator said the technician who did the work was a highly trained Air Force veteran. Bryan Bedford took the blame himself: \"I am the chief accountability officer.\""},
      {date:"2026-11-19", story:"atc-antique-network", sources:1, front:false,
       label:"FAA chief: network archaic",
       note:"The FAA's administrator called the network behind the ground stop a patchwork, archaic federal telephone network the agency must get off as fast as possible.",
       summary:"The agency says the failure began with work to install a router in Arkansas, part of replacing copper wiring with fiber. A stranded engineer who leads a civil engineering society said the system was state of the art in the 1980s."},
      {date:"2026-11-22", story:"delta-automation-delays", sources:1, front:false,
       label:"Delta outage delays flights",
       note:"A failure in the Delta system that calculates aircraft weight and balance delayed about two thirds of the airline's flights on the Sunday before Thanksgiving.",
       summary:"Crews worked around it by hand until it was restored, and the FAA said its own air traffic systems were not involved. It followed this month's nationwide ground stop and United's own outage days later."},
      {date:"2026-12-01", story:"faa-ground-stop-cause", sources:2, front:false,
       label:"FAA chief explains the cause",
       note:"The FAA administrator told a House panel that a contractor's technician forced a router onto a faulty fiber line in Arkansas, setting off the Nov. 13 ground stop.",
       summary:"Bryan Bedford said the network breaks somewhere every day and asked lawmakers to stop the blame game and fund a fix. Lawmakers of both parties pressed him on why the administration's request rose from $30 billion to $50 billion in five days."}
    ]
  }
  ,{
    id:"trump-asia", title:"Trump in Asia", cat:"world",
    days:[
      {date:"2026-11-15", story:"asean-manila", sources:1, front:false,
       label:"ASEAN summit opens in Manila",
       note:"Southeast Asian leaders opened their annual summit in Manila with the war in the Middle East at the top of the agenda.",
       summary:"Trump was expected to join three meetings, including one with Japan, Australia and India, and to meet Marcos before going on to China. An analyst said the midterm losses would follow him and make China even less likely to compromise."},
      {date:"2026-11-16", story:"trump-asia-trip", sources:2, front:true,
       label:"Trump meets Xi and Putin",
       note:"Trump left for Asia to meet Xi Jinping and Vladimir Putin together, with the Nvidia scandal following him.",
       summary:"A White House official called the three-way meeting an \"entry point\" and said no agreement on nuclear weapons is expected. Trump said he was unsure whether Alice Huang was a Chinese spy and would not mind seeing Jensen Huang back as Nvidia's chief executive."},
      {date:"2026-11-18", story:"trump-shenzhen-putin", sources:2, front:true,
       label:"Trump adds Putin meeting",
       note:"Trump landed in Shenzhen and added a one-on-one with Putin to his already scheduled three-way meeting with Xi.",
       summary:"It would be their first talks since Alaska last year, and Trump said he plans to raise limiting nuclear weapons and ending the war in Ukraine. Analysts expect no substantive breakthroughs."},
      {date:"2026-11-19", story:"trump-xi-putin-summit", sources:2, front:true,
       label:"Summit yields narrow agenda",
       note:"Trump, Xi and Putin met in Shenzhen and agreed on a far narrower agenda than the nuclear, Ukraine and Iran questions they came with.",
       summary:"Their joint declaration said a nuclear war \"cannot be won and must never be fought\" and promised a dialogue on nuclear risk with no date attached. NPR judged the summit's key deliverable to be arguably the image itself."},
      {date:"2026-11-20", story:"trump-summit-presser", sources:1, front:false,
       label:"Trump claims trip success",
       note:"Trump called his Asia trip a resounding success at a White House news conference, his first questions from the press since China.",
       summary:"NPR's account is that the trip produced agreements to keep talking rather than concrete change. The exception he announced was a deal with Xi to establish \"joint guardrails\" on artificial intelligence, with no details given."},
      {date:"2026-11-22", story:"putin-friend-clayton", sources:1, front:true,
       label:"Clayton defends friend remark",
       note:"The director of national intelligence called it entirely appropriate for Trump to call Putin his friend after their three-way summit with Xi Jinping.",
       summary:"Jay Clayton said so on two Sunday programs, but declined twice to call Putin a friend of the United States, saying he is not America's friend in Ukraine. Chuck Schumer called the summit a historic embarrassment."}
    ]
  }
  ,{
    id:"pope-leo-trip", title:"Pope Leo", cat:"culture",
    days:[
      {date:"2026-11-08", story:"pope-leo-uruguay", sources:1, front:false,
       label:"Pope Leo in Uruguay",
       note:"Pope Leo began his three-nation South American tour in Uruguay, holding up mate tea as a symbol of unity.",
       summary:"The Vatican said 40,000 people came to his first Mass in South America, in Paysandú on the Argentine border. He also visited Casavalle, a Montevideo area beset by drug trafficking and gang violence."},
      {date:"2026-11-15", story:"pope-leo-peru", sources:1, front:false,
       label:"Pope crosses Peru",
       note:"Pope Leo crossed Peru from the Andes to the Amazon near the end of his trip to his adopted homeland.",
       summary:"In Cusco, more than 11,000 feet up, he praised processions and festivals as ways of passing on the faith. The 71-year-old is still recovering from lung cancer surgery."},
      {date:"2026-11-17", story:"pope-leaves-peru", sources:1, front:false,
       label:"Pope says hasta luego",
       note:"Leo left Peru with an \"hasta luego\" after a 12-day South American trip, and the Vatican said 1.5 million people came to his final Mass.",
       summary:"During the popemobile ride something that looked like a rosary appeared to hit him in the face; he winced, touched his temple and carried on. The trip had been in doubt after his lung cancer surgery on Oct. 13."}
    ]
  }
  ,{
    id:"iran-war", title:"Iran war", cat:"world",
    days:[
      {date:"2026-11-17", story:"third-carrier-iran", sources:1, front:true,
       label:"Third U.S. carrier arrives",
       note:"A third U.S. aircraft carrier reached the Middle East as Trump kept his options open on Iran.",
       summary:"The USS Theodore Roosevelt joined two other carriers enforcing a blockade of Iranian shipping, alongside 13 destroyers and two cruisers in the Arabian Sea. Talks are stuck: Trump insists the nuclear program be part of any deal, while Iran wants the blockade lifted first."},
      {date:"2026-11-18", story:"iran-gulf-attacks", sources:1, front:true,
       label:"Iran strikes Kuwait base",
       note:"Iran widened its Gulf attacks to a U.S. air base in Kuwait and sites in Bahrain.",
       summary:"They appeared to answer a U.S. fighter jet's attack on a Revolutionary Guard missile site on Qeshm Island the day before. An analyst described a strategy of deliberate, calibrated escalation aimed at the cost of the U.S. naval blockade."},
      {date:"2026-11-19", story:"senate-blocks-iran-resolution", sources:1, front:false,
       label:"Senate blocks war resolution",
       note:"Senate Republicans blocked a Democratic effort to end the war in Iran, 48-51, the chamber's first vote on it since the midterms.",
       summary:"Three Republicans crossed over and two Democrats voted to block it. About 6 in 10 voters told the AP Voter Poll the U.S. made the wrong decision in taking military action against Iran."},
      {date:"2026-11-20", story:"johnson-funding-iran", sources:1, front:false,
       label:"Johnson rejects war-funding link",
       note:"A Republican budget chairman rejected tying government funding to ending the Iran war, three weeks before the deadline.",
       summary:"Sen. Ron Johnson said Republicans would rather negotiate a spending deal with Democrats than use reconciliation to pass defense funding alone. Democrats are themselves split on using the deadline as leverage."},
      {date:"2026-11-27", story:"iran-blockade-ship", sources:1, front:false,
       label:"Another blockade runner disabled",
       note:"Central Command said a U.S. aircraft fired on the stern of a Palau-flagged merchant ship in the Gulf of Oman, disabling its propulsion without harming the crew.",
       summary:"By the military's account the vessel had left Bandar Abbas before trying to run the blockade. Iran's navy commander said on state television that Iran would break the blockade and drive the enemy from the region's waters."},
      {date:"2026-11-30", story:"shutdown-countdown", sources:1, front:true,
       label:"Under two weeks to shutdown",
       note:"Congress returned with less than two weeks before the Dec. 11 deadline, and Democrats remain divided over using it to force an end to the war with Iran.",
       summary:"Rep. Glenn Ivey said he would rather pass a short extension and renegotiate once Democrats hold both chambers in January, calling a shutdown a major distraction from the cost-of-living message. The White House wants more defense money and an extension through March."},
      {date:"2026-12-04", story:"iran-war-widens", sources:2, front:true,
       label:"F-16 down over Hormuz",
       note:"A U.S. F-16 went down over the Strait of Hormuz and the pilot was rescued with a drone boat's help, a day after Syria's navy commander was killed at a Saudi base.",
       summary:"Trump said it was unclear whether the jet was shot down and that the U.S. is \"trying to be nice\" to Iran. Iranian strikes on tankers in the strait have risen sharply, pushing up fuel and fertilizer prices."},
      {date:"2026-12-05", story:"iran-doha-forum", sources:1, front:false,
       label:"Iran warns war could escalate",
       note:"Iran's foreign minister warned the Doha Forum that it is a fact that the war can go out of control at any moment.",
       summary:"Qatar's prime minister said efforts to mediate an end to the war are facing a lot of challenges and sometimes reach a stalemate. Qatari and Emirati officials met Vice President JD Vance at the White House on Thursday to try to revive negotiations."},
      {date:"2026-12-06", story:"f16-incorrect-targeting", sources:1, front:true,
       label:"F-16 downed by U.S. fire",
       note:"The military said the F-16 that went down near the Strait of Hormuz was the victim of \"incorrect targeting\" by another U.S. aircraft.",
       summary:"The pilot is in good condition, and the Pentagon says it will now use \"incorrect targeting\" instead of \"friendly fire.\" The same day, a U.S. aircraft disabled a tanker trying to breach the blockade of Iranian ports."},
      {date:"2026-12-07", story:"houthi-riyadh-tower", sources:1, front:false,
       label:"Houthis hit Riyadh tower",
       note:"Iran-backed Houthi forces struck Faisaliah Tower in Riyadh, the first confirmed direct hit on Saudi Arabia's first skyscraper, with no injuries reported.",
       summary:"The Houthis had named the tower and the Aramco headquarters a day earlier and told employees to evacuate, saying the strike answered a Saudi attack on Sanaa. The AP reported a regional official saying it was likely a drone."}
    ]
  }
  ,{
    id:"anthropic-ipo", title:"Anthropic IPO", cat:"business",
    days:[
      {date:"2026-11-18", story:"anthropic-ipo", sources:2, front:true,
       label:"Anthropic prices record IPO",
       note:"Anthropic priced the biggest initial public offering on record at $83 a share, above the range it had targeted.",
       summary:"It sold more than 956 million shares and raised about $81 billion, ahead of the $75 billion SpaceX raised in June. Its filings show $6.2 billion of debt and $900 billion committed to computing power and infrastructure."},
      {date:"2026-11-19", story:"anthropic-first-day", sources:2, front:true,
       label:"Shares jump on debut",
       note:"Anthropic's shares opened 34% above the offering price and closed their first day 17% higher, at $97.17.",
       summary:"Counting a planned private sale to companies including Google, Microsoft and Nvidia, both outlets put the total raised above $107 billion. Chief executive Dario Amodei used the debut to answer worries about AI safety."},
      {date:"2026-11-21", story:"ai-boom-bad-week", sources:1, front:true,
       label:"Shares slump as AI falls",
       note:"Anthropic gave back much of its debut gain in a week that saw the Nasdaq fall 10%, its worst since March 2020.",
       summary:"The stock closed more than 8% down on Friday, near its offering price, while the S&P 500 and the Dow both entered a correction. An analyst in the same report argued this is froth coming off rather than companies failing."},
      {date:"2026-11-30", story:"anthropic-safety-delay", sources:1, front:true,
       label:"Next model delayed six weeks",
       note:"Anthropic pushed the training of its latest model from November to January, and Dario Amodei called for mandatory testing of AI by government agencies or third parties they license.",
       summary:"Amodei said the delay followed no particular incident but was meant to hold the company to a higher standard of safety, and will be extended if it is not satisfied by January. Its shares rose 15.9% on Monday to close at $106.45."}
    ]
  }
  ,{
    id:"illini-women", title:"Illini women", cat:"sports",
    days:[
      {date:"2026-11-08", story:"illini-women-southern", sources:1, front:false,
       label:"Illini women rout Southern",
       note:"No. 23 Illinois women's basketball beat Southern 99-28, allowing nine points in the first half.",
       summary:"Cearah Parchment scored 18 with a career-high four 3-pointers, and the bench scored 40. Illinois is 2-0."},
      {date:"2026-11-17", story:"illini-women-semo", sources:1, front:false,
       label:"Illini women rout SEMO",
       note:"Illinois women's basketball beat Southeast Missouri 105-49 to go 3-0, shooting 59.7% from the field.",
       summary:"Six players scored in double figures, led by Berry Wallace's 20 points on 8-for-10 shooting. Southeast Missouri turned the ball over 22 times and Illinois scored 34 points off those mistakes."},
      {date:"2026-11-19", story:"illini-women-ball-state", sources:1, front:false,
       label:"Illini women go 4-0",
       note:"No. 21 Illinois won 91-51 at Ball State, its third straight game of more than 90 points.",
       summary:"It is the third 4-0 start of Shauna Green's tenure, with five players again in double figures. Illinois shot 1-for-7 early before an 11-0 run late in the first quarter settled it."},
      {date:"2026-11-27", story:"illini-women-marquette", sources:1, front:false,
       label:"Illini women reach 5-0",
       note:"No. 20 Illinois beat Marquette 88-61 in Nassau for the third 5-0 start of Shauna Green's tenure.",
       summary:"All five wins have come by at least 27 points. Senior guard Maddie Webber credited the continuity of a mostly returning group."},
      {date:"2026-12-02", story:"illini-women-6-0", sources:1, front:false,
       label:"Illini women start 6-0",
       note:"No. 20 Illinois beat Saint Joseph's 73-59 behind 24 points from Berry Wallace, in its toughest test of the season.",
       summary:"It was the first game in which the Illini trailed more than once. Big Ten play starts Dec. 5 at Wisconsin."},
      {date:"2026-12-06", story:"illini-wbb-wisconsin", sources:1, front:false,
       label:"Illini women win at Wisconsin",
       note:"No. 20 Illinois beat Wisconsin 76-62 in its Big Ten opener to go 7-0, its best start since 1981-82.",
       summary:"Gretchen Dolan scored 17, and Illinois outscored the Badgers 40-28 in the paint. Coach Shauna Green said there is a lot the team has to get better at."}
    ]
  }
  ,{
    id:"alaska-races", title:"Alaska races", cat:"politics",
    days:[
      {date:"2026-11-18", story:"peltola-wins-alaska", sources:1, front:false,
       label:"Peltola flips Alaska Senate seat",
       note:"Mary Peltola beat two-term Republican Dan Sullivan, the last Senate race in the country to be settled.",
       summary:"Democrats finished the midterms with 56 seats after flipping nine held by Republicans. Peltola denied an allegation, first reported by The New York Times, that her team helped recruit a candidate who shares the incumbent's name."},
      {date:"2026-11-19", story:"begich-wins-alaska-house", sources:1, front:false,
       label:"Begich holds Alaska House seat",
       note:"Republican Nick Begich held Alaska's lone House seat a day after Democrats took one of the state's Senate seats.",
       summary:"Once the ranked-choice tabulation was complete he finished with nearly 51.4% to independent Bill Hill's 48.7%. Begich had Trump's endorsement and campaigned on expanding oil and gas development."},
      {date:"2026-11-20", story:"alaska-suit-dropped", sources:1, front:false,
       label:"Administration drops Alaska suit",
       note:"The Justice Department moved to drop its suit seeking to block certification of Mary Peltola's win.",
       summary:"Alaska's own Republican-run government called the move meritless and filed papers to help get the case dismissed. The department asked the appeals court to erase its earlier loss before dismissing."}
    ]
  }
  ,{
    id:"myanmar-ruling", title:"Myanmar ruling", cat:"world",
    days:[
      {date:"2026-11-19", story:"myanmar-genocide-ruling", sources:1, front:true,
       label:"Court finds Myanmar genocide",
       note:"The U.N.'s highest court ruled that Myanmar committed genocide against the Rohingya, the first time it has found a state responsible.",
       summary:"The 9-6 decision ordered Myanmar to let those who fled return home and rejected its defense that the 2017 campaign targeted insurgents. The court has no way to enforce the judgment beyond reporting noncompliance to the Security Council."},
      {date:"2026-11-20", story:"myanmar-sanctions-calls", sources:2, front:false,
       label:"Rights groups seek sanctions",
       note:"Rights groups called for sanctions on Myanmar, whose government called the ruling unfair because the judges were split.",
       summary:"The Security Council set closed consultations for the following Wednesday at the United Kingdom's request. An analyst said any action would probably be blocked by China and Russia, both of which hold a veto."}
    ]
  }
  ,{
    id:"trump-arch", title:"Trump's arch", cat:"politics",
    days:[
      {date:"2026-11-19", story:"trump-arch-extended", sources:2, front:false,
       label:"Arch order extended 14 days",
       note:"A judge extended her block on Trump's 250-foot Washington arch by 14 days, to Dec. 3.",
       summary:"Judge Tanya Chutkan first stepped in on Nov. 5, hours after the planning commission gave the arch final approval in an 8-4 vote. The extension gives her time to consider a longer injunction."},
      {date:"2026-11-20", story:"second-judge-blocks-arch", sources:2, front:false,
       label:"Second judge blocks arch",
       note:"A second judge blocked the arch, this time with no expiry, in a suit brought by Arlington County.",
       summary:"Judge Leonie Brinkema ruled from the bench and the Justice Department said it would appeal immediately. Arlington argues the arch would add noise and pollution and clog roads needed by emergency vehicles."},
      {date:"2026-11-21", story:"arlington-arch-families", sources:1, front:false,
       label:"Families object at Arlington",
       note:"Veterans and the families of those buried at Arlington say the arch has no place so close to the cemetery.",
       summary:"Lawsuits have come from veterans groups and nine members of the Kennedy family, who argue it would change what visiting the cemetery is like. Supporters say it completes a plan Congress mandated in 1925."},
      {date:"2026-12-07", story:"arch-tiktok-settlement", sources:2, front:false,
       label:"TikTok money will fund it",
       note:"The White House confirmed it intends to spend $300 million from a TikTok settlement over children's privacy on the arch, the first funding source it has named.",
       summary:"The New York Times traced the money to a National Park Service donations account, and critics say only Congress may decide how settlement money in the Treasury is spent. The attorney general called the arrangement lawful and said it was not done in secret."}
    ]
  }
  ,{
    id:"grand-theft-auto", title:"Grand Theft Auto", cat:"culture",
    days:[
      {date:"2026-11-18", story:"gta-vi-arrives", sources:2, front:false,
       label:"GTA VI arrives",
       note:"Grand Theft Auto VI arrived after a 13-year wait, unlocking at midnight local time as a 212-gigabyte download.",
       summary:"New Zealand was among the first countries able to play, and internet providers braced for the traffic. NPR's reviewer called it at once a grounded love story and a gonzo crime thriller."},
      {date:"2026-11-20", story:"gta-sales", sources:1, front:false,
       label:"GTA VI takes $2.36 billion",
       note:"The game had taken $2.36 billion on about 24.6 million copies, according to a market research firm.",
       summary:"PlayStation had called it the most preordered game in its store's history. The franchise has sold more than 470 million copies, according to its publisher."}
    ]
  }
  ,{
    id:"north-side-shootings", title:"North Side shootings", cat:"us",
    days:[
      {date:"2026-11-19", story:"north-side-shootings", sources:1, front:false,
       label:"Two killed in linked shootings",
       note:"Two people were killed in three North Side shootings that Chicago police said were connected.",
       summary:"A 24-year-old woman was found dead on West Chase Avenue and a man was later found at the Morse Red Line station. A third man was critically wounded on the bike trail near Belmont Harbor."},
      {date:"2026-11-20", story:"misericordia-shootings-update", sources:1, front:false,
       label:"Victim named, death ruled suicide",
       note:"The woman killed was named as Bintou Salami, a Misericordia care worker, and the second death was ruled a suicide.",
       summary:"The medical examiner listed that man's age as 19, where police had said 25. Salami was shot returning home from work in what her family said was an attempted robbery."}
    ]
  }
  ,{
    id:"iowa-detonation", title:"Iowa detonation", cat:"us",
    days:[
      {date:"2026-11-22", story:"iowa-detonation-emergency", sources:1, front:false,
       label:"Army invokes emergency powers",
       note:"Army lawyers told an appeals court the service needs no permit to detonate several tons of degraded lead azide in Iowa, because an explosives specialist found an immediate threat.",
       summary:"The court had paused the EPA's emergency permit on Thursday at environmentalists' request, and the Army said it would detonate by Tuesday. Residents of Middletown, a town of about 400, were told to stay indoors and clean outdoor surfaces afterwards."},
      {date:"2026-11-23", story:"iowa-detonation-paused", sources:1, front:false,
       label:"Trump defers to the court",
       note:"Trump said he had ordered the military not to detonate until the 8th Circuit agrees, and also made it conditional on the incoming Iowa governor.",
       summary:"It reversed the weekend argument that no permit was needed, and moved the date a third time. Governor-elect Rob Sand asked why a contract to remove the material was cancelled and why the work is being rushed in late November."},
      {date:"2026-11-24", story:"iowa-detonation-wednesday", sources:1, front:false,
       label:"Detonation set for Wednesday",
       note:"The Army said it will blow up the nation's entire lead azide stockpile on Wednesday morning and told nearby residents there was no reason to panic.",
       summary:"The general leading the operation said inaction was no longer an option, and officials asked residents near Middletown to be ready to evacuate. The date moved a third time, to catch more favorable winds and add safety measures."},
      {date:"2026-11-25", story:"iowa-detonation-done", sources:2, front:true,
       label:"The stockpile is detonated",
       note:"The Army blew up more than 60 barrels of lead azide on Wednesday morning, and said two hours later that the blast had been well contained.",
       summary:"Video from miles away showed two white plumes dissipating quickly, and EPA monitors reported no lead in the air for the first 15 minutes. FEMA had asked people within 20 miles southwest of the plant to stay indoors, and some residents left voluntarily."},
      {date:"2026-11-27", story:"iowa-detonation-aftermath", sources:1, front:false,
       label:"No airborne lead detected",
       note:"The EPA says no airborne lead has been detected since the blast, while residents and some officials keep criticizing how little notice they were given.",
       summary:"About 300 people spent Thursday sampling schools, playgrounds, churches and homes, with results expected in days. More than 1,500 samples of air, water, soil and dust were taken before the detonation and hundreds after."},
      {date:"2026-11-28", story:"iowa-epa-results", sources:2, front:true,
       label:"First lab results come back",
       note:"The EPA said initial lab results showed no rise in lead in the water sources around the plant, with more than 3,200 samples still to return.",
       summary:"A team of 300 collected samples from schools, playgrounds, churches and homes, and monitored airborne lead for 30 consecutive hours. Lead does not degrade over time and experts say there is no safe level of exposure."},
      {date:"2026-12-03", story:"iowa-independent-tests", sources:1, front:false,
       label:"Independent tests find no plume",
       note:"University of Iowa researchers found no rise in lead in air, water, soil or on surfaces after the Army's detonation, matching the EPA's results.",
       summary:"\"I have never been more excited to have a null result in my life,\" said David Cwiertny, who helped lead the team. Some results, including air filters near the site, are still pending."}
    ]
  }
  ,{
    id:"illini-volleyball", title:"Illini volleyball", cat:"sports",
    days:[
      {date:"2026-11-08", story:"illini-volleyball-ucla", sources:1, front:false,
       label:"Illini fall at UCLA",
       note:"Illinois won the first set against UCLA, then lost the next three, with 13 service errors to the Bruins' five.",
       summary:"Coach Chris Tamas has been rotating two setters and says he will ride the hot hand. Alyssa Aguayo had 19 kills."},
      {date:"2026-11-22", story:"illini-volleyball-quarters", sources:1, front:false,
       label:"Illini win in five sets",
       note:"No. 7 Illinois beat Washington in five sets to reach the Big Ten tournament quarterfinals, after leading two sets and then losing two.",
       summary:"Trailing 13-12 in the fifth, Paityn Chapman hit back-to-back kills to force a timeout at match point. Kenna Phelan and Taylor de Boer, both rotating in and out of the lineup, combined for the winning kill."},
      {date:"2026-11-23", story:"illini-volleyball-penn-state", sources:1, front:false,
       label:"Penn State ends the run",
       note:"No. 2 Penn State beat Illinois 3-1 in the quarterfinals, taking three straight sets after losing the first.",
       summary:"Illinois hit .341 in the opening set and .130 across the last three as Penn State's blocking took over. Kennedy Martin, the Big Ten Player of the Year, had 25 kills."},
      {date:"2026-12-01", story:"illini-volleyball-ncaa", sources:1, front:false,
       label:"Back in the NCAA tournament",
       note:"Illinois earned a No. 7 seed and opens the NCAA tournament Friday against Colorado in Dallas, its first appearance since 2024.",
       summary:"The Illini finished 19-11 after a losing 2025. Two Daily Illini columnists credit their depth, and point to blocking as the weakness."},
      {date:"2026-12-04", story:"illini-volleyball-colorado", sources:1, front:false,
       label:"NCAA opener against Colorado",
       note:"No. 7 Illinois faced Colorado in Dallas in the NCAA Tournament's first round, a round the Illini hadn't gotten past in five years.",
       summary:"The preview said the match could turn on Illinois' attack against Colorado's block, one of the best in the country. Freshman Maya Harris led the Big Ten with 54 aces."},
      {date:"2026-12-07", story:"illini-volleyball-eliminated", sources:1, front:false,
       label:"SMU ends Illini season",
       note:"No. 2 SMU beat No. 7 Illinois 3-2 in Dallas, winning the fifth set 15-13 to end the Illini's season.",
       summary:"Illinois led 2-1 before losing the fourth set 25-14, its worst of the night. SMU's Suli Davis had 32 kills, half her team's total, and Illinois finished 20-12, its fourth 20-win season under Chris Tamas."}
    ]
  }
  ,{
    id:"king-tides", title:"King tides", cat:"climate",
    days:[
      {date:"2026-11-24", story:"king-tides-west-coast", sources:1, front:false,
       label:"Coastal records at risk",
       note:"Forecasters said Pacific coast tides could break 40-year records, with Bay Area levels peaking at 2.8 feet above normal.",
       summary:"King tides are the year's highest, and this year's are amplified by an El Nino that has warmed and expanded the ocean. San Francisco's mayor had urged people to consider avoiding holiday travel, then said the forecast had improved."},
      {date:"2026-11-26", story:"pacifica-pier-tides", sources:1, front:false,
       label:"A wave takes Pacifica Pier",
       note:"A wave tore away part of the 1,140-foot Pacifica Pier and carried it into the ocean, as beachfront homes south of San Francisco began flooding.",
       summary:"Officials had closed the pier in the summer after finding cracks in it. Flooding reached Mill Valley, Larkspur, Sausalito and Corte Madera, and Humboldt County ordered evacuations where most of the buildings flooded."}
    ]
  }
  ,{
    id:"congo-ebola", title:"Congo Ebola", cat:"health",
    days:[
      {date:"2026-11-26", story:"congo-ebola-12000", sources:1, front:false,
       label:"Outbreak passes 12,000 cases",
       note:"Congo's Health Ministry put confirmed cases at 12,021, with nearly half of those people dead, as some responders began evacuating.",
       summary:"It is caused by the rare Bundibugyo virus, for which there is no approved vaccine or treatment. About a dozen people including two WHO staff were taken out after being trapped in a hospital at Akwe."},
      {date:"2026-11-30", story:"congo-ebola", sources:1, front:false,
       label:"Deaths pass 6,000",
       note:"The toll reached 6,025 deaths out of 12,254 cases, as an unidentified group attacked a health center in Beni shortly after Ebola workers visited.",
       summary:"Most deaths are happening outside treatment centers, which the WHO calls a sign of the gaps in the response. Doctors Without Borders said effort is concentrated in some areas while Haut-Uele province is dramatically overlooked."},
      {date:"2026-12-02", story:"congo-ebola-vaccine-trial", sources:1, front:false,
       label:"Vaccine trial begins",
       note:"The first vaccine designed against the Bundibugyo virus behind Congo's outbreak began testing in Ituri Province, the epicenter.",
       summary:"The outbreak has infected more than 12,000 people and killed more than 6,000, and there is no specific treatment. Doctors Without Borders urged that any approved vaccine be affordable and available in sufficient quantities."}
    ]
  }
  ,{
    id:"macys-parade", title:"Macy's parade", cat:"culture",
    days:[
      {date:"2026-11-25", story:"macys-parade-postponed", sources:1, front:false,
       label:"Parade moved to Saturday",
       note:"Macy's postponed its hundredth Thanksgiving parade to Saturday out of an abundance of caution as a storm brought high winds to New York.",
       summary:"The concern all week had been the giant helium balloons in the wind between Manhattan's towers, and they were already being inflated when the announcement came. NBC showed a rerun of the 2025 parade instead."},
      {date:"2026-11-26", story:"marching-illini-stranded", sources:1, front:false,
       label:"Marching Illini stay on",
       note:"The Marching Illini are staying in New York for Saturday's parade and asking for donations to cover an estimated $175,000 in extra costs.",
       summary:"The band was one of 10 chosen from more than 100 applicants, and held a pep rally in Times Square after the postponement was announced. Its director told the students on Thursday that they would still march."},
      {date:"2026-11-27", story:"marching-illini-funded", sources:1, front:false,
       label:"Band raises $350,000",
       note:"The Marching Illini said they were fully funded for the extended stay after 3,800 donors gave more than $350,000, double the estimate.",
       summary:"The appeal passed its goal a day after launching. It had been built on an estimated $175,000 in extra costs for hotel rooms, charter buses and meals."},
      {date:"2026-11-28", story:"macys-parade-doover", sources:2, front:true,
       label:"The parade finally runs",
       note:"The hundredth parade stepped off on Saturday with the same balloons and floats, 1,000 clowns and most of the original celebrities.",
       summary:"Marching bands raised more than a million dollars between them in roughly 48 hours to pay for two extra days in New York. Seven bands withdrew anyway, among them the University of Alabama's Million Dollar Band."},
      {date:"2026-12-03", story:"marching-illini-macys-recap", sources:1, front:false,
       label:"Band director looks back",
       note:"The Marching Illini's director said more than 3,800 donors gave over $350,000 in less than a day to keep the band in New York.",
       summary:"Students cried when the parade was postponed and celebrated when they learned they would march after all. The director said he has nearly 188 media requests, including from CNN and NBC Nightly News."}
    ]
  }
  ,{
    id:"thanksgiving-storm", title:"Thanksgiving storm", cat:"us",
    days:[
      {date:"2026-11-26", story:"thanksgiving-storms", sources:2, front:true,
       label:"Storms hit both coasts",
       note:"Storms took out power for more than 800,000 customers on the East Coast and flooded the California shoreline, delaying 1,700 flights and cancelling more than 400.",
       summary:"All of New Jersey and parts of New York were under states of emergency. Macy's postponed its parade to Saturday over how the balloons would behave in the wind between Manhattan's towers."},
      {date:"2026-11-27", story:"storm-cleanup", sources:2, front:true,
       label:"Power slowly comes back",
       note:"The outage peaked above 980,000 customers before crews began restoring power, as coastal flood warnings stayed posted and the parade was set up for Saturday.",
       summary:"Flooding reached Old Town Alexandria and Atlantic City, where some low-lying areas took close to two to three feet of water. The Weather Service said the system would take time to weaken."},
      {date:"2026-11-29", story:"thanksgiving-travel-home", sources:1, front:false,
       label:"A wet ride home",
       note:"The travel weekend closed with rain and thunderstorms forecast across the eastern United States into Monday, and heavy rain possible on the West Coast.",
       summary:"A Weather Prediction Center meteorologist called the main hazard heavy rainfall, some of it perhaps quite excessive. The AP reports travelers also carried lingering worries about the recent technology failures."}
    ]
  }
  ,{
    id:"black-friday", title:"Black Friday", cat:"business",
    days:[
      {date:"2026-11-27", story:"black-friday-record", sources:1, front:true,
       label:"A line before sunrise",
       note:"A line formed outside Macy's Herald Square before dawn, on a day that still draws more foot traffic to physical stores than any other.",
       summary:"Shoppers moved from Thanksgiving tables to the shops despite the weather that had delayed the parade. Adobe recorded $7.1 billion spent online on Thanksgiving, and the National Retail Federation forecasts $1.01 trillion for the season."},
      {date:"2026-11-29", story:"black-friday-numbers", sources:1, front:true,
       label:"Record $13.1 billion online",
       note:"Online spending hit a record $13.1 billion on Black Friday while fewer people shopped in person, with retail sales up 5.8% on last year.",
       summary:"Salesforce reports the volume of orders rose 5%, so part of the increase was more purchases rather than only higher prices. Global online sales reached a record $82.7 billion."}
    ]
  }
  ,{
    id:"israel-government", title:"Israel's government", cat:"world",
    days:[
      {date:"2026-11-08", story:"israel-eisenkot-mandate", sources:3, front:true,
       label:"Eisenkot gets first chance",
       note:"Israel's president gave opposition leader Gadi Eisenkot the first chance to form a government, with up to six weeks to find a majority.",
       summary:"Netanyahu's Likud won the most seats, but neither side has a majority, and the Arab-led parties that made historic gains could decide it. Netanyahu warned against partnering with them, and Eisenkot called his video hysterical."},
      {date:"2026-11-29", story:"netanyahu-eisenkot-talks", sources:1, front:true,
       label:"Unity talks fail",
       note:"Two hours of talks between Netanyahu and opposition leader Gadi Eisenkot ended without a unity government and with no further meetings planned.",
       summary:"Netanyahu had wanted a rotating premiership with himself first. Eisenkot, who has the first chance to form a government, went on trying to build one without him."},
      {date:"2026-12-01", story:"israel-eisenkot-coalition", sources:2, front:false,
       label:"Eisenkot nearly ready",
       note:"Eisenkot said his bloc was nearly ready to go to the Knesset and replace Netanyahu, though he still needs Arab or ultra-Orthodox lawmakers.",
       summary:"Unnamed U.S. and regional officials say Netanyahu has pressed Washington to back new strikes on Iran, which his office denies. Trump said he and Eisenkot were on the same wavelength."},
      {date:"2026-12-02", story:"eisenkot-48-seats", sources:1, front:false,
       label:"Eisenkot short of a majority",
       note:"Eisenkot's agreements give him 48 of the Knesset's 120 seats, and every path to a majority runs through Arab-led or ultra-Orthodox parties.",
       summary:"The AP calls a partnership with all the Arab-led parties almost inconceivable, and the ultra-Orthodox want the military-service exemptions he promised to end. Abstentions could let a minority government through, but it would be vulnerable to collapse."},
      {date:"2026-12-07", story:"eisenkot-government-formed", sources:3, front:true,
       label:"Eisenkot has a coalition",
       note:"With hours left before a midnight deadline, Eisenkot told Israel's president he had reached enough deals to form a government, setting up a confidence vote this week.",
       summary:"It would be a minority coalition of 47 to 48 seats, kept alive from outside by Arab-led parties, and PBS reported it would be the first minority government formed after an election in Israel's history. Netanyahu, who would become opposition leader, is pressing wavering lawmakers in Eisenkot's bloc to vote against it."}
    ]
  }
  ,{
    id:"mlb-lockout", title:"MLB lockout", cat:"sports",
    days:[
      {date:"2026-11-30", story:"mlb-lockout", sources:1, front:false,
       label:"A lockout expected",
       note:"With the contract expiring just before midnight Tuesday, baseball's owners were expected to lock players out over a salary cap the union has refused for decades.",
       summary:"The owners point to payroll gaps between big and small markets; the union says the cap would cut players' share and hold down star salaries. Little movement was expected before spring training."},
      {date:"2026-12-01", story:"mlb-lockout-begins", sources:1, front:false,
       label:"Owners lock out players",
       note:"Commissioner Rob Manfred announced the lockout after talks broke off hours before the deadline, the sport's 10th work stoppage.",
       summary:"Manfred said it is meant to avoid a repeat of 1994, when a strike cancelled the World Series. Agent Scott Boras called the competitive-balance argument a smokescreen for private equity."},
      {date:"2026-12-03", story:"mlb-union-vows", sources:2, front:false,
       label:"Players vow to resist",
       note:"Hours after the lockout began, the union's interim chief said owners were trying to \"bully and break the union\" over a salary cap.",
       summary:"Pitcher Paul Skenes said players are fighting for the kids who will play in 10 years. The stoppage threatens opening day on March 24 and perhaps the whole 2027 season."}
    ]
  }
  ,{
    id:"chicago-parking-ban", title:"Parking ban", cat:"us",
    days:[
      {date:"2026-11-29", story:"chicago-parking-ban", sources:1, front:false,
       label:"Parking ban starts Tuesday",
       note:"Chicago's overnight winter parking ban on 107 miles of main streets starts Dec. 1, snow or no snow, with the towing fee up from $150 to $250.",
       summary:"The ban runs 3 to 7 a.m. through April 1 so crews can plan plowing and salting. Storage fees doubled too."},
      {date:"2026-12-01", story:"chicago-parking-ban-tows", sources:1, front:false,
       label:"192 cars towed",
       note:"City crews towed 192 cars on the ban's first night, fewer than last year's 227 but about three times the nightly average.",
       summary:"Chicago still has not seen snow this season and is on track to break its record for the latest first snowfall. Towed drivers now pay at least $250 plus storage and a ticket."}
    ]
  }
  ,{
    id:"epstein-files", title:"Epstein files", cat:"politics",
    days:[
      {date:"2026-12-01", story:"epstein-files-bill", sources:2, front:false,
       label:"House passes Epstein bill",
       note:"The House voted 419-4 to let survivors, state attorneys and members of Congress sue the Justice Department over the Epstein files.",
       summary:"Survivors say last year's release left their personal information visible while hiding possible co-conspirators. The department says it complied with the law and calls the new bill deeply flawed."},
      {date:"2026-12-02", story:"epstein-bill-to-trump", sources:2, front:true,
       label:"Senate sends it to Trump",
       note:"The Senate passed the bill without a single objection a day after the House, and it now goes to the president.",
       summary:"The White House would not say whether he will sign it. Survivors watched from the chamber as the vote was taken."}
    ]
  }
  ,{
    id:"socal-storm", title:"California storm", cat:"climate",
    days:[
      {date:"2026-12-01", story:"socal-storm-floods", sources:2, front:false,
       label:"Storm floods Los Angeles",
       note:"Torrential rain stranded people in submerged streets and raging rivers across the Los Angeles region, and burn scars raised the risk of mudslides.",
       summary:"Millions were under flood warnings or watches, and a few hundred homeowners below the burn scars were ordered out. Crews rescued people from rivers and a toppled tractor-trailer."},
      {date:"2026-12-02", story:"socal-storm-aftermath", sources:2, front:false,
       label:"One presumed dead",
       note:"The storm stalled over Ventura County, where some places got nearly 10 inches of rain in a day and a man is presumed dead after a debris flow.",
       summary:"Thousand Oaks got about half its yearly rainfall in two days. The storm then moved south to San Diego and inland as far as Las Vegas."}
    ]
  }
  ,{
    id:"kim-china", title:"Kim in China", cat:"world",
    days:[
      {date:"2026-11-30", story:"kim-china-visit", sources:1, front:false,
       label:"Kim leaves for Beijing",
       note:"Kim Jong Un left Pyongyang by train for his first state visit to China, his seventh trip there since 2011.",
       summary:"Analysts read it as hedging after years of leaning toward Russia. Some think Xi could use it to help the summit Trump wants with Kim."},
      {date:"2026-12-02", story:"xi-kim-cooperation", sources:1, front:false,
       label:"Xi and Kim deepen ties",
       note:"On the second day of the visit, Xi said the two leaders had reached a new and important consensus on exchanges and cooperation, according to Chinese state media.",
       summary:"Kim called relations with China a top priority of his foreign policy. A Brookings scholar says Beijing is the more consequential of his two big partners in the long run."}
    ]
  }
  ,{
    id:"ammons-trial", title:"Ammons trial", cat:"politics",
    days:[
      {date:"2026-12-02", story:"ammons-trial-dec7", sources:1, front:false,
       label:"Ammonses to stand trial",
       note:"State Rep. Carol Ammons and her husband, County Clerk Aaron Ammons, were set to go on trial Dec. 7 on federal corruption charges.",
       summary:"The July indictment alleges she used campaign contributions for personal use and falsified disclosure forms, and that he told a witness to \"muddy the waters\" of the FBI investigation. Both won their races in November and both have pleaded not guilty."},
      {date:"2026-12-05", story:"ammons-trial-june", sources:1, front:false,
       label:"Trial pushed to June",
       note:"After a hearing Wednesday the trial was rescheduled from Dec. 7 to June 7, the fourth date it has been given.",
       summary:"Aaron Ammons had asked for late April or early May, citing his duties as clerk and his attorney's availability. The judge also gave prosecutors 14 more days to respond to Carol Ammons's request that the indictment be dismissed."}
    ]
  },
  {
    id:"hasan-execution", title:"Hasan execution", cat:"us",
    days:[
      {date:"2026-12-03", story:"hasan-appeals-court", sources:1, front:false,
       label:"Appeals court clears execution",
       note:"The 10th Circuit overturned a judge's order and again cleared the way for Nidal Hasan's execution by firing squad.",
       summary:"The district judge had paused it so Hasan could challenge his sentence in civilian courts. It would be the military's first execution since 1961."},
      {date:"2026-12-05", story:"hasan-execution", sources:2, front:true,
       label:"Firing squad executes Hasan",
       note:"A firing squad executed Nidal Hasan at Fort Hood, the U.S. military's first execution since 1961, after the Supreme Court refused to halt it.",
       summary:"Thirteen volunteer soldiers fired, four with live rounds, as about 55 people watched. A survivor shot three times that day said she hoped it would bring closure."},
      {date:"2026-12-06", story:"fort-hood-families-react", sources:1, front:false,
       label:"Families react to execution",
       note:"More than 50 victims' family members and survivors returned to Fort Hood, and described relief, anguish and anger.",
       summary:"A daughter who lost her father at 7 said she felt a sense of peace and comfort. A survivor said it should only ever be about justice, not vengeance."}
    ]
  },
  {
    id:"usaid-files", title:"USAID files", cat:"politics",
    days:[
      {date:"2026-12-04", story:"usaid-fbi-interviews", sources:2, front:false,
       label:"FBI questions former officials",
       note:"FBI agents went unannounced to the homes of at least four former USAID officials whose names appear in unredacted documents the administration posted online.",
       summary:"Nearly 250 documents went up on the dismantled agency's website, most about its work against disinformation abroad, and more than 200 more followed. The agents asked printed questions about that work and told one official they were investigating the files but that the official was not a subject."},
      {date:"2026-12-07", story:"usaid-release-blocked", sources:2, front:true,
       label:"Judge blocks more releases",
       note:"Judge Amit Mehta temporarily blocked further unredacted releases, finding former employees and local partners would suffer immediate and irreparable harm.",
       summary:"More than 2,000 pages are already posted with names unredacted, and former workers say the people named abroad are already receiving threats. The State Department did not immediately comment on the ruling, and the order does not take down what is already up."}
    ]
  },
  {
    id:"red-line-shooting", title:"Red Line shooting", cat:"us",
    days:[
      {date:"2026-12-04", story:"red-line-shooting", sources:1, front:false,
       label:"Man shot on Red Line",
       note:"An off-duty CTA security contractor was detained after a 49-year-old man was shot on a Red Line train near Sox-35th.",
       summary:"The victim was taken to the hospital in critical condition. The contractor's company faces a separate lawsuit."},
      {date:"2026-12-06", story:"red-line-shooting-charged", sources:1, front:false,
       label:"Contractor charged",
       note:"Charles Purnell, 29, an off-duty CTA contractor, was charged with attempted murder in the shooting.",
       summary:"Police say he fired during an argument on a moving train. The Sun-Times reports he works for Action K-9 Security, the CTA's main security contractor."}
    ]
  }
];

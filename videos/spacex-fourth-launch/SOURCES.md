# Sources: spacex-fourth-launch

Every claim in `script.json`, checked by a research subagent on 2026-12-07 (full notes below). On screen the only
lettering is the rocket's own name (FALCON 1), the E/F of a fuel gauge, the contract heading "NASA CONTRACT" with the key
amount "$1.6 BILLION", and Musk's dramatised bubble "I love you guys!" (his own recollection of NASA's call, CBS 60 Minutes 2014).

| Line | Claim | Verdict | Sources |
|---|---|---|---|
| L1 | SpaceX's first three rockets all failed to reach orbit | verified | [W-F1], [SPC-F4] |
| L2 | 2006, Elon Musk's SpaceX launched Falcon 1 from a tiny Pacific island (Omelek, Kwajalein Atoll) | verified | [W-F1], [W-OM] |
| L3 | A corroded nut leaked fuel onto the engine; it caught fire and crashed onto the reef | verified (B-nut, intergranular corrosion; impact on a reef near the pad) | [SD-DARPA], [SPC-NUT], [W-F1], [NAT], [DISC-F1] |
| L4 | Flight 2 made it to space (about 289 km), started to wobble (LOX slosh), engine shut down too early | verified | [W-F1], [AW-F2], [SFN-F2]* |
| L5 | Flight 3: the spent first stage bumped the second (residual thrust); lost: three satellites (Trailblazer, PRESat, NanoSail-D) and the ashes of James Doohan (Scotty) among 208 people | verified | [NW-TEL], [SPC-TIMING], [SCIAM-F3], [W-F1] |
| L6 | Musk said they were "running on fumes"; "A fourth failure would have been absolutely game over" | verified (Musk, CBS 60 Minutes, 2014) | [CBS-2014], [SPC-60M] |
| L7 | The team put together a fourth rocket; in less than two months it stood on the pad | verified ("Less than two months later, Falcon 1 Flight 4 is now on the pad", 56 days launch to launch) | [NSF-F4], [W-F1] |
| L8 | 28 September 2008, liftoff (US date; 29 Sep local Kwajalein time) | verified | [W-F1], [SPC-F4] |
| L9-L10 | Reached orbit: the first privately developed liquid-fuelled rocket to orbit the Earth | verified (keep "liquid-fuelled") | [SN-53044], [W-F1] |
| L11 | Three months later (23 Dec 2008, 86 days), NASA awarded SpaceX about $1.6 billion for 12 ISS cargo flights | verified (12 planned flights, not a minimum) | [NASA-REL], [SPC-CRS], [OIG-13-016] |

Not said, on purpose: "blew up", "exploded", "first private rocket" without "liquid-fuelled", "at least 12 flights",
any dollar figure for Musk's own money, "ilovenasa" password, "money for three launches" as a quote.

---

# SpaceX Falcon 1 -> NASA CRS: fact check

Research for a Sketchy Business Short. Accessed 2026-12-07. Tools: web search, plus direct fetches of en.wikipedia.org and nasa.gov.
Network note: this session's network blocked spaceflightnow.com and askmusk.pages.dev, so those pages were not opened directly. Where they are cited, the wording comes from search-result extracts. Before final, the main session may want to open the starred (*) sources in a browser.

## Date conventions (important)

Kwajalein is UTC+12, so every flight has two calendar dates. US coverage and SpaceX use the US (Pacific) date.

| Flight | UTC | US/Pacific date (used by SpaceX/press) | Local Kwajalein date |
|---|---|---|---|
| 1 | 24 Mar 2006 22:30 | 24 Mar 2006 | 25 Mar 2006 |
| 2 | 21 Mar 2007 01:10 | 20 Mar 2007 | 21 Mar 2007 |
| 3 | 3 Aug 2008 03:34 | 2 Aug 2008 | 3 Aug 2008 |
| 4 | 28 Sep 2008 23:15 | 28 Sep 2008 (4:15 pm PT) | 29 Sep 2008 |

For anything on screen, use **28 September 2008** for flight 4. The owner's rule is little text and no date tags, so dates should mostly stay out of the picture anyway.

## Claims table

| # | Claim | Verdict | Supporting wording | Source |
|---|---|---|---|---|
| 1a | Flight 1, 24 Mar 2006, Omelek Island, Kwajalein Atoll, Marshall Islands | VERIFIED | "March 24, 2006, 22:30 UTC, Omelek Island" (Wikipedia launch table). Omelek is "part of the Kwajalein Atoll in the Republic of the Marshall Islands." | [W-F1], [W-OM] |
| 1b | Failed about 25-34 s after liftoff | VERIFIED (with nuance) | A fire "cut into the first stage helium pneumatic system, causing a decrease of pneumatic pressure at T+25s". The pressure loss closed the propellant valves "about 34 seconds after liftoff". Impact came "at T+41 seconds". It "ended in failure less than a minute into the flight". | [SFN-F1]*, [SPC-NUT], [W-F1] |
| 1c | Cause: fuel leak and fire from a corroded aluminium B-nut | VERIFIED | The DARPA/SpaceX review board found "failure of an aluminum B-nut on the fuel pump inlet pressure transducer", from "intergranular corrosion cracking", to be "the only plausible cause of the fire". RP-1 leaked onto the engine and ignited. Musk also cited possible galvanic corrosion and the site's heat and humidity. SpaceX switched to stainless steel nuts. A "salt air" cause is NOT officially sourced. | [SD-DARPA], [SPC-NUT], [SN-8075], [NBC-NUT] |
| 1d | What happened to the rocket | VERIFIED | It fell back onto a reef next to the pad. "Impact occurred at T+41 seconds onto a dead reef about 250 feet from the launch site" (Wikipedia, uncited). Nature: the rocket "travels less than 100 metres". Discover: "it fell on a reef offshore". The payload, FalconSAT-2, "landed on a storage shed near the launch site". | [W-F1], [NAT], [DISC-F1], [W-FS2] |
| 2a | Flight 2, 21 Mar 2007 | VERIFIED (UTC/local) | "March 21, 2007, 01:10 GMT". US press dated it 20 March 2007. | [W-F1], [SFN-F2]* |
| 2b | Reached space | VERIFIED | It reached about 289 km (Wikipedia) or "about 200 miles" (Musk). Either way it was far above the 100 km line. Aviation Week headline: "Falcon 1 Makes It to Space". Ref title: "Falcon 1 Reaches Space But Loses Control and is Destroyed on Re-Entry". | [W-F1], [AW-F2], [SFN-F2]* |
| 2c | Second stage failed to reach orbit (roll/slosh oscillation, early shutdown) | VERIFIED | The second-stage engine "shut down at T+7:30 because of a roll-control issue". Musk: "the increasing oscillation of the second stage was due to the slosh frequency in the LOX tank coupling with the thrust vector control system". A contact during stage separation added a perturbation. Final speed was about 5.1 km/s against about 7.5 km/s needed for orbit. Fix: baffles in the LOX tank. | [W-F1], [SFN-F2]*, [NSF-F2] |
| 3a | Flight 3, 2 Aug 2008 | VERIFIED (US date) | It launched 3 Aug 2008 03:34 UTC, which is 2 Aug in the US. "approximately two minutes after its August 2 launch ... experienced a stage separation malfunction". | [W-F1], [SPC-F3] |
| 3b | Cause: first stage bumped the second stage after separation (residual thrust of new regeneratively cooled Merlin 1C) | VERIFIED | "Residual stage-1 thrust led to collision between stage 1 and stage 2." Per Musk's 6 Aug 2008 telecon, the 1.5 s gap between cutoff and separation "was fine for the ablatively cooled engine on Flight 2". With the new regeneratively cooled Merlin 1C, "residual fuel ... evaporated and provided transient thrust". Shotwell: "We should have timed the stage separation a little bit longer". | [W-F1], [NW-TEL], [SR-F3], [SPC-TIMING] |
| 3c | Payloads lost: Trailblazer (US Air Force/ORS), two NASA cubesats, ashes of ~200 people incl. Doohan and Cooper | VERIFIED | Trailblazer was a DoD microsatellite operated by the Operationally Responsive Space Office (Wikipedia: "for the US Air Force"). Also lost: NASA's PRESat and NanoSail-D. Celestis "Explorers" flight: "the ashes of the 208 participants", including "astronaut Gordon Cooper and Star Trek actor James Doohan". (Doohan's ashes flew again in 2012.) | [W-F1], [SCIAM-F3], [SPC-F3] |
| 4a | Flight 4, 28 Sep 2008, first privately developed liquid-fuelled rocket to reach Earth orbit | VERIFIED (keep the qualifiers) | SpaceX release (SpaceNews reprint): "first privately developed liquid fuel rocket to orbit the Earth". Wikipedia: "first successful orbital launch of a privately funded, fully liquid-propelled carrier rocket". Orbit 621 x 643 km. Do NOT drop "liquid-fuelled". Privately built solid-fuel rockets (Pegasus) reached orbit before 2008. | [SN-53044], [W-F1], [SFN-F4]* |
| 4b | Dummy payload RatSat, ~165 kg | VERIFIED | "a 165-kilogram (363-pound) non-functional boilerplate spacecraft". RatSat is "an aluminum mass simulator". | [W-F1] (cites SpaceX Flight 4 update, 23 Sep 2008), [W-RAT] |
| 4c | Built from available/spare parts | PARTLY | Only one source: Berger, *Liftoff*, pp. 181-197, as summarised by Wikipedia: the team "assembled the fourth rocket using available parts in six weeks". The book text itself was not seen. Say "the parts they had left", not "spare parts". | [W-F1] citing [LIFTOFF] |
| 4d | How fast after flight 3 | VERIFIED as "less than two months" | The flights were 56 days apart, about 8 weeks. SpaceX at the time: "Less than two months later, Falcon 1 Flight 4 is now on the pad at Kwajalein". "Six weeks" (*Liftoff*, via Wikipedia) is the assembly time, not the gap between launches. Hardware flew out 3 Sep, about 4.5 weeks after flight 3. | [NSF-F4], [W-F1] |
| 4e | Shipped to Kwajalein on a C-17; damaged in transport | VERIFIED (C-17) / PARTLY (damage, one source: *Liftoff*) | SpaceX: stages "loaded aboard the cargo hold of an Air Force C-17 Globemaster for a chartered flight from Los Angeles Sept. 3", arriving at Kwajalein the next day. *Liftoff* (via Business Insider, March 2021): as the jet descended toward Hawaii, the team heard "a loud, terrible, popping noise". Cabin pressure rose above the tank pressure and "the Falcon 1 started to crumple". Engineer Zach Dunn crawled into the interstage and opened a pressurisation line with a wrench. Wikipedia: "partially imploded ... had to undergo emergency repairs". No barge in this story (barges were used at Kwajalein, but the C-17 incident is airborne). | [NSF-F4], [BI-C17], [IBT-C17], [W-F1] |
| 5a | Musk IAC 2017: "the last money that we had for Falcon 1" | PARTLY (wording from auto-captions) | Auto-caption transcript of "Making Life Multiplanetary", IAC Adelaide, 29 Sep 2017 (YouTube tdUX3ypDVwI, about 12:04): "The fourth launch, which was the last money that we had for Falcon 1 — the fourth launch worked, or it would have been it for SpaceX." Wikipedia quotes "that was the last money that we had for Falcon 1". Another report gives "[The] fourth launch worked, or that would have been it for SpaceX." The substance is solid; the exact words should be checked against the video. | [W-F1] citing [YT-IAC], [ASKMUSK]*, [PT-F4] |
| 5b | "Money for only three flights" | PARTLY | The idea is reported, but no verified verbatim Musk quote was found. Fox Business paraphrases him: he "only ever thought we had money for three launches". Before flight 1 he reportedly said he would be inclined to stop if he could not succeed in three tries. In Wired the "three flights" wording is the interviewer's, not Musk's. Do not quote it as Musk's words. | [FOX-2008], [GS-WIRED] |
| 5c | Musk split his remaining money between SpaceX and Tesla (~$30-40M) | PARTLY | Ashlee Vance's biography (2015) quotes Musk: "I could either pick SpaceX or Tesla or split the money I had left between them ... If I split the money, maybe both of them would die." At SXSW 2018 he said "if I split it into both SpaceX and Tesla, then they both might die". Amounts vary: "$30 or $40 million"; Wikipedia says "$30 million"; "about $40 million". Too inconsistent for a figure. | [VANCE via Slashdot], [SXSW-2018], [W-SPX] |
| 5d | Close to bankruptcy / ran out of money | VERIFIED (Musk's own words) | CBS 60 Minutes, "Fast Cars and Rocket Ships", aired 30 Mar 2014 (Scott Pelley): "We were running on fumes at that point we had virtually no money." "A fourth failure would have been absolutely game over." Also: 2008 was "the worst year of my life". | [CBS-2014], [SPC-60M] |
| 5e | Founders Fund $20M in August 2008 | VERIFIED | Space.com: "PayPal Co-Founders Invest $20 Million in SpaceX". SpaceX announced it on 4-5 Aug 2008, right after flight 3. It was the company's first outside money; Musk had put in about $100M himself. | [SPC-FF], [SATTODAY-FF], [VB-FF] |
| 5f | Safest wording for "nearly out of money" | n/a | "SpaceX was almost out of money." / "Musk said they were running on fumes." / "A fourth failure would have ended the company." (Musk's own wording in CBS 2014 and IAC 2017.) | above |
| 6a | NASA CRS award, 23 Dec 2008: $1.6B, 12 flights | VERIFIED | NASA contract release C08-069, 23 Dec 2008: "NASA Awards Space Station Commercial Resupply Services Contracts". At award NASA ordered "12 flights valued at about $1.6 billion from SpaceX". NASA OIG: fixed-price contracts "valued at $1.9 billion and $1.6 billion to Orbital and SpaceX, respectively". | [NASA-REL] (mirror), [SPC-CRS], [OIG-13-016], [NTRS-CRS] |
| 6b | "Minimum" of 12 flights | NOT SUPPORTED as worded | The guaranteed minimum was cargo mass, not flight count: "The guaranteed minimum value of this contract is the negotiated value of 20,000 kg (20 MT) of upmass". The 12 flights were the planned or ordered flights. The ceiling for each contract was up to $3.1B. Later extensions raised SpaceX's CRS-1 flights to 20. Do not say "at least 12 flights". | [GS-CRS], [SPC-CRS] |
| 6c | Orbital: $1.9B for 8 flights, same day | VERIFIED | "eight flights valued at about $1.9 billion from Orbital". Orbital 8-K, 23 Dec 2008. | [SPC-CRS], [SEC-8K], [OIG-13-016] |
| 6d | Musk's reaction "I love NASA" / password "ilovenasa" | PARTLY | Phone call: Musk recalled (CBS 60 Minutes, Pelley) that when NASA called he "just blurted out, 'I love you guys!'". The quote is reported by Benzinga and Republic World, and Musk reposted the clip in 2021 ("I do love NASA, always have"). In it Musk says "$1.5 billion"; the real figure was $1.6B. Password: in a 2017/2018 press call Musk said "at one point, my password was 'I Love NASA'". It is NOT dated to December 2008 and NOT linked to the contract. Do not say he changed his password that day. | [BENZ], [REP], [INV], [IFL] |
| 6e | "Three months later" | VERIFIED (approx.) | 28 Sep to 23 Dec 2008 is 86 days, just under three months. "About three months later" or "less than three months later" are both true. | arithmetic |
| 7a | SpaceX founded 2002 by Elon Musk | VERIFIED | "founded in 2002 by Elon Musk", incorporated 14 March 2002, El Segundo. | [W-SPX] |
| 7b | ~500 employees in 2008 | PARTLY | Space.com, 28 Sep 2008: Musk "told an elated group of 500 employees" at Hawthorne. That is the size of the crowd, not an official headcount, but a usable "about 500" for drawing a crowd. | [SPC-F4] |
| 7c | Falcon 1 height ~21 m | VERIFIED (for drawing) | 21.3 m (Merlin A version) and 22.25 m (Merlin 1C version, flights 3-5). Two stages. Slim, white. | [W-F1] |
| 8 | Kwajalein/Omelek look | PARTLY | Omelek: about 7.9 acres (about 32,000 m2), flat reef rock, "Sand and weeds comprise the remainder of the terrain". It is part of the Reagan Test Site, US Army Kwajalein Atoll. Spaceflight Now: "a mobile trailer purchased from another island will serve as the site's office". Launch crew: "Less than 25 people". Flight 4 webcast showed "cheers that went up from the control room". Musk and most staff were at Hawthorne HQ. Palm trees: a few appear in launch photos, but no text source says so. Draw sparingly. | [W-OM], [SFN-KWAJ]*, [SAT-F4], [SPC-F4] |
| 9a | Tesla also near-bankrupt in 2008 | VERIFIED | Musk at SXSW 2018: if he split the money "they both might die". CBS 2014 calls 2008 "the worst year of my life". | [SXSW-2018], [CBS-2014] |
| 9b | Tesla funding closed Christmas Eve 2008 | PARTLY | CBS 60 Minutes 2014 (Pelley): "Two days later, on Christmas eve, Tesla's investors decided to pour in more money". Musk: "Merry Christmas." The $40M convertible round was announced in November 2008 and closed in December. No filing found giving the exact closing day. | [CBS-2014], [TSLA-IR], [SPC-60M] |

## Safe to say (narrator lines)

1. "SpaceX's first three rockets all failed to reach orbit." [W-F1], [SPC-F4]
2. "The first one caught fire and crashed back onto the reef, less than a minute after liftoff." [W-F1], [NAT], [DISC-F1]
3. "A tiny corroded nut leaked fuel onto the engine." (B-nut, corrosion) [SD-DARPA], [SPC-NUT]
4. "The second one made it to space, then started to wobble, and its engine shut down too early." [AW-F2], [SFN-F2]*
5. "On the third, the spent first stage bumped into the second stage." [NW-TEL], [SPC-TIMING]
6. "It took a satellite and the ashes of Star Trek's Scotty down with it." (Doohan; also Gordon Cooper and 208 people's remains in total) [SCIAM-F3]
7. "Musk said they were running on fumes." / "A fourth failure would have been game over." (Musk, CBS 2014) [CBS-2014]
8. "Less than two months later, a fourth rocket stood on the pad." [NSF-F4]
9. "On the way there, the rocket started to crumple inside the plane." (*Liftoff*, via Business Insider; one source, so keep it light) [BI-C17]
10. "On September 28, 2008, it reached orbit, the first privately developed liquid-fuelled rocket to do it." [SN-53044]
11. "It carried no real satellite, just a dummy." (RatSat, 165 kg) [W-F1], [W-RAT]
12. "Three months later, NASA gave SpaceX a $1.6 billion contract to fly 12 cargo missions to the space station." [SPC-CRS], [OIG-13-016]
13. "Musk later said he just blurted out: 'I love you guys!'" [BENZ], [REP]

## Do not say

- That flights 2 or 3 "blew up" or "exploded" on the pad. Flight 2 reached space and broke up on re-entry. Flight 3's stages collided after separation. Neither exploded at launch.
- That flight 1 "exploded on the pad". It flew about 34 seconds, then crashed on the reef.
- "First private rocket to reach orbit." The true claim is privately developed *liquid-fuelled* rocket (the solid-fuel Pegasus was earlier).
- "At least 12 flights" or "a minimum of 12 flights". The guaranteed minimum was 20 tonnes of cargo.
- "The NASA contract saved SpaceX the same day" or "NASA paid $1.6 billion". $1.6B was the value of the planned flights over years, not a cheque.
- "He changed his password to ilovenasa that day." Not sourced to 2008.
- Quoting Musk as saying "we had money for three launches". It is a paraphrase, and the "three flights" wording in Wired was the interviewer's.
- Exact dollar amounts for Musk's personal money left in 2008 ($20M, $30M, $40M each). Sources disagree.
- "Musk was broke" or "SpaceX went bankrupt". It did not; say "almost out of money".
- "Built from spare parts in six weeks" as a hard fact. Use "built from the parts they had left" (from *Liftoff* via Wikipedia, book text not seen).
- "Six weeks after the third failure it flew." It was about 8 weeks (56 days).
- That the rocket was hauled by barge or damaged on a barge. The well-sourced damage story is the C-17 descent.
- "Salt air corroded the nut." Not in an official source.
- That Tesla's money came in "the same day" as the NASA news. CBS puts it on Christmas Eve, 24 Dec 2008, "two days later" than the NASA call (CBS's own counting; the public award date is 23 Dec). Mention only if needed, as "around Christmas".

## Suggested conservative wording

- **"SpaceX's first three rockets all failed to reach orbit."** True as written. Optional: "SpaceX's first three rockets all failed: one crashed, one fell short of orbit, one hit its own booster."
- **"The fourth one reached orbit, and three months later NASA handed SpaceX a $1.6 billion contract."** True as written if "handed" means "awarded". Slightly safer: "The fourth one reached orbit. Less than three months later, NASA awarded SpaceX a $1.6 billion contract for twelve cargo flights to the space station."
- "Nearly out of money": "SpaceX was almost out of money; Musk said one more failure would have been game over."

## Sources (accessed 2026-12-07)

\* = not opened directly (host blocked in this session); wording taken from search-result extracts.

- [W-F1] Wikipedia, "Falcon 1" (rev. 2 Nov 2026): https://en.wikipedia.org/wiki/Falcon_1
- [W-OM] Wikipedia, "Omelek Island": https://en.wikipedia.org/wiki/Omelek_Island
- [W-SPX] Wikipedia, "SpaceX": https://en.wikipedia.org/wiki/SpaceX
- [W-RAT] Wikipedia, "RatSat": https://en.wikipedia.org/wiki/RatSat
- [W-FS2] Wikipedia, "FalconSAT-2": https://en.wikipedia.org/wiki/FalconSAT-2
- [SFN-F1]* Spaceflight Now, Falcon 1 flight 1 status (Mar 2006): https://spaceflightnow.com/falcon/f1/status_text.html ; failure: https://www.spaceflightnow.com/falcon/f1/060324failure.html
- [NAT] Nature news, 27 Mar 2006, doi:10.1038/news060327-2: https://www.nature.com/news/2006/060327/full/news060327-2.html
- [DISC-F1] Discover, "Falcon 1 lost due to fuel leak": https://www.discovermagazine.com/the-sciences/falcon-1-lost-due-to-fuel-leak
- [SPC-NUT] Space.com, "Falcon 1 Failure Traced to a Busted Nut" (19 Jul 2006): https://www.space.com/2643-falcon-1-failure-traced-busted-nut.html
- [SD-DARPA] SpaceDaily, "DARPA Clears Falcon 1 For Next Launch Attempt": https://www.spacedaily.com/reports/DARPA_Clears_Falcon_1_For_Next_Launch_Attempt_999.html
- [SN-8075] SpaceNews (2006): https://spacenews.com/?p=8075
- [NBC-NUT] NBC News, "SpaceX rocket failure traced to bad nut": https://www.nbcnews.com/id/wbna13933540
- [SFN-F2]* Spaceflight Now, Falcon 1 flight 2: https://spaceflightnow.com/falcon/f2/index.html ; Musk update: https://spaceflightnow.com/falcon/f2/070328musk.html
- [AW-F2] Aviation Week, "Falcon 1 Makes It to Space": https://aviationweek.com/falcon-1-makes-it-space
- [NSF-F2] NASASpaceflight, "Falcon I flight - preliminary assessment positive for SpaceX" (Mar 2007): https://www.nasaspaceflight.com/2007/03/falcon-i-flight-preliminary-assessment-positive-for-spacex/
- [SPC-F3] Space.com, "SpaceX's Falcon 1 Falters For a Third Time" (Aug 2008): https://www.space.com/5693-spacex-falcon-1-falters-time.html
- [SCIAM-F3] Scientific American blog, "Solar sail and ashes of Star Trek's 'Scotty' lost in SpaceX rocket failure" (4 Aug 2008): https://www.scientificamerican.com/blog/news-blog/solar-sail-and-ashes-of-star-treks-2008-08-04/
- [NW-TEL] NASA Watch, "SpaceX Telecon on Falcon 1 Launch Failure" (6 Aug 2008): https://nasawatch.com/archives/2008/08/spacex-telecon-on-falcon-1-launch-failure.html
- [SR-F3] SpaceRef report of the 6 Aug 2008 briefing: https://spaceref.com/?p=25240
- [SPC-TIMING] Space.com, "SpaceX Traces Third Rocket Failure to Timing Error" (Aug 2008): https://www.space.com/5707-spacex-traces-rocket-failure-timing-error.html
- [SN-53044] SpaceNews reprint of the SpaceX Flight 4 release (Sep 2008): https://spacenews.com/?p=53044
- [SPC-F4] Space.com, "SpaceX Successfully Launches Falcon 1 Rocket Into Orbit" (28 Sep 2008): https://www.space.com/5905-spacex-successfully-launches-falcon-1-rocket-orbit.html
- [SFN-F4]* Spaceflight Now, Falcon 1 flight 4: https://spaceflightnow.com/falcon/004/
- [NSF-F4] NASASpaceflight, "Space X's Falcon I launch success on fourth attempt" (Sep 2008): https://www.nasaspaceflight.com/2008/09/live-space-xs-falcon-i-to-make-fourth-attempt-for-success/
- [PT-F4] Physics Today, "SpaceX rocket reaches orbit after fourth attempt": https://physicstoday.aip.org/news/spacex-rocket-reaches-orbit-after-fourth-attempt
- [SAT-F4] Satnews, "SpaceX Falcon 1 flight 4 still flying" (30 Sep 2008): https://satnews.com/2008/09/30/spacex-falcon-1-flight-4-still-flying/
- [LIFTOFF] Eric Berger, *Liftoff* (William Morrow, 2021), pp. 181-197. ISBN 978-0-06-297997-1. Not read directly.
- [BI-C17] Business Insider (Mar 2021), "An early SpaceX engineer crawled inside an imploding rocket on a jet in mid-air to save the company": https://www.businessinsider.nl/an-early-spacex-engineer-crawled-inside-an-imploding-rocket-on-a-jet-in-mid-air-to-save-the-company/
- [IBT-C17] IBTimes, same story: https://ibtimes.com/spacex-engineer-was-once-forced-crawl-inside-imploding-rocket-it-hurt-hell-3165420
- [YT-IAC] Elon Musk, "Making Life Multiplanetary", IAC 2017 (video): https://www.youtube.com/watch?v=tdUX3ypDVwI&t=12m04s
- [ASKMUSK]* Auto-caption transcript of the IAC 2017 talk: https://askmusk.pages.dev/transcripts/tdUX3ypDVwI.html
- [CBS-2014] CBS News 60 Minutes, "Fast Cars and Rocket Ships" (aired 30 Mar 2014), script: https://www.cbsnews.com/news/tesla-and-spacex-elon-musks-industrial-empire
- [SPC-60M] Space.com, "Why SpaceX's Elon Musk Says 2008 Was His 'Worst Year' Ever": https://www.space.com/25355-elon-musk-60-minutes-interview.html
- [FOX-2008] Fox Business, "Elon Musk reveals 'nightmare year'": https://www.foxbusiness.com/business-leaders/elon-musk-2008-nightmare-year-tesla-spacex-lowest-of-the-low-business-life
- [GS-WIRED] GlobalSecurity reprint of the Wired interview (Aug 2008): https://www.globalsecurity.org/org/news/2008/080805-spacex-orbit.htm
- [VANCE via Slashdot] Excerpt of Ashlee Vance, *Elon Musk* (2015): https://science.slashdot.org/story/15/05/15/1323248/how-spacex-and-the-quest-for-mars-almost-sunk-tesla-motors ; Bloomberg excerpt: https://www.bloomberg.com/graphics/2015-elon-musk-spacex/
- [SXSW-2018] Christian Post / Advanced Television on SXSW 2018: https://www.advanced-television.com/2018/03/13/spacex-alive-by-the-skin-of-its-teeth/
- [SPC-FF] Space.com, "PayPal Co-Founders Invest $20 Million in SpaceX" (Aug 2008): https://www.space.com/5701-paypal-founders-invest-20-million-spacex.html
- [SATTODAY-FF] Via Satellite, "SpaceX Receives $20 Million Investment" (5 Aug 2008): https://www.satellitetoday.com/telecom/2008/08/05/spacex-receives-20-million-investment/
- [VB-FF] VentureBeat, "Private rocket company SpaceX gets $20M from the Founders Fund": https://venturebeat.com/ai/private-rocket-company-spacex-gets-20m-from-the-founders-fund
- [NASA-REL] NASA contract release C08-069, 23 Dec 2008, "NASA Awards Space Station Commercial Resupply Services Contracts" (mirror): https://spinics.net/lists/nasa/msg01540.html ; NASA 2008 archive: https://www3.nasa.gov/audience/formedia/archives/2008-all-archives.html
- [SPC-CRS] Space.com, "NASA Taps SpaceX, Orbital Sciences to Haul Cargo to Space Station" (23 Dec 2008): https://www.space.com/6257-nasa-taps-spacex-orbital-sciences-haul-cargo-space-station.html
- [GS-CRS] GlobalSecurity, Commercial Resupply Services: https://www.globalsecurity.org/space/systems/crs.htm
- [OIG-13-016] NASA OIG report IG-13-016: https://oig.nasa.gov/docs/IG-13-016.pdf
- [NTRS-CRS] NASA NTRS, "Risk mitigation approach to commercial resupply to the ISS": https://ntrs.nasa.gov/api/citations/20100014822/downloads/20100014822.pdf
- [SEC-8K] Orbital Sciences Form 8-K (Dec 2008): https://www.sec.gov/Archives/edgar/data/0000820736/000095013308004154/w72110e8vk.htm
- [BENZ] Benzinga, "Elon Musk Reminisces On How NASA Saved SpaceX..." (Aug 2021): https://www.benzinga.com/news/21/08/22316713/elon-musk-reminisces-on-how-nasa-saved-spacex-both-financially-and-emotionally
- [REP] Republic World, "NASA 2008 contract saved SpaceX from fourth straight failure, admits Elon Musk": https://www.republicworld.com/science/space/nasa-2008-contract-saved-spacex-from-fourth-straight-failure-admits-elon-musk
- [INV] Inverse, "Elon Musk reveals his old NASA-loving password": https://www.inverse.com/article/34228-elon-musk-reveals-his-old-nasa-loving-password
- [IFL] IFLScience (May 2018): https://www.iflscience.com/elon-musks-old-password-is-adorably-cute-and-pays-homage-to-spacexs-biggest-helper-47675
- [TSLA-IR] Tesla IR, "Tesla Motors receives $40 million financing commitment" (Nov 2008): https://ir.tesla.com/press-release/tesla-motors-receives-40-million-financing-commitment
- [SFN-KWAJ]* Spaceflight Now, Kwajalein site (Jun 2005): https://spaceflightnow.com/falcon/050629kwaj/

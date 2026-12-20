# Sources: anthropic-ipo-paper-loss ("How Anthropic Lost $80 Billion")

Researched 2026-12-20 by the build session (web search; sec.gov itself is not reachable from the build container, so
the S-1 figures are taken from the SEC-hosted filing as quoted in search results and checked against at least two
independent write-ups each).

Primary filing: Anthropic, PBC, Form S-1 (public, filed 26 Oct 2026),
https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm ;
Form 8-K on the completed IPO, https://www.sec.gov/Archives/edgar/data/0002130357/000162828026075973/ant-20261119.htm

## Claims, line by line

| Line | Claim | Sources | Status |
|---|---|---|---|
| L1, L4 | Net loss for the six months ended 30 June 2026: $80,748 million ("$80.7 billion"; hook rounds to "$80 billion") | S-1 (statement of operations); TheWrap (thewrap.com/industry-news/tech/anthropic-ipo-filing-80-billion-loss-revenue/); aitopic.org daily topic 2026-10-26; unbiasedheadlines.com | safe |
| L1 | Wall Street bought $81 billion of its stock: 980 million Class A shares at $83 = $81.34 billion (gross, base deal at pricing) | CNBC 18 Nov 2026 "Anthropic IPO raises over $81 billion in largest offering on record, topping SpaceX" (cnbc.com/2026/11/18/anthropic-ipo-ai-offering-price.html); sec-api.io 424B4 analysis; Yahoo Finance live (finance.yahoo.com/technology/live/anthropic-ipo-live-...) | safe as worded. Of the 980M shares, 23.6M (about $1.96B) were sold by the seven cofounders, so the line says "bought $81 billion of its stock", not "gave Anthropic $81 billion". The underwriters' option (147M more company shares) was later exercised in full (8-K); the $81 billion is the reported headline size at pricing |
| L2 | The public S-1 was filed in October 2026 (Monday 26 Oct) for a Nasdaq listing | S-1 filing date; aitopic.org; neoteo.com; TheWrap | safe |
| L3 | Revenue $16.29 billion in H1 2026, up from $1.163 billion in H1 2025 ("$16 billion", "about one billion") | S-1 via cellcog.ai, jscc2020.com, aitopic.org ("up from $1.2 billion") | safe |
| L5 | "Five times your sales": 80.7 / 16.3 = 4.95 | arithmetic on the above | safe |
| L6 | "Mostly by getting too valuable": the S-1 says the fair-value change was "primarily driven by an increase in the fair value of our outstanding convertible promissory notes resulting from an increase in our enterprise valuation"; $72.4B of $80.7B (90%) | S-1 (quoted in search results); theaiinsider.tech; unbiasedheadlines.com; jscc2020.com | safe |
| L7 | Amazon had put in billions as convertible notes (notes that convert into shares). At 30 June 2026 the outstanding notes were all Amazon's, about $6.2 billion principal; Amazon invested $8B from 2023 to 2024 | thetudor.substack.com (Anthropic S-1: Convertible Notes); kepler.ai S-1 breakdown; TechCrunch 27 Oct 2026 "VCs will make billions on Anthropic's IPO, but Amazon is set to make much (much) more"; equibles.com (Amazon's own filings carry the same notes) | safe. "Years earlier" = 2023-2024 |
| L8 | Those notes grew to about $109 billion: fair value $108.6 billion at 30 June 2026 (from about $41.7 billion) | kepler.ai; thetudor.substack.com; rockandturner.substack.com | safe. Not stated: Amazon's own books value them lower ($97.9B) |
| L9 | Accounting rules count that jump as Anthropic's loss: Anthropic elected the fair value option for its convertible notes and SAFEs, so changes in their fair value go through the statement of operations | S-1 excerpt (search result); edgarstat.com (ASC 825) | safe |
| L10 | $72.4 billion ("$72 billion") of the loss was the change in fair value of convertible notes, derivative liabilities and SAFEs, a non-cash charge ("not one dollar spent") | S-1; aitopic.org ("noncash fair-value changes"); unbiasedheadlines.com ("valuation charge") | safe: a fair-value remeasurement is non-cash by definition |
| L11 | Operating loss for H1 2026: $693 million (H1 2025: $2,135 million) | S-1 table (search result); aitopic.org; kepler.ai | safe |
| L12 | Priced at $83 a share on 18 Nov 2026 (range $70-78); trading began on Nasdaq as ANT on 19 Nov 2026; first trade $111.50; first-day close $97.17 (+17%) | Yahoo Finance live; CBS News; admiralmarkets.com; getaibook.com; CNBC | safe |
| L13 | Loop line, no claim | | |
| Pinned comment | Operating loss $2,135M (H1 2025) to $693M (H1 2026); revenue $1.163B to $16.29B = 14.0 times | S-1 table (search result); aitopic.org; cellcog.ai | safe |

## Do not say

- "Largest IPO ever" / "biggest IPO in history": reported as the largest on record (CNBC, CBS), but SpaceX's June 2026
  IPO raised about $75 billion before and about $85.7 billion with its underwriters' option (Fortune), so the record is
  disputed depending on what is counted. Not used.
- A single valuation figure (reports range from about $1.5 trillion fully diluted at $83 to more later). Not used.
- That Anthropic received $81 billion (cofounders sold about $1.96B of it). Not used.
- That Dario Amodei or anyone rang a bell or said anything on the day. The picture shows no named person doing anything
  on 19 Nov beyond the trading screen.
- The $8.8 billion of other charges (NPA) and $1.1 billion interest income that make up the rest: not needed.

## Picture

- Dario Amodei, Anthropic's CEO, is drawn as the channel's loose caricature (curly dark hair, rectangular glasses, as in
  earlier Anthropic videos), reading the company's own filing and reacting: a dramatisation, no words put in his mouth.
- Logos: Anthropic (the "A\" monogram and word) and Amazon (lowercase word with the orange smile arrow), redrawn by hand.
- Lettering kept to the key document (the S-1 cover and its bottom line), the key amounts once, and the ANT ticker.

# Sources: Nvidia's first DGX-1 goes to OpenAI (2016) and what came after

Fact check made on 2026-12-19 by the research subagent. Method: web search only (the session's network blocked direct
page fetches of most news sites, so wording below comes from search excerpts of the named pages, plus Wikipedia's raw
page text). Where a quote rests on one outlet or on a transcript site, the row says so. Verdicts: **verified** (primary
source or two independent reliable sources), **partly** (core true, a detail wrong or unconfirmed), **not verified**,
**false**.

## Claims

| # | Claim as it would be said | Verdict | Exact supporting wording / number | Sources |
|---|---|---|---|---|
| 1a | Nvidia unveiled the DGX-1 in April 2016, at its GTC conference in San Jose. | verified | Announced at the end of Huang's keynote, GTC, San Jose, **Tuesday 5 April 2016** (Wikipedia gives 6 April, the AnandTech story date). | Nvidia press release "NVIDIA Launches World's First Deep Learning Supercomputer", 5 Apr 2016, https://nvidianews.nvidia.com/news/nvidia-launches-world-s-first-deep-learning-supercomputer ; Engadget, 5 Apr 2016, https://www.engadget.com/2016/04/05/nvidia-dgx-1-deep-learning-supercomputer/ ; Digital Engineering 24/7 |
| 1b | It cost $129,000. | verified | "the Pascal-based DGX-1 with an E5-2698 V3 was priced at launch at $129,000" (Wikipedia, citing AnandTech); "dozens of organizations are shelling out $129,000" (MIT Tech Review, 14 Dec 2016); "$129,000 system" (Tom's Hardware, Aug 2016). Huang himself said "$300,000" on Joe Rogan (Dec 2025): that is his later memory and does **not** match the 2016 list price. | Wikipedia "Nvidia DGX"; MIT Technology Review, 14 Dec 2016, https://www.technologyreview.com/2016/12/14/155407/the-pint-sized-supercomputer-that-companies-are-scrambling-to-get/ ; Tom's Hardware, Aug 2016, https://www.tomshardware.com/news/openai-nvidia-dgx-1-ai-supercomputer,32476.html |
| 1c | Nvidia billed it as the world's first deep learning supercomputer, "in a box", with the power of 250 servers. | verified | Press release title "World's First Deep Learning Supercomputer"; "throughput of 250 CPU-based servers, networking, cables and racks -- all in a single box"; trade press: "supercomputer in a box". | Nvidia press release 5 Apr 2016 (above); CIO/IDG "packs the horsepower of 250 servers"; TOP500, 15 Aug 2016, https://top500.org/news/nvidia-delivers-dgx-1-supercomputer-in-a-box-to-openai/ |
| 1d | 170 teraflops, eight Tesla P100 GPUs. | verified | "170 teraflops of half precision processing" (Wikipedia, citing Nvidia datasheet); "eight Tesla P100 GPUs" + two Xeon CPUs, 7 TB SSD (Engadget). | Wikipedia "Nvidia DGX"; Engadget 5 Apr 2016; Nvidia DGX-1 datasheet (July 2016) |
| 1e | Building the Pascal chip inside it cost Nvidia billions of dollars. | partly | Reports from GTC 2016 differ: "upwards of $3 billion in investments" over three years (The Next Platform); "between US$2 billion and US$3 billion plus the work of thousands of engineers" (iTWire); "thousands of engineers" (several). No transcript of Huang's exact words found. On Rogan (2025) Huang said "It cost NVIDIA a few billion dollars to make the first one" (transcript sites). | The Next Platform, 5 Apr 2016, https://www.nextplatform.com/compute/2016/04/05/nvidia-puts-the-accelerator-to-the-metal-with-pascal/1635726 ; iTWire, https://itwire.com/business-it-news/hardware-and-storage/72208-five-miracles-behind-nvidia-s-latest-gpu.html |
| 2a | Jensen Huang says nobody wanted it: no purchase orders, except Elon Musk. | verified (as **his later account**) | Joe Rogan Experience #2422, released 3 Dec 2025: "I announced it at GTC ... this computer called DGX-1, the audience was like completely silent. They had no idea what I was talking about. I had no purchase orders, not one. Nobody wanted to buy it, nobody wanted to be part of it, except for Elon." Also: "I boxed one up, I drove it up to San Francisco and I delivered to the Elon in 2016." (Variant in a clip quote: "When I announced this thing, nobody in the world wanted it. I had no purchase orders—not one.") | Transcript: The Singju Post, "Transcript: NVIDIA's Jensen Huang on Joe Rogan Podcast #2422", https://singjupost.com/transcript-nvidias-jensen-huang-on-joe-rogan-podcast-2422/ ; Wccftech (Dec 2025), https://wccftech.com/nobody-wanted-nvidia-first-dgx-1-supercomputer-except-elon-musk-reveals-jensen-huang/ ; Benzinga (Dec 2025); Teslarati |
| 2b | Musk saw it and said "I want one of those." | verified (Huang's account) | NYT DealBook Summit, 29 Nov 2023: "Elon saw it, and he goes, 'I want one of those' — he told me about OpenAI" (NBC/CNBC report); Fortune: "I delivered to [Musk] the first AI supercomputer the world ever made." | NBC New York/CNBC, 29 Nov 2023, https://nbcnewyork.com/news/business/money-report/nvidia-ceo-jensen-huang-says-ai-will-be-fairly-competitive-with-humans-in-5-years/4904935 ; Fortune, 22 Feb 2024, https://fortune.com/2024/02/22/jensen-huang-elon-musk-openai-first-ai-supercomputer-sam-altman/ |
| 2c | ...but in 2016 Huang told Musk the opposite. | verified (email copies; court exhibit) | Musk, 13 Apr 2016, subject "DGX-1": "Can OpenAI buy one of the early units?" ... OpenAI is "a non-profit funded by me and a few others with the goal of developing safe AGI". Huang's reply, 19 Apr 2016: "This is the first supercomputer that's selling itself off the web! Demand coming from all over. ... I will make sure OpenAI gets one of the first ones." Musk, 20 Apr 2016: "Much appreciated." Released as an exhibit in Musk v. Altman/OpenAI (2026). | VideoCardz, https://videocardz.com/newz/jensen-huang-told-elon-musk-dgx-1-had-demand-from-all-over-10-years-later-said-no-one-wanted-it-except-musk ; elonemails.com 2016-04-13 / 04-19 / 04-20 (mirrors of the exhibit) ; Pause Hardware ; VGTimes |
| 2d | MIT Tech Review, Dec 2016: fewer than 100 buyers since shipping began. | verified (one reliable source) | "fewer than 100 companies and organizations have bought DGX-1s since they started shipping in the fall" (and companies were "scrambling to get" it). | MIT Technology Review, 14 Dec 2016 (above) |
| 3a | In August 2016 Huang personally delivered the first DGX-1 to OpenAI in San Francisco. | verified | "hand-delivered to the company's headquarters in San Francisco by NVIDIA CEO Jen-Hsun Huang" (TOP500, 15 Aug 2016); "personally delivered the supercomputer ... last week to OpenAI's San Francisco office" (Fortune, 15 Aug 2016). | TOP500 (above); Fortune, 15 Aug 2016, https://fortune.com/2016/08/15/elon-musk-artificial-intelligence-openai-nvidia-supercomputer/ ; Nvidia blog 15 Aug 2016 (blogs.nvidia.com) |
| 3b | Exact delivery date. | not verified | Only bounds: Musk's thank-you tweet is dated **9 Aug 2016**; press coverage 15 Aug 2016 says "last week". So: on or before 9 August 2016. Say "August 2016". | as above |
| 3c | OpenAI then: a nonprofit, founded December 2015, a small team. | verified | Announced Dec 2015 as a nonprofit (Wikipedia: 11 Dec 2015; OpenAI's own timeline: started Nov 2015, announced Dec 2015); Musk and Altman co-chairs; "OpenAI spent $7 million on its first 52 employees in 2016" (NYT, Apr 2018). Headcount in August 2016 itself: not found. | Wikipedia "OpenAI"; NYT 19 Apr 2018 (Cade Metz); OpenAI, "OpenAI and Elon Musk", https://openai.com/blog/openai-elon-musk |
| 3d | Where its office was. | partly | "OpenAI was initially run from Brockman's living room. In September 2016, it moved to the Pioneer Building in the Mission District" (Wikipedia, citing WSJ and Gizmodo). So in **August 2016** it was **not yet** in the Pioneer Building; the August office's address was not found. Coverage only says "San Francisco office / headquarters". | Wikipedia "OpenAI" and "Pioneer Building (San Francisco)" |
| 4a | Nvidia donated it (it was a gift, not a sale). | verified | Musk tweet, 9 Aug 2016: "Would like to thank @nvidia and Jensen for donating the first DGX-1 AI supercomputer to @OpenAI in support of democratizing AI technology". Fortune 15 Aug 2016: Nvidia "said on Monday that it had donated one of its new supercomputers". MIT Tech Review Dec 2016: "Nvidia donated the first DGX-1 it produced to the nonprofit AI research company OpenAI and gave nine other systems to universities" (NYU, Stanford, ...). Headlines: "Elon Musk's Artificial Intelligence Project Just Got a Free Supercomputer" (Fortune/Entrepreneur); "Nvidia Donates DGX-1 ... to OpenAI Non-profit" (insideHPC). Only TOP500 (Aug 2016) hedged: "not clear if OpenAI paid". | Fortune 15 Aug 2016; MIT Tech Review 14 Dec 2016; insideHPC, https://insidehpc.com/2016/08/dgx-1-donation-openai ; Data Center Knowledge 18 Aug 2016 "Why Nvidia Gifted Elon Musk's AI Non-Profit Its Latest Supercomputer" |
| 4b | Musk first asked to **buy** one. | verified | "Can OpenAI buy one of the early units?" (13 Apr 2016 email, above). | as 2c |
| 5 | The inscription on the machine. | verified (one detailed transcription + several partial) | Fortune (22 Feb 2024): "To Elon and the OpenAI Team!" wrote Huang in marker. "To the future of computing and humanity. I present you the world's first DGX-1!" Tom's Hardware (Apr 2024): signed with Huang's cheers "to the future of computing and humanity". The photo itself was not viewable here; whether Huang wrote "&" or "and", and his capitals, is **not checked**. Where on the machine (lid/top) is not stated in the sources. | Fortune 22 Feb 2024; Tom's Hardware Apr 2024, https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-ceo-hand-delivers-worlds-fastest-ai-system-to-openai-again-first-dgx-h200-given-to-sam-altman-and-greg-brockman ; Entrepreneur Aug 2016 |
| 6a | Elon Musk was OpenAI's co-chair and a main backer. | verified | Co-chairs Musk and Altman at founding; "February 2018: Elon resigned as co-chair of OpenAI" (OpenAI). | Wikipedia "OpenAI"; OpenAI blog https://openai.com/blog/openai-elon-musk ; Fortune 21 Feb 2018 |
| 6b | Musk was there and is in the photo. | verified | TOP500 photo caption: "NVIDIA CEO Jen-Hsun Huang and OpenAI Co-Founder Elon Musk with DGX-1"; Fortune: "a photo accompanying the press announcement shows both Huang and Musk looking at the supercomputer, which Huang signed." Musk later posted more photos of the day (Tom's Hardware). Other people in the photos (Sutskever, Brockman, Karpathy...): **not verified**. | TOP500 15 Aug 2016; Fortune 15 Aug 2016; Tom's Hardware, https://www.tomshardware.com/tech-industry/artificial-intelligence/elon-musk-reminisces-about-the-time-jensen-huang-donated-a-dgx-1-to-openai-shares-photo-gallery |
| 7 | OpenAI planned to use it to train AI on Reddit conversations. | verified | MIT Tech Review (15 Aug 2016): "This Supercomputer Will Try to Find Intelligence on Reddit"; Karpathy: models trained on Reddit data could go "from consuming months of conversation to years"; Karpathy (press material): "[training] on entire years of conversations of people talking to each other on all of Reddit" (Quartz). Sutskever: it would shorten each experiment "by weeks" (Tom's Hardware 2016; Fortune 2024). Karpathy in Nvidia's 2016 video: "Eventually we'll be able to talk to computers just like we talk to people" (Fortune 2024). Whether the Reddit model was ever finished: not checked. | MIT Technology Review 15 Aug 2016, https://www.technologyreview.com/2016/08/15/158311/this-supercomputer-will-try-to-find-intelligence-on-reddit/ ; Engadget 16 Aug 2016 ; Quartz https://qz.com/806321/open-ai-reddit-human-conversation ; Fortune 22 Feb 2024 |
| 8a | ChatGPT launched on 30 November 2022. | verified | OpenAI "Introducing ChatGPT", 30 Nov 2022. | openai.com; widely reported |
| 8b | ChatGPT was trained on Microsoft supercomputers built from Nvidia chips. | verified (wording matters) | Microsoft: ChatGPT "was trained and runs inference on Azure AI infrastructure" (Azure blog, 2023). Bloomberg, 13 Mar 2023: Microsoft "had to find ways to string together tens of thousands of Nvidia's A100 graphics chips" for the OpenAI supercomputer. Nvidia developer blog: an AI supercomputer "developed by NVIDIA and Microsoft Azure, in collaboration with OpenAI, to host ChatGPT". The exact GPU count is Bloomberg's reporting, not an official figure. | Bloomberg 13 Mar 2023, https://www.bloomberg.com/news/articles/2023-03-13/microsoft-built-an-expensive-supercomputer-to-power-openai-s-chatgpt ; Azure blog, https://azure.microsoft.com/en-us/blog/chatgpt-is-now-available-in-azure-openai-service/ ; Nvidia developer blog, https://developer.nvidia.com/blog/new-video-what-runs-chatgpt/ ; Microsoft "How Microsoft's bet on Azure unlocked an AI revolution" (13 Mar 2023) |
| 9a | Nvidia first touched $1 trillion on 30 May 2023, the first chipmaker to do so. | verified (intraday) | "briefly joined ... a $1 trillion market value on Tuesday" (Reuters, 30 May 2023); "settling at around $990 billion at the close" (Axios). | Bloomberg 30 May 2023, https://www.bloomberg.com/news/articles/2023-05-30/nvidia-set-to-become-first-1-trillion-chipmaker-in-ai-boom ; Axios 30 May 2023, https://www.axios.com/2023/05/30/nvidia-stock-surge-trillion-dollar-companies ; Fortune 30 May 2023 |
| 9b | First company ever worth $4 trillion: 9 July 2025. | verified | "Nvidia becomes first company to clinch $4 trillion in market value" (Reuters, 9 Jul 2025). | Reuters via The Star, https://www.thestar.com.my/tech/tech-news/2025/07/09/nvidia-becomes-first-company-to-clinch-4-trillion-in-market-value ; Al Jazeera 9 Jul 2025 |
| 9c | First company ever worth $5 trillion: 29 October 2025. | verified | "first public company to reach a $5 trillion market cap, with $5.03 trillion as of the close" (AP, 29 Oct 2025). No $6 trillion milestone found as of Dec 2026. | AP via OPB, https://www.opb.org/article/2025/10/29/ai-chipmaker-nvidia-is-the-first-dollar5-trillion-company ; TechCrunch 29 Oct 2025, https://techcrunch.com/2025/10/29/nvidia-becomes-first-public-company-worth-5-trillion |
| 10a | Sept 2025: Nvidia said it would invest up to $100 billion in OpenAI. | verified (as an intention) | "NVIDIA intends to invest up to $100 billion in OpenAI progressively as each gigawatt is deployed" (letter of intent, 22 Sep 2025). | Nvidia press release 22 Sep 2025, https://nvidianews.nvidia.com/news/openai-and-nvidia-announce-strategic-partnership-to-deploy-10gw-of-nvidia-systems ; OpenAI, https://openai.com/index/openai-nvidia-systems-partnership/ |
| 10b | The $100 billion plan stalled and was replaced by a $30 billion stake. | verified | WSJ 30 Jan 2026: "The $100 Billion Megadeal Between OpenAI and Nvidia Is on Ice". Huang (Morgan Stanley conf., Mar 2026): "The opportunity to invest $100 billion in OpenAI is probably not in the cards." Feb 2026 round ($110bn at $730bn pre-money): Amazon $50bn, SoftBank $30bn, **Nvidia $30bn**; closed 31 Mar 2026 at **$122bn, $852bn post-money**, "anchored by strategic partners Amazon, NVIDIA, and SoftBank" (OpenAI). Aug 2026: Nvidia to guarantee up to $105bn for an OpenAI data-centre campus in Ohio (Reuters, 17 Aug 2026, via Wikipedia). | WSJ 30 Jan 2026; NYT/TechCrunch 27 Feb 2026, https://techcrunch.com/2026/02/27/openai-raises-110b-in-one-of-the-largest-private-funding-rounds-in-history/ ; OpenAI "Accelerating the next phase of AI", 31 Mar 2026, https://openai.com/index/accelerating-the-next-phase-ai/ ; Yahoo Finance (Huang quote); Engadget |
| 11a | 13 Oct 2025: Huang hand-delivered the first DGX Spark to Musk at SpaceX Starbase, and Nvidia linked it to the 2016 DGX-1. | verified | Nvidia release, 13 Oct 2025: Musk "was among the team that received the first NVIDIA DGX-1 supercomputer from Huang in 2016"; Huang: DGX Spark has "five times the computational power of DGX-1 — and it runs at just 40 watts"; "the smallest supercomputer next to the biggest rocket". He also delivered one to Altman/Brockman at OpenAI. | Nvidia release, https://nvidianews.nvidia.com/news/nvidia-dgx-spark-arrives-for-worlds-ai-developers ; Nvidia blog, https://blogs.nvidia.com/blog/live-dgx-spark-delivery ; Tom's Hardware, https://www.tomshardware.com/tech-industry/artificial-intelligence/jensen-huang-personally-delivers-dgx-spark-mini-pcs-to-elon-musk-and-sam-altman-separately |
| 11b | OpenAI got the very first DGX-1. | verified | Musk tweet ("the first DGX-1"); inscription ("the world's first DGX-1"); MIT Tech Review ("the first DGX-1 it produced"). Note: at GTC Huang had said early units would go to AI pioneers/university researchers; nine more went to universities. | as 4a |
| 12 | Musk and Huang retold the 2016 delivery later. | verified | Huang: DealBook (29 Nov 2023), Rogan (3 Dec 2025), DGX Spark delivery (Oct 2025). Musk posted previously unseen photos of the 2016 delivery (Tom's Hardware; post date not found). Huang also hand-delivered the first DGX H200 to OpenAI (Altman, Brockman) in April 2024. The April 2016 emails were an exhibit in Musk v. OpenAI; the jury found Musk's claims time-barred on 18 May 2026 (Musk said he would appeal). | Fortune 22 Feb 2024; Tom's Hardware (above); TechCrunch 18 May 2026, https://techcrunch.com/2026/05/18/elon-musk-has-lost-his-lawsuit-against-sam-altman-and-openai/ ; PBS 18 May 2026 |
| 13 | OpenAI's value today. | partly | Firm, dated: **$852 billion post-money, 31 Mar 2026** (OpenAI). Later: Bloomberg-led reports (6-7 Nov 2026) of a first close (~$11bn; CNBC said $15bn) of a new round at **$1.25 trillion** (some say pre-money); not seen confirmed by OpenAI. OpenAI reportedly filed confidentially for an IPO (June 2026, Reuters, via secondary). | OpenAI 31 Mar 2026 (above); Bloomberg Government, https://news.bgov.com/financial-accounting/openai-shifts-value-to-1-25-trillion-as-funding-talks-finalize ; Nairametrics 7 Nov 2026 |

## News that overtakes or colours the story (read before writing)

- **Jensen Huang, Nov-Dec 2026:** Huang resigned as Nvidia's CEO on 12 Nov 2026 after reports of extramarital affairs,
  one with a woman US officials suspect of passing information to China; the board reinstated him on 23 Nov 2026 (Nvidia
  8-K, https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm ; Axios
  https://www.axios.com/2026/11/23/nvidia-board-jensen-huang-as-ceo). Investigations (New York AG, Congress) and an
  investor suit are ongoing as of 18 Dec 2026 (US News/Reuters 18 Dec 2026; Bloomberg 7 Dec 2026). He **is** CEO again as
  of today, but do not allude to any of this in a video about 2016, and do not call him "Nvidia's CEO" in a present-tense
  line that could read as a comment on the scandal. "Nvidia's boss" in 2016 scenes is safe. The channel already has
  `videos/nvidia-ceo-eleven-days/`.
- **The "nobody wanted it" line is contested by Huang's own 2016 email** ("selling itself off the web! Demand coming from
  all over"). Any hook built on it must be attributed to Huang ("Jensen Huang says nobody wanted it"), not stated as fact.
- **Huang's price memory ($300,000) is wrong** against the 2016 list price ($129,000). Use $129,000.
- **The $100 billion Nvidia-OpenAI plan** never happened as announced; the real 2026 money is the $30 billion stake.

## Safe to say

- "In April 2016, Nvidia unveiled a $129,000 computer built just for AI."
- "Nvidia called it the world's first deep learning supercomputer."
- "Jensen Huang says that when he announced it, he had no orders. Not one." (attributed; his words: "I had no purchase orders, not one.")
- "Huang says only one person wanted it: Elon Musk." (attributed)
- "Musk asked: can OpenAI buy one?"
- "In August 2016, Huang delivered the very first one himself, to a tiny nonprofit lab in San Francisco called OpenAI."
- "Nvidia gave it to them for free." / "Nvidia donated it."
- "He signed it: To Elon and the OpenAI Team. To the future of computing and humanity."
- "OpenAI planned to teach it to talk, using years of Reddit conversations."
- "Six years later, in November 2022, OpenAI launched ChatGPT."
- "ChatGPT was trained on Microsoft supercomputers packed with Nvidia chips." (Bloomberg: "tens of thousands" of A100s)
- "In May 2023, Nvidia touched one trillion dollars, the first chipmaker ever."
- "In October 2025, Nvidia became the first company ever worth five trillion dollars."
- "In 2026, Nvidia put 30 billion dollars into OpenAI." (Feb-Mar 2026 round)
- "By March 2026, OpenAI was valued at 852 billion dollars."
- "In 2025, Huang hand-delivered a new AI computer to Musk again, at SpaceX."

## Do not say

- "Nobody wanted Nvidia's AI computer" **as a flat fact** (or in the title without attribution): it is Huang's 2025
  retelling; his own April 2016 email says "Demand coming from all over", and MIT Tech Review counted dozens of buyers (under
  100) by December 2016. Safe hook form: "Jensen Huang says nobody wanted his $129,000 AI computer. Except Elon Musk."
- "It cost $300,000" (Huang's misremembering) or "it cost $2 billion to make" as a sourced fact (estimates range $2-3bn+
  for the Pascal programme; say "billions" if at all, attributed to Nvidia/Huang).
- "Nvidia invested $100 billion in OpenAI" / "Nvidia is investing $100 billion": it was a letter of intent that stalled;
  the real investment was $30 billion.
- "OpenAI is worth $1.25 trillion" as settled fact (reported first close, not confirmed by OpenAI); "OpenAI is worth $852
  billion" in present tense (overtaken). Give the date.
- "ChatGPT ran on that DGX-1" or "the DGX-1 built ChatGPT": no source; ChatGPT was trained on Azure supercomputers with
  newer Nvidia chips (A100s), six years later.
- "Nvidia is the most valuable company in the world" (present-tense superlative; not checked for Dec 2026).
- "Huang drove it there himself" as fact: only his own 2025 words ("I boxed one up, I drove it up to San Francisco");
  2016 sources say "hand-delivered" / "personally delivered". Fine as "Huang says he drove it there himself."
- "Delivered to OpenAI's Pioneer Building / Mission office": OpenAI moved there in September 2016, after the delivery.
- "Musk paid for it" / "OpenAI bought it": it was donated (Musk had asked to buy).
- That Sutskever, Brockman, Altman or Karpathy were in the delivery photo (not verified). Altman was co-chair, but no
  source puts him in the 2016 photo.
- Any reference to Huang's 2026 resignation, affairs or investigations.

## Picture notes

- **Who is in the delivery photo:** Jensen Huang and Elon Musk, both looking at the DGX-1, which Huang had signed
  (Fortune, TOP500 caption "NVIDIA CEO Jen-Hsun Huang and OpenAI Co-Founder Elon Musk with DGX-1"). Musk later shared
  several more photos of the day; other people in them are not identified in any source found. Coverage says Huang
  signed it "in marker" on the machine's "body"; which face (lid/top) is not stated. Huang in 2016: black leather jacket
  (his signature look; not specifically sourced for this photo).
- **The inscription, word for word as transcribed by Fortune (2024):** "To Elon and the OpenAI Team! To the future of
  computing and humanity. I present you the world's first DGX-1!" (signed by Huang). Whether he wrote "&" or "and" could
  not be checked against the photo; use "and" (the only published transcription). In the cartoon, show a shortened, legible
  version: "To Elon & the OpenAI Team! ... the world's first DGX-1!" is acceptable as a drawing, but keep the full line for
  narration/captions exactly as above.
- **What the DGX-1 looks like:** a 3U rack-mount server: a long, flat, rectangular metal box. Size: 444 mm wide x 131 mm
  tall x 866 mm deep (about 17.5 x 5.2 x 34 in). Weight: **134 lb (61 kg)** (Nvidia DGX-1 datasheet, July 2016; DGX-1 user
  guide). The front carries a removable magnetic bezel with the NVIDIA logo (user guide). The gold/champagne
  metal-foam front grille: **not confirmed by any text source found** (sources confirm a "golden front bezel" only for the
  later DGX A100). From memory of the product photos, the Pascal DGX-1 does have a gold-coloured textured front panel
  with a dark chassis, but check a 2016 product photo before drawing it as the key prop.
- **Carried or wheeled?** No account says how it was brought in. 61 kg is too heavy for one person to carry in his arms
  convincingly; show it on a **hand truck / cart**, or set on a table. Huang's own line: "I boxed one up, I drove it up to
  San Francisco." A shipping box on a hand truck, then the unboxed machine on a table, fits every source.
- **OpenAI's office in August 2016:** not found. OpenAI started in Greg Brockman's living room (Dec 2015) and moved to the
  Pioneer Building (3180 18th St, Mission District; a 1902 wooden Italianate former trunk factory) in **September 2016**,
  after the delivery. Draw a plain, small San Francisco startup room; do not draw the Pioneer Building facade as the
  delivery site.
- **OpenAI's logo in August 2016: not verified.** OpenAI launched in Dec 2015 with a plain wordmark (no symbol); the
  six-loop "blossom"/knot was drawn "around 2016" (one logo-history site citing OpenAI's account to Wallpaper) or in 2017
  (other secondary sources); it was redrawn in OpenAI's first rebrand, Feb 2025 (Wallpaper, Fast Company). Safest for 2016
  scenes: a plain "OpenAI" wordmark on the door or sign; use the blossom for ChatGPT-era (2022+) scenes.
- **Nvidia's logo in 2016:** the green "eye" mark with the NVIDIA wordmark, unchanged in shape since 2006 (general
  knowledge, not separately sourced here).

## Extra facts (for a pinned comment)

- Musk's first email, 13 Apr 2016, asked to **buy** one: "Can OpenAI buy one of the early units?" Huang replied that it
  was "selling itself off the web! Demand coming from all over" and promised OpenAI "one of the first ones". Nine years
  later he told Joe Rogan: "I had no purchase orders, not one." (emails via the Musk v. OpenAI exhibit; Rogan #2422)
- Nvidia gave the first DGX-1 to OpenAI and **nine more to universities** including NYU and Stanford (MIT Tech Review,
  Dec 2016).
- OpenAI's plan for it: read years of Reddit conversations to learn to talk (MIT Tech Review, Aug 2016). Karpathy:
  "Eventually we'll be able to talk to computers just like we talk to people."
- The 2025 DGX Spark that Huang handed Musk at Starbase has "five times the computational power of DGX-1 — and it runs at
  just 40 watts" (Nvidia, Oct 2025). DGX-1 weighed 134 lb; the Spark fits on a desk.
- Huang hand-delivered the first DGX H200 to OpenAI (Altman and Brockman) in April 2024, and a DGX Spark to OpenAI in
  October 2025: three first-of-a-kind hand deliveries to OpenAI in nine years.
- Nvidia's value went from about $1 trillion (May 2023) to $5 trillion (Oct 2025) in under two and a half years.
- In 2026 Nvidia put $30 billion into OpenAI, the lab it had given a $129,000 computer to in 2016.
- Musk asked in 2016 as OpenAI's co-chair; in May 2026 a jury rejected his lawsuit against OpenAI as filed too late.

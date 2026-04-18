export interface LetterSection {
  title: string;
  content: string;
}

export interface Letter {
  year: number;
  date: string;
  headline: string;
  subheadline: string;
  pullQuote: string;
  pullQuoteContext: string;
  operatingEarnings: string;
  gaapEarnings: string;
  brkReturn: string;
  sp500Return: string;
  outperformed: boolean;
  keyFacts: string[];
  sections: LetterSection[];
}

export const letters: Letter[] = [
  {
    year: 2018,
    date: 'February 23, 2019',
    headline: 'The Five Groves of Berkshire',
    subheadline: 'A farewell to book value — and a new framework for understanding what we own',
    pullQuote: 'Berkshire is now a company that has no traditional yardstick for valuation. We suggest that you instead focus on operating earnings.',
    pullQuoteContext: 'On retiring the book-value-per-share metric after decades of reporting it',
    operatingEarnings: '$24.8B',
    gaapEarnings: '$4.0B',
    brkReturn: '+2.8%',
    sp500Return: '−4.4%',
    outperformed: true,
    keyFacts: [
      'Retired the book-value-per-share metric after 54 years of reporting it',
      'Introduced "Five Groves" framework: controlled businesses, minority equity holdings, T-bills, insurance operations, and Berkshire energy',
      'Repurchased $1.3 billion of Berkshire shares — first meaningful buyback in years',
      'GAAP earnings of only $4B due to $20.6B mark-to-market losses on equity portfolio',
      'Charlie Munger and Warren Buffett combined age: 188 years',
      'Buffett held $112 billion in cash and T-bills at year-end',
    ],
    sections: [
      {
        title: 'A Farewell to Book Value',
        content: 'For 54 years, every annual report opened with a comparison of Berkshire\'s per-share book value against the S&P 500. In 2018, Buffett retired that metric. The reason: book value has become an increasingly poor proxy for intrinsic value as the company has shifted from asset-heavy businesses to ones whose value resides largely in intangibles — brand, know-how, regulatory relationships, and human capital. He suggested shareholders focus instead on operating earnings, the earnings of controlled businesses before capital gains.',
      },
      {
        title: 'The Five Groves',
        content: 'Buffett organized Berkshire\'s holdings into five categories he called "groves." First: a collection of non-insurance businesses, most fully controlled, generating strong and predictable cash flows. Second: a large portfolio of minority stakes in publicly traded companies — Coca-Cola, American Express, Apple, Bank of America, and others. Third: a massive Treasury-bill and cash position, never to fall below $20 billion. Fourth: the insurance operations, which generate the float that funds everything else. Fifth: Berkshire Hathaway Energy, increasingly important as renewable energy investments grow.',
      },
      {
        title: 'The GAAP Distortion',
        content: 'A new accounting rule required companies to mark equity portfolios to market through the income statement. In 2018, Berkshire\'s $173 billion equity portfolio fell in value, producing a $20.6 billion paper loss that ran through earnings. Operating earnings were $24.8 billion — a record — but GAAP earnings showed only $4.0 billion. Buffett warned shareholders repeatedly that quarterly and annual GAAP figures would become "wild and capricious" and should largely be ignored in favor of operating results.',
      },
      {
        title: 'Share Repurchases',
        content: 'After years of promising to buy back stock if it fell below 1.2x book value — a threshold never reached — the board changed policy in 2018. Berkshire would now repurchase whenever Buffett and Munger believed the shares traded below intrinsic value and the company retained at least $20 billion in liquidity. Under the new policy, Berkshire repurchased $1.3 billion of its own shares in 2018, a modest beginning that would accelerate in subsequent years.',
      },
      {
        title: 'Elephant Hunting and Patience',
        content: 'Despite holding $112 billion in cash, Buffett found nothing to buy at prices he liked. "The ample availability of credit in 2018 further fueled purchase activity," he wrote. "As a result, prices for decent, but far from spectacular, businesses hit an all-time high." He expressed confidence that opportunities would eventually emerge, and pledged to "swing only at pitches we like." The cash position, he acknowledged, was a drag on returns — but the alternative of overpaying was worse.',
      },
    ],
  },
  {
    year: 2019,
    date: 'February 22, 2020',
    headline: 'The Power of Retained Earnings',
    subheadline: 'How the earnings kept by great companies compound silently — and why Berkshire\'s share count matters as much as its earnings',
    pullQuote: 'The real action, however, is taking place elsewhere: at the 10-K-filing companies, large and small, whose shares Berkshire holds and whose retained earnings are working hard and compounding for our benefit.',
    pullQuoteContext: 'On the invisible but powerful compounding from retained earnings of equity investees',
    operatingEarnings: '$24.0B',
    gaapEarnings: '$81.4B',
    brkReturn: '+11.0%',
    sp500Return: '+31.5%',
    outperformed: false,
    keyFacts: [
      'Repurchased $5 billion of Berkshire shares — a significant acceleration from 2018',
      'Acquired 10% of Occidental Petroleum preferred stock plus warrants for $10 billion',
      'GAAP earnings of $81.4B included $53.7B from unrealized equity gains',
      'Berkshire\'s "look-through" retained earnings from investees exceeded $8 billion',
      'Apple grew to largest equity holding; Berkshire owned 5.7% of the company',
      'Described float as "free money" — now totaling $129 billion',
    ],
    sections: [
      {
        title: 'Retained Earnings: The Silent Compounder',
        content: 'Buffett devoted the opening of the 2019 letter to explaining why Berkshire\'s reported earnings vastly understate the economic value being created for shareholders. Under GAAP, Berkshire reports only the dividends received from its equity investments — not its proportionate share of those companies\' total earnings. But when Apple, Coca-Cola, or Bank of America retains and reinvests earnings, that value accrues to Berkshire just as surely as if it had been distributed. Berkshire\'s "look-through" retained earnings from investees came to roughly $8 billion in 2019 — none of which appeared in Berkshire\'s income statement.',
      },
      {
        title: 'The Importance of Share Count',
        content: 'Buffett explained a second invisible lever: Berkshire\'s ownership percentage in its investees grows when those companies buy back their own shares, even if Berkshire buys nothing. If Apple repurchases 3% of its shares and Berkshire holds steady, Berkshire\'s ownership of Apple\'s future earnings rises by 3% without Berkshire spending a dollar. He called this "the third way" shareholders benefit alongside dividends and price appreciation — and argued it explained much of the long-term outperformance of well-run businesses.',
      },
      {
        title: 'Occidental Preferred: A Different Kind of Investment',
        content: 'When Anadarko Petroleum drew competing bids from Occidental and Chevron, Occidental\'s CEO called Buffett looking for financing to sweeten its offer. Within a few hours, Berkshire agreed to invest $10 billion in Occidental preferred stock yielding 8%, plus warrants to acquire 80 million shares at $62.50. Buffett wrote admiringly of Vicki Hollub\'s decisiveness and conviction. The deal illustrated that Berkshire\'s cash hoard and reputation create opportunities unavailable to others — Buffett is the lender of last resort for large, respectable companies in need of quick financing.',
      },
      {
        title: 'Share Repurchases Accelerate',
        content: 'Berkshire repurchased $5 billion of its own shares in 2019, a fourfold increase from 2018. Buffett described buybacks as a third way to deploy capital alongside acquisitions and minority equity purchases. He emphasized that buybacks only create value when shares trade below intrinsic value — and that he and Munger would never repurchase simply to "support" the stock price or hit earnings targets.',
      },
      {
        title: 'The Float Engine',
        content: 'Berkshire\'s insurance operations held $129 billion in float at year-end 2019. This float — premium dollars collected but not yet paid out in claims — costs Berkshire nothing; in fact, the combined ratio of the insurance businesses has been below 100 for most years, meaning they generate underwriting profit on top of the investment income earned on the float. Buffett called this "free money" and noted that the combination of disciplined underwriting and vast scale gives Berkshire an enormous structural advantage over virtually all competitors.',
      },
    ],
  },
  {
    year: 2020,
    date: 'February 27, 2021',
    headline: 'Two Strings to Our Bow',
    subheadline: 'A pandemic year in review — the write-down at PCC, the resilience of insurance, and why Berkshire\'s unusual structure proved its value in the crisis',
    pullQuote: 'I was wrong in my evaluation of Precision Castparts\' normalized earning power... I paid too much for the company.',
    pullQuoteContext: 'On writing down the Precision Castparts acquisition by $9.8 billion',
    operatingEarnings: '$21.9B',
    gaapEarnings: '$42.5B',
    brkReturn: '+2.4%',
    sp500Return: '+18.4%',
    outperformed: false,
    keyFacts: [
      'Wrote down Precision Castparts by $9.8 billion — Buffett\'s largest acquisition mistake confession',
      'Repurchased $24.7 billion of Berkshire shares — a record, representing 5% of shares outstanding',
      'BNSF Railway generated $5.2 billion in earnings despite pandemic disruption',
      'Berkshire Hathaway Energy contributed $3.4 billion in earnings',
      'Apple contributed $5.6 billion of Berkshire\'s operating earnings through buybacks',
      'Insurance float reached $138 billion',
    ],
    sections: [
      {
        title: 'The PCC Write-Down',
        content: 'Buffett\'s most candid admission in years came in the 2020 letter: he paid too much for Precision Castparts, the aerospace components manufacturer acquired in 2016 for $37 billion. The COVID-19 pandemic devastated commercial aviation demand, and PCC\'s normalized earning power turned out to be well below what Buffett had assumed. The $9.8 billion write-down was, in his words, "a very expensive mistake." He did not blame the pandemic entirely — he acknowledged his own faulty analysis of the business\'s competitive position and growth prospects.',
      },
      {
        title: 'An Unprecedented Buyback Year',
        content: 'Unable to find large acquisitions at attractive prices, Berkshire turned its firepower on its own shares. The company repurchased $24.7 billion of Berkshire stock during 2020 — more than the previous decade combined — at an average price of roughly $224 per A-share equivalent. These repurchases reduced shares outstanding by about 5%, meaning the earnings per share of the remaining shareholders rose by that amount simply due to buybacks, before any underlying earnings growth.',
      },
      {
        title: 'BNSF and BHE: The Pillars',
        content: 'Two businesses that Berkshire owns outright — BNSF Railway and Berkshire Hathaway Energy — together contributed $8.6 billion in earnings in 2020, despite one of the worst economic environments in decades. BNSF\'s network of 32,500 miles of track across the American West proved remarkably resilient, moving agricultural products, consumer goods, and industrial materials even as other sectors collapsed. BHE expanded its renewable energy portfolio significantly, and Buffett hinted that this segment\'s growth trajectory was just beginning.',
      },
      {
        title: 'The Apple Dividend — Invisible but Real',
        content: 'Berkshire received $785 million in cash dividends from Apple in 2020. But Apple\'s massive share repurchase program increased Berkshire\'s ownership stake from 5.2% to 5.4% during the year — and that incremental ownership represented roughly $5 billion in additional future earnings power. Buffett highlighted this as the "invisible" dividend that dwarfs the cash paid: the portion of Apple\'s retained earnings proportionately attributable to Berkshire shareholders.',
      },
      {
        title: 'Why Structure Matters',
        content: 'The pandemic validated Berkshire\'s permanent capital structure. While corporations across the economy drew down credit lines, suspended dividends, and issued equity at distressed prices, Berkshire needed nothing. Its $138 billion in float and $138 billion cash/Treasury position meant it was a net lender to the system, not a borrower. Buffett argued this wasn\'t conservatism for its own sake — it was the only structure that allows Berkshire to be a genuine "buyer of last resort" when crises create opportunities.',
      },
    ],
  },
  {
    year: 2021,
    date: 'February 26, 2022',
    headline: 'The Big Four and the Chain of Luck',
    subheadline: 'On Berkshire\'s four giant holdings, the TTI story, and why American business rewards patience',
    pullQuote: 'America\'s managers, entrepreneurs, and investors have delivered resources that have transformed our country and, incidentally, (and I want to be careful here) have made Berkshire shareholders very rich.',
    pullQuoteContext: 'On the American tailwind theme that runs through Buffett\'s thinking',
    operatingEarnings: '$27.6B',
    gaapEarnings: '$89.8B',
    brkReturn: '+29.6%',
    sp500Return: '+28.7%',
    outperformed: true,
    keyFacts: [
      'First year of meaningful outperformance vs. S&P 500 since 2016',
      'Repurchased $27.1 billion of shares — another record',
      'Acquired Alleghany Corporation for $11.6 billion — largest acquisition since 2016',
      'The "Big Four" (Apple, BNSF, BHE, insurance) generated combined earnings of ~$20 billion',
      'TTI Inc. story: a $17 million investment in 2007 grew to contribute $800M in earnings',
      'Float grew to $147 billion',
    ],
    sections: [
      {
        title: 'The Big Four Giants',
        content: 'Buffett organized the 2021 letter around Berkshire\'s four key earnings engines. Apple, the largest equity holding at $161 billion market value, earned $5.6 billion for Berkshire on a look-through basis after accounting for repurchases. BNSF earned $5.9 billion for Berkshire\'s account. Berkshire Hathaway Energy earned $3.3 billion. And the insurance collection — GEICO, General Re, Berkshire Hathaway Reinsurance — contributed $6.1 billion. Together, these four generated roughly $20 billion in earnings, leaving the other 49 controlled businesses as pure additional value.',
      },
      {
        title: 'TTI: A Chain of Lucky Events',
        content: 'Buffett told the story of TTI Inc., an electronic components distributor acquired in 2007 for $17 million — described as a "bolt-on" purchase that nobody was paying attention to. By 2021, TTI was generating over $800 million in earnings annually. He used the story to make a larger point: many of Berkshire\'s best outcomes arrived through a chain of seemingly minor decisions — the right manager, the right industry, patience through adversity — that individually seemed unremarkable but compounded into something extraordinary.',
      },
      {
        title: 'The Alleghany Acquisition',
        content: 'After years of limited M&A activity, Berkshire agreed to acquire Alleghany Corporation, a diversified insurance and reinsurance holding company, for $11.6 billion in cash — $848.02 per share, representing a 29% premium. Alleghany\'s CEO Joseph Brandon had worked for Berkshire before, and the deal closed in October 2022. It added approximately $26 billion in float to Berkshire\'s insurance operation and brought a collection of specialty reinsurance businesses with disciplined underwriting cultures.',
      },
      {
        title: 'Buybacks at Scale',
        content: 'Berkshire repurchased $27.1 billion of its own shares in 2021 — nearly matching its record 2020 buyback. Buffett expressed increasing conviction that Berkshire shares represented good value, and noted that the company\'s per-share intrinsic value had grown faster than its reported book value or earnings due to the buybacks. At this pace, meaningful reductions in share count were compounding the per-share ownership of remaining shareholders significantly each year.',
      },
      {
        title: 'The American Tailwind',
        content: 'A recurring theme in Buffett\'s letters reached its fullest expression in 2021: America\'s long-run economic potential, what he called the "American tailwind," continues to reward patient capital. He acknowledged that this is an unfashionable thing to say — predicting prosperity sounds naive in an era of political dysfunction and social fracture — but pointed to 232 years of compound growth as evidence that the system, for all its imperfections, has an extraordinary track record of rewarding business owners who simply hold on.',
      },
    ],
  },
  {
    year: 2022,
    date: 'February 25, 2023',
    headline: 'The Secret Sauce — Coke, Amex, and Staying Put',
    subheadline: 'Charlie Munger\'s two maxims, the $32B tax contribution, and the arithmetic of patience applied to two positions held for decades',
    pullQuote: 'The lesson for investors: The weeds wither away in significance as the flowers bloom. Over time, it takes just a few winners to work wonders. And, yes, it helps to start early and live into your 90s.',
    pullQuoteContext: 'On the asymmetric returns that come from holding great businesses through the inevitable difficult periods',
    operatingEarnings: '$30.8B',
    gaapEarnings: '$22.8B',
    brkReturn: '+4.0%',
    sp500Return: '−18.1%',
    outperformed: true,
    keyFacts: [
      'Best relative year since 2008: +4.0% vs. −18.1% for the S&P 500',
      'Coca-Cola position: cost $1.3B in 1994; now generating $704M/year in dividends',
      'American Express position: cost $1.3B in 1995; now generating $302M/year in dividends',
      'Berkshire paid $32 billion in U.S. federal income taxes over the preceding decade',
      'Charlie Munger\'s two maxims highlighted: "Always tell us the bad news promptly" and "Tell me where I\'m going to die, so I\'ll never go there"',
      'Float grew to $164 billion — an all-time record',
    ],
    sections: [
      {
        title: 'The Arithmetic of Patience: Coke and Amex',
        content: 'Buffett spent the heart of the 2022 letter doing simple arithmetic on two ancient positions. Berkshire bought its Coca-Cola stake in 1994 for $1.3 billion. By 2022, that stake paid $704 million per year in dividends — a 54% annual yield on cost. American Express cost $1.3 billion in 1995; it now pays $302 million per year in dividends — a 23% yield on cost. Neither calculation counts the capital appreciation of those positions, which are worth several times their original cost. The lesson: extraordinary returns on cost are the invisible product of patience applied to quality.',
      },
      {
        title: 'Charlie\'s Two Maxims',
        content: 'Buffett devoted space to two pieces of management wisdom from Charlie Munger that he had internalized over 60 years of partnership. First: "Always tell us the bad news promptly; it\'s the good news that can wait." This, Buffett wrote, is the management principle he prizes most — and the one most reliably violated by corporate culture everywhere. Second: "Tell me where I\'m going to die, so I\'ll never go there" — the importance of inverting problems, of thinking about failure modes before seeking success.',
      },
      {
        title: 'Taxes as a Measure of Success',
        content: 'Berkshire paid $32 billion in federal income taxes over the decade 2012–2021. Buffett presented this not as a complaint but as evidence: a company that pays $32 billion in taxes over a decade is, by definition, generating extraordinary economic value. He noted that this equated to roughly $100 per U.S. resident — and suggested that the government\'s fiscal health was directly tied to the health of businesses like Berkshire\'s portfolio companies.',
      },
      {
        title: 'The Record Float and Its Costs',
        content: 'Float reached $164 billion in 2022 — generated primarily by GEICO, General Re, and BNSF\'s insurance subsidiaries. This float, invested in equities and fixed income, contributes enormously to Berkshire\'s earning power. But Buffett was candid about the risks: a mega-catastrophe — a major earthquake, a pandemic, a cyberattack on financial infrastructure — could produce losses that would strain even Berkshire\'s capital base. He pledged to never let float exposure become existential.',
      },
      {
        title: 'The Market as a Voting Machine',
        content: 'In 2022, while the S&P 500 fell 18.1%, Berkshire\'s shares rose 4%. Buffett used this to revisit an old point: over short periods, markets are voting machines registering sentiment; over long periods, they are weighing machines registering value. Berkshire\'s portfolio of operating businesses generated $30.8 billion in operating earnings — a record — largely independent of what stock prices did. He warned shareholders not to extrapolate a good relative year into any prediction about the future.',
      },
    ],
  },
  {
    year: 2023,
    date: 'February 24, 2024',
    headline: 'For Charlie',
    subheadline: 'A tribute to Charlie Munger, the challenges at BNSF and BHE, and Berkshire at 59 — still built to last',
    pullQuote: 'Charlie never sought to take credit for his role as creator but instead let me take the bows and receive the accolades. In a way his relationship with me was part older brother, part loving father. Even today, I hear Charlie\'s voice.',
    pullQuoteContext: 'On the death of Charlie Munger, November 28, 2023',
    operatingEarnings: '$37.4B',
    gaapEarnings: '$96.2B',
    brkReturn: '+15.8%',
    sp500Return: '+26.3%',
    outperformed: false,
    keyFacts: [
      'Charlie Munger died November 28, 2023, at age 99 — one month before his 100th birthday',
      'Record operating earnings of $37.4 billion',
      'BNSF earnings fell to $5.1B from $5.9B amid operating challenges and competition from trucking',
      'BHE earnings fell sharply due to wildfire liability exposure in Hawaii and Oregon',
      'Berkshire held $168 billion in U.S. Treasury bills — the largest Treasury bill holder in the U.S.',
      'Investment income surged to $9.7 billion as interest rates normalized',
    ],
    sections: [
      {
        title: 'A Tribute to Charlie Munger',
        content: 'Charlie Munger died on November 28, 2023, 33 days before his 100th birthday. The 2023 letter opened not with financial results but with a portrait of his partner, mentor, and friend. Buffett credited Munger with the intellectual architecture of Berkshire: "It was Charlie who provided the blueprint for Berkshire\'s success. The blueprint was simple: Forget what you know about buying fair businesses at wonderful prices; instead, buy wonderful businesses at fair prices." Without Munger\'s influence, Buffett wrote, he would have remained a stock-picker focused on quantitative cheapness rather than quality.',
      },
      {
        title: 'BNSF: A Bumpy Year',
        content: 'For the first time in years, BNSF\'s earnings declined — from $5.9 billion in 2021 to $5.1 billion in 2023. Buffett was candid about the reasons: service disruptions, rising operating costs, and intensifying competition from long-haul trucking as freight rates softened. He noted that BNSF had invested billions in track and equipment to improve reliability, and expressed confidence in its long-term position as an irreplaceable piece of U.S. freight infrastructure. But he offered no assurance that the earnings trajectory would soon reverse.',
      },
      {
        title: 'BHE: Utility Risk Reassessed',
        content: 'Berkshire Hathaway Energy faced a dramatically different environment in 2023 than the one in which Buffett had built it. Wildfire liability in Hawaii and Oregon — stemming from power lines igniting fires during extreme weather — produced losses that "could be staggering" and that the traditional regulatory model for utilities had never adequately priced. BHE\'s earnings fell sharply. Buffett acknowledged that the utility business model, once a reliable compounder, now carried tail risks that hadn\'t been visible a decade earlier.',
      },
      {
        title: 'The Treasury Bill Mountain',
        content: 'Berkshire ended 2023 with $168 billion in U.S. Treasury bills — making it the largest non-government holder of T-bills in the country, exceeding even the Federal Reserve\'s T-bill holdings. At 5% yields, this cash generated $9.7 billion in investment income, up from near-zero just two years earlier. Buffett expressed comfort holding this level of cash, arguing that in an uncertain world, the ability to act instantly and at massive scale was worth more than the marginal return from deploying the last dollar.',
      },
      {
        title: 'Berkshire at 59: Built to Outlast',
        content: 'With succession clearly on his mind, Buffett used the 2023 letter to articulate why Berkshire\'s culture and structure would survive any individual. The decentralized management model — in which CEOs of subsidiaries operate with almost no interference from Omaha — creates a collection of independent businesses that doesn\'t depend on any central genius. Greg Abel has been named the successor. Buffett expressed confidence that the principles embedded in the institution would persist: permanent ownership horizon, rational capital allocation, and indifference to quarter-to-quarter performance.',
      },
    ],
  },
  {
    year: 2024,
    date: 'February 22, 2025',
    headline: 'Sixty Years — and Still Counting',
    subheadline: 'A record $47.4B in operating earnings, $26.8B in taxes paid, and why Berkshire will always hold a lot of cash',
    pullQuote: 'Berkshire will never prefer ownership of cash-equivalent assets over ownership of good businesses... Nevertheless, we will always hold a lot of cash.',
    pullQuoteContext: 'On Berkshire\'s permanent cash policy as both an opportunity reserve and a safety margin',
    operatingEarnings: '$47.4B',
    gaapEarnings: '$88.0B',
    brkReturn: '+25.5%',
    sp500Return: '+25.0%',
    outperformed: true,
    keyFacts: [
      '60th anniversary of Buffett taking control of Berkshire Hathaway',
      'Record operating earnings of $47.4 billion — up 27% from 2023',
      'Paid $26.8 billion in U.S. corporate income taxes — roughly 5% of all U.S. corporate taxes',
      'Cash and T-bill position grew to $334 billion — an extraordinary level',
      'Insurance underwriting profit: $9.0 billion — a record',
      'BNSF earnings rebounded to $5.0 billion; BHE stabilized at $3.7 billion',
    ],
    sections: [
      {
        title: 'Sixty Years: A Letter to Shareholders',
        content: 'On May 10, 1965, Warren Buffett gained control of Berkshire Hathaway, a struggling New England textile mill. Sixty years later, writing the 2024 annual letter, he reflected on what that textile mill had become: the world\'s ninth-largest company by market capitalization, with $47.4 billion in operating earnings and $334 billion in cash and Treasury bills. He was careful to credit the American economic system — not his own genius — as the enabling force. "The dynamism embedded in our market economy will continue to work its magic," he wrote.',
      },
      {
        title: 'The Tax Contribution',
        content: 'Berkshire paid $26.8 billion in federal corporate income taxes in 2024 — approximately 5% of all U.S. corporate income taxes collected. Buffett presented this figure with evident pride. He recalled that in 1965, when he took over Berkshire, the company\'s tax payments were trivially small. Now, Berkshire alone funds a meaningful fraction of the federal government. He contrasted this with tax strategies designed to minimize payments and argued that Berkshire\'s approach — pay what you owe, invest for the long term — was both good policy and good business.',
      },
      {
        title: 'The Cash Position: $334 Billion',
        content: 'Berkshire\'s cash and Treasury bill position grew to $334 billion by year-end 2024 — a staggering figure that exceeded Berkshire\'s total assets of a decade earlier. Buffett explained the logic: with equity markets at high valuations, few businesses available at attractive prices, and the need to maintain a permanent liquidity buffer of at least $30 billion, the cash simply accumulated. He emphasized that the cash was not a sign of pessimism but of patience — and that Berkshire would deploy it quickly and at scale when opportunity presented itself.',
      },
      {
        title: 'Insurance: A Record Year',
        content: 'Berkshire\'s insurance operations produced $9.0 billion in underwriting profit in 2024 — a record driven by GEICO\'s remarkable turnaround. Under CEO Todd Combs\'s direction, GEICO had rebuilt its pricing and risk selection discipline, returning to profitability after several years of losses. Buffett praised this as one of the most important business achievements of the year. The combination of record underwriting profit and $334 billion in investable assets made Berkshire\'s insurance operation, in his view, unmatched in the world.',
      },
      {
        title: 'Succession and the Long View',
        content: 'At 94 years old and writing his 60th letter as Berkshire\'s steward, Buffett addressed succession more directly than ever before. Greg Abel is prepared to lead Berkshire. The board is engaged and capable. The culture — characterized by owner-thinking, long-term orientation, and ethical conduct — is embedded in the institution rather than dependent on any individual. "I will be cheering from the sidelines," Buffett wrote. "And I will never stop admiring what we have built together."',
      },
    ],
  },
];

export function getLetter(year: number): Letter | undefined {
  return letters.find(l => l.year === year);
}

export const sortedLetters = [...letters].sort((a, b) => b.year - a.year);

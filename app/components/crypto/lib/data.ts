export interface Lesson {
  title: string;
  content: string;
}

export interface Flashcard {
  q: string;
  a: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  ans: number;
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  xp: number;
  lessons: Lesson[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface PsychQuestion {
  q: string;
  options: string[];
  scores: number[];
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
  t: number;
}

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Foundations",
    subtitle: "What crypto actually is",
    icon: "⛓️",
    color: "#3b82f6",
    xp: 100,
    lessons: [
      {
        title: "What is Blockchain?",
        content: `A blockchain is a distributed database shared across thousands of computers worldwide. Unlike a bank database controlled by one company, blockchain data is replicated on every node — meaning no single entity can alter or delete it.\n\nEach "block" contains a batch of transactions, a timestamp, and a cryptographic hash of the previous block. This chain of hashes makes tampering practically impossible — change one block and every subsequent hash breaks, alerting the entire network.\n\nBitcoin's blockchain has been running since January 3, 2009 (Genesis Block) and has never been hacked. Its security comes from consensus mechanisms — nodes must agree on the valid chain, and attacking it requires controlling over 51% of all mining power, costing billions of dollars.`,
      },
      {
        title: "Wallets, Keys & Gas Fees",
        content: `Your crypto wallet doesn't store coins — it stores keys. Two of them:\n\n• Public Key → Your address (like a bank account number, safe to share)\n• Private Key → Your password (NEVER share this; whoever has it owns your crypto)\n\nTransactions are signed with your private key, proving ownership without revealing the key itself. This is elliptic curve cryptography.\n\nGas Fees are payments to validators for processing your transaction:\n• Ethereum: $2–$50+ during congestion\n• BNB Smart Chain: ~$0.05–$0.20\n• Solana: ~$0.001\n• Bitcoin: $1–$30 depending on mempool congestion\n\nAlways keep some native coin (ETH, BNB, SOL) to pay gas. You cannot move tokens without it.`,
      },
      {
        title: "Coins vs Tokens, L1 vs L2",
        content: `Coins have their own blockchain:\n• Bitcoin (BTC) — Bitcoin network\n• Ether (ETH) — Ethereum network\n• BNB — BNB Smart Chain\n• SOL — Solana network\n\nTokens are built ON another blockchain:\n• USDT, LINK, UNI → built on Ethereum\n• CAKE, FLOKI → built on BNB Chain\n\nLayer 1 = the base blockchain (Ethereum, Bitcoin, Solana)\nLayer 2 = built ON top of L1 for speed and lower fees:\n• Arbitrum, Optimism, Base (on Ethereum)\n• Lightning Network (on Bitcoin)\n\nL2s inherit L1 security but process transactions off-chain, settling batches back to L1. Result: 100x cheaper fees, 10x faster.`,
      },
      {
        title: "Market Basics",
        content: `Market Cap = Price × Circulating Supply\n\nBTC price $100,000 × 19.8M coins = ~$1.98 Trillion market cap\n\nThis is why a $1 token with 1 trillion supply isn't cheap — it has a huge market cap. Always check both.\n\nCirculating Supply vs Total Supply vs Max Supply:\n• Circulating = currently tradeable\n• Total = created (includes locked)\n• Max = will ever exist (BTC max: 21M)\n\nVolume = total USD traded in 24 hours. Low volume = illiquid, easier to manipulate. High volume = real price discovery.\n\nLiquidity = how easily you buy/sell without moving the price. Bitcoin is extremely liquid. Small-cap altcoins can move 10% from one trade.\n\nDominance = BTC's % of total crypto market cap. High dominance = altcoins bleeding. Falling dominance = "altcoin season."`,
      },
      {
        title: "CEX vs DEX",
        content: `Centralized Exchange (CEX) — Binance, Coinbase, Kraken:\n• You create an account, verify identity (KYC)\n• Exchange holds your funds (custodial)\n• Fast, cheap, easy to use\n• Risk: exchange can freeze accounts, get hacked (FTX collapsed 2022)\n• Best for: beginners, high-volume trading, fiat on/off ramp\n\nDecentralized Exchange (DEX) — Uniswap, PancakeSwap, dYdX:\n• No account, connect your wallet directly\n• You hold your keys (non-custodial)\n• Smart contract executes trades automatically\n• Risk: bugs in smart contracts, no customer support\n• Best for: DeFi, new tokens not listed on CEX\n\nThe golden rule: "Not your keys, not your coins." Long-term holdings should eventually move to your own wallet.`,
      },
    ],
    flashcards: [
      { q: "What is a blockchain?", a: "A distributed database replicated across thousands of nodes where data cannot be altered without breaking the entire chain." },
      { q: "What does a private key do?", a: "It proves ownership and signs transactions. Anyone with your private key controls your crypto — never share it." },
      { q: "What is a gas fee?", a: "Payment to validators for processing your transaction on the network." },
      { q: "What's the difference between a coin and a token?", a: "Coins have their own blockchain (BTC, ETH). Tokens are built on another blockchain (USDT on Ethereum)." },
      { q: "What is market cap?", a: "Price × Circulating Supply. A better measure of a coin's size than price alone." },
      { q: "What's the main risk of a CEX?", a: "The exchange is custodial — they hold your funds. If they collapse (like FTX) or freeze your account, you can lose access." },
    ],
    quiz: [
      { q: "What makes blockchain data tamper-resistant?", options: ["Encryption at rest", "Government oversight", "Chained cryptographic hashes across thousands of nodes", "Two-factor authentication"], ans: 2 },
      { q: "Which has the lowest transaction fees on average (2026)?", options: ["Ethereum", "Bitcoin", "BNB Smart Chain", "They're all the same"], ans: 2 },
      { q: "USDT on Ethereum is a...", options: ["Coin", "Token", "NFT", "Layer 2"], ans: 1 },
      { q: "Market cap is calculated as:", options: ["Total supply × price", "Circulating supply × price", "Volume × price", "Max supply × price"], ans: 1 },
      { q: "On a DEX, who holds your funds?", options: ["The exchange company", "A bank", "You do, via your own wallet", "A government regulator"], ans: 2 },
    ],
  },
  {
    id: 2,
    title: "Binance Basics",
    subtitle: "Set up and start trading",
    icon: "🟡",
    color: "#f0b429",
    xp: 150,
    lessons: [
      {
        title: "Account Setup & Security",
        content: `Setting up Binance securely (2026 process):\n\n1. Go to binance.com → Register with email\n2. Complete KYC (ID verification) — required for withdrawals >2,000 USDT/day\n   • Level 1: email/phone only (limited)\n   • Level 2: ID + face scan (full access)\n3. Enable 2FA immediately:\n   • Preferred: Google Authenticator or Binance Authenticator app\n   • NEVER rely only on SMS — SIM swaps are common\n4. Set anti-phishing code:\n   • Security → Anti-Phishing Code → enter a phrase\n   • Every real Binance email will contain this phrase\n5. Add withdrawal whitelist:\n   • Whitelist trusted wallet addresses only\n   • New addresses have a 24-hour delay\n\nPakistan note: Binance accepts Pakistani users. Fund via P2P (bank transfer/EasyPaisa/JazzCash) since direct PKR deposit isn't supported.`,
      },
      {
        title: "Wallet Types on Binance",
        content: `Binance has separate wallets for different functions:\n\n• Spot Wallet → For buying and selling crypto on the spot market. This is your main trading wallet.\n\n• Funding Wallet → Used for P2P trading and Binance Pay. When you buy via P2P, crypto arrives here — transfer to Spot to trade.\n\n• Futures Wallet → Isolated from spot. Funds here are used as collateral for derivatives trading. Keep empty if you're not trading futures.\n\n• Earn Wallet → Staked or locked funds in Binance Earn. These earn yield but may have lock-up periods.\n\nMoving between wallets is free and instant (internal transfer). This separation protects you — a futures liquidation can't touch your spot holdings.`,
      },
      {
        title: "Order Types Explained",
        content: `Market Order → Executes instantly at current price. Use for: entering/exiting urgently. Downside: slippage in illiquid markets.\n\nLimit Order → Sets your exact price. Order only fills if market reaches it. Use for: buying dips, selling targets.\n   Example: BTC at $95,000. Set limit buy at $90,000 → only buys if price drops there.\n\nStop-Limit Order → Triggers a limit order when price hits stop price.\n   Example: You own BTC at $95k. Stop: $88,000 / Limit: $87,500. If price drops to $88k, a sell limit order activates at $87.5k — protecting you from big loss.\n\nOCO (One-Cancels-Other) → Places BOTH a take-profit limit AND stop-limit simultaneously. Whichever triggers first cancels the other.\n   Example: Bought BTC at $90k. OCO: Take profit at $100k, Stop at $85k. Set and forget.\n\nBest practice: Never use market orders for large amounts. Use limit orders to avoid overpaying.`,
      },
      {
        title: "Binance Fees & BNB Discount",
        content: `Standard spot trading fee: 0.10% per side (0.10% buy + 0.10% sell)\n\nWith BNB Fee Discount enabled:\n• Fee drops to 0.075% (25% discount)\n• Binance automatically uses BNB from your spot wallet to pay fees\n• Keep a small BNB balance always ($5–20 worth)\n\nFee reduction by VIP level (based on 30-day volume):\n• VIP 0: 0.10% (or 0.075% with BNB)\n• VIP 1: 0.09% ($1M volume/month)\n• VIP 2: 0.08% ($5M volume/month)\n• Higher VIPs: further reductions\n\nFor most users, enabling BNB discount is the simplest fee optimization. On $10,000 of trading, you save $25 — meaningful over time.\n\nFutures fees are even lower: ~0.02% maker / 0.05% taker at VIP 0.`,
      },
      {
        title: "P2P Trading (Pakistan-Specific)",
        content: `P2P (Peer-to-Peer) is how Pakistani users buy crypto with PKR since Binance doesn't support direct PKR bank deposits.\n\nHow it works:\n1. Go to Trade → P2P on Binance\n2. Choose Buy, select USDT (most liquid), filter by PKR\n3. Select a verified merchant (high completion rate, many trades)\n4. Confirm the order → merchant receives your payment details\n5. Transfer PKR to merchant's bank/EasyPaisa/JazzCash\n6. Upload payment proof → Click "Transferred"\n7. Merchant releases USDT to your Funding wallet\n\n⚠️ CRITICAL RULES:\n• NEVER release crypto until money is actually in your account — not just a screenshot\n• Check your bank app / EasyPaisa app directly\n• Scammers send fake payment screenshots\n• Binance P2P has zero fees — the spread is how merchants earn\n• Use merchants with 95%+ completion rate and 500+ trades`,
      },
    ],
    flashcards: [
      { q: "Which 2FA method is most secure on Binance?", a: "Authenticator app (Google or Binance Authenticator). SMS is vulnerable to SIM swap attacks." },
      { q: "What is an anti-phishing code?", a: "A custom phrase you set that appears in every legitimate Binance email, helping you identify real vs fake emails." },
      { q: "What's the difference between Spot and Funding wallets?", a: "Spot wallet is for trading. Funding wallet is for P2P and Binance Pay. Crypto bought via P2P arrives in Funding wallet." },
      { q: "What is an OCO order?", a: "One-Cancels-Other: simultaneous take-profit and stop-loss. When one triggers, the other is automatically cancelled." },
      { q: "What is the BNB fee discount?", a: "Enabling 'Pay fees with BNB' reduces your trading fee from 0.10% to 0.075% — a 25% discount." },
      { q: "What's the #1 P2P scam to avoid?", a: "Fake payment screenshots. Always verify funds in your bank app before releasing crypto — never trust screenshots." },
    ],
    quiz: [
      { q: "What should you do immediately after creating your Binance account?", options: ["Start trading", "Enable 2FA and set anti-phishing code", "Deposit all your savings", "Skip KYC to trade anonymously"], ans: 1 },
      { q: "A stop-limit order with Stop: $88,000 and Limit: $87,500 means:", options: ["Buy at $87,500 immediately", "When price reaches $88k, place a sell limit at $87,500", "Sell everything above $88k", "Buy when price drops to $88k"], ans: 1 },
      { q: "You bought BTC via P2P and sent PKR. The merchant sends a screenshot saying it's confirmed. You should:", options: ["Release the crypto immediately", "Wait 10 minutes then release", "Check your actual bank account before releasing", "Cancel the trade"], ans: 2 },
      { q: "Which wallet holds funds used for Binance Earn products?", options: ["Spot wallet", "Funding wallet", "Futures wallet", "Earn wallet"], ans: 3 },
      { q: "Standard Binance spot fee with BNB discount is:", options: ["0.10%", "0.075%", "0.05%", "Free"], ans: 1 },
    ],
  },
  {
    id: 3,
    title: "Reading the Market",
    subtitle: "Charts, indicators & cycles",
    icon: "📊",
    color: "#22d3ee",
    xp: 200,
    lessons: [
      {
        title: "Candlestick Charts",
        content: `Every candlestick represents a time period (1m, 5m, 1h, 1d, etc.) and shows 4 prices:\n\n• Open → Price at start of period\n• Close → Price at end of period\n• High → Highest price reached\n• Low → Lowest price reached\n\nThe body (thick part) = distance between open and close\nThe wick (thin line) = high and low beyond the body\n\nGreen candle = close > open (price went up)\nRed candle = close < open (price went down)\n\nKey Patterns:\n• Doji → Open ≈ Close, long wicks. Indecision — watch for confirmation.\n• Hammer → Small body, long lower wick. Potential bullish reversal.\n• Shooting Star → Small body, long upper wick. Potential bearish reversal.\n• Engulfing → Second candle completely engulfs first. Strong reversal signal.\n• Marubozu → No wicks, full body. Strong momentum (green = strong bulls, red = strong bears).\n\nTip: Patterns are more reliable on higher timeframes (4h, 1D) than lower (5m, 15m).`,
      },
      {
        title: "RSI & MACD",
        content: `RSI (Relative Strength Index) — 0 to 100\n• >70 → Overbought (not necessarily sell signal, can stay overbought)\n• <30 → Oversold (can be buy signal in uptrend)\n• 50 = neutral zone\n• RSI divergence: Price makes new high but RSI makes lower high → bearish divergence (weakening momentum)\n\nMACD (Moving Average Convergence Divergence):\n• Made of two lines: MACD line and Signal line\n• Histogram = difference between them\n• Bullish: MACD crosses above Signal (buy signal)\n• Bearish: MACD crosses below Signal (sell signal)\n• MACD above zero = upward momentum, below = downward\n• More reliable on higher timeframes\n\nPro tip: Never use a single indicator. RSI overbought + MACD bearish crossover + shooting star candle = high-probability short signal. Confluence is key.`,
      },
      {
        title: "Moving Averages",
        content: `Simple Moving Average (SMA) — average of last N candles\n• 50 SMA → medium-term trend\n• 200 SMA → long-term trend\n\nExponential Moving Average (EMA) — more weight to recent prices\n• 9 EMA / 21 EMA → short-term momentum\n• 50 EMA → support in uptrends\n\nGolden Cross → 50 SMA crosses ABOVE 200 SMA\n• Historically very bullish (happened before major BTC bull runs)\n• Long-term buy signal\n\nDeath Cross → 50 SMA crosses BELOW 200 SMA\n• Historically bearish, often confirms bear market entry\n\nPrice relative to MAs:\n• Price > 200 MA → bullish structure (buy dips)\n• Price < 200 MA → bearish structure (be cautious)\n• MA as dynamic support/resistance: Price often bounces off 50 EMA in strong trends`,
      },
      {
        title: "Support, Resistance & Volume",
        content: `Support → Price level where buying historically outweighs selling. Price tends to bounce up.\nResistance → Price level where selling historically outweighs buying. Price tends to reject down.\n\nHow to draw them:\n• Look for previous swing highs (resistance) and swing lows (support)\n• Horizontal lines at price levels with multiple touches\n• Round numbers are often strong S/R (BTC $100k, $80k, $60k)\n\nThe Flip Principle:\n• Broken resistance becomes support\n• Broken support becomes resistance\n• Higher probability trades near these flipped levels\n\nVolume confirms everything:\n• Breakout with high volume → valid, likely to continue\n• Breakout with low volume → suspect, likely fake-out\n• Increasing volume in direction of trend → trend is healthy\n• Decreasing volume in trend → trend may be exhausting\n\nTools: TradingView (free) is the industry standard for charting.`,
      },
      {
        title: "Bull/Bear Cycles & Sentiment",
        content: `The Bitcoin 4-Year Cycle (historically):\n\n1. Halving → Bitcoin supply issuance cuts in half (every ~4 years)\n2. 3–12 months later → Bull market begins (reduced supply + increasing demand)\n3. Altcoin season → BTC dominance drops, altcoins outperform 5–100x\n4. Peak euphoria → Everyone is buying, Coinbase #1 on App Store, headlines everywhere\n5. 60–90% crash → "Crypto is dead" again\n6. 12–24 month bear market → Accumulation phase (best time to buy)\n\nSentiment tools:\n• Fear & Greed Index (alternative.me) → Extreme Fear = buy zone historically\n• Funding rates → Very positive = overleveraged longs, correction likely\n• Google Trends "buy bitcoin" spikes → often near tops\n• BTC Dominance → rising = altcoins bleeding; falling = risk-on alt season\n\nThe Crypto Market Cycle emotions: Disbelief → Hope → Optimism → Belief → Thrill → Euphoria → Complacency → Anxiety → Denial → Panic → Depression → Disbelief again.`,
      },
    ],
    flashcards: [
      { q: "What does a green candlestick mean?", a: "Close price is higher than open price — the price went up during that period." },
      { q: "RSI above 70 means what?", a: "Overbought conditions. Price has risen significantly and may be due for a pullback, but can remain overbought in strong trends." },
      { q: "What is the Golden Cross?", a: "The 50-day SMA crosses above the 200-day SMA — a historically bullish long-term signal." },
      { q: "What is the flip principle in S/R?", a: "Broken resistance becomes new support. Broken support becomes new resistance." },
      { q: "When does altcoin season typically happen?", a: "After BTC makes a significant bull run, Bitcoin dominance drops and capital flows into altcoins — typically 6-18 months into a bull cycle." },
      { q: "What does a hammer candlestick signal?", a: "Potential bullish reversal — small body with long lower wick shows buyers rejected sellers strongly." },
    ],
    quiz: [
      { q: "A candlestick with open $100, close $140, high $150, low $90 — what color is it?", options: ["Red", "Green", "Yellow", "Cannot determine"], ans: 1 },
      { q: "RSI divergence (price new high, RSI lower high) signals:", options: ["Strong momentum", "Weakening momentum / potential reversal", "Oversold condition", "Guaranteed buy"], ans: 1 },
      { q: "A breakout above resistance on LOW volume suggests:", options: ["Strong valid breakout", "Weak breakout, possibly a fake-out", "Guaranteed continuation", "Bear market"], ans: 1 },
      { q: "What happens approximately 3-12 months after a Bitcoin halving?", options: ["Crash to zero", "Bull market tends to begin", "Ethereum flippening", "Nothing historically significant"], ans: 1 },
      { q: "Which indicator shows average price over N periods with more weight to recent data?", options: ["SMA", "RSI", "EMA", "MACD"], ans: 2 },
    ],
  },
  {
    id: 4,
    title: "Strategies",
    subtitle: "HODLing, DCA, swing & scalping",
    icon: "🎯",
    color: "#a78bfa",
    xp: 200,
    lessons: [
      {
        title: "HODLing & Long-Term Investing",
        content: `HODL = Hold On for Dear Life. Buy and hold regardless of short-term volatility.\n\nBest for: Bitcoin and Ethereum — the two assets with strongest long-term fundamentals and track records.\n\nStrategy:\n• Buy during bear markets or corrections (>30% pullbacks)\n• Never sell because of FUD or short-term red candles\n• Set a time horizon: 3–5 years minimum\n• Store on hardware wallet (Ledger, Trezor) — not on exchange\n\nHistorical context:\n• Someone who bought BTC at any 4-year high has always been profitable within 4 years\n• 2017 ATH $20k → profitable by late 2020\n• 2021 ATH $69k → profitable by 2024/2025\n\nTax note (Pakistan): Currently no crypto tax law as of 2026, but status may change. Keep records.\n\nRisk: Requires conviction and patience. Most people sell during 60-80% crashes.`,
      },
      {
        title: "Dollar Cost Averaging (DCA)",
        content: `DCA = Investing a fixed amount on a fixed schedule, regardless of price.\n\nExample: $100 every week into BTC, regardless of price.\n• Week 1: BTC $90k → buy 0.00111 BTC\n• Week 2: BTC $75k → buy 0.00133 BTC\n• Week 3: BTC $95k → buy 0.00105 BTC\n\nResult: Average cost lower than highest price, more BTC bought when cheap.\n\nWhy it works:\n• Removes emotion from buying decisions\n• Avoids trying to time the market (almost impossible)\n• Turns volatility from enemy to friend\n• Perfect for beginners\n\nOn Binance: Use "Recurring Buy" feature (Convert → Recurring Buy)\n• Set frequency: Daily, Weekly, Bi-weekly, Monthly\n• Automatic purchase with your spot wallet funds\n\nDCA into what: BTC and ETH are the DCA-friendly assets. Altcoins require more active management.\n\nPower of DCA: Consistency over 2–3 years through a full cycle beats most active traders.`,
      },
      {
        title: "Swing Trading",
        content: `Swing trading = Catching "swings" in price over days to weeks.\n\nTypical hold time: 2 days – 6 weeks\n\nThe Setup:\n1. Identify trend (use 4h and daily charts)\n2. Wait for pullback to key support (in uptrend) or resistance (in downtrend)\n3. Look for reversal confirmation (RSI oversold + bullish candle pattern + volume)\n4. Enter with clear stop-loss below support\n5. Target next resistance for take-profit\n\nRisk management is EVERYTHING:\n• Minimum 2:1 reward-to-risk ratio (if risking $100, target $200 profit)\n• Ideal: 3:1 or higher\n• Position size: never risk more than 2% of total portfolio on one trade\n\nExample: Portfolio $5,000 → max risk per trade = $100\nStop 5% below entry → position size = $100 ÷ 0.05 = $2,000\n\nAlways calculate before entering. The market will test your stop.`,
      },
      {
        title: "Portfolio Allocation",
        content: `Building a balanced crypto portfolio (2026 framework):\n\nCore Holdings (60–70%):\n• Bitcoin (BTC): 40–50% — digital gold, store of value\n• Ethereum (ETH): 15–20% — programmable money, DeFi/NFT backbone\n\nGrowth Layer (20–30%):\n• 3–5 large-cap projects with real utility (BNB, SOL, etc.)\n• Only invest in projects you understand\n\nStablecoin Reserve (10–20%):\n• USDT or USDC — dry powder for opportunities\n• Keep more during uncertainty\n\nNEVER:\n• All-in on a single altcoin\n• Borrow money to invest in crypto\n• Chase pumping coins (buy the rumor, sell the news)\n• Invest more than you can afford to lose completely\n\nRebalancing: Quarterly. If BTC pumps to 70% of portfolio, trim and redistribute. This forces "sell high, buy low" systematically.\n\nFor Pakistanis: Start with USDT position, convert gradually to BTC/ETH during dips.`,
      },
    ],
    flashcards: [
      { q: "What is DCA?", a: "Dollar Cost Averaging — investing a fixed amount on a regular schedule regardless of price, removing emotion from timing decisions." },
      { q: "What is the minimum risk-reward ratio for swing trading?", a: "2:1 — for every $1 you risk, you target at least $2 in profit." },
      { q: "If your portfolio is $5,000 and you risk 2% per trade, what's your max loss per trade?", a: "$100. Risk management: position size = max loss ÷ stop-loss percentage." },
      { q: "How much of a crypto portfolio should be in BTC as core?", a: "40–50% as a strong starting point, with ETH making up another 15–20% for a 60-70% blue-chip core." },
      { q: "Where should long-term crypto holdings be stored?", a: "Hardware wallet (Ledger, Trezor) — not on an exchange. Not your keys, not your coins." },
      { q: "What does the Binance 'Recurring Buy' feature do?", a: "Automates DCA — makes fixed purchases at your chosen frequency (daily/weekly/monthly) from your spot wallet." },
    ],
    quiz: [
      { q: "Someone who bought BTC at the 2017 ATH ($20k) — when did they become profitable?", options: ["Never", "2019", "Late 2020", "They're still at a loss"], ans: 2 },
      { q: "DCA means:", options: ["Buy all at once when price is lowest", "Fixed amount invested on a fixed schedule", "Sell when price doubles", "Diversify into 100 altcoins"], ans: 1 },
      { q: "For a swing trade with 5% stop-loss and $100 max risk, position size should be:", options: ["$500", "$1,000", "$2,000", "$5,000"], ans: 2 },
      { q: "Quarterly rebalancing means:", options: ["Selling everything every 3 months", "Adjusting portfolio back to target allocations", "Moving all funds to stablecoins", "Changing your entire strategy"], ans: 1 },
      { q: "Which statement about DCA is FALSE?", options: ["It removes emotion from buying", "It guarantees profit", "It results in lower average cost over time", "It works automatically via Binance Recurring Buy"], ans: 1 },
    ],
  },
  {
    id: 5,
    title: "Earning Beyond Trading",
    subtitle: "Passive income & P2P",
    icon: "💰",
    color: "#22c55e",
    xp: 200,
    lessons: [
      {
        title: "Binance Earn — Flexible & Locked",
        content: `Binance Earn lets your idle crypto work for you.\n\nFlexible Savings:\n• Deposit USDT, BTC, ETH and earn daily interest\n• Withdraw anytime — no lock-up\n• USDT APY: ~5–8% in 2026 (market dependent)\n• BTC: ~0.5–2% (lower because BTC demand for lending is lower)\n\nLocked Savings:\n• Lock for 30, 60, 90, 120 days\n• Higher APY (usually 1–3% more than flexible)\n• Cannot withdraw early without penalty\n\nWhen to use:\n• Stablecoins you aren't deploying in trades → Flexible Savings\n• Crypto you're HODLing for 3+ months → Locked\n• Cash you don't need for months → Lock for higher yield\n\nRisk: Low on major assets. Risk is Binance counterparty risk (they lend your crypto to borrowers). During market stress, high redemption demand could theoretically cause delays.\n\nAlways maintain a liquid buffer. Don't lock 100% of your stablecoins.`,
      },
      {
        title: "Launchpool & Launchpad",
        content: `Launchpool = Stake existing crypto (BNB, USDT) → Earn NEW tokens before they list.\n\nHow it works:\n• Binance announces a new project launching on Launchpool\n• Farming period: usually 10–30 days\n• Stake BNB or USDT → receive proportional allocation of new token\n• Token lists on Binance after farming ends\n• Risk: Your principal (BNB) is safe — only BNB price risk\n\nHistorical performance: Early Launchpool projects often list at 2–10x farming price. Not guaranteed.\n\nLaunchpad (IEO) = Initial Exchange Offering:\n• Buy new tokens at fixed price before public listing\n• Use BNB to participate\n• Highly competitive — BNB holdings determine your allocation\n• Strong projects often 3–20x on listing day (not guaranteed)\n\nStrategy: Holding BNB gives you access to both Launchpool farming AND Launchpad IEOs — compounding BNB utility.\n\nAlways research the project: team, tokenomics, utility, vesting schedule.`,
      },
      {
        title: "Copy Trading",
        content: `Copy Trading lets you automatically mirror the trades of experienced traders.\n\nOn Binance Copy Trading:\n1. Go to Trade → Copy Trading\n2. Browse "Lead Traders" by performance metrics\n3. Choose one, set your budget, and all their trades auto-copy proportionally\n\nHow to evaluate a lead trader:\n• 90-day ROI (not just 7-day — anyone can get lucky short-term)\n• Max Drawdown < 30% (how much did their portfolio drop at worst point)\n• Win Rate AND Profit Factor (win rate alone is misleading)\n• Number of followers (social proof)\n• Trading frequency (scalpers vs swing traders)\n• Consistency of returns (smooth curve vs spiky)\n\nStarting budget: $100–$200 to test before committing more.\n\nRisk: You can lose money if the lead trader performs poorly. Past performance ≠ future results.\n\nAlternative: After 6 months of learning, become a lead trader yourself and earn commission from your followers.`,
      },
      {
        title: "DeFi & Yield Farming Basics",
        content: `DeFi = Decentralized Finance. Financial services on blockchain without banks or companies.\n\nKey concepts:\n\nLiquidity Pools: Deposit two tokens into a pool (e.g., BTC+USDT). Earn a % of trading fees when others swap those tokens. Risk: Impermanent Loss if prices diverge.\n\nYield Farming: Move liquidity between protocols chasing highest APY. High effort, high risk.\n\nPancakeSwap (on BNB Chain):\n• Largest DEX on BNB Chain\n• Provide CAKE+BNB liquidity → earn CAKE rewards\n• APYs vary wildly (10% to 200%+) — higher = higher risk\n\nLending Protocols (Venus on BNB Chain, Aave on Ethereum):\n• Deposit crypto as collateral → borrow against it\n• Or: lend your crypto → earn interest from borrowers\n\nKey risks in DeFi:\n• Smart contract bugs (protocols have been hacked)\n• Rug pulls (developers abandon project with funds)\n• Impermanent Loss\n• Gas fees can eat small returns\n\nFor beginners: Start with Binance Earn (centralized, safer). DeFi only after 6+ months of experience.`,
      },
    ],
    flashcards: [
      { q: "What is Binance Flexible Savings?", a: "Deposit crypto to earn daily interest with the ability to withdraw anytime. Lower yield than locked savings." },
      { q: "What is the main benefit of Launchpool?", a: "Earn new tokens before listing while keeping your principal (BNB) safe — only price risk on BNB itself." },
      { q: "When evaluating a copy trader, what's more important than win rate alone?", a: "Max drawdown (<30%), 90-day ROI consistency, and profit factor. Win rate without profit factor can be misleading." },
      { q: "What is impermanent loss in DeFi?", a: "Loss incurred when you provide liquidity to a pool and the price ratio of the two tokens changes. The bigger the divergence, the bigger the loss vs just holding." },
      { q: "What APY can USDT earn in Binance Flexible Savings (2026)?", a: "Approximately 5–8% APY, varying with market conditions." },
      { q: "What is a Launchpad (IEO)?", a: "An Initial Exchange Offering on Binance where you can buy new tokens at a fixed price before they list publicly, using BNB." },
    ],
    quiz: [
      { q: "Launchpool principal risk is:", options: ["You can lose your BNB", "Only BNB price fluctuation — your BNB amount is returned", "Smart contract hack", "Zero risk"], ans: 1 },
      { q: "Best starting budget to test copy trading:", options: ["$10", "$100–$200", "$5,000", "Your entire savings"], ans: 1 },
      { q: "When evaluating a copy trader, which time period of ROI is most meaningful?", options: ["24-hour", "7-day", "90-day", "All-time (could be one lucky trade)"], ans: 2 },
      { q: "Impermanent loss occurs when:", options: ["You withdraw too early", "Price ratio of your LP tokens diverges from deposit ratio", "Smart contract charges fees", "Gas is too high"], ans: 1 },
      { q: "DeFi is recommended for:", options: ["Complete beginners", "After 6+ months of experience with crypto basics", "Anyone who wants high yield", "People who don't trust Binance"], ans: 1 },
    ],
  },
  {
    id: 6,
    title: "Risk & Psychology",
    subtitle: "Why 90% lose — and how to not",
    icon: "🧠",
    color: "#f43f5e",
    xp: 250,
    lessons: [
      {
        title: "Why 90% of Traders Lose",
        content: `The uncomfortable truth: 90% of retail traders lose money. Here's exactly why:\n\n1. No System → Entering trades on gut feeling, social media tips, or FOMO\n2. Overleveraging → Using 20x–100x leverage before understanding basics\n3. No Stop-Losses → "I'll just wait for it to recover" → position goes to zero\n4. Emotional Trading → Holding losers (ego) and selling winners (greed relief)\n5. Overtrading → Forcing trades out of boredom, not from good setups\n6. Ignoring Risk per Trade → Going all-in on single positions\n7. Chasing Shiny Objects → Constantly switching strategies, coins, timeframes\n8. Not accounting for fees → 0.1% per trade × 50 trades/month = significant drag\n\nThe 10% who win:\n• Have a written trading plan with entry/exit rules\n• Risk ≤1-2% per trade consistently\n• Keep a trading journal\n• Don't trade when emotional\n• Treat trading like a business, not gambling\n\nMost importantly: They accept small losses as the cost of doing business.`,
      },
      {
        title: "FOMO, FUD & Liquidation",
        content: `FOMO (Fear Of Missing Out):\n• BTC pumps 40% in a week → you buy at the top because "it might keep going"\n• Classic result: It corrects 25%, you panic sell at a loss\n• How to fight it: There is ALWAYS another opportunity. Missing one trade is fine.\n• Create a buy plan in ADVANCE during calm markets. Stick to it.\n\nFUD (Fear, Uncertainty, Doubt):\n• Negative news → price drops 20% → everyone says "crypto is dead"\n• Most FUD is temporary noise. Bitcoin has "died" 480+ times by media count.\n• How to fight it: Zoom out to weekly chart. Don't check portfolio every hour.\n\nLiquidation:\n• Only applies when using leverage/futures\n• At 20x leverage, a 5% move against you = 100% loss of margin\n• At 10x leverage = 10% move wipes you\n• Formula: Liquidation % = 100% ÷ Leverage\n• Never use leverage above 5x until you have 2+ years experience\n• Liquidation cascade: Your liquidation adds to selling pressure, liquidating others\n\nGolden rule: Protect capital first. Profits are secondary.`,
      },
      {
        title: "Position Sizing & Stop-Losses",
        content: `Position Sizing — the most underrated skill in trading:\n\nThe 1-2% Rule:\n• Never risk more than 1-2% of total portfolio on a single trade\n• Portfolio $1,000 → max risk per trade = $10-20\n• Portfolio $10,000 → max risk = $100-200\n\nCalculating position size:\nPosition = (Portfolio × Risk%) ÷ Stop-Loss%\nExample: $10,000 × 2% ÷ 8% stop = $2,500 position\n\nStop-Loss Placement:\n• Below key support or swing low (not random %)\n• Not at round numbers (everyone puts stops there — gets hunted)\n• Give price room to breathe — not too tight\n• Never move stop-loss FURTHER from entry to avoid loss\n\nTake Profit:\n• Scale out: close 50% at first target, let rest run with stop at breakeven\n• Or: full exit at target\n• Write TP level before entering — stick to it\n\nJournal every trade:\n• Entry price, exit price, reason for entry, what you learned\n• Monthly review to find patterns in mistakes`,
      },
      {
        title: "Building Mental Resilience",
        content: `Trading psychology is 80% of success. Technical skills are easy — emotional control is hard.\n\nCore principles:\n\nDetach from individual trades:\n• Think in batches of 20–30 trades\n• Even a good system loses 40% of trades — that's fine if winners are larger\n\nThe trading mindset:\n• A loss is not failure — it's part of the process\n• Only risk money you've already mentally "written off"\n• Never trade with rent money or emergency funds\n\nAvoiding revenge trading:\n• After a loss, take a break (minimum 1 hour, ideally 24h)\n• The urge to "make it back" immediately leads to more losses\n• Emotional state → worse decisions → bigger losses\n\nKnow when to stop:\n• Lost 3 trades in a row → stop for the day\n• Lost your preset daily maximum → close Binance, go outside\n• Checking portfolio every 5 minutes → you're emotionally attached\n\nSuggested reading: "Trading in the Zone" by Mark Douglas — the most recommended trading psychology book.`,
      },
    ],
    flashcards: [
      { q: "At 20x leverage, what % move liquidates you?", a: "5% move against your position = 100% loss of margin. Formula: 100% ÷ leverage = liquidation %." },
      { q: "What is the 1-2% rule?", a: "Never risk more than 1-2% of your total portfolio on a single trade, no matter how confident you feel." },
      { q: "What is FOMO trading?", a: "Buying after a large pump out of fear of missing further gains — almost always results in buying the local top." },
      { q: "Why shouldn't stop-losses be placed at round numbers?", a: "Everyone places stops there, causing 'stop hunts' where price briefly spikes to hit clustered stops before reversing." },
      { q: "What's the first thing to do after losing 3 trades in a row?", a: "Stop trading for the day. Emotional state is compromised and revenge trading will make it worse." },
      { q: "What makes the 10% of profitable traders different?", a: "Written trading plan, strict 1-2% risk per trade, trading journal, no emotional trading, treating it as a business." },
    ],
    quiz: [
      { q: "At 10x leverage, a __% move against you causes liquidation:", options: ["2%", "5%", "10%", "20%"], ans: 2 },
      { q: "You enter a trade and it goes against you. Your stop-loss should:", options: ["Be moved further down to avoid the loss", "Stay where you placed it before entering", "Be cancelled — just wait for recovery", "Be placed at a round number"], ans: 1 },
      { q: "After 3 losing trades in a row, you should:", options: ["Double your next position to recover", "Stop trading for the day", "Switch to a new strategy immediately", "Add more margin to open positions"], ans: 1 },
      { q: "Position size formula is:", options: ["Portfolio ÷ stop-loss %", "(Portfolio × risk %) ÷ stop-loss %", "Price × leverage", "Entry price ÷ target price"], ans: 1 },
      { q: "The main reason 90% of traders lose is:", options: ["Bad luck", "Crypto being rigged", "No system, overleveraging, emotional trading, no stop-losses", "Paying fees"], ans: 2 },
    ],
  },
  {
    id: 7,
    title: "Pro Concepts",
    subtitle: "Futures, on-chain, tokenomics & narratives",
    icon: "🚀",
    color: "#f97316",
    xp: 300,
    lessons: [
      {
        title: "Futures & Leverage Explained",
        content: `Futures allow you to trade with leverage — borrowed capital multiplying both gains AND losses.\n\nTypes on Binance:\n• USDT-Margined Perpetuals → Most common, settled in USDT\n• Coin-Margined → Settled in BTC/ETH (more complex)\n• Quarterly Futures → Expire on specific dates (rarely used)\n\nPerpetual Futures — No Expiry:\n• Most liquid crypto derivatives\n• Funding Rate mechanism keeps price close to spot:\n  - Positive rate → Longs pay shorts (longs bullish, shorts rewarded)\n  - Negative rate → Shorts pay longs (shorts bearish, longs rewarded)\n  - Very high positive funding = overcrowded longs = potential correction\n\nLong vs Short:\n• Long → Profit if price goes UP\n• Short → Profit if price goes DOWN\n\nLeverage example:\n• 10x leverage, $1,000 capital → $10,000 position\n• BTC moves +10% → Profit $1,000 (100% gain)\n• BTC moves -10% → Liquidated ($1,000 gone)\n\nIsolated vs Cross Margin:\n• Isolated → Only that position's margin at risk\n• Cross → All account funds at risk (avoids liquidation longer but ruins account if wrong)\n\nFutures recommendation: Only after 12+ months of spot trading experience.`,
      },
      {
        title: "On-Chain Analysis",
        content: `On-chain data = reading the blockchain itself for market signals. Unlike technical analysis (charts), on-chain is based on actual movement of coins.\n\nKey metrics:\n\nExchange Flows:\n• BTC flowing INTO exchanges → owners preparing to sell → bearish\n• BTC flowing OUT OF exchanges → accumulation/self-custody → bullish\n• Track at: CryptoQuant, Glassnode\n\nMVRV Ratio (Market Value to Realized Value):\n• MVRV > 3.5 → Historically market top zone\n• MVRV < 1 → Historical bottom zone\n• Realized Value = average price everyone paid for their BTC\n\nLong-Term Holder (LTH) vs Short-Term Holder (STH):\n• LTHs holding → smart money patient\n• LTHs distributing (sending to exchanges) → potential top\n• STHs in profit → cycle early/mid; in loss → bottom territory\n\nHash Rate:\n• Rising hash rate → miners confident, adding hardware → bullish for security\n• Hash rate crash → miner capitulation → often marks bottoms\n\nTools: Glassnode (premium), CryptoQuant (partially free), IntoTheBlock`,
      },
      {
        title: "Tokenomics Analysis",
        content: `Tokenomics = A project's token economics. Understanding this separates good investments from traps.\n\nGreen Flags:\n• Small team allocation (<15%) with LONG vesting (2–4 years)\n• Real utility — token needed to use the product\n• Deflationary mechanics (burns, buybacks)\n• Fair launch or large community allocation\n• Transparent team with track record\n• Low fully diluted valuation (FDV) relative to circulating supply\n\nRed Flags (AVOID):\n• Team gets 30–50% with fast vesting (they'll dump on you)\n• Tiny circulating supply (most tokens locked, will be unlocked and dumped)\n• Zero utility — "governance token" with nothing to govern\n• Anonymous team with no history\n• Heavily VC-backed with early investors at 50–90% discount to retail\n\nBNB example (why it works):\n• Real utility: Pay Binance fees, Launchpool, Launchpad\n• Quarterly token burn (deflationary)\n• Binance company buys and burns 20% of profits quarterly\n• Result: Supply decreasing while demand from Binance ecosystem grows\n\nAlways find: Max supply, current circulating supply, unlock schedule, who holds large amounts`,
      },
      {
        title: "Narrative Cycles & Finding Alpha",
        content: `Crypto moves in narrative cycles — capital flows into themes, not just individual coins.\n\nRecent narrative history:\n• 2020–2021: DeFi Summer → NFT boom → GameFi/Metaverse\n• 2022–2023: Bear market → RWA (Real World Assets) narrative\n• 2024–2025: Bitcoin ETF → AI Agents → Restaking/EigenLayer → Memecoins\n• 2025–2026: Continued AI×Crypto convergence, tokenized RWAs, Bitcoin L2s\n\nHow to find narratives EARLY:\n• Crypto Twitter (X) — follow VCs, researchers, protocol founders\n• VC activity: Paradigm, a16z crypto, Multicoin Capital move 12–24 months before retail\n• GitHub activity: projects building before they market\n• Token unlocks: Check vesting schedules at token.unlocks.app\n• Emerging ecosystems: New L1/L2 launches attract liquidity (ecosystem plays)\n\nNarrative Trading Framework:\n1. Identify emerging narrative (early)\n2. Find best projects in that narrative (most undervalued)\n3. Size in before mainstream attention\n4. Monitor for narrative exhaustion (prices high, media everywhere)\n5. Exit before retail fully arrives — sell the news\n\nRemember: By the time your non-crypto friends are asking about it, it may be time to sell.`,
      },
    ],
    flashcards: [
      { q: "What is a funding rate in perpetual futures?", a: "Periodic payment between longs and shorts to keep futures price near spot. Positive = longs pay shorts; negative = shorts pay longs." },
      { q: "BTC flowing OUT of exchanges is generally:", a: "Bullish — it indicates accumulation and self-custody rather than preparation to sell." },
      { q: "What does MVRV > 3.5 historically indicate?", a: "Market top zone — assets are significantly overvalued relative to realized cost basis." },
      { q: "What's a red flag in tokenomics?", a: "Large team allocation (30–50%) with fast vesting — they'll sell as soon as tokens unlock." },
      { q: "What is isolated margin in futures?", a: "Only the margin allocated to that specific position is at risk. Liquidation can't touch other funds." },
      { q: "VCs like Paradigm and a16z move how far ahead of retail?", a: "12–24 months ahead — by tracking their investments you can identify narratives before mainstream awareness." },
    ],
    quiz: [
      { q: "Very high positive funding rate in perpetual futures suggests:", options: ["Bullish signal, buy more", "Overcrowded longs, correction risk", "Bears are winning", "Token is about to launch"], ans: 1 },
      { q: "BTC flowing INTO exchanges suggests:", options: ["Accumulation is happening", "Holders preparing to sell — bearish signal", "New users buying", "Exchange is being upgraded"], ans: 1 },
      { q: "A project with tiny circulating supply but huge total supply is risky because:", options: ["Low price", "Locked tokens will unlock and be sold, creating selling pressure", "Small team", "Too much utility"], ans: 1 },
      { q: "Isolated margin in futures means:", options: ["Your entire account can be lost", "Only that position's margin can be liquidated", "You can't be liquidated", "Your leverage is fixed"], ans: 1 },
      { q: "Narrative trading means:", options: ["Following news", "Finding and positioning in emerging crypto themes before mainstream", "Only trading BTC", "Copying influencers"], ans: 1 },
    ],
  },
];

export const PSYCH_QUESTIONS: PsychQuestion[] = [
  { q: "BTC drops 30% overnight. What do you do?", options: ["Panic sell everything", "Feel anxious but hold", "Stay calm and review fundamentals", "Buy more if it aligns with my plan"], scores: [0, 1, 2, 3] },
  { q: "A friend tells you about a coin that's 'guaranteed to 10x this week'. You:", options: ["Buy a significant amount immediately", "Research and consider a small position", "Ignore it entirely", "Explain why guaranteed gains don't exist"], scores: [0, 1, 3, 3] },
  { q: "You've had 3 losing trades in a row. Next action:", options: ["Triple my next position to recover losses", "Take a break and review what went wrong", "Open many small trades to feel productive", "Stop trading for the day per my rules"], scores: [0, 2, 1, 3] },
  { q: "BTC pumps 50% while you were waiting for a better entry. You:", options: ["Buy FOMO at the top", "Wait for a pullback to your original target", "Feel frustrated and miss your next setup", "Accept it and wait for the next opportunity calmly"], scores: [0, 2, 1, 3] },
  { q: "How do you plan your trades?", options: ["I decide in the moment", "I have a rough idea before entering", "I set entry, stop-loss and target before every trade", "I have a full written trading plan I follow strictly"], scores: [0, 1, 2, 3] },
  { q: "Your trading loss limit for the day is $50. You've lost $45. You:", options: ["Keep going — I almost hit limit", "Take one more trade to try to recover", "Stop immediately per my rules", "Analyze remaining setups but wait for tomorrow"], scores: [1, 0, 3, 2] },
  { q: "How long can you wait for a trade to play out?", options: ["I check every 5 minutes and get stressed", "Days — if the setup is valid", "Weeks without being anxious", "Whatever my trading plan requires"], scores: [0, 1, 2, 3] },
  { q: "Your overall risk approach to crypto is:", options: ["I invest money I need in 6 months", "I invest savings but keep some emergency fund", "I only invest what I'd be fine losing completely", "I invest only risk capital and size conservatively"], scores: [0, 1, 2, 3] },
];

export const FAQS: FAQ[] = [
  { q: "Is crypto legal in Pakistan?", a: "As of 2026, Pakistan has not banned individual crypto ownership or trading. The State Bank of Pakistan previously discouraged banks from facilitating crypto transactions, but regulatory clarity is evolving. Using P2P on Binance to buy USDT is how most Pakistani traders operate legally. Always stay updated as regulations may change." },
  { q: "Is Bitcoin safe long-term?", a: "Bitcoin has survived 15+ years, multiple 80%+ crashes, exchange collapses, regulatory crackdowns, and has always recovered to new highs. Its fixed supply of 21M coins and growing institutional adoption (ETFs approved in US, Europe) support long-term thesis. However, past performance doesn't guarantee future results. Risk accordingly." },
  { q: "What's the difference between trading spot and futures?", a: "Spot trading is buying actual crypto with real money — you own the asset. Futures use leverage, meaning you're speculating on price direction with borrowed capital. Futures can multiply gains AND losses. A 10x leveraged position is liquidated with a 10% adverse move. Beginners should master spot first." },
  { q: "How much should I start with?", a: "Start with an amount you're completely comfortable losing: $100–$500 is a good learning budget. Focus on learning the mechanics before scaling up. More money doesn't make you a better trader — good habits do." },
  { q: "What happened to FTX, and am I safe on Binance?", a: "FTX collapsed in November 2022 because they misappropriated customer funds for their sister trading firm Alameda Research. Binance responded by publishing Proof of Reserves — independent audits showing they hold 1:1 or more for all customer assets. As of 2026, Binance is the world's largest exchange by volume. Risk still exists: never keep more on any exchange than you're trading with." },
  { q: "How do I avoid rug pulls?", a: "Red flags: anonymous team, no audited smart contract, tiny liquidity, massive team token allocation, promises of guaranteed returns, no real product. Safe approach: stick to top-100 coins on CoinGecko, research on DYOR (Do Your Own Research), never invest in a coin solely because of a Telegram/WhatsApp pump group tip." },
  { q: "Do I need a hardware wallet?", a: "If your crypto holdings exceed $500–$1,000, yes. Hardware wallets (Ledger Nano X, Trezor Model T) store your private keys offline — immune to online hacks. For amounts you're actively trading, keeping them on Binance is fine. Long-term holdings should be in cold storage." },
  { q: "What is a Bitcoin halving?", a: "Every ~4 years (210,000 blocks), Bitcoin's block reward to miners cuts in half. This reduces new supply issuance. The 4th halving occurred April 2024, reducing reward from 6.25 to 3.125 BTC. Historically, bull markets begin 6–12 months after halvings as reduced supply meets consistent/growing demand." },
];

export function generateCandles(n = 30, startPrice = 85000): Candle[] {
  const candles: Candle[] = [];
  let price = startPrice;
  for (let i = 0; i < n; i++) {
    const open = price;
    const change = (Math.random() - 0.48) * price * 0.025;
    const close = open + change;
    const high = Math.max(open, close) * (1 + Math.random() * 0.012);
    const low = Math.min(open, close) * (1 - Math.random() * 0.012);
    candles.push({ open, close, high, low, t: i });
    price = close;
  }
  return candles;
}

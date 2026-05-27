export interface Article {
  id: string
  title: string
  excerpt: string
  category: string
  author: {
    name: string
    avatar: string
  }
  date: string
  readTime: string
  image: string
  featured?: boolean
  trending?: boolean
}

export const categories = [
  "All",
  "Bitcoin",
  "Ethereum",
  "DeFi",
  "NFTs",
  "Web3",
  "Regulation",
  "Market Analysis",
]

export const articles: Article[] = [
  {
    id: "1",
    title: "Bitcoin Surges Past $100K as Institutional Adoption Accelerates",
    excerpt:
      "Major financial institutions are now allocating significant portions of their portfolios to Bitcoin, driving the price to new all-time highs. This marks a pivotal moment in cryptocurrency history.",
    category: "Bitcoin",
    author: { name: "Alex Chen", avatar: "AC" },
    date: "May 27, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    featured: true,
    trending: true,
  },
  {
    id: "2",
    title: "Ethereum 3.0 Roadmap: What the Future Holds for Smart Contracts",
    excerpt:
      "The Ethereum Foundation has unveiled the roadmap for Ethereum 3.0, promising unprecedented scalability and reduced gas fees through innovative sharding solutions.",
    category: "Ethereum",
    author: { name: "Sarah Kim", avatar: "SK" },
    date: "May 26, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800&q=80",
    featured: true,
  },
  {
    id: "3",
    title: "DeFi TVL Hits Record $500B: Top Protocols Leading the Charge",
    excerpt:
      "Total Value Locked in DeFi protocols has reached an unprecedented milestone, with liquid staking derivatives and lending platforms driving growth.",
    category: "DeFi",
    author: { name: "Mike Torres", avatar: "MT" },
    date: "May 25, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=800&q=80",
    trending: true,
  },
  {
    id: "4",
    title: "NFT Market Renaissance: Digital Art Sales Surge 300% in Q2",
    excerpt:
      "The NFT market is experiencing a significant revival, with blue-chip collections seeing renewed interest and a wave of innovative use cases emerging.",
    category: "NFTs",
    author: { name: "Lisa Wang", avatar: "LW" },
    date: "May 24, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800&q=80",
  },
  {
    id: "5",
    title: "Web3 Social Media: How Decentralized Platforms Are Changing Content",
    excerpt:
      "A new wave of decentralized social media platforms is challenging traditional models, offering creators true ownership of their content and audience relationships.",
    category: "Web3",
    author: { name: "David Park", avatar: "DP" },
    date: "May 23, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
  },
  {
    id: "6",
    title: "SEC Greenlights New Crypto Framework: What It Means for Investors",
    excerpt:
      "The SEC has released comprehensive guidelines for cryptocurrency regulation, providing much-needed clarity for institutional investors and retail traders alike.",
    category: "Regulation",
    author: { name: "Rachel Green", avatar: "RG" },
    date: "May 22, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=800&q=80",
  },
  {
    id: "7",
    title: "Solana DeFi Ecosystem Explodes with New Yield Protocols",
    excerpt:
      "Solana's DeFi ecosystem is witnessing rapid growth as new yield optimization protocols launch, offering competitive returns with lower transaction costs.",
    category: "DeFi",
    author: { name: "James Liu", avatar: "JL" },
    date: "May 21, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&q=80",
  },
  {
    id: "8",
    title: "AI Meets Crypto: How Machine Learning Is Transforming Trading Strategies",
    excerpt:
      "Artificial intelligence is revolutionizing cryptocurrency trading, with advanced algorithms now capable of predicting market movements with unprecedented accuracy.",
    category: "Market Analysis",
    author: { name: "Nina Patel", avatar: "NP" },
    date: "May 20, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
]

export const marqueeItems = [
  "BTC $102,450",
  "ETH $8,920",
  "SOL $312",
  "DeFi TVL $500B",
  "Market Cap $4.2T",
  "Fear & Greed: 82 (Extreme Greed)",
  "24h Volume: $189B",
  "BTC Dominance: 54.2%",
]

export const stats = [
  { label: "Daily Readers", value: 125000 },
  { label: "Articles Published", value: 3200 },
  { label: "Expert Analysts", value: 45 },
  { label: "Countries Reached", value: 180 },
]

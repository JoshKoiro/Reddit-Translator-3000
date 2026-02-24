// Multi-word phrase dictionary
// These are checked BEFORE individual words, so "Mark Zuckerberg" won't
// accidentally just replace "mark" everywhere

export const brainRotPhrases = {
  // === TECH CEOS & PERSONALITIES ===
  "bill gates": [
    "Vaccine Daddy",
    "Billy 'Microchip' Gates",
    "Windows Overlord",
    "Epstein's Flight Buddy",
    "Mr. Monopoly",
  ],
  "william gates": ["Billy G", "William 'Windows' Gates", "The Gate Keeper"],

  "mark zuckerberg": [
    "The Zucc",
    "Lizard King",
    "Robot Boy",
    "Data Harvester",
    "Privacy Thief",
    "Meta Man",
  ],
  zuckerberg: ["The Zucc", "Lizard Boy", "Zucky", "The Data Collector"],

  "elon musk": [
    "Space Karen",
    "Meme Lord Elon",
    "Ketamine Cowboy",
    "Twitter Destroyer",
    "Mars Daddy",
    "Emerald Mine Boy",
  ],

  "jeff bezos": [
    "Lex Luthor",
    "Bald Overlord",
    "Prime Daddy",
    "Rocket Man Bezos",
    "Warehouse Dictator",
  ],
  "jeffrey bezos": ["Jeff 'Bald Eagle' Bezos", "The Bezos", "Amazon Overlord"],

  "donald trump": [
    "The Orange One",
    "Cheeto In Chief",
    "Covfefe Master",
    "Agent Orange",
    "Wig Enthusiast",
  ],
  "president trump": [
    "President Cheeto",
    "POTUS Orange",
    "Commander in Tweets",
  ],

  "joe biden": [
    "Sleepy Joe",
    "Brandon",
    "Ice Cream Man",
    "Aviators Guy",
    "Corn Pop's Nemesis",
  ],
  "president biden": ["President Brandon", "POTUS Sleepy", "Commander in Naps"],

  "linus torvalds": [
    "Linux Dad",
    "Git Master",
    "Kernel Daddy",
    "The Finnish Legend",
    "RTFM Guy",
  ],

  "jensen huang": [
    "Leather Jacket Man",
    "GPU Daddy",
    "Team Green Leader",
    "The Huang Show",
  ],

  "tim cook": [
    "Tim Apple",
    "Cook the Book",
    "iPhone Daddy",
    "Steve's Successor",
  ],

  "satya nadella": [
    "Satya 'Azure' Nadella",
    "Cloud King Satya",
    "Microsoft's Savior",
  ],

  "sundar pichai": [
    "Sundar 'Search' Pichai",
    "Alphabet Man",
    "Google Boss Sundar",
  ],

  "steve jobs": [
    "Turtleneck Guy",
    "Reality Distortion Field Man",
    "iPhone Dad",
    "The Visionary Steve",
  ],

  "steve wozniak": [
    "The Woz",
    "The Real Apple Founder",
    "Steve's Better Half",
    "Woz the Wizard",
  ],

  "sam altman": [
    "Sam 'AGI' Altman",
    "OpenAI Daddy",
    "GPT Papa",
    "Worldcoin Sam",
    "Y Combinator Alumni",
  ],

  "jeffrey epstein": [
    "Didn't Kill Himself Guy",
    "Island Owner",
    "Flight Log Legend",
    "That Guy We Don't Talk About",
  ],
  epstein: [
    "Island Boy",
    "The Guy Who Definitely Didn't Kill Himself",
    "Flight Logger",
  ],

  // === PRODUCTS & SERVICES (Multi-word) ===
  "microsoft windows": [
    "Winblows",
    "BSOD Generator",
    "Update Hell OS",
    "Microsoft's Mistake",
  ],
  "windows 11": ["Winblows 11", "TPM Checker", "Forced Upgrade"],
  "windows 10": ["Winblows 10", "Last Good Windows", "Spyware Edition"],

  "microsoft office": [
    "Office Suite Hell",
    "Subscription Trap",
    "Productivity Prison",
  ],
  "microsoft 365": [
    "Office Subscription Scam",
    "Monthly Payment Trap",
    "Cloud Office BS",
  ],

  "google search": [
    "Boogle Search",
    "Ad Platform",
    "SEO Hellscape",
    "Privacy Invasion Tool",
  ],
  "google chrome": ["RAM Destroyer", "Memory Hog Supreme", "Tab Cemetery"],
  "google drive": ["Cloud Storage", "File Surveillance", "Google's Hard Drive"],

  "chat gpt": [
    "ChatGPT",
    "Essay Writer 3000",
    "Homework Killer",
    "Teacher's Nightmare",
  ],
  chatgpt: [
    "Chat GPT",
    "OpenAI's Bot",
    "Token Muncher",
    "Hallucination Machine",
  ],

  "github copilot": [
    "Clippy 2.0",
    "Code Autocomplete",
    "AI Pair Programming",
    "The Coding Assistant",
    "License Violator",
  ],

  "apple watch": [
    "Wrist Computer",
    "Overpriced Fitness Tracker",
    "Notification Wrist Strap",
  ],
  "apple vision pro": [
    "Expensive VR Headset",
    "Face Computer",
    "$3500 Ski Goggles",
  ],

  "tesla model": [
    "Elon's Car",
    "Autopilot Crash Risk",
    "Rolling Software Update",
  ],
  "model s": ["The Fast Tesla", "Ludicrous Mode Car"],
  "model 3": ["Budget Tesla", "Most Sold EV"],
  "model x": ["Falcon Wing Door Car", "SUV Tesla"],
  "model y": ["Crossover Tesla", "Model 3 Stretched"],

  spacex: ["Elon's Rockets", "Mars Company", "NASA Replacement"],
  starlink: ["Satellite Internet", "Space Debris Network", "Elon's WiFi"],

  // === AI PRODUCTS (Multi-word) ===
  "artificial intelligence": [
    "AI",
    "Robot Brains",
    "Job Stealer Tech",
    "Silicon Overlords",
    "The Singularity Precursor",
  ],
  "machine learning": [
    "ML",
    "Pattern Recognition",
    "Statistical Magic",
    "Data Crunching",
  ],
  "deep learning": [
    "Neural Network Magic",
    "Layered Learning",
    "Advanced ML",
    "GPU Melting",
  ],
  "neural network": [
    "Brain Simulation",
    "Artificial Neurons",
    "Weighted Connections",
  ],
  "large language model": [
    "LLM",
    "Text Predictor",
    "Token Consumer",
    "Next Word Guesser",
  ],

  "stable diffusion": ["Open Source Art AI", "Local Image Gen", "Free DALL-E"],
  midjourney: ["Discord Art Bot", "Artist Killer", "Subscription Image Gen"],

  // === SOCIAL MEDIA (Multi-word) ===
  "social media": [
    "Digital Hellscape",
    "Engagement Trap",
    "Dopamine Farm",
    "Time Waster",
  ],
  "social network": [
    "People Connection Platform",
    "Data Mining Operation",
    "Attention Economy",
  ],

  instagram: [
    "Pic App",
    "Meta's Photo Platform",
    "Influencer Central",
    "Zuck's Photo Album",
  ],
  facebook: [
    "Boomer Central",
    "Zuck's Empire",
    "Privacy Nightmare",
    "Meta's OG Platform",
  ],

  youtube: [
    "Video Platform",
    "Rabbit Hole Central",
    "Google's Video Site",
    "Content Hellscape",
  ],
  tiktok: [
    "Brain Rot App",
    "Short Video Addiction",
    "Zoomer YouTube",
    "Chinese Spyware (allegedly)",
  ],

  twitter: ["The Hellsite", "X dot com", "Elon's Playground", "Tweet Central"],

  linkedin: [
    "Corporate Facebook",
    "Job Hunt Platform",
    "Professional Cringe",
    "Resume Flexing Site",
  ],

  // === TECH CONCEPTS (Multi-word) ===
  "cloud computing": [
    "Someone Else's Computer",
    "Internet Servers",
    "Rental Computing",
  ],
  "quantum computing": [
    "Spooky Computer",
    "Superposition Machine",
    "Future Tech Maybe",
  ],

  "virtual reality": [
    "VR",
    "Fake World",
    "Headset Experience",
    "Metaverse Attempt",
  ],
  "augmented reality": ["AR", "Real World Plus", "Pokemon Go Tech"],

  "block chain": ["Distributed Ledger", "Crypto Tech", "Decentralized BS"],
  "crypto currency": [
    "Digital Money",
    "Unregulated Gambling",
    "Blockchain Tokens",
  ],
  "bit coin": ["BTC", "Magic Internet Money", "Digital Gold"],

  "net neutrality": [
    "Equal Internet Access",
    "ISP Regulation Fight",
    "Open Internet",
  ],
  "data privacy": [
    "Information Protection",
    "What Companies Ignore",
    "Your Data Rights",
  ],

  "open source": ["Free Software", "Community Code", "Public Repository"],
  "proprietary software": ["Closed Source", "Licensed Code", "Paid Software"],

  // === OPERATING SYSTEMS (Multi-word) ===
  "mac os": ["macOS", "Apple's Desktop OS", "Unix for Rich People"],
  "chrome os": ["ChromeOS", "Browser OS", "Chromebook System"],

  // === PROGRAMMING (Multi-word) ===
  "stack overflow": [
    "Copy Paste Source",
    "Developer Q&A",
    "Programming Savior",
  ],
  "visual studio": ["VS", "Microsoft IDE", "Code Editor"],
  "vs code": ["VSCode", "Electron Editor", "Popular IDE"],

  // === CORPORATE SPEAK (Multi-word) ===
  "think outside the box": ["be creative", "innovate", "use your brain"],
  "circle back": ["follow up later", "discuss again", "revisit"],
  "touch base": ["check in", "contact", "reach out"],
  synergy: ["teamwork", "cooperation", "working together"],
  "low hanging fruit": ["easy wins", "quick tasks", "simple stuff"],
  "move the needle": ["make progress", "create impact", "achieve results"],
  "paradigm shift": ["big change", "fundamental shift", "revolution"],

  // === CORPORATE SPEAK → PROFANE ===
  "reach out": ["hit up", "contact", "message", "slide into DMs"],
  "follow up": ["check back", "circle back", "get back to"],
  "best practices": [
    "how to not fuck up",
    "doing it right",
    "standard procedure",
  ],
  "action items": ["shit to do", "tasks", "todo list"],
  "take offline": ["discuss privately", "talk later", "DM me"],
  bandwidth: ["time", "capacity", "mental space"],
  "deep dive": ["thorough analysis", "detailed look", "investigate thoroughly"],
  "double click": ["examine closely", "look deeper", "investigate"],
  "elevator pitch": ["quick summary", "30 second pitch", "brief explanation"],
  "move forward": ["proceed", "continue", "keep going"],
  "push back": ["delay", "postpone", "reschedule"],
  "take it to the next level": ["improve it", "upgrade", "make it better"],
  "think big picture": ["zoom out", "see overall", "strategic thinking"],
  "drill down": ["get into details", "examine closely", "go deeper"],
  "flesh out": ["develop further", "add details", "expand on"],
  "get buy-in": ["get approval", "convince people", "get agreement"],
  "hard stop": ["absolute deadline", "end time", "must finish"],
  "level set": ["align understanding", "get on same page", "clarify"],
  "parking lot": ["save for later", "table that", "discuss another time"],
  "quick win": ["easy victory", "low hanging fruit", "simple success"],
  "run it up the flagpole": ["get feedback", "test idea", "see response"],
  "ballpark figure": ["rough estimate", "approximate number", "guesstimate"],

  "at the end of the day": [
    "ultimately",
    "when it comes down to it",
    "basically",
  ],
  "going forward": ["from now on", "in the future", "moving ahead"],
  "in the loop": ["informed", "aware", "up to date"],
  "out of the loop": ["uninformed", "not aware", "behind"],
  "on my radar": ["aware of", "tracking", "watching"],
  "off my radar": ["not aware", "forgot about", "overlooked"],
  "on the same page": ["aligned", "agreeing", "understanding together"],
  "dropped the ball": ["fucked up", "failed", "made mistake"],
  "up in the air": ["uncertain", "undecided", "unclear"],

  // === AGREEMENT/DISAGREEMENT PHRASES ===
  "i agree": ["facts", "true", "real", "based"],
  "totally agree": ["100% agree", "absolutely", "couldn't agree more"],
  "i disagree": ["cap", "nah", "wrong", "false"],
  "hard disagree": ["strongly disagree", "absolutely not", "wrong af"],

  "you're right": ["facts", "true", "correct", "valid"],
  "you're wrong": ["cap", "incorrect", "false", "nah"],
  "that's right": ["exactly", "correct", "you got it"],
  "that's wrong": ["incorrect", "false", "not true"],

  "makes sense": ["understandable", "logical", "I get it"],
  "doesn't make sense": ["confusing", "illogical", "what?"],
  "that's fair": ["fair enough", "reasonable", "I accept that"],
  "that's not fair": ["unfair", "not right", "bullshit"],

  // === INTENSITY PHRASES ===
  "a lot": ["hella", "mad", "tons", "bunch"],
  "so much": ["way too much", "excessive", "overwhelming"],
  "too much": ["excessive", "over the top", "way too much"],
  "way too": ["excessively", "overly", "far too"],

  "kind of": ["kinda", "sort of", "somewhat"],
  "sort of": ["kinda", "kind of", "somewhat"],
  "a little": ["a bit", "slightly", "somewhat"],
  "a bit": ["a little", "somewhat", "slightly"],

  // === AGREEMENT/DISAGREEMENT PHRASES ===
  "i agree": ["facts", "true", "real", "based"],
  "totally agree": ["100% agree", "absolutely", "couldn't agree more"],
  "i disagree": ["cap", "nah", "wrong", "false"],
  "hard disagree": ["strongly disagree", "absolutely not", "wrong af"],

  "you're right": ["facts", "true", "correct", "valid"],
  "you're wrong": ["cap", "incorrect", "false", "nah"],
  "that's right": ["exactly", "correct", "you got it"],
  "that's wrong": ["incorrect", "false", "not true"],

  "makes sense": ["understandable", "logical", "I get it"],
  "doesn't make sense": ["confusing", "illogical", "what?"],
  "that's fair": ["fair enough", "reasonable", "I accept that"],
  "that's not fair": ["unfair", "not right", "bullshit"],

  // === FOOD & DRINK BRANDS (Multi-word) ===
  "starbucks coffee": [
    "overpriced bean water",
    "$7 caffeine",
    "basic white girl fuel",
    "bankruptcy in a cup",
  ],
  "dunkin donuts": [
    "Dunkin",
    "budget Starbucks",
    "Boston's finest",
    "cop coffee",
  ],
  "taco bell": [
    "Taco Hell",
    "toilet destroyer",
    "3am regret",
    "diarrhea drive-thru",
  ],
  "burger king": [
    "Burger King",
    "McDonald's knockoff",
    "flame broiled sadness",
    "second place burgers",
  ],
  "kentucky fried chicken": [
    "KFC",
    "Colonel's grease",
    "bucket o' regret",
    "heart attack chicken",
  ],
  "pizza hut": [
    "Pizza Slut",
    "grease dome",
    "buffet sadness",
    "pan pizza place",
  ],
  "domino's pizza": [
    "Domino's",
    "30 minutes or regret",
    "delivery mediocrity",
    "cardboard za",
  ],
  "papa johns": [
    "Papa John's",
    "better ingredients worse CEO",
    "garlic sauce place",
    "pizza chain",
  ],
  "little caesars": [
    "Little Caesars",
    "hot n ready garbage",
    "$5 regret",
    "pizza pizza",
  ],
  "chick fil a": [
    "Chick-fil-A",
    "homophobic chicken",
    "closed on Sunday",
    "Jesus chicken",
  ],
  popeyes: [
    "Popeyes",
    "chicken sandwich wars",
    "spicy bird",
    "Louisiana chicken",
  ],
  "five guys": [
    "Five Guys",
    "overpriced burgers",
    "peanut floor place",
    "bag full of fries",
  ],
  "in n out": [
    "In-N-Out",
    "California cult burger",
    "secret menu place",
    "animal style",
  ],
  chipotle: ["Chipotle", "burrito bowl", "guac costs extra", "e coli memories"],
  "panera bread": [
    "Panera",
    "expensive hospital food",
    "soup in bread bowl",
    "bougie cafe",
  ],

  "red bull": [
    "Red Bull",
    "liquid heart attack",
    "wings in a can",
    "energy drink OG",
  ],
  "monster energy": [
    "Monster",
    "Kyle's favorite",
    "energy drink",
    "drywall puncher fuel",
  ],
  "mountain dew": [
    "Mountain Dew",
    "gamer fuel",
    "Dorito juice",
    "neon diabetes",
  ],
  "coca cola": [
    "Coke",
    "sugar water",
    "secret formula",
    "happiness in a bottle",
  ],
  "diet coke": [
    "Diet Coke",
    "fake sugar water",
    "cancer cola",
    "zero calories lies",
  ],

  // === TECH BRANDS (Multi-word) ===
  "iphone pro": [
    "overpriced phone",
    "Apple's yearly scam",
    "kidney seller",
    "status symbol",
  ],
  "iphone max": ["biggest iPhone", "jumbo scam", "XXL Apple device"],
  "macbook pro": [
    "overpriced laptop",
    "aluminum wallet drainer",
    "dongle required",
  ],
  "macbook air": ["thin boi laptop", "M1 beast", "portable overpriced"],
  "apple watch": ["wrist computer", "fitness flex", "notification bracelet"],
  "apple airpods": [
    "wireless earbuds",
    "lose-able earbuds",
    "white stems",
    "status buds",
  ],
  "airpods pro": ["expensive earbuds", "ANC buds", "pro earbuds"],

  "samsung galaxy": ["Samsung phone", "Android flagship", "not iPhone"],
  "galaxy fold": ["folding phone", "crease phone", "$2000 experiment"],
  "galaxy watch": ["Samsung watch", "Apple Watch knockoff", "Android watch"],

  "playstation plus": [
    "PS Plus",
    "online subscription",
    "monthly fee for online",
  ],
  "xbox live": [
    "Xbox Live Gold",
    "Microsoft subscription",
    "online gaming fee",
  ],
  "nintendo switch online": [
    "Switch Online",
    "NES games subscription",
    "online Nintendo",
  ],
  "game pass": ["Xbox Game Pass", "Netflix for games", "best deal in gaming"],

  "nvidia geforce": ["Nvidia GPU", "graphics card", "team green GPU"],
  "amd radeon": ["AMD GPU", "team red graphics", "budget GPU"],
  "intel core": ["Intel processor", "blue team CPU", "x86 chip"],
  "amd ryzen": ["AMD processor", "team red CPU", "Intel killer"],

  "windows defender": [
    "built-in antivirus",
    "basic protection",
    "better than nothing",
  ],
  "microsoft edge": ["Chrome reskin", "forced browser", "Bing delivery system"],
  "internet explorer": [
    "IE",
    "deprecated browser",
    "boomer browser",
    "slowest browser",
  ],
  "google maps": ["GPS app", "navigation", "how to get places"],
  "apple maps": [
    "worse Google Maps",
    "get lost guaranteed",
    "Apple navigation",
  ],

  // === RETAIL & SHOPPING (Multi-word) ===
  "whole foods": [
    "Whole Paycheck",
    "expensive groceries",
    "Amazon's grocery",
    "bougie supermarket",
  ],
  "trader joes": [
    "Trader Joe's",
    "quirky grocery",
    "cheap wine place",
    "bell ringing store",
  ],
  "best buy": [
    "Best Buy",
    "overpriced electronics",
    "Geek Squad place",
    "big blue box",
  ],
  "home depot": [
    "Home Depot",
    "orange hardware store",
    "dad's favorite",
    "DIY warehouse",
  ],
  "dick's sporting goods": ["Dick's", "sports store", "athletic gear place"],

  // === FASHION & APPAREL (Multi-word) ===
  "supreme clothing": [
    "Supreme",
    "overpriced box logo",
    "reseller bait",
    "hype beast brand",
  ],
  "gucci belt": ["Gucci accessory", "flex piece", "logo belt", "status symbol"],
  "louis vuitton": [
    "LV",
    "monogram everything",
    "luxury flex",
    "expensive luggage",
  ],
  "north face": [
    "North Face",
    "basic fleece",
    "corporate vest",
    "suburban uniform",
  ],
  "canada goose": ["Canada Goose", "$1000 jacket", "Arctic flex", "warm flex"],
  "air jordan": [
    "Jordans",
    "sneaker grails",
    "basketball shoes",
    "resale bait",
  ],
  "air max": ["Nike Air Max", "chunky sneakers", "visible air"],
  "yeezy boost": ["Yeezys", "Kanye shoes", "overpriced foam", "hype sneakers"],

  // === ENTERTAINMENT & STREAMING (Multi-word) ===
  "disney plus": [
    "Disney+",
    "Mouse streaming",
    "Marvel hub",
    "Star Wars place",
  ],
  "hbo max": ["HBO Max", "prestige TV", "Game of Thrones home"],
  "amazon prime": ["Prime Video", "free with shipping", "Bezos streaming"],
  "apple tv": ["Apple TV+", "Ted Lasso app", "Apple streaming"],
  "paramount plus": ["Paramount+", "CBS streaming", "nobody watches this"],

  // === SOCIAL MEDIA SPECIFIC TERMS (Multi-word) ===
  "tik tok": ["TikTok", "brain rot app", "short videos", "zoomer YouTube"],
  "snap chat": ["Snapchat", "yellow app", "disappearing pics", "streaks app"],
  "insta gram": ["Instagram", "IG", "photo app", "Meta's pics"],
  "face book": [
    "Facebook",
    "boomer social",
    "Zuck's OG",
    "parent surveillance",
  ],
  "you tube": ["YouTube", "video site", "Google videos", "rabbit hole"],
  "twit ter": ["Twitter", "X app", "the hellsite", "Elon's toy"],

  // === AUTOMOTIVE (Multi-word) ===
  "tesla cybertruck": [
    "Cybertruck",
    "polygon truck",
    "sci-fi disaster",
    "Elon's triangle",
  ],
  "ford f150": ["F-150", "America's truck", "best selling vehicle"],
  "toyota camry": ["Camry", "reliable boring", "A to B car", "never dies"],
  "honda civic": [
    "Civic",
    "ricer favorite",
    "Type R wannabe",
    "reliable econobox",
  ],
  "jeep wrangler": [
    "Wrangler",
    "mall crawler",
    "doors off bro",
    "adventure cosplay",
  ],
  "range rover": [
    "Range Rover",
    "luxury breakdown",
    "expensive repair",
    "posh SUV",
  ],

  // === AIRLINES (Multi-word) ===
  "spirit airlines": [
    "Spirit",
    "flying Greyhound",
    "budget nightmare",
    "fee for breathing",
  ],
  "southwest airlines": [
    "Southwest",
    "cattle call boarding",
    "free bags airline",
  ],
  "american airlines": ["American", "legacy carrier", "mediocre flights"],
  "united airlines": [
    "United",
    "passenger removal experts",
    "break guitars airline",
  ],
  "delta airlines": ["Delta", "better than United", "SkyMiles airline"],

  // === UNIVERSITIES (Multi-word) ===
  "harvard university": [
    "Harvard",
    "legacy admits",
    "crimson elite",
    "debt factory",
  ],
  "stanford university": [
    "Stanford",
    "Silicon Valley feeder",
    "California Harvard",
  ],
  "yale university": ["Yale", "secret society school", "blue blood university"],
  "community college": [
    "CC",
    "budget university",
    "transfer pipeline",
    "affordable option",
  ],

  // These work because they replace complete phrases
  "according to sources": ["Twitter says", "allegedly", "supposedly"],
  "sources say": ["rumors claim", "allegedly", "Twitter says"],
  "sources close to": ["some guy said", "allegedly", "supposedly"],
  "breaking news": ["old news", "yesterday's news", "late update"],
  "exclusive report": [
    "recycled news",
    "not-so-exclusive report",
    "late scoop",
  ],

  // Article/Blog Openers (complete phrases)
  "in today's world": ["these days", "currently", "right now"],
  "it's no secret that": ["everyone knows", "obviously", "clearly"],
  "let's face it": ["honestly", "real talk", "truth is"],
  "the truth is": ["actually", "really", "honestly"],
  "here's the thing": ["look", "listen", "actually"],
  "at the end of the day": ["ultimately", "basically", "finally"],
  "the fact of the matter": ["the reality", "the truth", "actually"],
  "to be honest": ["honestly", "frankly", "真actually"],
  "in other words": ["basically", "essentially", "meaning"],
  "for all intents and purposes": ["basically", "essentially", "practically"],

  // Thought Leadership Phrases
  "industry leader": ["big company", "major player", "top brand"],
  "thought leader": ["influencer", "blogger", "opinion haver"],
  "subject matter expert": [
    "specialist",
    "professional",
    "knowledgeable person",
  ],
  "change maker": ["activist", "innovator", "disruptor"],
  "game changer": ["innovation", "revolution", "big deal"],
  "award winning": ["decorated", "acclaimed", "recognized"],
  "world class": ["top tier", "elite", "premium"],
  "best in class": ["top rated", "leading", "premier"],

  // Academic/Research Phrases (these work because they replace verb phrases)
  "studies show": ["research suggests", "data indicates", "evidence shows"],
  "research suggests": ["studies indicate", "data shows", "findings reveal"],
  "evidence indicates": [
    "data suggests",
    "research shows",
    "studies demonstrate",
  ],
  "findings suggest": ["results indicate", "data shows", "evidence reveals"],
  "data reveals": [
    "statistics show",
    "numbers indicate",
    "research demonstrates",
  ],

  // Product/Marketing Phrases
  "game changing": ["revolutionary", "transformative", "innovative"],
  "cutting edge": ["advanced", "modern", "latest"],
  "state of the art": ["advanced", "modern", "latest"],
  "next generation": ["new", "improved", "advanced"],
  "industry standard": ["common", "typical", "normal"],
  "best practices": [
    "standard methods",
    "common approaches",
    "typical strategies",
  ],
  "proven results": [
    "demonstrated outcomes",
    "verified success",
    "confirmed effectiveness",
  ],
  "trusted by thousands": [
    "used by many",
    "popular with users",
    "widely adopted",
  ],

  // Tech Blog Phrases
  "deep dive": ["detailed look", "thorough analysis", "comprehensive guide"],
  "under the hood": [
    "behind the scenes",
    "technical details",
    "internal workings",
  ],
  "hands on": ["practical", "applied", "interactive"],
  "step by step": ["detailed", "sequential", "progressive"],
  "comprehensive guide": [
    "complete tutorial",
    "full walkthrough",
    "total overview",
  ],
  "beginner's guide": ["intro tutorial", "starter guide", "basics course"],
  "advanced techniques": [
    "pro tips",
    "expert methods",
    "sophisticated approaches",
  ],

  // Self-Help Blog Phrases
  "life changing": ["transformative", "revolutionary", "game changing"],
  "personal growth": ["self improvement", "development", "transformation"],
  "unlock your potential": [
    "reach your goals",
    "achieve success",
    "maximize performance",
  ],
  "live your best life": [
    "maximize happiness",
    "optimize living",
    "thrive daily",
  ],
  "find your purpose": [
    "discover meaning",
    "identify calling",
    "uncover passion",
  ],

  // Bio/About Page Phrases
  "seasoned professional": [
    "experienced worker",
    "veteran",
    "established expert",
  ],
  "results driven": ["goal oriented", "achievement focused", "success minded"],
  "team player": ["collaborative", "cooperative", "group oriented"],
  "self starter": ["independent", "proactive", "motivated"],
  "detail oriented": ["meticulous", "thorough", "precise"],
  "strong communicator": [
    "effective speaker",
    "clear writer",
    "articulate professional",
  ],

  // Headline Phrases (these work because they're complete constructions)
  "you won't believe": ["you'll never guess", "shocking", "amazing"],
  "what happened next": ["the result", "the outcome", "the aftermath"],
  "the internet is losing it": [
    "going viral",
    "trending now",
    "breaking Twitter",
  ],
  "goes viral": ["trends online", "explodes on social", "breaks the internet"],
  "breaks the internet": ["goes viral", "trends worldwide", "dominates feeds"],
  "sparks debate": [
    "causes controversy",
    "divides opinion",
    "stirs discussion",
  ],
  "sends shockwaves": ["stuns everyone", "surprises masses", "shakes up"],

  // Call-to-action phrases
  "click here": ["tap here", "press this", "follow link"],
  "learn more": ["read more", "discover more", "find out more"],
  "sign up": ["register", "join now", "subscribe"],
  "get started": ["begin now", "start today", "launch"],
  "try now": ["test it", "experiment", "give it a shot"],
  "buy now": ["purchase", "order today", "shop"],
  "subscribe now": ["join today", "sign up", "become a member"],

  // Classic News Phrases
  "in a statement": ["in damage control", "in a lie", "in a press release"],
  "declined to comment": ["lawyered up", "ran away", "has no defense"],
  "no comment": [
    "guilty as hell",
    "definitely hiding something",
    "yep we did it",
  ],
  "could not be reached": ["is hiding", "turned off phone", "fled the country"],
  "did not respond": ["ignored us", "ghosted reporters", "blocked our number"],
  "remains unclear": [
    "we didn't research this",
    "we're too lazy to find out",
    "mystery (that we won't solve)",
  ],
  "it is understood": ["we're guessing", "rumors say", "we assume"],
  "sources indicate": ["we made this up", "Twitter told us", "our gut says"],
  "observers note": [
    "we think",
    "random people said",
    "literally anyone mentioned",
  ],
  "analysts predict": [
    "guesswork incoming",
    "crystal ball says",
    "probably wrong prediction",
  ],

  // Political Promises
  "committed to": [
    "will forget about",
    "pretending to care about",
    "lying about",
  ],
  "pledged to": [
    "promised then forgot",
    "said but won't do",
    "campaign lie about",
  ],
  "vowed to": [
    "dramatically promised",
    "swore then abandoned",
    "theatrically claimed",
  ],
  "promised to": ["will definitely not", "lied about", "said to get elected"],
  "working to": ["talking about", "forming committees about", "ignoring"],
  "striving to": ["pretending to try", "failing to", "avoiding"],
  "dedicated to": ["occasionally mentions", "tweets about", "ignores"],
  "focused on": ["distracted from", "avoiding", "pretending to care about"],
  prioritizing: ["talking about", "deprioritizing", "giving lip service to"],
  championing: ["mentioning occasionally", "tweeting about", "fundraising off"],

  // Official Responses
  "takes full responsibility": [
    "blames others",
    "accepts zero consequences",
    "PR statement",
  ],
  "deeply concerned": ["mildly aware", "pretending to care", "will do nothing"],
  "closely monitoring": ["ignoring", "watching Twitter", "doing nothing"],
  "taking seriously": [
    "will forget tomorrow",
    "pretending to care",
    "PR mode activated",
  ],
  "matter of grave concern": [
    "thing we'll ignore",
    "PR talking point",
    "won't actually address",
  ],
  "utmost importance": [
    "will deprioritize immediately",
    "talking point only",
    "not important at all",
  ],
  "top priority": [
    "thing we'll forget",
    "campaign promise to break",
    "lip service recipient",
  ],
  "under review": [
    "being buried",
    "will never see daylight",
    "delayed indefinitely",
  ],
  "being assessed": [
    "being ignored",
    "filed away forever",
    "bureaucratic limbo",
  ],
  "comprehensive review": [
    "superficial glance",
    "predetermined conclusion",
    "whitewash incoming",
  ],

  // Diplomatic Language
  "frank discussion": [
    "awkward argument",
    "shouting match",
    "complete disagreement",
  ],
  "candid exchange": [
    "heated argument",
    "mutual insults",
    "barely civil fight",
  ],
  "productive meeting": ["waste of time", "nothing accomplished", "photo op"],
  "constructive dialogue": [
    "talking past each other",
    "agreeing to disagree",
    "pointless conversation",
  ],
  "mutual understanding": [
    "agree to pretend we agree",
    "fake consensus",
    "PR spin",
  ],
  "common ground": [
    "vague agreement on nothing",
    "both sides lying",
    "manufactured consensus",
  ],
  "good faith": [
    "probably lying",
    "definitely posturing",
    "performative sincerity",
  ],
  "open dialogue": [
    "one-sided lecture",
    "talking at each other",
    "unproductive yelling",
  ],
  "channels of communication": [
    "ways to ignore each other",
    "useless meetings",
    "theater venues",
  ],
  "diplomatic solution": ["kicking the can", "temporary fix", "delay tactic"],

  // Crisis Management
  "contained the situation": ["made it worse", "lost control", "panicked"],
  "managed the crisis": [
    "failed spectacularly",
    "made things worse",
    "bungled completely",
  ],
  "mitigated the damage": ["doubled down", "made it worse", "lied about it"],
  "restored order": [
    "swept it under the rug",
    "silenced critics",
    "paid people off",
  ],
  "stabilized the situation": [
    "temporarily delayed disaster",
    "papered over problems",
    "kicked the can",
  ],
  "under control": [
    "definitely not under control",
    "spiraling",
    "chaos reigns",
  ],
  "being handled": ["being ignored", "getting worse", "in free fall"],
  "closely coordinated": [
    "total chaos",
    "no one's talking",
    "everyone's confused",
  ],
  "swift response": ["three weeks later", "slow reaction", "delayed panic"],
  "immediate action": [
    "eventual response",
    "delayed reaction",
    "too little too late",
  ],

  // Accountability Theater
  "held accountable": ["got promoted", "received bonus", "paid vacation"],
  "faced consequences": [
    "got golden parachute",
    "moved laterally",
    "kept their job",
  ],
  "brought to justice": [
    "slap on wrist",
    "plea deal",
    "rich person punishment",
  ],
  "appropriate measures": [
    "nothing significant",
    "symbolic gesture",
    "minimum effort",
  ],
  "corrective action": ["PR statement", "fake apology", "no real change"],
  "lessons learned": ["will repeat mistakes", "learned nothing", "PR phrase"],
  "preventing future": [
    "will definitely happen again",
    "no real changes",
    "empty promise",
  ],
  "root cause": ["scapegoat", "convenient excuse", "fall guy"],
  "systemic issues": [
    "things we'll ignore",
    "unfixable problems",
    "too expensive to address",
  ],
  "institutional reform": [
    "cosmetic changes",
    "name change",
    "reorganization theater",
  ],

  // Media Qualifiers
  "some say": ["we say", "I think", "my opinion is"],
  "many believe": [
    "a few people tweeted",
    "I personally think",
    "unverified claim",
  ],
  "critics argue": ["Twitter is mad", "someone disagreed", "pushback exists"],
  "supporters claim": [
    "fans insist",
    "loyalists maintain",
    "true believers say",
  ],
  "opponents suggest": [
    "haters gonna hate",
    "critics complain",
    "enemies allege",
  ],
  "polls suggest": [
    "our poll says",
    "cherry-picked data shows",
    "outlier indicates",
  ],
  "data shows": [
    "our interpretation is",
    "we cherry-picked results showing",
    "statistics suggest maybe",
  ],
  "reports indicate": ["rumors suggest", "we heard somewhere", "allegedly"],
  "experts warn": [
    "some guy said",
    "someone is concerned",
    "a person mentioned",
  ],
  "officials confirm": [
    "someone official said",
    "the government claims",
    "authority figures assert",
  ],

  // Reddit Classics
  "edit: wow this blew up": [
    "thanks for the gold kind stranger",
    "RIP my inbox",
    "didn't expect this",
  ],
  "this is the way": [
    "unoriginal comment",
    "karma farming",
    "hivemind activated",
  ],
  "came here to say this": [
    "I have nothing original to add",
    "me too",
    "also this",
  ],
  "underrated comment": [
    "early upvote fishing",
    "I want karma too",
    "notice me",
  ],
  "take my upvote": ["I agree strongly", "this is perfect", "award-worthy"],
  "username checks out": [
    "easy karma",
    "observation skills",
    "comedy gold (not)",
  ],
  "play stupid games win stupid prizes": [
    "told you so",
    "deserved it",
    "natural selection",
  ],
  "fuck around and find out": [
    "consequences happened",
    "action meet reaction",
    "FAFO",
  ],
  "thanks i hate it": [
    "cursed content",
    "why did you make this",
    "delete this",
  ],
  "that's enough internet for today": [
    "I'm logging off",
    "wtf did I just see",
    "I need eye bleach",
  ],

  // Gaming Community Phrases
  "git gud": ["skill issue", "stop complaining", "learn to play"],
  "skill issue": ["you're bad", "not the game's fault", "cope harder"],
  "just build lol": ["Fortnite advice", "obvious solution", "it's that simple"],
  diff: ["I'm better than you", "gap is showing", "outplayed"],
  "gg ez": ["toxic victory", "unsportsmanlike", "small pp energy"],
  "touch grass": ["go outside", "terminally online", "vitamin D deficiency"],
  ratio: ["I got more likes", "you lost", "sit down"],
  "L take": ["bad opinion", "wrong take", "disagree strongly"],
  copium: ["coping mechanism", "denial fuel", "hopium's cousin"],
  malding: ["mad and balding", "losing it", "seething"],

  // Crypto/NFT Phrases
  "few understand": ["I'm in a cult", "early investor cope", "recruiting mode"],
  "have fun staying poor": [
    "I'm down 80%",
    "copium overdose",
    "toxic maximalist",
  ],
  "diamond hands": [
    "bag holding",
    "refusing to sell losses",
    "sunk cost fallacy",
  ],
  "paper hands": ["sold at a loss", "weak conviction", "smart exit"],
  "to the moon": [
    "delusional price target",
    "pump incoming",
    "exit liquidity needed",
  ],
  "not financial advice": [
    "definitely financial advice",
    "legal disclaimer",
    "CYA statement",
  ],
  WAGMI: [
    "we're all gonna make it (we won't)",
    "group cope",
    "collective delusion",
  ],
  NGMI: ["not gonna make it", "predicting failure", "toxic negativity"],
  rugpull: ["exit scam", "developers cashed out", "honeypot revealed"],
  "do your own research": [
    "I don't understand it either",
    "YouTube university",
    "trust me bro",
  ],

  // Social Media Phrases
  "living my best life": [
    "forcing happiness",
    "Instagram lies",
    "fake it till you make it",
  ],
  "link in bio": ["selling something", "OnlyFans promotion", "scam incoming"],
  "swipe up": ["advertisement incoming", "affiliate link", "commission grab"],
  "use code": ["influencer discount", "tracking link", "pennies per sale"],
  "sponsored by": ["sold out", "paid advertisement", "integrity compromised"],
  "in collaboration with": ["got free stuff", "paid promotion", "brand deal"],
  "as seen on": ["paid placement", "bought exposure", "fake endorsement"],
  "drop a like": [
    "algorithm begging",
    "engagement farming",
    "please validate me",
  ],
  "don't forget to subscribe": [
    "desperate plea",
    "channel growth begging",
    "reminder spam",
  ],
  "hit that notification bell": [
    "spam me daily",
    "algorithm gaming",
    "annoyance request",
  ],

  // Dating App Disasters
  "not here for hookups": [
    "definitely here for hookups",
    "lying preemptively",
    "selective hookups only",
  ],
  "looking for something real": [
    "vague relationship goals",
    "situationship incoming",
    "undefined expectations",
  ],
  "must be six feet": [
    "heightism activated",
    "shallow requirement",
    "filtering aggressively",
  ],
  "good vibes only": [
    "red flag detector",
    "toxic positivity",
    "emotional labor refusal",
  ],
  "fluent in sarcasm": [
    "personality substitute",
    "not actually funny",
    "basic trait",
  ],
  "love to travel": [
    "wants sugar daddy",
    "basic personality",
    "passport stamps flex",
  ],
  "the office is my personality": [
    "no original thoughts",
    "basic human",
    "Netflix replaced personality",
  ],
  "partner in crime": [
    "cliché overload",
    "no creativity",
    "copied from others",
  ],
  "no drama": ["is the drama", "creates drama", "drama magnet"],
  "adventures await": ["generic wanderlust", "copied bio", "no personality"],

  // Streaming Culture
  "let's gooo": ["fake hype", "forced enthusiasm", "stream energy"],
  "thanks for the sub": [
    "money received",
    "appreciation theater",
    "transaction acknowledged",
  ],
  "welcome to the family": [
    "parasocial relationship starting",
    "viewer trapped",
    "community cult",
  ],
  "shoutout to": [
    "name reading filler",
    "engagement acknowledgment",
    "loyalty reward",
  ],
  "gifted subs": ["whale spotted", "big spender alert", "community carry"],
  "clip that": ["content created", "highlight reel", "viral moment attempt"],
  "not gonna lie": ["about to lie", "unnecessary qualifier", "filler phrase"],
  "i'm not gonna cap": [
    "definitely capping",
    "Gen Z translation",
    "lying indicator",
  ],
  "on god": ["swearing unnecessarily", "emphasis added", "fr fr"],
  "no cap": ["actually though", "for real", "seriously"],

  // Work Culture Nightmares
  "let's align on this": [
    "let's waste time",
    "meeting incoming",
    "synergy needed",
  ],
  "can you hop on a quick call": [
    "emergency that isn't",
    "explanation needed",
    "email was too hard",
  ],
  "just checking in": ["micromanagement", "trust issues", "progress anxiety"],
  "wanted to reach out": [
    "need something",
    "about to ask favor",
    "email formality",
  ],
  "circle back on this": [
    "table indefinitely",
    "avoid deciding",
    "kick the can",
  ],
  "run it up the flagpole": [
    "get approval",
    "check with boss",
    "not my decision",
  ],
  "low hanging fruit": ["easy wins", "obvious stuff", "lazy strategy"],
  "move the needle": ["make progress", "show results", "justify existence"],
  "think outside the box": [
    "I have no ideas",
    "be creative for me",
    "solve my problem",
  ],
  "bring to the table": ["contribute", "add value", "justify salary"],

  // Academic Hell
  "further research is needed": [
    "we didn't find anything",
    "inconclusive",
    "grant money please",
  ],
  "it is well established": [
    "someone said it once",
    "common knowledge",
    "citation needed",
  ],
  "highly significant": [
    "barely significant",
    "p-hacked result",
    "meaningful (not really)",
  ],
  "novel approach": [
    "we tried something",
    "desperate innovation",
    "probably wrong",
  ],
  "paradigm shift": ["buzzword alert", "overblown claim", "minor change"],
  "cutting edge research": ["recent work", "current topic", "trendy field"],
  "seminal work": ["old paper", "frequently cited", "foundational (outdated)"],
  "robust methodology": [
    "we followed protocol",
    "by the book",
    "nothing special",
  ],
  "future directions": [
    "we're out of ideas",
    "someone else continue",
    "abandoning ship",
  ],
  "limitations include": [
    "reasons it's wrong",
    "problems we ignored",
    "disclaimer section",
  ],

  // Fitness Bro Culture
  "no pain no gain": [
    "injury incoming",
    "toxic mindset",
    "overtraining excuse",
  ],
  "train insane or remain the same": [
    "gym rat motto",
    "extreme or nothing",
    "rest day guilt",
  ],
  "beast mode": ["cringe activated", "trying too hard", "ego lifting"],
  "lightweight baby": [
    "Ronnie Coleman cosplay",
    "volume shouting",
    "gym disturbance",
  ],
  "we're all gonna make it": ["Zyzz legacy", "aesthetic goals", "bro science"],
  "started from the bottom": [
    "progress pics incoming",
    "humble brag setup",
    "transformation post",
  ],
  "summer shredding": [
    "crash diet season",
    "dehydration period",
    "unsustainable cut",
  ],
  "bulking season": [
    "overeating excuse",
    "cultivating mass",
    "dirty bulk justification",
  ],
  "gains train": [
    "bro science express",
    "muscle confusion",
    "protein obsession",
  ],
  "do you even lift": [
    "gatekeeping question",
    "bro challenge",
    "insecurity projection",
  ],

  // Food Blogger Cringe
  "to die for": ["pretty good", "above average", "hyperbole engaged"],
  "melt in your mouth": [
    "food description",
    "texture exaggeration",
    "cliché deployed",
  ],
  "flavor explosion": ["tastes good", "seasoned properly", "not bland"],
  foodgasm: ["cringe food porn", "uncomfortable description", "please stop"],
  "nom nom nom": [
    "infantile eating sounds",
    "cringe personified",
    "adult baby talk",
  ],
  "comfort food": ["unhealthy delicious", "emotional eating", "nostalgia fuel"],
  "guilty pleasure": [
    "no guilt needed",
    "enjoying food",
    "diet culture victim",
  ],
  "drool worthy": ["good looking food", "appetizing", "makes you hungry"],
  "feed your soul": ["it's just food", "spiritual eating", "meaning overload"],
  "taste the rainbow": [
    "Skittles slogan theft",
    "colorful food",
    "variety mentioned",
  ],

  // LinkedIn Cringe
  "i'm humbled to announce": [
    "humble bragging",
    "not humble",
    "success flexing",
  ],
  "thrilled to share": [
    "excited announcement",
    "career update",
    "flex incoming",
  ],
  "proud to say": ["achievement unlocked", "humble brag", "look at me"],
  "excited to announce": ["job change", "promotion", "career move"],
  "grateful for the opportunity": [
    "got hired",
    "thanking people",
    "professional gratitude",
  ],
  "looking forward to": [
    "starting soon",
    "future focused",
    "optimistic statement",
  ],
  "my journey": ["career story", "professional path", "LinkedIn essay"],
  "lessons learned": [
    "wisdom sharing",
    "experience flexing",
    "thought leadership",
  ],
  "key takeaways": [
    "bullet point wisdom",
    "summarizing",
    "professional insights",
  ],
  "thought leader": ["opinion haver", "content poster", "engagement farmer"],

  // Email Disasters
  "hope this email finds you well": [
    "generic greeting",
    "template starter",
    "autopilot engaged",
  ],
  "as per my previous email": [
    "can you read",
    "I'm annoyed",
    "passive aggressive",
  ],
  "just following up": [
    "you ignored me",
    "reminder number three",
    "answer please",
  ],
  "at your earliest convenience": ["whenever", "no rush", "polite urgency"],
  "please find attached": ["attachment included", "file sent", "check spam"],
  "for your reference": ["FYI", "here's the info", "CYA document"],
  "moving forward": ["from now on", "in future", "going ahead"],
  "action items": ["stuff to do", "task list", "homework assigned"],
  "keep me in the loop": ["CC me", "inform me", "don't exclude me"],
  "best regards": ["email ending", "polite closing", "signing off"],

  // Travel Influencer Nonsense
  wanderlust: ["basic travel bug", "Instagram personality", "passport flex"],
  "not all who wander are lost": [
    "Tolkien misquote",
    "basic caption",
    "deep (not really)",
  ],
  "collect moments not things": [
    "collect both actually",
    "experience flex",
    "minimalism lie",
  ],
  "take only pictures leave only footprints": [
    "tourism cliché",
    "environmental theater",
    "basic advice",
  ],
  "adventure awaits": [
    "generic travel caption",
    "wanderlust activated",
    "journey beginning",
  ],
  "find yourself": [
    "soul searching",
    "gap year justification",
    "identity tourism",
  ],
  "off the beaten path": [
    "tourist trap actually",
    "popular destination",
    "Instagram spot",
  ],
  "hidden gem": [
    "everyone knows about it",
    "on TripAdvisor",
    "influencer spot",
  ],
  "local experience": [
    "tourist activity",
    "authentic (not)",
    "curated encounter",
  ],
  "digital nomad": ["working remotely", "laptop lifestyle", "WiFi dependent"],

  // Political Theater
  "passionate speech": ["angry rant", "performative yelling", "campaign ad"],
  "stirring address": [
    "boring lecture",
    "teleprompter reading",
    "speech writer's work",
  ],
  "powerful message": [
    "poll-tested phrases",
    "focus group approved",
    "consultant written",
  ],
  "moving testimony": [
    "rehearsed statement",
    "coached remarks",
    "prepared lies",
  ],
  "emotional plea": ["manipulation attempt", "sympathy grab", "victim cosplay"],
  "rousing call": [
    "empty rhetoric",
    "meaningless platitudes",
    "campaign speech",
  ],
  "impassioned defense": [
    "desperate justification",
    "damage control",
    "excuse making",
  ],
  "fierce criticism": [
    "tweet storm",
    "strongly worded letter",
    "performative outrage",
  ],
  "scathing rebuke": ["angry statement", "mean tweet", "press release"],
  "sharp criticism": [
    "mild disagreement",
    "polite pushback",
    "gentle correction",
  ],

  // Outcome Language
  "reached agreement": [
    "gave up fighting",
    "both sides lost",
    "compromised badly",
  ],
  "found consensus": [
    "everyone's unhappy",
    "lowest common denominator",
    "nobody won",
  ],
  "achieved breakthrough": [
    "made tiny progress",
    "accomplished minimum",
    "did something finally",
  ],
  "made progress": [
    "accomplished nothing",
    "moved sideways",
    "regressed slowly",
  ],
  "moved forward": ["went in circles", "stayed put", "went backwards"],
  "significant development": [
    "minor change",
    "unremarkable event",
    "overhyped nothing",
  ],
  "major milestone": ["small step", "minor achievement", "overblown progress"],
  "turning point": ["temporary blip", "false hope", "meaningless moment"],
  "pivotal moment": ["overhyped event", "media narrative", "nothing burger"],
  "watershed moment": ["regular Tuesday", "manufactured drama", "hype cycle"],

  // Investigation Language
  "ongoing investigation": ["stalled probe", "going nowhere", "buried inquiry"],
  "active inquiry": [
    "dormant investigation",
    "forgotten about",
    "shelved indefinitely",
  ],
  "preliminary findings": [
    "wild speculation",
    "early guesses",
    "premature conclusions",
  ],
  "initial assessment": [
    "first guess",
    "knee-jerk reaction",
    "uninformed opinion",
  ],
  "further investigation": [
    "endless delays",
    "kicking the can",
    "never-ending process",
  ],
  "additional scrutiny": ["more delays", "deeper burial", "extended cover-up"],
  "independent review": [
    "friendly whitewash",
    "predetermined outcome",
    "hired investigators",
  ],
  "external audit": ["rubber stamp", "paid conclusion", "friendly examination"],
  "thorough examination": [
    "cursory glance",
    "surface level look",
    "box-checking exercise",
  ],
  "comprehensive probe": [
    "incomplete investigation",
    "half-hearted effort",
    "performative inquiry",
  ],

  // Compromise Language
  "middle ground": [
    "worst of both sides",
    "pleasing nobody",
    "cowardly position",
  ],
  "balanced approach": [
    "doing nothing effectively",
    "satisfying no one",
    "milquetoast solution",
  ],
  "measured response": [
    "inadequate action",
    "cowardly reaction",
    "too little too late",
  ],
  "pragmatic solution": [
    "giving up",
    "settling for less",
    "defeatist compromise",
  ],
  "realistic goals": [
    "lowered expectations",
    "accepted defeat",
    "gave up trying",
  ],
  "achievable targets": [
    "incredibly low bar",
    "minimum effort",
    "participation trophy",
  ],
  "incremental change": [
    "glacial progress",
    "barely noticeable",
    "effectively nothing",
  ],
  "gradual reform": [
    "status quo maintenance",
    "pretending to change",
    "resistance to progress",
  ],
  "phased approach": [
    "infinite delays",
    "never-ending timeline",
    "excuse for inaction",
  ],
  "step by step": [
    "so slow you won't notice",
    "glacial pace",
    "excuse for doing nothing",
  ],

  // Spin Phrases
  "clarified remarks": [
    "walked back lies",
    "damage control mode",
    "contradicted self",
  ],
  misspoke: ["lied", "said the quiet part loud", "told the truth accidentally"],
  "taken out of context": [
    "quoted accurately",
    "caught red-handed",
    "said exactly that",
  ],
  misunderstood: ["understood perfectly", "caught lying", "exposed"],
  mischaracterized: [
    "accurately described",
    "fairly represented",
    "quoted verbatim",
  ],
  misrepresented: [
    "correctly portrayed",
    "honestly depicted",
    "accurately shown",
  ],
  distorted: [
    "reported accurately",
    "shown truthfully",
    "documented correctly",
  ],
  "twisted words": ["quoted directly", "cited accurately", "repeated verbatim"],
  "false narrative": ["true story", "accurate account", "honest reporting"],
  "unfair characterization": [
    "accurate description",
    "honest assessment",
    "truthful portrayal",
  ],

  // Timeline Language
  "in due course": ["never", "when we feel like it", "indefinitely delayed"],
  "in due time": [
    "eventually maybe",
    "don't hold your breath",
    "probably never",
  ],
  "when appropriate": [
    "when convenient",
    "when forced to",
    "when we can't avoid it",
  ],
  "at earliest opportunity": [
    "whenever we feel like it",
    "low priority",
    "bottom of the list",
  ],
  "expedited manner": ["normal speed", "bureaucratic pace", "glacially slow"],
  "timely fashion": ["eventually", "when we get to it", "no rush"],
  "without delay": ["with maximum delay", "slowly", "bureaucratically"],
  "as soon as possible": ["whenever", "low priority", "maybe never"],
  "immediate priority": [
    "we'll get to it eventually",
    "not urgent actually",
    "forgot already",
  ],
  "urgent matter": ["can wait", "not really urgent", "manufactured crisis"],

  // === POLITICAL FIGURES (Roasting Both Sides) ===
  "joe biden": [
    "Sleepy Joe",
    "Dark Brandon",
    "The Ice Cream Man",
    "Corn Pop's Nemesis",
    "Teleprompter Joe",
  ],
  "donald trump": [
    "The Don",
    "Orange Man",
    "Teflon Don",
    "Mugshot King",
    "Mean Tweet Generator",
  ],
  "kamala harris": [
    "The Cackle",
    "Unburdened by what has been",
    "Venn Diagram Enthusiast",
    "Momala",
  ],
  "barack obama": [
    "Obamna",
    "Drone Strike Nobel Winner",
    "Thanks Obama",
    "Tan Suit Guy",
  ],
  "hillary clinton": [
    "Pokemon GO to the polls",
    "Email Lady",
    "Server Wiper",
    "The Boss",
  ],
  "bernie sanders": [
    "The 1%",
    "Financial Support Asker",
    "The Mitten Man",
    "Weekend at Bernie's",
  ],
  "ted cruz": ["The Zodiac Killer", "Cancun Cruz", "Beard Guy"],
  "mitch mcconnell": ["The Turtle", "Glitch McConnell", "Freeze Frame"],
  "nancy pelosi": [
    "Stock Market Oracle",
    "Insider Trading Queen",
    "Skeletor",
    "Vodka Aunt",
  ],
  "alexandria ocasio cortez": [
    "AOC",
    "Twitter Clapback Queen",
    "Bartender of the House",
  ],
  "ron desantis": ["Meatball Ron", "High Heel Wearer", "Disney Adult Hater"],
  "vivek ramaswamy": [
    "ChatGPT with a smile",
    "Tech Support Scammer",
    "Eminem Wannabe",
  ],
  "rfk jr": ["Brain Worm Guy", "Bear Eater", "Falconer", "Jacked Grandpa"],
  "justin trudeau": [
    "Castro's Son (allegedly)",
    "Blackface Enjoyer",
    "Dictator of the North",
  ],
  "vladimir putin": [
    "Vlad the Impaler",
    "Shirtless Horse Rider",
    "Soviet Boomer",
    "Monke",
  ],
  zelensky: ["Green Shirt Guy", "Vogue Model", "Ammo Asker"],

  // === INSTITUTIONS & EVENTS ===
  "white house": [
    "The Retirement Home",
    "The Oval Office (of lies)",
    "The People's House (lol jk)",
  ],
  "supreme court": [
    "The High Wizards",
    "The Council of Elders",
    "Robe Gang",
    "Lifetime Appointees",
  ],
  "federal reserve": [
    "The Money Printer",
    "Inflation Factory",
    "JPOW's Casino",
    "Economy Ruiners",
  ],
  "world economic forum": [
    "The Bug Eaters",
    "Davos Bond Villains",
    "You Will Own Nothing Club",
  ],
  "january 6": [
    "Insurrection (TV Special)",
    "Guided Tour Gone Wrong",
    "Boomer Riot",
    "The Great L",
  ],
  "climate change": [
    "The Weather DLC",
    "Hot Planet Summer",
    "Greta's Nightmare",
    "Cow Fart Crisis",
  ],
  "second amendment": [
    "Pew Pew Rights",
    "Shall Not Be Infringed (mostly)",
    "The blicky stick laws",
  ],
  "first amendment": [
    "Free Speech (unless you're banned)",
    "Yapping Rights",
    "Posting License",
  ],
  "tax return": [
    "Annual Theft Report",
    "Asking for my money back",
    "Government extortion paperwork",
  ],

  // === MEDIA & PROPAGANDA ===
  cnn: ["Clinton News Network", "Fake News Central", "Airport TV"],
  "fox news": ["Faux News", "Boomer Rage TV", "Tucker's Old Home"],
  msnbc: ["MSDNC", "Rachel Maddow's Echo Chamber", "Blue Anon"],
  "new york times": ["The Failing NYT", "Establishment Blog", "Paywall Paper"],
  bbc: ["British Boomer Channel", "License Fee Collectors", "State TV"],
  "mainstream media": [
    "Legacy Media",
    "The Matrix",
    "Corporate Mouthpieces",
    "Fake News",
  ],

  // Productivity Gurus
  "gary vaynerchuk": [
    "yelling is my brand",
    "hustle culture patient zero",
    "GaryVee grindset",
  ],
  "tim ferriss": [
    "4-hour everything",
    "lifehack philosopher",
    "supplement shiller supreme",
  ],
  "tony robbins": [
    "motivational yelling",
    "tall guru energy",
    "self-help final form",
  ],
  "jordan peterson": [
    "clean your room guy",
    "lobster daddy",
    "self-help but make it political",
  ],
  "andrew tate": [
    "alpha male performance art",
    "podcast bro final boss",
    "what color is your Bugatti",
  ],

  // Celebrities
  "kim kardashian": [
    "miss famous for being famous",
    "selfie doctorate holder",
    "Paris Hilton 2.0",
  ],
  "kanye west": ["Ye (apparently)", "Sunday Service CEO", "mental health PSA"],
  "joe rogan": [
    "podcast guy",
    "DMT missionary",
    "Fear Factor to fascism pipeline",
  ],
  "logan paul": ["forest guy", "crypto scammer", "CTE speedrun any%"],
  "mr beast": [
    "capitalism with a smile",
    "YouTube's final form",
    "exploitation but wholesome",
  ],

  // Hustle Culture Phrases
  "rise and grind": [
    "wake up and suffer",
    "sleep is for losers",
    "toxic productivity anthem",
  ],
  "on my grind": [
    "destroying my mental health",
    "no work-life balance",
    "the sigma male promise",
  ],
  "built different": [
    "coping mechanism activated",
    "undiagnosed something",
    "main character syndrome",
  ],
  "stay humble": [
    "fake humility",
    "humble brag incoming",
    "rich person's favorite lie",
  ],
  "secured the bag": [
    "got paid finally",
    "money printer go brrr",
    "capitalism W",
  ],
  // === JOURNALISM CLICHÉS (Translation: "I made it up") ===
  "sources say": [
    "trust me bro",
    "the voices in my head scream",
    "I made it the fuck up",
    "Twitter rumors claim",
  ],
  "experts agree": [
    "we found two guys who agree",
    "the echo chamber confirms",
    "paid shills state",
    "nobody actually checked but",
  ],
  "according to reports": [
    "according to recycled content",
    "copy-pasted from Reddit",
    "rumor has it",
  ],
  "breaking news": [
    "PANIC NOW",
    "LOOK AT ADS",
    "SOMETHING HAPPENED (MAYBE)",
    "WAKE UP HONEY NEW PSYOP DROPPED",
  ],
  "it is important to note": [
    "here comes the bias",
    "don't forget the narrative",
    "ignore your lying eyes",
    "let me gaslight you for a sec",
  ],
  "critics claim": [
    "haters seethe",
    "people with working brains say",
    "based anons noticed",
    "trolls posted",
  ],
  "fact check": [
    "narrative enforcement",
    "ackchyually",
    "debunking reality",
    "gaslighting session",
  ],
  "anonymous source": [
    "fictional character",
    "disgruntled intern",
    "voice in my head",
  ],
  "deep dive": [
    "skimming Wikipedia",
    "word count padding",
    "surface level glance",
    "yapping session",
  ],
  "here's why that's a good thing": [
    "here's why you should eat the bugs",
    "cope harder",
    "please believe us",
    "don't trust your instincts",
  ],
  "threat to democracy": [
    "threat to our power",
    "thing we don't like",
    "based activity",
    "unapproved opinion",
  ],
  "far right": [
    "anyone to the right of Stalin",
    "normal people",
    "anime profile pics",
    "gamers",
  ],
  "conspiracy theory": [
    "spoiler alert",
    "future truth",
    "pattern recognition",
    "uncomfortable fact",
  ],

  // === TECH PR SPEAK (Translation: "It doesn't work") ===
  "game changer": [
    "expensive paperweight",
    "gimmick",
    "solution looking for a problem",
    "thing nobody asked for",
  ],
  "next generation": [
    "slightly faster",
    "more expensive",
    "same shit different year",
  ],
  revolutionary: [
    "iterative",
    "stolen from competitors",
    "basic feature",
    "overhyped",
  ],
  "artificial intelligence": [
    "if/else statements",
    "plagiarism machine",
    "spicy autocomplete",
    "stolen art generator",
  ],
  "powered by ai": [
    "powered by hype",
    "it guesses the answer",
    "burning the rainforest for a chatbot",
  ],
  "we take privacy seriously": [
    "we sell your data immediately",
    "lol",
    "fingers crossed",
    "marketing lie #42",
  ],
  "user experience": [
    "dark patterns",
    "addiction mechanics",
    "manipulation",
    "dopamine loops",
  ],
  "raising capital": [
    "begging for money",
    "looking for bag holders",
    "ponzi scheme expansion",
  ],
  "paradigm shift": ["marketing BS", "new way to lose money", "buzzword vomit"],
  "early access": [
    "paid beta tester",
    "broken game full price",
    "unfinished mess",
  ],
  "subscription model": [
    "you own nothing",
    "rent seeking",
    "monthly theft",
    "forever payment",
  ],
  ecosystem: ["walled garden", "monopoly", "trap", "hardware prison"],
  "smart device": [
    "surveillance device",
    "spyware with a screen",
    "brick that needs wifi",
  ],
  "cloud storage": [
    "someone else's computer",
    "nsa backup drive",
    "hackable drive",
  ],

  // === OPINION PIECE TITLES ===
  "we need to talk about": [
    "I need to complain about",
    "You need to shut up about",
    "Here is my bad take on",
  ],
  "why this matters": [
    "why you should be scared",
    "why my editor made me write this",
    "nobody cares but",
  ],
  "the problem with": [
    "why I hate",
    "my personal vendetta against",
    "the based nature of",
  ],
  "in defense of": [
    "simping for",
    "playing devil's advocate for",
    "bootlicking",
  ],
};

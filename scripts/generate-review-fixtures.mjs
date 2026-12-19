import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT_DIR = path.join(ROOT, "tests", "fixtures", "reviews");
const TOTAL = 200;

const PRODUCTS = {
  drops: {
    productPurchased: "Real Sweetener Drops",
    productId: "p-drops-30",
    productSlug: "sweetener-drops",
  },
  powder: {
    productPurchased: "Real Sweetener Powder",
    productId: "p-powder-250",
    productSlug: "sweetener-powder",
  },
};

const NAME_POOLS = {
  tamil: {
    first: [
      "Aravind", "Priya", "Karthik", "Divya", "Suresh", "Meenakshi", "Vignesh",
      "Nandhini", "Arun", "Deepa", "Hari", "Janani", "Senthil", "Kavitha",
    ],
    last: ["Kumar", "Lakshmi", "Raj", "S", "Babu", "R", "K", "M", "Krishnan", "Murugan"],
  },
  malayalam: {
    first: [
      "Anjali", "Rahul", "Aparna", "Vivek", "Athira", "Akhil", "Sreeja",
      "Nithin", "Meera", "Joseph",
    ],
    last: ["Menon", "Nair", "Krishnan", "Kumar", "S", "Raj", "Thomas", "Pillai"],
  },
  kannada: {
    first: [
      "Ananya", "Raghavendra", "Sneha", "Prakash", "Kavya", "Manjunath",
      "Shruti", "Naveen", "Pooja", "Girish",
    ],
    last: ["Rao", "K", "Shetty", "Gowda", "H", "S", "Hegde", "Patil"],
  },
  telugu: {
    first: [
      "Sai", "Lakshmi", "Harika", "Naveen", "Sravani", "Rohit", "Kiran",
      "Divya", "Manoj", "Swathi", "Prasad", "Keerthi",
    ],
    last: ["Kiran", "Prasad", "Reddy", "Kumar", "Varma", "Rao", "Naidu", "S", "V", "Chowdary"],
  },
  central: {
    first: [
      "Neha", "Amit", "Pooja", "Rahul", "Ankit", "Shreya", "Rohan", "Priya",
      "Vikram", "Sneha", "Deepak", "Nisha",
    ],
    last: ["Sharma", "Verma", "Patel", "Tiwari", "Jain", "Gupta", "Mishra", "Singh", "Sahu", "Yadav"],
  },
};

const STATE_PLANS = [
  {
    state: "Tamil Nadu",
    region: "South India",
    cities: ["Chennai", "Madurai", "Coimbatore", "Trichy", "Salem", "Tirunelveli", "Erode", "Thanjavur", "Dindigul"],
    namePool: "tamil",
    languages: [...Array(35).fill("Tamil"), ...Array(20).fill("Thanglish")],
  },
  {
    state: "Kerala",
    region: "South India",
    cities: ["Kochi", "Thrissur", "Kozhikode", "Thiruvananthapuram", "Palakkad"],
    namePool: "malayalam",
    languages: [...Array(25).fill("Malayalam"), ...Array(5).fill("Thanglish")],
  },
  {
    state: "Karnataka",
    region: "South India",
    cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Davanagere"],
    namePool: "kannada",
    languages: [...Array(25).fill("Kannada"), ...Array(10).fill("Thanglish")],
  },
  {
    state: "Andhra Pradesh",
    region: "South India",
    cities: ["Vijayawada", "Visakhapatnam", "Tirupati", "Guntur"],
    namePool: "telugu",
    languages: [...Array(15).fill("Telugu"), ...Array(5).fill("English")],
  },
  {
    state: "Telangana",
    region: "South India",
    cities: ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad"],
    namePool: "telugu",
    languages: [...Array(15).fill("Telugu"), ...Array(5).fill("English")],
  },
  {
    state: "Madhya Pradesh",
    region: "Central India",
    cities: ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar"],
    namePool: "central",
    languages: Array(30).fill("English"),
  },
  {
    state: "Chhattisgarh",
    region: "Central India",
    cities: ["Raipur", "Bilaspur", "Bhilai", "Durg"],
    namePool: "central",
    languages: Array(10).fill("English"),
  },
];

const TEMPLATES = {
  Tamil: {
    drops: [
      {
        title: "காபியில் எளிதாக கலக்கும் இனிப்பு",
        content: "காலை காபியில் இரண்டு துளிகள் சேர்த்தேன். சர்க்கரை இல்லாமல் இனிப்பு சுவை நன்றாக வந்தது. சிறிய பாட்டில் எடுத்துச் செல்லவும் வசதியாக இருக்கிறது.",
      },
      {
        title: "டீக்கு ஏற்ற அளவு கட்டுப்பாடு",
        content: "டீயில் எவ்வளவு இனிப்பு வேண்டுமோ அதை துளிகளில் சரிசெய்ய முடிகிறது. ஆரம்பத்தில் கொஞ்சம் கொஞ்சமாக சேர்த்து பார்த்தேன், குடும்பத்திற்கும் பிடித்தது.",
      },
      {
        title: "அன்றாட பானங்களுக்கு வசதி",
        content: "ஆர்டர் செய்த இரண்டு நாட்களில் பாதுகாப்பாக வந்து சேர்ந்தது. பேக்கேஜிங் நேர்த்தியாக இருந்தது, தினசரி பானங்களில் பயன்படுத்த எளிதாக இருக்கிறது.",
      },
    ],
    powder: [
      {
        title: "வீட்டு இனிப்புகளுக்கு சிறந்தது",
        content: "அரிசி பாயசம் மற்றும் கேசரியில் பயன்படுத்தினேன். சர்க்கரை அளவை விட குறைவாகவே தேவைப்பட்டது, சுவையும் நன்றாக இருந்தது.",
      },
      {
        title: "பேக்கிங் மற்றும் டீக்கு நல்லது",
        content: "வீட்டில் கேக் செய்யும்போது இந்த பவுடரைப் பயன்படுத்தினேன். நன்றாக கரைந்தது, இனிப்பு அளவை சமன்படுத்துவது எளிதாக இருந்தது.",
      },
      {
        title: "தினசரி சமையலில் வசதி",
        content: "தேநீர், பால் மற்றும் இனிப்பு வகைகளில் சிறிது சிறிதாக சேர்த்து பார்க்கிறேன். பாக்கெட் மூடி உறுதியாக இருப்பதால் ஈரப்பதம் பாதிக்கவில்லை.",
      },
    ],
  },
  Thanglish: {
    drops: [
      {
        title: "Coffee la use panna romba easy",
        content: "Morning coffee la rendu drops poten, sugar illama nalla sweet taste vandhuchu. Bottle chinnadha irundhadhala office bag la kondu poradhu easy.",
      },
      {
        title: "Tea ku correct sweetness",
        content: "Tea la evlo sweet venumo adhu mattum add panna mudiyudhu. First time konjam konjam ah try pannen, veetla ellarukkum pidichudhu.",
      },
      {
        title: "Daily drinks ku super convenient",
        content: "Online order pannadhu rendu naal la safe ah vandhuchu. Packaging nalla irundhuchu, everyday use ku romba handy ah irukku.",
      },
    ],
    powder: [
      {
        title: "Homemade sweets ku best",
        content: "Payasam and kesari la use pannen. Sugar vida konjam kammi ah pottalum nalla sweet taste irundhuchu.",
      },
      {
        title: "Baking ku easy to mix",
        content: "Home la cake try pannen, powder nalla dissolve aachu. Sweetness ah correct ah adjust panna mudinjadhu.",
      },
      {
        title: "Daily cooking la handy",
        content: "Tea, milk and sweet recipes la konjam konjam ah use pandren. Pack nalla seal ah irukku, moisture problem illa.",
      },
    ],
  },
  English: {
    drops: [
      {
        title: "Easy to add to my morning coffee",
        content: "I add a few drops to my morning coffee and it mixes in quickly. The small bottle is convenient for everyday use, and the taste is clean without an aftertaste.",
      },
      {
        title: "Simple way to control sweetness",
        content: "I like being able to adjust how much I add to tea or coffee. A couple of drops is enough for my cup, and the packaging is easy to keep on the kitchen shelf.",
      },
      {
        title: "Convenient for everyday beverages",
        content: "My order arrived well packed and on time. I have been using the drops in lemon water and cold coffee, and the bottle is easy to carry when travelling.",
      },
    ],
    powder: [
      {
        title: "Works well in homemade desserts",
        content: "I used the powder while making kheer and a simple semolina dessert. It dissolved evenly and I needed less than I expected for a pleasant sweetness.",
      },
      {
        title: "Easy to use for baking",
        content: "Tried it in a banana cake for the family and the sweetness was balanced. The resealable pouch is practical and kept the powder dry.",
      },
      {
        title: "Useful for everyday recipes",
        content: "I add a small amount to tea, milk and occasional sweet dishes. Delivery was smooth and the pack was sealed properly when it arrived.",
      },
    ],
  },
  Kannada: {
    drops: [
      {
        title: "ಬೆಳಗಿನ ಕಾಫಿಗೆ ಸುಲಭವಾಗಿ ಸೇರಿಸಬಹುದು",
        content: "ಬೆಳಗಿನ ಕಾಫಿಗೆ ಕೆಲವು ಹನಿಗಳನ್ನು ಹಾಕಿದೆ. ಸಕ್ಕರೆ ಇಲ್ಲದೆ ಒಳ್ಳೆಯ ಸಿಹಿ ರುಚಿ ಬಂತು. ಚಿಕ್ಕ ಬಾಟಲಿ ಜೊತೆಗೆ ಒಯ್ಯಲು ಸುಲಭವಾಗಿದೆ.",
      },
      {
        title: "ಟೀಗೆ ಸರಿಯಾದ ಸಿಹಿ ಪ್ರಮಾಣ",
        content: "ಟೀ ಅಥವಾ ಕಾಫಿಗೆ ಎಷ್ಟು ಸಿಹಿ ಬೇಕೋ ಅಷ್ಟೇ ಹಾಕಿಕೊಳ್ಳಬಹುದು. ಮೊದಲ ಬಾರಿ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವೇ ಸೇರಿಸಿ ನೋಡಿದೆ, ಮನೆಯವರಿಗೂ ಇಷ್ಟವಾಯಿತು.",
      },
      {
        title: "ದಿನನಿತ್ಯದ ಪಾನೀಯಗಳಿಗೆ ಅನುಕೂಲ",
        content: "ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಸುರಕ್ಷಿತವಾಗಿ ಸಮಯಕ್ಕೆ ಬಂತು. ಪ್ಯಾಕೇಜಿಂಗ್ ಚೆನ್ನಾಗಿತ್ತು, ದಿನನಿತ್ಯ ಬಳಸಲು ತುಂಬಾ ಅನುಕೂಲವಾಗಿದೆ.",
      },
    ],
    powder: [
      {
        title: "ಮನೆಯ ಸಿಹಿತಿಂಡಿಗೆ ಚೆನ್ನಾಗಿ ಹೊಂದುತ್ತದೆ",
        content: "ಪಾಯಸ ಮತ್ತು ಕೇಸರಿ ಭಾತ್‌ನಲ್ಲಿ ಬಳಸಿದೆ. ಸಕ್ಕರೆಗಿಂತ ಕಡಿಮೆ ಪ್ರಮಾಣದಲ್ಲೇ ಒಳ್ಳೆಯ ಸಿಹಿ ಬಂತು, ರುಚಿಯೂ ಚೆನ್ನಾಗಿತ್ತು.",
      },
      {
        title: "ಬೇಕಿಂಗ್‌ಗೆ ಸುಲಭವಾಗಿ ಕರಗುತ್ತದೆ",
        content: "ಮನೆಯಲ್ಲಿ ಕೇಕ್ ಮಾಡುವಾಗ ಈ ಪುಡಿ ಬಳಸಿದೆ. ಚೆನ್ನಾಗಿ ಕರಗಿತು ಮತ್ತು ಸಿಹಿಯ ಪ್ರಮಾಣವನ್ನು ಸರಿಹೊಂದಿಸುವುದು ಸುಲಭವಾಯಿತು.",
      },
      {
        title: "ದಿನನಿತ್ಯದ ಅಡುಗೆಗೆ ಉಪಯುಕ್ತ",
        content: "ಟೀ, ಹಾಲು ಮತ್ತು ಸಿಹಿ ಪದಾರ್ಥಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವೇ ಸೇರಿಸುತ್ತೇನೆ. ಪ್ಯಾಕ್ ಚೆನ್ನಾಗಿ ಸೀಲ್ ಆಗಿದ್ದು, ತೇವಾಂಶದ ಸಮಸ್ಯೆ ಇಲ್ಲ.",
      },
    ],
  },
  Malayalam: {
    drops: [
      {
        title: "രാവിലത്തെ കാപ്പിയിൽ എളുപ്പം ചേർക്കാം",
        content: "രാവിലത്തെ കാപ്പിയിൽ കുറച്ച് തുള്ളികൾ ചേർത്തു. പഞ്ചസാര ഇല്ലാതെ തന്നെ നല്ല മധുരം കിട്ടി. ചെറിയ കുപ്പി കൈയിൽ കൊണ്ടുനടക്കാൻ എളുപ്പമാണ്.",
      },
      {
        title: "ചായയിലെ മധുരം നിയന്ത്രിക്കാം",
        content: "ചായയിലും കാപ്പിയിലും എത്ര മധുരം വേണമെന്ന് നമുക്ക് തന്നെ തീരുമാനിക്കാം. ആദ്യം കുറച്ചു കുറച്ചായി ചേർത്തു നോക്കി, വീട്ടിലുള്ളവർക്കും ഇഷ്ടമായി.",
      },
      {
        title: "ദിവസേനയുള്ള പാനീയങ്ങൾക്ക് സൗകര്യം",
        content: "ഓൺലൈൻ ഓർഡർ കൃത്യസമയത്ത് സുരക്ഷിതമായി എത്തി. പാക്കിംഗ് ഭംഗിയായിരുന്നു, ദിവസേന ഉപയോഗിക്കാൻ വളരെ എളുപ്പമാണ്.",
      },
    ],
    powder: [
      {
        title: "വീട്ടിലെ മധുരപലഹാരങ്ങൾക്ക് നല്ലത്",
        content: "പായസത്തിലും കേസരിയിലും ഉപയോഗിച്ചു. പഞ്ചസാരയേക്കാൾ കുറഞ്ഞ അളവിൽ തന്നെ നല്ല മധുരവും രുചിയും കിട്ടി.",
      },
      {
        title: "ബേക്കിംഗിന് എളുപ്പത്തിൽ ലയിക്കുന്നു",
        content: "വീട്ടിൽ കേക്ക് ഉണ്ടാക്കുമ്പോൾ ഈ പൗഡർ ഉപയോഗിച്ചു. നന്നായി ലയിച്ചു, മധുരത്തിന്റെ അളവ് ക്രമീകരിക്കാൻ എളുപ്പമായി.",
      },
      {
        title: "ദിവസേനയുള്ള പാചകത്തിന് ഉപയോഗപ്രദം",
        content: "ചായ, പാൽ, മധുരവിഭവങ്ങൾ എന്നിവയിൽ കുറച്ചു വീതം ചേർക്കുന്നു. പാക്കറ്റ് നന്നായി സീൽ ചെയ്തിരിക്കുന്നതിനാൽ ഈർപ്പം ബാധിക്കുന്നില്ല.",
      },
    ],
  },
  Telugu: {
    drops: [
      {
        title: "ఉదయం కాఫీలో సులభంగా కలుపుకోవచ్చు",
        content: "ఉదయం కాఫీలో కొన్ని చుక్కలు వేశాను. పంచదార లేకుండానే మంచి తీపి రుచి వచ్చింది. చిన్న సీసా ప్రయాణంలో తీసుకెళ్లడానికి సులభంగా ఉంది.",
      },
      {
        title: "టీలో తీపిని సరిగ్గా సర్దుబాటు చేయవచ్చు",
        content: "టీ లేదా కాఫీలో ఎంత తీపి కావాలో అంతే వేసుకోవచ్చు. మొదట కొద్దికొద్దిగా ప్రయత్నించాను, ఇంట్లో అందరికీ నచ్చింది.",
      },
      {
        title: "రోజువారీ పానీయాలకు ఉపయోగకరం",
        content: "ఆన్‌లైన్ ఆర్డర్ సమయానికి సురక్షితంగా వచ్చింది. ప్యాకింగ్ బాగుంది, రోజువారీ వాడకానికి చాలా సౌకర్యంగా ఉంది.",
      },
    ],
    powder: [
      {
        title: "ఇంట్లో తయారుచేసే స్వీట్లకు బాగుంది",
        content: "పాయసం మరియు కేసరిలో వాడాను. పంచదార కంటే తక్కువ పరిమాణంలోనే మంచి తీపి, రుచి వచ్చింది.",
      },
      {
        title: "బేకింగ్‌లో సులభంగా కరిగిపోతుంది",
        content: "ఇంట్లో కేక్ చేసినప్పుడు ఈ పౌడర్ వాడాను. బాగా కరిగింది, తీపి శాతాన్ని సులభంగా సర్దుబాటు చేయగలిగాను.",
      },
      {
        title: "రోజువారీ వంటలకు ఉపయోగపడుతుంది",
        content: "టీ, పాలు, స్వీట్ రెసిపీలలో కొద్దికొద్దిగా వాడుతున్నాను. ప్యాక్ బాగా సీల్ అయి ఉండడంతో తేమ సమస్య లేదు.",
      },
    ],
  },
};

function buildName(poolKey, cursor) {
  const pool = NAME_POOLS[poolKey];
  const first = pool.first[cursor % pool.first.length];
  const last = pool.last[Math.floor(cursor / pool.first.length) % pool.last.length];
  return `${first} ${last}`;
}

const nameCursors = Object.fromEntries(Object.keys(NAME_POOLS).map((key) => [key, 0]));
const usedNames = new Set();

function nextUniqueName(poolKey) {
  let attempts = 0;
  while (attempts < 1000) {
    const name = buildName(poolKey, nameCursors[poolKey]++);
    attempts += 1;
    if (usedNames.has(name)) continue;
    usedNames.add(name);
    return name;
  }
  throw new Error(`Unable to generate a unique name for pool ${poolKey}`);
}

const records = [];
let globalIndex = 0;

for (const plan of STATE_PLANS) {
  for (let i = 0; i < plan.languages.length; i += 1) {
    const language = plan.languages[i];
    const poolKey =
      language === "Thanglish"
        ? "tamil"
        : language === "English" && plan.namePool === "telugu"
          ? "telugu"
          : language === "English"
            ? "central"
            : plan.namePool;
    const productKey = globalIndex % 2 === 0 ? "drops" : "powder";
    const product = PRODUCTS[productKey];
    const templates = TEMPLATES[language][productKey];
    const template = templates[globalIndex % templates.length];
    const rating = (() => {
      const mod = globalIndex % 10;
      if (mod < 6) return 5;
      if (mod < 9) return 4;
      return 3;
    })();
    const date = new Date(Date.UTC(2026, 0, 6) + Math.round(globalIndex * 1.4) * 86_400_000)
      .toISOString()
      .slice(0, 10);

    records.push({
      fixtureId: `fixture-review-${String(globalIndex + 1).padStart(3, "0")}`,
      fixtureOnly: true,
      status: "FIXTURE_NOT_FOR_PUBLICATION",
      customerName: nextUniqueName(poolKey),
      customerCity: plan.cities[i % plan.cities.length],
      customerState: plan.state,
      region: plan.region,
      language,
      productPurchased: product.productPurchased,
      productId: product.productId,
      productSlug: product.productSlug,
      rating,
      reviewTitle: template.title,
      description: template.content,
      reviewDate: date,
      verifiedPurchase: false,
    });
    globalIndex += 1;
  }
}

function countBy(list, key) {
  return list.reduce((counts, item) => {
    const value = item[key];
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

function assertDistribution(actual, expected, label) {
  const keys = new Set([...Object.keys(actual), ...Object.keys(expected)]);
  for (const key of keys) {
    if ((actual[key] ?? 0) !== (expected[key] ?? 0)) {
      throw new Error(
        `${label} mismatch for ${key}: expected ${expected[key] ?? 0}, got ${actual[key] ?? 0}`,
      );
    }
  }
}

if (records.length !== TOTAL) {
  throw new Error(`Expected ${TOTAL} fixture records, got ${records.length}`);
}

assertDistribution(countBy(records, "region"), { "South India": 160, "Central India": 40 }, "Region");
assertDistribution(
  countBy(records, "customerState"),
  {
    "Tamil Nadu": 55,
    Kerala: 30,
    Karnataka: 35,
    "Andhra Pradesh": 20,
    Telangana: 20,
    "Madhya Pradesh": 30,
    Chhattisgarh: 10,
  },
  "State",
);
assertDistribution(
  countBy(records, "language"),
  { Tamil: 35, Thanglish: 35, English: 50, Kannada: 25, Malayalam: 25, Telugu: 30 },
  "Language",
);
assertDistribution(countBy(records, "productPurchased"), {
  "Real Sweetener Drops": 100,
  "Real Sweetener Powder": 100,
}, "Product");

for (const record of records) {
  if (!record.reviewTitle || !record.description || !record.customerName) {
    throw new Error(`Incomplete fixture record ${record.fixtureId}`);
  }
}

function writeJson(relativePath, data) {
  const target = path.join(OUTPUT_DIR, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

const languages = ["Tamil", "Thanglish", "English", "Kannada", "Malayalam", "Telugu"];
const languageSlugs = {
  Tamil: "tamil",
  Thanglish: "thanglish",
  English: "english",
  Kannada: "kannada",
  Malayalam: "malayalam",
  Telugu: "telugu",
};

writeJson("all.json", records);
writeJson(
  "by-region/south-india.json",
  records.filter((record) => record.region === "South India"),
);
writeJson(
  "by-region/central-india.json",
  records.filter((record) => record.region === "Central India"),
);
for (const language of languages) {
  writeJson(
    `by-language/${languageSlugs[language]}.json`,
    records.filter((record) => record.language === language),
  );
}

writeJson("manifest.json", {
  schemaVersion: 1,
  fixtureOnly: true,
  warning:
    "Synthetic records for layout and content-preparation tests only. Never publish, import as customer reviews, or use for review statistics or purchase verification.",
  total: records.length,
  regionalDistribution: countBy(records, "region"),
  stateDistribution: countBy(records, "customerState"),
  languageDistribution: countBy(records, "language"),
  productDistribution: countBy(records, "productPurchased"),
  ratingDistribution: countBy(records, "rating"),
  files: {
    all: "all.json",
    byRegion: {
      "South India": "by-region/south-india.json",
      "Central India": "by-region/central-india.json",
    },
    byLanguage: Object.fromEntries(
      languages.map((language) => [language, `by-language/${languageSlugs[language]}.json`]),
    ),
  },
});

console.log(
  `Generated ${records.length} fixture-only review records in ${path.relative(ROOT, OUTPUT_DIR)}`,
);
console.log("Region:", countBy(records, "region"));
console.log("Language:", countBy(records, "language"));
console.log("State:", countBy(records, "customerState"));
console.log("Product:", countBy(records, "productPurchased"));
console.log("Rating:", countBy(records, "rating"));

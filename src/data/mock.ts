import {
  Plant,
  Collection,
  ReminderTask,
  DiagnoseRecord,
  Disease,
  CommunityPost,
} from "@/types";

// Temporary catalog data used by screens that have not been connected to the API yet.
const img = (seed: string, w = 600, h = 600) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

export const PLANTS: Plant[] = [
  {
    id: "p1",
    commonName: "Chinese hibiscus",
    scientificName: "Hibiscus rosa-sinensis",
    alsoKnownAs: ["China rose", "Hawaiian hibiscus"],
    cultivars: ["Cooperi", "Fiesta", "President"],
    image: img("hibiscus"),
    images: [img("hibiscus1"), img("hibiscus2"), img("hibiscus3")],
    category: "Flowers",
    tag: "Superhot",
    health: "healthy",
    description:
      "A vigorous flowering shrub prized for its large, trumpet-shaped blooms that open for a single day.",
    care: {
      water: "Water when the top inch of soil is dry, about 2-3x/week.",
      sunlight: "Full sun, at least 6 hours of direct light daily.",
      temperature: "16°C – 32°C. Protect from frost.",
      fertilizer: "Feed with a potassium-rich fertilizer every 2 weeks in bloom season.",
      humidity: "Moderate to high humidity preferred.",
    },
    culture: {
      origin: "East Asia",
      family: "Malvaceae",
      toxicity: "Mildly toxic to pets if ingested.",
      bloomTime: "Year-round in warm climates.",
    },
  },
  {
    id: "aloe-vera",
    commonName: "Aloe vera",
    scientificName: "Aloe barbadensis",
    alsoKnownAs: ["Medicinal aloe"],
    image: "",
    images: [],
    category: "Succulents",
    tag: "Trending",
    health: "healthy",
    description:
      "A drought-tolerant succulent traditionally used in skin care and herbal preparations.",
    care: {
      water: "Let the soil dry completely, then water deeply every 2-3 weeks.",
      sunlight: "Bright indirect light or a few hours of gentle direct sun.",
      temperature: "13°C - 29°C. Protect from frost.",
      fertilizer: "Use a diluted succulent fertilizer once in spring and summer.",
      humidity: "Average indoor humidity; avoid persistently damp conditions.",
    },
    culture: {
      origin: "Arabian Peninsula",
      family: "Asphodelaceae",
      toxicity: "Toxic to pets if ingested.",
      bloomTime: "Occasional blooms in mature plants.",
    },
  },
  {
    id: "p2",
    commonName: "Madagascar periwinkle",
    scientificName: "Catharanthus roseus",
    image: img("periwinkle"),
    images: [img("periwinkle1"), img("periwinkle2")],
    category: "Flowers",
    tag: "Hot",
    health: "healthy",
    description: "A hardy, drought-tolerant bloomer that flowers continuously in warm weather.",
    care: {
      water: "Drought tolerant; water when soil is fully dry.",
      sunlight: "Full sun to partial shade.",
      temperature: "18°C – 30°C.",
      fertilizer: "Light monthly feeding.",
      humidity: "Tolerates low humidity well.",
    },
    culture: {
      origin: "Madagascar",
      family: "Apocynaceae",
      toxicity: "Toxic if ingested by humans and pets.",
      bloomTime: "Spring through fall.",
    },
  },
  {
    id: "p3",
    commonName: "Common lantana",
    scientificName: "Lantana camara",
    image: img("lantana"),
    category: "Flowers",
    tag: "Hot",
    health: "warning",
    description: "Clusters of small, colorful flowers that attract butterflies and pollinators.",
    care: {
      water: "Water moderately, allow to dry between waterings.",
      sunlight: "Full sun.",
      temperature: "15°C – 32°C.",
      fertilizer: "Feed monthly during growing season.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "Central & South America",
      family: "Verbenaceae",
      toxicity: "Toxic to pets and livestock.",
      bloomTime: "Spring to first frost.",
    },
  },
  {
    id: "p4",
    commonName: "Pink calla lily",
    scientificName: "Zantedeschia rehmannii",
    alsoKnownAs: ["Pink calla", "Red calla lily", "Pink arum lily"],
    cultivars: ["Pink Melody", "Rubylite Pink Ice", "Garnet Glow"],
    image: img("callalily"),
    images: [img("calla1"), img("calla2"), img("calla3"), img("calla4")],
    category: "Flowers",
    health: "healthy",
    description:
      "An elegant rhizomatous perennial known for its funnel-shaped spathes in soft pink hues.",
    care: {
      water: "Keep soil consistently moist, never soggy.",
      sunlight: "Bright indirect light to partial sun.",
      temperature: "18°C – 24°C.",
      fertilizer: "Balanced liquid fertilizer every 2-4 weeks in growing season.",
      humidity: "Moderate to high humidity.",
    },
    culture: {
      origin: "South Africa",
      family: "Araceae",
      toxicity: "Toxic to pets and humans if ingested.",
      bloomTime: "Late spring to summer.",
    },
  },
  {
    id: "p5",
    commonName: "Bigleaf hydrangea",
    scientificName: "Hydrangea macrophylla",
    alsoKnownAs: ["French hydrangea", "Lacecap hydrangea", "Penny mac", "Hortensia"],
    cultivars: ["Tricolor", "Lanarth White", "Möwe", "Miss Saori", "Pia"],
    image: img("hydrangea"),
    images: [img("hydrangea1"), img("hydrangea2"), img("hydrangea3")],
    category: "Flowers",
    health: "healthy",
    description:
      "A classic flowering shrub whose blue, pink, or purple mophead blooms shift color with soil pH.",
    care: {
      water: "Keep soil moist; water deeply 2-3x per week.",
      sunlight: "Morning sun, afternoon shade.",
      temperature: "15°C – 27°C.",
      fertilizer: "Feed in spring with a balanced slow-release fertilizer.",
      humidity: "Average to high humidity.",
    },
    culture: {
      origin: "Japan",
      family: "Hydrangeaceae",
      toxicity: "Toxic to pets and humans if ingested.",
      bloomTime: "Summer to early fall.",
    },
  },
  {
    id: "p6",
    commonName: "Johnny jump up",
    scientificName: "Viola tricolor",
    image: img("viola"),
    category: "Flowers",
    health: "healthy",
    description: "A charming, cold-hardy little viola with cheerful tri-colored petals.",
    care: {
      water: "Keep soil evenly moist.",
      sunlight: "Full sun to part shade.",
      temperature: "7°C – 24°C.",
      fertilizer: "Light monthly feed.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "Europe",
      family: "Violaceae",
      toxicity: "Non-toxic, edible flowers.",
      bloomTime: "Early spring to early summer.",
    },
  },
  {
    id: "p7",
    commonName: "Common bean",
    scientificName: "Phaseolus vulgaris",
    image: img("beans"),
    category: "Vegetables",
    health: "healthy",
    description: "A fast-growing climbing vegetable producing tender pods within weeks.",
    care: {
      water: "Water regularly, keep soil consistently moist.",
      sunlight: "Full sun, 6+ hours daily.",
      temperature: "18°C – 29°C.",
      fertilizer: "Low nitrogen fertilizer; beans fix their own nitrogen.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "Central America",
      family: "Fabaceae",
      toxicity: "Non-toxic when cooked.",
      bloomTime: "Summer.",
    },
  },
  {
    id: "p8",
    commonName: "Beet",
    scientificName: "Beta vulgaris",
    image: img("beet"),
    category: "Vegetables",
    health: "healthy",
    care: {
      water: "Keep soil moist, about 2.5cm of water per week.",
      sunlight: "Full sun.",
      temperature: "10°C – 24°C.",
      fertilizer: "Balanced fertilizer at planting.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "Mediterranean",
      family: "Amaranthaceae",
      toxicity: "Non-toxic.",
      bloomTime: "N/A (grown for roots).",
    },
  },
  {
    id: "p9",
    commonName: "Tomato",
    scientificName: "Solanum lycopersicum",
    image: img("tomato"),
    category: "Vegetables",
    health: "warning",
    care: {
      water: "Deep watering 2-3x per week.",
      sunlight: "Full sun, 6-8 hours.",
      temperature: "18°C – 29°C.",
      fertilizer: "Feed every 2 weeks with tomato fertilizer.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "South America",
      family: "Solanaceae",
      toxicity: "Fruit edible; leaves mildly toxic.",
      bloomTime: "Summer.",
    },
  },
  {
    id: "p10",
    commonName: "Chinese money plant",
    scientificName: "Pilea peperomioides",
    image: img("pilea"),
    category: "Leaf Plants",
    health: "healthy",
    care: {
      water: "Water when top 2 inches of soil are dry.",
      sunlight: "Bright indirect light.",
      temperature: "18°C – 24°C.",
      fertilizer: "Monthly balanced fertilizer in growing season.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "China",
      family: "Urticaceae",
      toxicity: "Non-toxic to pets.",
      bloomTime: "Rarely flowers indoors.",
    },
  },
  {
    id: "p11",
    commonName: "Heart of Jesus",
    scientificName: "Caladium bicolor",
    image: img("caladium"),
    category: "Leaf Plants",
    health: "healthy",
    care: {
      water: "Keep soil consistently moist.",
      sunlight: "Bright indirect light to partial shade.",
      temperature: "18°C – 27°C.",
      fertilizer: "Light monthly feed in growing season.",
      humidity: "High humidity preferred.",
    },
    culture: {
      origin: "South America",
      family: "Araceae",
      toxicity: "Toxic to pets and humans if ingested.",
      bloomTime: "Grown for foliage.",
    },
  },
  {
    id: "p12",
    commonName: "Garden petunia",
    scientificName: "Petunia atkinsiana",
    image: img("petunia"),
    category: "Flowers",
    health: "healthy",
    care: {
      water: "Water when topsoil feels dry.",
      sunlight: "Full sun.",
      temperature: "15°C – 29°C.",
      fertilizer: "Feed every 2 weeks for continuous bloom.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "South America",
      family: "Solanaceae",
      toxicity: "Non-toxic.",
      bloomTime: "Spring to frost.",
    },
  },
  {
    id: "p13",
    commonName: "Orange daylily",
    scientificName: "Hemerocallis fulva",
    image: img("daylily"),
    category: "Flowers",
    tag: "Hot",
    health: "healthy",
    care: {
      water: "Water weekly, more in heat.",
      sunlight: "Full sun to part shade.",
      temperature: "10°C – 32°C.",
      fertilizer: "Balanced fertilizer in spring.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "Asia",
      family: "Asphodelaceae",
      toxicity: "Toxic to cats.",
      bloomTime: "Early to mid summer.",
    },
  },
  {
    id: "p14",
    commonName: "Crepe myrtle",
    scientificName: "Lagerstroemia indica",
    image: img("crepemyrtle"),
    category: "Trees",
    health: "healthy",
    care: {
      water: "Water deeply, weekly when young.",
      sunlight: "Full sun.",
      temperature: "7°C – 35°C.",
      fertilizer: "Slow-release fertilizer in spring.",
      humidity: "Average humidity.",
    },
    culture: {
      origin: "China",
      family: "Lythraceae",
      toxicity: "Non-toxic.",
      bloomTime: "Summer to fall.",
    },
  },
];

export const COLLECTIONS: Collection[] = [
  {
    id: "c1",
    name: "Vegetables",
    plantIds: ["p7", "p8", "p9"],
    coverImages: [img("beans"), img("beet"), img("tomato")],
    reminderSummary: "No reminders",
  },
  {
    id: "c2",
    name: "Flowers",
    plantIds: ["p6", "p10", "p4"],
    coverImages: [img("petunia"), img("pilea"), img("callalily")],
    reminderSummary: "2 tasks to-do in 2 days",
  },
];

export const REMINDERS: ReminderTask[] = [
  {
    id: "r1",
    plantId: "p6",
    plantName: "Johnny jump up",
    plantImage: img("viola"),
    type: "Water",
    time: "8:00 AM",
    done: false,
  },
  {
    id: "r2",
    plantId: "p6",
    plantName: "Johnny jump up",
    plantImage: img("viola"),
    type: "Fertilize",
    time: "9:00 AM",
    done: false,
  },
  {
    id: "r3",
    plantId: "p4",
    plantName: "Pink calla lily",
    plantImage: img("callalily"),
    type: "Water",
    time: "6:30 PM",
    done: true,
  },
  {
    id: "r4",
    plantId: "p9",
    plantName: "Tomato",
    plantImage: img("tomato"),
    type: "Mist",
    time: "7:00 AM",
    done: false,
  },
];

export const DIAGNOSE_HISTORY: DiagnoseRecord[] = [
  {
    id: "d1",
    plantImage: img("rustleaf"),
    diseaseName: "Rust disease",
    date: "Aug 12, 2026",
    severity: "Moderate",
  },
  {
    id: "d2",
    plantImage: img("tomato"),
    diseaseName: "Early blight",
    date: "Aug 3, 2026",
    severity: "Mild",
  },
  {
    id: "d3",
    plantImage: img("lantana"),
    diseaseName: "Powdery mildew",
    date: "Jul 21, 2026",
    severity: "Severe",
  },
];

export const DISEASES: Disease[] = [
  {
    id: "dis1",
    name: "Rust disease",
    plantName: "Common bean",
    image: img("rustleaf"),
    summary:
      "There is red mold or red spots on your plant, which suggests it suffers from rust disease.",
    overview:
      "Rust disease is a fungus that is most common on the lower leaves of mature plants. If a plant is severely infected, leaves may yellow and eventually drop off. The disease causes blemishes on the leaves that resemble rust spots, hence the name.",
    symptoms: [
      "Small orange, yellow, or reddish-brown spots on leaf undersides.",
      "Yellowing of upper leaf surfaces opposite the spots.",
      "Premature leaf drop in severe infections.",
      "Stunted growth and reduced yield.",
    ],
    causes: [
      "Fungal spores spread by wind, water splash, or contaminated tools.",
      "Prolonged leaf wetness and high humidity.",
      "Poor air circulation between plants.",
      "Overcrowded planting.",
    ],
    treatments: [
      {
        id: "t1",
        title: "Remove infected leaves",
        description: "Prune and discard affected foliage to stop the spread. Do not compost infected material.",
        icon: "cultural",
      },
      {
        id: "t2",
        title: "Apply neem oil",
        description: "Spray an organic neem oil solution weekly on all leaf surfaces.",
        icon: "organic",
      },
      {
        id: "t3",
        title: "Copper fungicide",
        description: "For severe infections, apply a copper-based fungicide every 7-10 days.",
        icon: "chemical",
      },
      {
        id: "t4",
        title: "Improve air circulation",
        description: "Space plants further apart and prune dense growth to reduce humidity around leaves.",
        icon: "cultural",
      },
    ],
  },
];

export const COMMUNITY_POSTS: CommunityPost[] = PLANTS.filter((p) => p.tag).map(
  (p, i) => ({
    id: `post-${p.id}`,
    user: {
      name: ["Mai Nguyen", "Linh Tran", "Huy Pham", "Anh Le"][i % 4],
      avatar: img(`avatar${i}`, 100, 100),
    },
    plant: p,
    caption: `My ${p.commonName.toLowerCase()} is blooming beautifully this week 🌸`,
    likes: 120 + i * 37,
    comments: 8 + i * 3,
    tag: p.tag as "Superhot" | "Hot",
  })
);

export const EXPLORE_TILES = [
  { id: "e1", title: "Native Plants", image: img("native") },
  { id: "e2", title: "Toxic Plants", image: img("toxic") },
  { id: "e3", title: "Drought Tolerant", image: img("drought") },
  { id: "e4", title: "Pet Friendly", image: img("petfriendly") },
];

export const WEATHER = {
  location: "Vietnam",
  tempC: 25,
  lowC: 22,
  highC: 31,
  condition: "rain" as "rain" | "sun" | "cloud",
};

export function getPlantById(id: string): Plant | undefined {
  return PLANTS.find((p) => p.id === id);
}

export function getCollectionById(id: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.id === id);
}

export function getDiseaseById(id: string): Disease | undefined {
  return DISEASES.find((d) => d.id === id);
}

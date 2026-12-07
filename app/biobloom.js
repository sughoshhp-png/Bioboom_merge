use client 
import React, { useState, useRef, useMemo } from 'react';
import {
  Home,
  ScanLine,
  Sprout,
  Check,
  Compass,
  MapPin,
  Bell,
  Plus,
  Heart,
  Sparkles,
  Sun,
  AlertCircle,
  ArrowRight,
  Upload,
  Clock,
  Info,
  Eye,
  EyeOff,
  LogOut,
  ChevronDown,
  Download,
  Search,
  X,
  MessageSquare,
  ShieldCheck,
  Leaf,
  Loader2,
  ExternalLink,
  CheckCircle2,
  Menu
} from 'lucide-react';

// ============================================================================
// CUSTOM BOTANICAL SVG ILLUSTRATIONS (Matching Wireframes)
// ============================================================================

const BioBloomLogo = () => (
  <div className="w-10 h-10 rounded-xl bg-[#236B43] flex items-center justify-center shadow-sm shrink-0">
    <svg viewBox="0 0 32 32" className="w-6 h-6 text-white" fill="none">
      <path
        d="M11 24C11 16.5 15.5 9 23 8C23 15.5 18.5 21.5 11 24Z"
        fill="currentColor"
      />
      <path
        d="M11 24C7.5 21.5 6.5 16.5 9 13C12 15 12.5 19.5 11 24Z"
        fill="#A7E3BF"
      />
      <path
        d="M11 24V27"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

const BotanicalThumb = ({ type = 'knotweed', size = 'sm' }) => {
  const isLarge = size === 'lg';
  const boxClass = isLarge
    ? 'w-full h-36 rounded-xl bg-[#EFF2EC] flex items-center justify-center relative overflow-hidden'
    : 'w-12 h-12 rounded-xl bg-[#EFF2EC] flex items-center justify-center shrink-0';

  return (
    <div className={boxClass}>
      {isLarge && (
        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 200 140" fill="none">
          <path d="M35 130L165 20M55 10L155 135" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}
      {type === 'knotweed' && (
        <svg viewBox="0 0 48 48" className={isLarge ? 'w-20 h-20 relative z-10' : 'w-9 h-9'}>
          <path d="M24 44V18" stroke="#2D7A4D" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 34C18 34 15 30 15 30C19 28 22 30 24 34Z" fill="#2D7A4D" />
          <path d="M24 31C30 31 33 27 33 27C29 25 26 27 24 31Z" fill="#2D7A4D" />
          <rect x="20" y="9" width="8" height="14" rx="4" fill="#B6A384" />
        </svg>
      )}
      {type === 'tomato' && (
        <svg viewBox="0 0 48 48" className={isLarge ? 'w-20 h-20 relative z-10' : 'w-9 h-9'}>
          <path d="M24 44V20" stroke="#2D7A4D" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 35C18 35 14 30 14 30C19 28 22 31 24 35Z" fill="#2D7A4D" />
          <path d="M24 32C30 32 34 27 34 27C29 25 26 28 24 32Z" fill="#2D7A4D" />
          <circle cx="24" cy="16" r="6" fill="#E09F3E" />
          <circle cx="20" cy="19" r="4.5" fill="#E6B35A" />
          <circle cx="28" cy="19" r="4.5" fill="#D48C2A" />
        </svg>
      )}
      {type === 'ragweed' && (
        <svg viewBox="0 0 48 48" className={isLarge ? 'w-20 h-20 relative z-10' : 'w-9 h-9'}>
          <path d="M24 44V20" stroke="#2D7A4D" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 35C18 35 15 31 15 31C19 29 22 31 24 35Z" fill="#2D7A4D" />
          <path d="M24 32C30 32 33 28 33 28C29 26 26 28 24 32Z" fill="#2D7A4D" />
          <path d="M17 20C17 14 20 11 24 11C28 11 31 14 31 20H17Z" fill="#A3AD5E" />
        </svg>
      )}
      {type === 'purple' && (
        <svg viewBox="0 0 64 64" className={isLarge ? 'w-24 h-24 relative z-10' : 'w-10 h-10'}>
          <path d="M32 60V30" stroke="#236B43" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 48C23 48 19 41 19 41C25 39 29 42 32 48Z" fill="#236B43" />
          <path d="M32 44C41 44 45 37 45 37C39 35 35 38 32 44Z" fill="#236B43" />
          <circle cx="32" cy="20" r="7" fill="#7E5A9B" />
          <circle cx="25" cy="25" r="6" fill="#9270AF" />
          <circle cx="39" cy="25" r="6" fill="#6D4B89" />
          <circle cx="32" cy="24" r="3" fill="#F2C94C" />
        </svg>
      )}
      {type === 'red' && (
        <svg viewBox="0 0 64 64" className={isLarge ? 'w-24 h-24 relative z-10' : 'w-10 h-10'}>
          <path d="M32 60V30" stroke="#236B43" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 48C23 48 19 41 19 41C25 39 29 42 32 48Z" fill="#236B43" />
          <path d="M32 44C41 44 45 37 45 37C39 35 35 38 32 44Z" fill="#236B43" />
          <circle cx="32" cy="20" r="7" fill="#B8564F" />
          <circle cx="25" cy="25" r="6" fill="#C96A63" />
          <circle cx="39" cy="25" r="6" fill="#A34640" />
        </svg>
      )}
      {type === 'gold' && (
        <svg viewBox="0 0 64 64" className={isLarge ? 'w-24 h-24 relative z-10' : 'w-10 h-10'}>
          <path d="M32 60V30" stroke="#236B43" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 48C23 48 19 41 19 41C25 39 29 42 32 48Z" fill="#236B43" />
          <path d="M32 44C41 44 45 37 45 37C39 35 35 38 32 44Z" fill="#236B43" />
          <circle cx="32" cy="20" r="7" fill="#C8962E" />
          <circle cx="25" cy="25" r="6" fill="#DBA940" />
          <circle cx="39" cy="25" r="6" fill="#B58420" />
        </svg>
      )}
      {type === 'reed' && (
        <svg viewBox="0 0 64 64" className={isLarge ? 'w-24 h-24 relative z-10' : 'w-10 h-10'}>
          <path d="M32 60V22" stroke="#236B43" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 60V28" stroke="#2D7A4D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 54C40 48 44 38 44 30" stroke="#236B43" strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="29.5" y="14" width="5" height="14" rx="2.5" fill="#9E7B4F" />
          <rect x="21.5" y="20" width="5" height="12" rx="2.5" fill="#B38F62" />
        </svg>
      )}
    </div>
  );
};

// ============================================================================
// ASHLAND, MA ECOLOGY & FLL CHALLENGERS GARDEN DATA
// ============================================================================

const TEAM_EMAILS = [
  'mindcoders@biobloom.com',
  'fllmindcoders@gmail.com'
];

const ASHLAND_LOCATION = {
  city: 'Ashland, MA',
  zone: 'USDA Zone 6b · Middlesex County',
  ecoregion: 'Sudbury River Watershed · MetroWest New England',
  corridorScore: 78,
  activeGardens: 112,
  corridorHighlights: [
    {
      name: 'Sudbury River Riparian Buffer',
      detail: 'Connects backyard wetland-edge plantings like Swamp Milkweed and Joe-Pye Weed for migrating monarchs.'
    },
    {
      name: 'Marathon Park & MindCoders Pollinator Stepping-Stones',
      detail: '333 Pleasant St corridor linking student & community native beds across central Ashland.'
    },
    {
      name: 'Ashland State Park Woodland Edge',
      detail: 'Oak-hickory canopy supporting native spring mason bees, chickadees, and overwintering Lepidoptera.'
    }
  ],
  places: [
    {
      name: 'Garden in the Woods (Native Plant Trust)',
      type: 'Botanic Garden & Native Nursery',
      distance: '5.5 mi away',
      address: '180 Hemenway Rd, Framingham, MA 01701',
      highlight: 'New England’s premier living museum of native wildflowers with two miles of woodland & stream paths and peat-free Massachusetts native plugs.'
    },
    {
      name: 'Ashland Town Forest & Bay Circuit Trail',
      type: 'Local Conservation Habitat',
      distance: '1.3 mi away',
      address: 'Oak St, Ashland, MA 01721',
      highlight: 'Reference MetroWest oak-pine forest and vernal wetland ecosystem ideal for observing native understory species.'
    },
    {
      name: 'Ashland State Park',
      type: 'Watershed & Shoreline Sanctuary',
      distance: '2.9 mi away',
      address: '156 W Union St, Ashland, MA 01721',
      highlight: 'Reservoir shoreline and wooded trails showcasing native New England shrubs, milkweed edges, and songbird habitat.'
    },
    {
      name: 'Ashland Farmers Market',
      type: 'Community Ecology & Local Growers',
      distance: '2.2 mi away',
      address: '125 Front St, Ashland, MA 01721',
      highlight: 'Community hub in downtown Ashland featuring local MetroWest organic seedlings, compost groups, and pollinator advocacy.'
    },
    {
      name: "Russell's Garden Center",
      type: 'MetroWest Native Perennial Source',
      distance: '8.7 mi away',
      address: '397 Boston Post Rd, Wayland, MA 01778',
      highlight: 'Historic MetroWest garden center carrying straight-species Massachusetts pollinator hosts and organic blight remedies.'
    }
  ]
};

const SAMPLE_SCENARIOS = [
  {
    id: 'northeast-border',
    title: 'Ashland Northeast Border Patch',
    subtitle: 'Japanese knotweed shoots, damp fence edge & native ferns',
    description:
      'Damp northeast fence border in Ashland, MA (USDA Zone 6b) where hollow bamboo-like stems with shovel-shaped leaves (Japanese knotweed) are emerging near Sensitive Fern, alongside Common Ragweed seedlings sprouting by the gravel walkway.'
  },
  {
    id: 'pollinator-raised-bed',
    title: 'MindCoders Pollinator Raised Bed',
    subtitle: 'Wild bergamot, swamp milkweed & heirloom tomato bed',
    description:
      'Sunny community raised bed in Ashland, MA with thriving Wild Bergamot (Monarda fistulosa), Swamp Milkweed visited by monarchs and bumblebees, and an heirloom Tomato plant showing concentric dark early-blight spots on lower leaves.'
  },
  {
    id: 'backyard-native-meadow',
    title: 'MetroWest Backyard Native Meadow',
    subtitle: 'New England aster, little bluestem & oak leaf litter',
    description:
      'Sunny Zone 6b Massachusetts pocket meadow featuring New England Aster, Little Bluestem bunchgrass, Black-Eyed Susan, and unmulched sandy-loam patches suitable for ground-nesting native mining bees.'
  }
];

const INITIAL_GARDEN_STATE = {
  lastScanned: 'June 12, 2026',
  gardenScore: 82,
  scoreDelta: '6 points this month',
  scoreLabel: 'Very good',
  headline: 'A healthy, diverse habitat',
  speciesCount: 24,
  nativeCount: 18,
  introducedCount: 6,
  pollinatorCount: 12,
  pollinatorSubtext: '4 species expected today',
  subScores: {
    plantHealth: 88,
    nativeDiversity: 74,
    pollinatorSupport: 86,
    safety: 91
  },
  attentionItems: [
    {
      id: 'att-1',
      name: 'Japanese knotweed',
      badge: 'Remove',
      badgeTone: 'danger',
      subtitle: 'Invasive · northeast border',
      thumb: 'knotweed',
      priority: 'high'
    },
    {
      id: 'att-2',
      name: 'Tomato plant',
      badge: 'Check',
      badgeTone: 'warning',
      subtitle: 'Possible early blight',
      thumb: 'tomato',
      priority: 'medium'
    },
    {
      id: 'att-3',
      name: 'Common ragweed',
      badge: 'Allergen',
      badgeTone: 'allergen',
      subtitle: 'Matches your pollen sensitivity',
      thumb: 'ragweed',
      priority: 'medium'
    }
  ],
  highPriorityAlert: {
    title: 'Safely remove Japanese knotweed',
    description:
      'This invasive plant can spread rapidly in Massachusetts wetlands and yards, crowding out native habitat. Avoid cutting or composting before reviewing MA disposal guidance.',
    duration: '45–60 min',
    zone: 'Northeast border',
    timing: 'Best this week',
    steps: [
      'Do NOT mow, weed-whack, or place stems in Ashland yard-waste compost — fragments as small as 1 cm can root a new colony.',
      'Dig out rhizomes carefully within a 3 ft radius, staging all roots and hollow canes on a heavy tarp.',
      'Dry thoroughly on the tarp or seal tightly in heavy-duty contractor bags for municipal trash disposal per Massachusetts invasive plant guidelines.',
      'Brush soil and root fragments off boots and shovels before walking back toward your raised beds.',
      'Monitor the northeast border every 2 weeks and shade out the site with dense native shrubs or Swamp Milkweed once clear.'
    ]
  },
  tasks: [
    {
      id: 'task-1',
      title: 'Treat early blight',
      subtitle: 'Tomato plant · 15 min',
      day: 'Today',
      dayTone: 'amber',
      completed: false
    },
    {
      id: 'task-2',
      title: 'Water deeply',
      subtitle: 'Wild bergamot · 10 min',
      day: 'Wednesday',
      dayTone: 'neutral',
      completed: false
    },
    {
      id: 'task-3',
      title: 'Monitor regrowth',
      subtitle: 'Northeast border · 5 min',
      day: 'Sunday',
      dayTone: 'neutral',
      completed: true
    }
  ],
  projectedImpact: {
    targetScore: 91,
    nativeDelta: '+5',
    pollinatorDelta: '+8',
    invasiveDelta: '-1'
  },
  recommendedPlants: [
    {
      id: 'rec-1',
      name: 'Swamp Milkweed',
      scientificName: 'Asclepias incarnata',
      match: 98,
      thumb: 'red',
      sun: 'Full sun',
      care: 'Low care',
      benefit: 'Essential Massachusetts Monarch butterfly host plant; insect-pollinated with heavy sticky pollen that will not trigger airborne pollen allergies.'
    },
    {
      id: 'rec-2',
      name: 'New England Aster',
      scientificName: 'Symphyotrichum novae-angliae',
      match: 95,
      thumb: 'purple',
      sun: 'Full sun',
      care: 'Low care',
      benefit: 'Late-season nectar magnet for native MetroWest bumblebees and migrating monarchs right through crisp autumn frosts.'
    },
    {
      id: 'rec-3',
      name: 'Wild Bergamot',
      scientificName: 'Monarda fistulosa',
      match: 92,
      thumb: 'gold',
      sun: 'Full sun',
      care: 'Low care',
      benefit: 'Supports ruby-throated hummingbirds and specialist solitary bees; hollow winter stems shelter beneficial insects.'
    },
    {
      id: 'rec-4',
      name: 'Little Bluestem',
      scientificName: 'Schizachyrium scoparium',
      match: 89,
      thumb: 'reed',
      sun: 'Full sun',
      care: 'Low care',
      benefit: 'Copper-blue native Massachusetts bunchgrass providing skipper butterfly larval habitat and winter seeds for Ashland juncos & chickadees.'
    }
  ],
  detectedPlants: [
    {
      id: 'pl-1',
      name: 'Swamp Milkweed',
      scientificName: 'Asclepias incarnata',
      nativeStatus: 'Native (MA)',
      healthStatus: 'Thriving',
      pollinatorValue: 'Very High · Monarch caterpillars & native bees',
      allergyWarning: 'None (insect-pollinated, non-airborne)',
      invasiveRisk: 'None',
      careSummary: 'Keep evenly moist in sunny borders; leave stalks standing through winter in Ashland for stem-nesting bees.',
      thumb: 'red'
    },
    {
      id: 'pl-2',
      name: 'Wild Bergamot',
      scientificName: 'Monarda fistulosa',
      nativeStatus: 'Native (MA)',
      healthStatus: 'Healthy',
      pollinatorValue: 'High · Bumblebees & hummingbirds',
      allergyWarning: 'Safe for pollen sensitivity',
      invasiveRisk: 'None',
      careSummary: 'Thin crowded stems slightly for summer airflow in humid New England weather; leave seed heads for goldfinches.',
      thumb: 'purple'
    },
    {
      id: 'pl-3',
      name: 'Heirloom Tomato',
      scientificName: 'Solanum lycopersicum',
      nativeStatus: 'Introduced',
      healthStatus: 'Needs check · Possible early blight',
      pollinatorValue: 'Moderate · Buzz-pollinated by bumblebees',
      allergyWarning: 'Safe for your profile',
      invasiveRisk: 'None',
      careSummary: 'Prune spotted bottom leaves 8 inches above soil, mulch with clean straw, and water at the root zone in morning.',
      thumb: 'tomato'
    },
    {
      id: 'pl-4',
      name: 'Japanese Knotweed',
      scientificName: 'Reynoutria japonica',
      nativeStatus: 'Invasive',
      healthStatus: 'Vigorous · Action required',
      pollinatorValue: 'Crowds out native Sudbury River flora',
      allergyWarning: 'Late-summer bloom pollen',
      invasiveRisk: 'High Massachusetts risk',
      careSummary: 'Follow MA containment protocol immediately. Bag all rhizome fragments for trash — never place in town compost.',
      thumb: 'knotweed'
    },
    {
      id: 'pl-5',
      name: 'Common Ragweed',
      scientificName: 'Ambrosia artemisiifolia',
      nativeStatus: 'Native (Weedy)',
      healthStatus: 'Pre-bloom',
      pollinatorValue: 'Wind-pollinated · Low bee nectar',
      allergyWarning: 'High · Matches your Pollen sensitivity',
      invasiveRisk: 'Disturbed-soil colonizer',
      careSummary: 'Hand-pull with gloves after rain before August wind-borne pollen release in Middlesex County.',
      thumb: 'ragweed'
    },
    {
      id: 'pl-6',
      name: 'Little Bluestem',
      scientificName: 'Schizachyrium scoparium',
      nativeStatus: 'Native (MA)',
      healthStatus: 'Thriving',
      pollinatorValue: 'Native skipper host & songbird seed',
      allergyWarning: 'Low risk',
      invasiveRisk: 'None',
      careSummary: 'Wait until late April (after Ashland temperatures pass 50°F) before trimming old winter tufts.',
      thumb: 'reed'
    }
  ]
};

// ============================================================================
// GEMINI API HELPER WITH EXPONENTIAL BACKOFF
// ============================================================================

async function callGemini({ prompt, imageBase64, mimeType, jsonMode = false }) {
  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, imageBase64, mimeType, jsonMode }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Gemini request failed");
  return jsonMode ? JSON.parse(data.text) : data.text;
}

async function callGeminiWithBackoff(payload) {
  const delays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || `API status ${response.status}`);
      }
      if (!data.text) {
        throw new Error("Empty response from Gemini");
      }

      return data.text;
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((res) => setTimeout(res, delays[attempt]));
      }
    }
  }

  throw lastError || new Error("Failed to reach Gemini API");
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Auth & Navigation State (Defaults to Overview for FLL Challengers, 1-click Sign Out / Account Switcher)
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Team Identity & Sign-In Form State
  const [activeEmail, setActiveEmail] = useState('mindcoders@biobloom.com');
  const [loginEmail, setLoginEmail] = useState('mindcoders@biobloom.com');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  // Location locked to Ashland, MA with Zone 6b Popover Info
  const selectedCity = ASHLAND_LOCATION.city;
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Garden Live State
  const [gardenData, setGardenData] = useState(INITIAL_GARDEN_STATE);

  // Garden Scan State
  const [scanStep, setScanStep] = useState(1); // 1: Input, 2: Analyzing, 3: Results
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [gardenNotes, setGardenNotes] = useState('');
  const [allergies, setAllergies] = useState(['Pollen']);
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Action Plan Interactive State
  const [showRemovalModal, setShowRemovalModal] = useState(false);
  const [addingTask, setAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDay, setNewTaskDay] = useState('Saturday');
  const [plantFilter, setPlantFilter] = useState('Best match');
  const [addedRecIds, setAddedRecIds] = useState([]);

  // Plant Insights & Gemini Q&A State
  const [plantSearch, setPlantSearch] = useState('');
  const [plantCategoryFilter, setPlantCategoryFilter] = useState('All');
  const [qaOpen, setQaOpen] = useState(false);
  const [qaQuestion, setQaQuestion] = useState('');
  const [qaAnswer, setQaAnswer] = useState('');
  const [qaLoading, setQaLoading] = useState(false);

  const currentLocationObj = ASHLAND_LOCATION;

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
  };

  // Dynamic Projected Score Calculation based on checked tasks
  const completedTaskCount = gardenData.tasks.filter((t) => t.completed).length;
  const totalTaskCount = Math.max(gardenData.tasks.length, 1);
  const liveBonusPoints = Math.round(
    (completedTaskCount / totalTaskCount) *
      Math.max(gardenData.projectedImpact.targetScore - gardenData.gardenScore, 4)
  );

  // --------------------------------------------------------------------------
  // FILE UPLOAD HANDLERS
  // --------------------------------------------------------------------------
  const processFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please choose an image file (JPG, PNG, or WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const base64 = dataUrl.split(',')[1];
      setUploadedImage({
        preview: dataUrl,
        base64,
        mimeType: file.type || 'image/jpeg',
        name: file.name
      });
      setSelectedScenario(null);
      setScanError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const toggleAllergy = (item) => {
    setAllergies((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  // --------------------------------------------------------------------------
  // LIVE GEMINI GARDEN SCAN HANDLER (Grounded in Ashland, MA — USDA Zone 6b)
  // --------------------------------------------------------------------------
  const handleAnalyzeGarden = async () => {
    if (!uploadedImage && !selectedScenario && !gardenNotes.trim()) {
      showToast('Upload a garden photo, pick an Ashland garden scenario, or enter brief notes first.');
      return;
    }

    setScanError(null);
    setScanStep(2);

    const systemInstruction = `You are BioBloom's lead ecological botanist advising the FLL Challengers team in Ashland, Massachusetts (USDA Hardiness Zone 6b, Middlesex County, Sudbury River watershed / MetroWest New England ecosystem).
Analyze the team's garden photo and/or description strictly for Ashland, MA ecological conditions.
Factor in their personal allergy profile (${allergies.length > 0 ? allergies.join(', ') : 'None reported'}) when evaluating safety, flagging allergens like ragweed or stinging insect hotspots near walkways, and recommending Massachusetts straight-species native, low-allergen plants (such as Swamp Milkweed, New England Aster, Wild Bergamot, Little Bluestem, Winterberry, etc.).
Return accurate botanical names, realistic ecological scores (0-100), actionable organic care steps, Massachusetts invasive disposal guidance if invasives are present, and native plant matches for Ashland, MA.`;

    const scenarioText = selectedScenario
      ? `Ashland, MA Sample Garden Observation: ${selectedScenario.title} — ${selectedScenario.description}`
      : 'Analyze the uploaded Ashland, MA garden image.';

    const userPrompt = `Team: FLL Challengers (${activeEmail})
Location: Ashland, MA (${currentLocationObj.zone} · ${currentLocationObj.ecoregion})
User Allergy Sensitivities: ${allergies.length > 0 ? allergies.join(', ') : 'None'}
${scenarioText}
${gardenNotes.trim() ? `Additional Gardener Notes: ${gardenNotes.trim()}` : ''}

Assess plant identification, plant health, pollinator support, allergy safety for this user, Massachusetts invasive species risk in Ashland, MA, and native biodiversity gaps.`;

    const parts = [{ text: userPrompt }];
    if (uploadedImage?.base64) {
      parts.push({
        inlineData: {
          mimeType: uploadedImage.mimeType,
          data: uploadedImage.base64
        }
      });
    }

    const responseSchema = {
      type: 'OBJECT',
      properties: {
        gardenScore: { type: 'INTEGER' },
        scoreLabel: { type: 'STRING' },
        headline: { type: 'STRING' },
        nativeCount: { type: 'INTEGER' },
        introducedCount: { type: 'INTEGER' },
        pollinatorCount: { type: 'INTEGER' },
        subScores: {
          type: 'OBJECT',
          properties: {
            plantHealth: { type: 'INTEGER' },
            nativeDiversity: { type: 'INTEGER' },
            pollinatorSupport: { type: 'INTEGER' },
            safety: { type: 'INTEGER' }
          },
          required: ['plantHealth', 'nativeDiversity', 'pollinatorSupport', 'safety']
        },
        detectedPlants: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              name: { type: 'STRING' },
              scientificName: { type: 'STRING' },
              nativeStatus: { type: 'STRING' },
              healthStatus: { type: 'STRING' },
              pollinatorValue: { type: 'STRING' },
              allergyWarning: { type: 'STRING' },
              invasiveRisk: { type: 'STRING' },
              careSummary: { type: 'STRING' },
              thumb: { type: 'STRING' }
            },
            required: [
              'name',
              'scientificName',
              'nativeStatus',
              'healthStatus',
              'pollinatorValue',
              'allergyWarning',
              'invasiveRisk',
              'careSummary',
              'thumb'
            ]
          }
        },
        highPriorityAlert: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            description: { type: 'STRING' },
            duration: { type: 'STRING' },
            zone: { type: 'STRING' },
            timing: { type: 'STRING' },
            steps: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            }
          },
          required: ['title', 'description', 'duration', 'zone', 'timing', 'steps']
        },
        careTasks: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              subtitle: { type: 'STRING' },
              day: { type: 'STRING' }
            },
            required: ['title', 'subtitle', 'day']
          }
        },
        recommendedPlants: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              name: { type: 'STRING' },
              scientificName: { type: 'STRING' },
              match: { type: 'INTEGER' },
              sun: { type: 'STRING' },
              care: { type: 'STRING' },
              benefit: { type: 'STRING' },
              thumb: { type: 'STRING' }
            },
            required: ['name', 'scientificName', 'match', 'sun', 'care', 'benefit', 'thumb']
          }
        }
      },
      required: [
        'gardenScore',
        'scoreLabel',
        'headline',
        'nativeCount',
        'introducedCount',
        'pollinatorCount',
        'subScores',
        'detectedPlants',
        'highPriorityAlert',
        'careTasks',
        'recommendedPlants'
      ]
    };

    try {
      const jsonText = await callGeminiWithBackoff({
        contents: [{ role: 'user', parts }],
        systemInstruction: { parts: [{ text: systemInstruction }] },
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema
        }
      });

      const parsed = JSON.parse(jsonText);
      const validThumbs = ['purple', 'red', 'gold', 'reed', 'tomato', 'knotweed', 'ragweed'];
      const normalizeThumb = (t, fallback = 'purple') =>
        validThumbs.includes(t) ? t : fallback;

      const normalized = {
        ...parsed,
        detectedPlants: (parsed.detectedPlants || []).map((p, idx) => ({
          ...p,
          id: `scan-pl-${idx}`,
          thumb: normalizeThumb(
            p.thumb,
            p.invasiveRisk?.toLowerCase().includes('high')
              ? 'knotweed'
              : idx % 2 === 0
              ? 'purple'
              : 'gold'
          )
        })),
        recommendedPlants: (parsed.recommendedPlants || []).slice(0, 4).map((r, idx) => ({
          ...r,
          id: `scan-rec-${idx}`,
          thumb: normalizeThumb(r.thumb, ['purple', 'red', 'gold', 'reed'][idx % 4])
        }))
      };

      setScanResult(normalized);
      setScanStep(3);
    } catch (err) {
      setScanError(
        'We could not complete the live Gemini scan right now. Please check your photo or try again in a moment.'
      );
      setScanStep(1);
    }
  };

  const applyScanToDashboard = () => {
    if (!scanResult) return;

    const todayFormatted = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    const newAttention = scanResult.detectedPlants
      .filter(
        (p) =>
          p.nativeStatus?.toLowerCase().includes('invasive') ||
          p.invasiveRisk?.toLowerCase().includes('high') ||
          (p.allergyWarning && !p.allergyWarning.toLowerCase().includes('none') && !p.allergyWarning.toLowerCase().includes('safe')) ||
          p.healthStatus?.toLowerCase().includes('blight') ||
          p.healthStatus?.toLowerCase().includes('mildew') ||
          p.healthStatus?.toLowerCase().includes('check')
      )
      .slice(0, 3)
      .map((p, idx) => {
        const isInvasive =
          p.nativeStatus?.toLowerCase().includes('invasive') ||
          p.invasiveRisk?.toLowerCase().includes('high');
        const isAllergen =
          p.allergyWarning &&
          !p.allergyWarning.toLowerCase().includes('none') &&
          !p.allergyWarning.toLowerCase().includes('safe') &&
          !p.allergyWarning.toLowerCase().includes('low');

        return {
          id: `new-att-${idx}`,
          name: p.name,
          badge: isInvasive ? 'Remove' : isAllergen ? 'Allergen' : 'Check',
          badgeTone: isInvasive ? 'danger' : isAllergen ? 'allergen' : 'warning',
          subtitle: isInvasive
            ? `Invasive · ${p.invasiveRisk}`
            : isAllergen
            ? p.allergyWarning
            : p.healthStatus,
          thumb: p.thumb || 'tomato',
          priority: isInvasive ? 'high' : 'medium'
        };
      });

    const fallbackAttention =
      newAttention.length > 0
        ? newAttention
        : [
            {
              id: 'att-gen-1',
              name: scanResult.highPriorityAlert?.title || 'Habitat Check',
              badge: 'Check',
              badgeTone: 'warning',
              subtitle: scanResult.highPriorityAlert?.zone || 'Garden border',
              thumb: 'tomato',
              priority: 'high'
            }
          ];

    setGardenData({
      lastScanned: todayFormatted,
      gardenScore: scanResult.gardenScore,
      scoreDelta: 'Updated from live scan',
      scoreLabel: scanResult.scoreLabel || 'Good',
      headline: scanResult.headline || 'Freshly analyzed habitat',
      speciesCount: (scanResult.nativeCount || 0) + (scanResult.introducedCount || 0),
      nativeCount: scanResult.nativeCount || 0,
      introducedCount: scanResult.introducedCount || 0,
      pollinatorCount: scanResult.pollinatorCount || 8,
      PollinatorSubtext: `Active in Ashland, MA`,
      subScores: scanResult.subScores,
      attentionItems: fallbackAttention,
      highPriorityAlert: scanResult.highPriorityAlert,
      tasks: (scanResult.careTasks || []).map((t, idx) => ({
        id: `scan-task-${idx}`,
        title: t.title,
        subtitle: t.subtitle,
        day: t.day,
        dayTone: idx === 0 ? 'amber' : 'neutral',
        completed: false
      })),
      projectedImpact: {
        targetScore: Math.min(99, scanResult.gardenScore + 9),
        nativeDelta: `+${Math.min(5, scanResult.recommendedPlants?.length || 4)}`,
        pollinatorDelta: '+8',
        invasiveDelta: fallbackAttention.some((a) => a.badge === 'Remove') ? '-1' : '0'
      },
      recommendedPlants:
        scanResult.recommendedPlants?.length > 0
          ? scanResult.recommendedPlants
          : gardenData.recommendedPlants,
      detectedPlants:
        scanResult.detectedPlants?.length > 0
          ? scanResult.detectedPlants
          : gardenData.detectedPlants
    });

    showToast("FLL Challengers' Ashland, MA dashboard updated with your scan!");
    setActiveTab('overview');
  };

  // --------------------------------------------------------------------------
  // GEMINI BOTANIST Q&A HANDLER (Ashland, MA Context)
  // --------------------------------------------------------------------------
  const handleAskBotanist = async (e) => {
    e.preventDefault();
    if (!qaQuestion.trim()) return;
    setQaLoading(true);
    setQaAnswer('');

    const plantNames = gardenData.detectedPlants.map((p) => p.name).join(', ');
    const prompt = `Team: FLL Challengers in Ashland, MA (USDA Zone 6b, Sudbury River watershed, Massachusetts).
User Allergies: ${allergies.join(', ') || 'None'}.
Plants currently in their Ashland garden: ${plantNames}.
Gardener Question: "${qaQuestion}"

Give a concise, warm, practical organic gardening answer (3-5 sentences max) tailored specifically to Ashland, Massachusetts native ecology, Zone 6b seasons, and allergy safety.`;

    try {
      const reply = await callGeminiWithBackoff({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });
      setQaAnswer(reply);
    } catch {
      setQaAnswer(
        'Unable to reach the BioBloom botanist right now. Please try your question again shortly.'
      );
    } finally {
      setQaLoading(false);
    }
  };

  // --------------------------------------------------------------------------
  // ACTION PLAN HELPERS
  // --------------------------------------------------------------------------
  const toggleTask = (taskId) => {
    setGardenData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const created = {
      id: `custom-${Date.now()}`,
      title: newTaskTitle.trim(),
      subtitle: `Ashland, MA garden · 15 min`,
      day: newTaskDay,
      dayTone: newTaskDay === 'Today' ? 'amber' : 'neutral',
      completed: false
    };
    setGardenData((prev) => ({
      ...prev,
      tasks: [...prev.tasks, created]
    }));
    setNewTaskTitle('');
    setAddingTask(false);
    showToast(`Added "${created.title}" to FLL Challengers' weekly tasks.`);
  };

  const handleAddRecommendedPlant = (plant) => {
    if (addedRecIds.includes(plant.id)) return;
    setAddedRecIds((prev) => [...prev, plant.id]);
    setGardenData((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          id: `plant-${plant.id}`,
          title: `Plant native ${plant.name}`,
          subtitle: `${plant.sun} · ${plant.match}% habitat match`,
          day: 'Weekend',
          dayTone: 'neutral',
          completed: false
        }
      ]
    }));
    showToast(`${plant.name} added to your weekly Action Plan!`);
  };

  const handleExportPlan = () => {
    const lines = [
      `# BioBloom — FLL Challengers Living Garden Action Plan`,
      `Team: FLL Challengers (${activeEmail} | Alt: ${TEAM_EMAILS.find((e) => e !== activeEmail)})`,
      `Location: Ashland, MA (${currentLocationObj.zone} · ${currentLocationObj.ecoregion})`,
      `Current Garden Score: ${gardenData.gardenScore}/100 (${gardenData.scoreLabel})`,
      `Projected Score After Plan: ${gardenData.projectedImpact.targetScore}/100`,
      ``,
      `## High Priority Habitat Alert`,
      `- **${gardenData.highPriorityAlert.title}** (${gardenData.highPriorityAlert.zone} · ${gardenData.highPriorityAlert.duration})`,
      `  ${gardenData.highPriorityAlert.description}`,
      ``,
      `## Weekly Care Tasks`,
      ...gardenData.tasks.map(
        (t) => `- [${t.completed ? 'x' : ' '}] ${t.title} (${t.subtitle}) — ${t.day}`
      ),
      ``,
      `## Recommended Massachusetts Native Plants to Add (Ashland, MA)`,
      ...gardenData.recommendedPlants.map(
        (p) =>
          `- **${p.name}** (*${p.scientificName}*) — ${p.match}% match | ${p.sun}, ${p.care}\n  ${p.benefit}`
      )
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BioBloom-FLL-Challengers-Ashland-MA-Plan.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded FLL Challengers Ashland, MA Action Plan (.md)!');
  };

  // ==========================================================================
  // SCREEN 1: SIGN-IN VIEW (Matches Wireframe 1 + FLL Challengers Emails)
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex flex-col lg:flex-row font-sans text-[#132A1E]">
        {/* Left Branded Botanical Panel on Desktop */}
        <div className="hidden lg:flex lg:w-5/12 bg-[#F5F7F3] border-r border-[#E5EAE2] p-12 flex-col justify-between">
          <div className="flex items-center gap-3.5">
            <BioBloomLogo />
            <div>
              <div className="text-xl font-bold tracking-tight text-[#132A1E]">BioBloom</div>
              <div className="text-[10px] font-semibold tracking-[0.16em] text-[#647469] uppercase">
                Grow a Living Garden
              </div>
            </div>
          </div>

          <div className="space-y-6 max-w-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E3F1E8] text-[#1E7848] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Ashland, MA · USDA Zone 6b
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#132A1E] leading-snug">
              Welcome back, FLL Challengers.
            </h2>
            <p className="text-[#647469] text-sm leading-relaxed">
              Track native Massachusetts biodiversity, catch invasive knotweed early, protect against personal pollen sensitivities, and strengthen Ashland’s pollinator corridor.
            </p>
            <div className="bg-white border border-[#E5EAE2] rounded-2xl p-4 flex items-center gap-4 shadow-2xs">
              <BotanicalThumb type="purple" />
              <div>
                <div className="text-xs font-semibold text-[#1E7848]">
                  FLL Challengers · Ashland, MA
                </div>
                <div className="text-sm font-bold text-[#132A1E]">82 / 100 Habitat Score</div>
                <div className="text-xs text-[#647469]">18 MA native species · 12 pollinators</div>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#647469]">
            Built for FLL Challengers · Ashland, Massachusetts
          </div>
        </div>

        {/* Right Sign-In Form (Exact Match to Wireframe 1) */}
        <div className="flex-1 flex items-center justify-center px-6 py-12 sm:px-12">
          <div className="w-full max-w-[460px]">
            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center gap-3 mb-8">
              <BioBloomLogo />
              <div>
                <div className="text-lg font-bold text-[#132A1E]">BioBloom</div>
                <div className="text-[10px] tracking-[0.15em] text-[#647469] uppercase">
                  Grow a Living Garden
                </div>
              </div>
            </div>

            <div className="text-xs font-bold tracking-[0.14em] text-[#1E7848] uppercase mb-3">
              WELCOME BACK
            </div>
            <h1 className="text-[36px] sm:text-[40px] font-bold tracking-tight text-[#132A1E] leading-tight mb-3">
              Sign in to your garden
            </h1>
            <p className="text-[16px] text-[#647469] mb-8">
              Continue tracking your garden’s health and local impact in Ashland, MA.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = loginEmail.trim() || 'mindcoders@biobloom.com';
                setActiveEmail(trimmed);
                setIsAuthenticated(true);
                showToast(`Signed in as FLL Challengers (${trimmed})`);
              }}
              className="space-y-5"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold text-[#132A1E]">
                    Email address
                  </label>
                  <span className="text-[11px] font-semibold text-[#1E7848]">
                    FLL Challengers Team
                  </span>
                </div>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-4 rounded-xl border border-[#D4DDD2] bg-white text-[#132A1E] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#1E7848]/30 focus:border-[#1E7848] transition"
                  required
                />

                {/* One-click Team Email Toggle Chips */}
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  <span className="text-[11px] text-[#647469]">Quick select:</span>
                  {TEAM_EMAILS.map((emailOption) => {
                    const selected = loginEmail.toLowerCase() === emailOption.toLowerCase();
                    return (
                      <button
                        key={emailOption}
                        type="button"
                        onClick={() => setLoginEmail(emailOption)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                          selected
                            ? 'bg-[#E6F2EB] border-[#8AC0A0] text-[#1E7848]'
                            : 'bg-[#F6F8F5] border-[#E2E8DF] text-[#5B6B61] hover:text-[#132A1E]'
                        }`}
                      >
                        {emailOption}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold text-[#132A1E]">Password</label>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`Password reset link sent to ${loginEmail || 'mindcoders@biobloom.com'}`)
                    }
                    className="text-sm font-semibold text-[#1E7848] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-4 py-4 pr-12 rounded-xl border border-[#D4DDD2] bg-white text-[#132A1E] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#1E7848]/30 focus:border-[#1E7848] transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#647469] hover:text-[#132A1E] p-1"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setKeepSignedIn(!keepSignedIn)}
                  className={`w-6 h-6 rounded-md flex items-center justify-center border transition ${
                    keepSignedIn
                      ? 'bg-[#1E7848] border-[#1E7848] text-white'
                      : 'bg-white border-[#CBD5C9]'
                  }`}
                >
                  {keepSignedIn && <Check className="w-4 h-4 stroke-[2.5]" />}
                </button>
                <span
                  onClick={() => setKeepSignedIn(!keepSignedIn)}
                  className="text-sm text-[#647469] cursor-pointer select-none"
                >
                  Keep me signed in
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-[#1E7848] hover:bg-[#18633B] text-white font-semibold text-[16px] flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
              >
                <span>Sign in</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5EAE2]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-4 text-[#7D8C82]">or continue with</span>
              </div>
            </div>

            {/* Continue with Google (fllmindcoders@gmail.com) */}
            <button
              type="button"
              onClick={() => {
                setActiveEmail('fllmindcoders@gmail.com');
                setLoginEmail('fllmindcoders@gmail.com');
                setIsAuthenticated(true);
                showToast('Signed in with Google as FLL Challengers (fllmindcoders@gmail.com)');
              }}
              className="w-full py-3.5 px-6 rounded-xl border border-[#D4DDD2] bg-white hover:bg-[#F6F8F5] text-[#132A1E] flex items-center justify-center gap-3 transition cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full border border-[#DCE4DA] flex items-center justify-center text-sm font-bold text-[#2D6373] shrink-0">
                G
              </span>
              <div className="text-left">
                <div className="font-bold text-[14.5px] leading-tight">Continue with Google</div>
                <div className="text-[11.5px] text-[#647469]">fllmindcoders@gmail.com</div>
              </div>
            </button>

            <p className="text-center text-sm text-[#7D8C82] mt-7">
              New to BioBloom?{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveEmail('mindcoders@biobloom.com');
                  setIsAuthenticated(true);
                }}
                className="font-bold text-[#1E7848] hover:underline"
              >
                Create a free account
              </button>
            </p>

            {toastMessage && (
              <div className="mt-4 p-3 rounded-xl bg-[#E9F3EC] text-[#1E7848] text-xs font-medium text-center">
                {toastMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // AUTHENTICATED APP SHELL + VIEWS
  // ==========================================================================

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'scan', label: 'Garden scan', icon: ScanLine },
    { id: 'insights', label: 'Plant insights', icon: Sprout },
    { id: 'action', label: 'Action plan', icon: Check },
    { id: 'neighborhood', label: 'Neighborhood', icon: Compass },
    { id: 'places', label: 'Local places', icon: MapPin }
  ];

  // Circular SVG Donut Metrics for Garden Score
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (Math.min(100, Math.max(0, gardenData.gardenScore)) / 100) * circumference;

  const filteredRecommendations = gardenData.recommendedPlants.filter((plant) => {
    if (plantFilter === 'Full sun') return plant.sun.toLowerCase().includes('sun');
    if (plantFilter === 'Low care') return plant.care.toLowerCase().includes('low');
    return true;
  });

  const filteredDetectedPlants = gardenData.detectedPlants.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(plantSearch.toLowerCase()) ||
      p.scientificName.toLowerCase().includes(plantSearch.toLowerCase());
    if (!matchesQuery) return false;
    if (plantCategoryFilter === 'Native')
      return p.nativeStatus.toLowerCase().includes('native') && !p.nativeStatus.toLowerCase().includes('invasive');
    if (plantCategoryFilter === 'Needs Care')
      return (
        p.nativeStatus.toLowerCase().includes('invasive') ||
        !p.healthStatus.toLowerCase().includes('thriv') && !p.healthStatus.toLowerCase().includes('healthy')
      );
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#132A1E] flex font-sans">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* ==================================================================== */}
      {/* PERSISTENT LEFT SIDEBAR                                              */}
      {/* ==================================================================== */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[262px] bg-[#F5F7F3] border-r border-[#E5EAE2] flex flex-col justify-between p-4 shrink-0 transition-transform duration-200 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2 pt-2 pb-6">
            <button
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <BioBloomLogo />
              <div>
                <div className="text-[19px] font-bold tracking-tight text-[#132A1E] leading-none">
                  BioBloom
                </div>
                <div className="text-[9.5px] font-semibold tracking-[0.15em] text-[#647469] uppercase mt-1.5">
                  GROW A LIVING GARDEN
                </div>
              </div>
            </button>
            <button
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden p-1.5 text-[#647469]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1 mt-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[14.5px] transition cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1E7848] font-semibold shadow-[0_1px_3px_rgba(19,42,30,0.06)] border border-[#E5EAE2]'
                      : 'text-[#4B5B51] font-medium hover:bg-white/60 hover:text-[#132A1E]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#1E7848]' : 'text-[#647469]'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Tip Box & FLL Challengers Profile Footer */}
        <div className="space-y-4 pt-4 relative">
          <div className="rounded-2xl bg-[#E6F1E9] border border-[#D4E4D8] p-3.5">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#1E7848] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#1A3B28]">Seasonal garden tip</div>
                <p className="text-xs text-[#4F6557] leading-relaxed mt-1">
                  Leave native seed heads in place to feed local songbirds in Ashland.
                </p>
              </div>
            </div>
          </div>

          {/* Account Switcher Popover */}
          {accountMenuOpen && (
            <div className="absolute bottom-16 left-0 right-0 rounded-2xl bg-white border border-[#E5EAE2] shadow-lg p-2.5 z-50 space-y-1.5">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#647469]">
                FLL Challengers Accounts
              </div>
              {TEAM_EMAILS.map((emailItem) => {
                const isCurrent = activeEmail === emailItem;
                return (
                  <button
                    key={emailItem}
                    onClick={() => {
                      setActiveEmail(emailItem);
                      setLoginEmail(emailItem);
                      setAccountMenuOpen(false);
                      showToast(`Switched active email to ${emailItem}`);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between transition cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E6F2EB] text-[#1E7848] font-bold'
                        : 'text-[#132A1E] hover:bg-[#F5F7F3]'
                    }`}
                  >
                    <span className="truncate">{emailItem}</span>
                    {isCurrent && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
              <div className="border-t border-[#EDF1EB] pt-1.5">
                <button
                  onClick={() => {
                    setAccountMenuOpen(false);
                    setIsAuthenticated(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#B43E2F] hover:bg-[#FBECE9]/60 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Open Sign-in screen</span>
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-[#DFE6DD] pt-3.5 px-1 flex items-center justify-between gap-1">
            <button
              onClick={() => setAccountMenuOpen(!accountMenuOpen)}
              title="Switch between mindcoders@biobloom.com & fllmindcoders@gmail.com"
              className="flex items-center gap-2.5 min-w-0 text-left hover:bg-white/70 p-1 -m-1 rounded-xl transition flex-1 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#E1EFE6] border border-[#C5DEC9] flex items-center justify-center text-xs font-bold text-[#1E7848] shrink-0">
                FC
              </div>
              <div className="truncate">
                <div className="text-xs font-bold text-[#132A1E] truncate">FLL Challengers</div>
                <div className="text-[11px] text-[#647469] truncate">{activeEmail}</div>
              </div>
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              title="Sign out / View Sign-In Screen"
              className="p-2 rounded-lg text-[#647469] hover:text-[#132A1E] hover:bg-white/70 transition cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ==================================================================== */}
      {/* MAIN CONTENT SHELL                                                   */}
      {/* ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER BAR */}
        <header className="sticky top-0 z-30 bg-[#F6F8F5]/95 backdrop-blur-sm border-b border-[#E5EAE2] px-5 sm:px-9 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white border border-[#E5EAE2] text-[#132A1E]"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Ashland, MA Location Badge with Zone 6b Details Popover */}
            <div className="relative">
              <button
                onClick={() => setLocationMenuOpen(!locationMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#E5EAE2] text-xs sm:text-[13px] font-semibold text-[#132A1E] transition cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#1E7848]" />
                <span>Ashland, MA</span>
                <span className="hidden sm:inline text-[11px] font-normal text-[#647469]">
                  · Zone 6b
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#7A8A80]" />
              </button>

              {locationMenuOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-[#E5EAE2] shadow-lg p-4 z-50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E7848]">
                      Active Garden Ecoregion
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E6F2EB] text-[#1E7848] text-[10px] font-bold">
                      Locked
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#132A1E]">
                      Ashland, Massachusetts (01721)
                    </div>
                    <div className="text-xs text-[#647469] mt-0.5">
                      {currentLocationObj.zone}
                    </div>
                    <div className="text-[11px] text-[#647469] mt-0.5">
                      {currentLocationObj.ecoregion}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#EDF1EB] text-[11px] text-[#4B5B51] flex items-center justify-between">
                    <span>Team Steward: <strong>FLL Challengers</strong></span>
                    <button
                      onClick={() => setLocationMenuOpen(false)}
                      className="text-[#1E7848] font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-10 h-10 rounded-xl bg-white border border-[#E5EAE2] flex items-center justify-center text-[#4B5B51] hover:text-[#132A1E] transition relative cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-[#C94A38] absolute top-2.5 right-2.5" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white border border-[#E5EAE2] shadow-lg p-4 z-50">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold text-[#132A1E]">
                      Ashland, MA Garden Alerts
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FBEAE8] text-[#B43E2F] font-semibold">
                      {gardenData.attentionItems.length} active
                    </span>
                  </div>
                  <div className="space-y-2">
                    {gardenData.attentionItems.map((att) => (
                      <button
                        key={att.id}
                        onClick={() => {
                          setNotifOpen(false);
                          setActiveTab('action');
                        }}
                        className="w-full text-left p-2.5 rounded-xl bg-[#F6F8F5] hover:bg-[#EDF2EB] transition block cursor-pointer"
                      >
                        <div className="text-xs font-bold text-[#132A1E]">{att.name}</div>
                        <div className="text-[11px] text-[#647469]">{att.subtitle}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setActiveTab('scan');
                setScanStep(1);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#1E7848] hover:bg-[#18633B] text-white text-xs sm:text-[13px] font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New garden scan</span>
            </button>
          </div>
        </header>

        {/* Floating Toast Feedback */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl bg-[#132A1E] text-white px-4 py-3 text-xs font-medium shadow-xl flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* ================================================================== */}
        {/* MAIN VIEWPORT ROUTING                                              */}
        {/* ================================================================== */}
        <main className="flex-1 px-5 sm:px-9 py-7 max-w-[1220px] w-full mx-auto">
          {/* ---------------------------------------------------------------- */}
          {/* TAB 1: OVERVIEW DASHBOARD (Matches Wireframe 2 — FLL Challengers)*/}
          {/* ---------------------------------------------------------------- */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top Heading Row */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold tracking-[0.14em] text-[#1E7848] uppercase mb-1.5">
                    YOUR GARDEN OVERVIEW
                  </div>
                  <h1 className="text-3xl sm:text-[34px] font-bold tracking-tight text-[#132A1E]">
                    Good morning, FLL Challengers
                  </h1>
                  <p className="text-[14.5px] text-[#647469] mt-1">
                    Your Ashland, MA garden is growing well. Here’s what needs your attention this week.
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <div className="text-[11px] text-[#7A8A80]">Last scanned</div>
                  <div className="text-[13px] font-bold text-[#132A1E]">
                    {gardenData.lastScanned}
                  </div>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {/* KPI 1: Garden Health */}
                <div className="bg-white border border-[#E4EAE2] rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F2EB] flex items-center justify-center text-[#236B43] shrink-0">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#5B6B61]">Garden health</div>
                    <div className="text-[28px] font-bold text-[#132A1E] leading-tight mt-0.5">
                      {gardenData.gardenScore}
                    </div>
                    <div className="text-xs text-[#6B7B70] mt-1">↑ {gardenData.scoreDelta}</div>
                  </div>
                </div>

                {/* KPI 2: Plant Species */}
                <div className="bg-white border border-[#E4EAE2] rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E5EFF2] flex items-center justify-center text-[#2A6F82] shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#5B6B61]">Plant species</div>
                    <div className="text-[28px] font-bold text-[#132A1E] leading-tight mt-0.5">
                      {gardenData.speciesCount}
                    </div>
                    <div className="text-xs text-[#6B7B70] mt-1">
                      {gardenData.nativeCount} native · {gardenData.introducedCount} introduced
                    </div>
                  </div>
                </div>

                {/* KPI 3: Pollinators */}
                <div className="bg-white border border-[#E4EAE2] rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF1DF] flex items-center justify-center text-[#B87D1E] shrink-0">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#5B6B61]">Pollinators</div>
                    <div className="text-[28px] font-bold text-[#132A1E] leading-tight mt-0.5">
                      {gardenData.pollinatorCount}
                    </div>
                    <div className="text-xs text-[#6B7B70] mt-1">
                      {gardenData.pollinatorSubtext}
                    </div>
                  </div>
                </div>

                {/* KPI 4: Needs Attention */}
                <div className="bg-white border border-[#E4EAE2] rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FBECE9] flex items-center justify-center text-[#C04636] shrink-0">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#5B6B61]">Needs attention</div>
                    <div className="text-[28px] font-bold text-[#132A1E] leading-tight mt-0.5">
                      {gardenData.attentionItems.length}
                    </div>
                    <div className="text-xs text-[#6B7B70] mt-1">
                      {gardenData.attentionItems.filter((i) => i.priority === 'high').length || 1}{' '}
                      high priority
                    </div>
                  </div>
                </div>
              </div>

              {/* 2-Column Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left Card: Garden Score */}
                <div className="lg:col-span-7 bg-white border border-[#E4EAE2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-bold tracking-[0.12em] text-[#7A8A80] uppercase">
                          GARDEN SCORE
                        </div>
                        <h2 className="text-xl font-bold text-[#132A1E] mt-1">
                          {gardenData.headline}
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#E6F2EB] text-[#236B43] text-xs font-semibold shrink-0">
                        {gardenData.scoreLabel}
                      </span>
                    </div>

                    {/* Donut + 4 Horizontal Progress Bars */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center my-8">
                      <div className="sm:col-span-5 flex justify-center">
                        <div className="relative w-40 h-40 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
                            <circle
                              cx="80"
                              cy="80"
                              r={radius}
                              fill="none"
                              stroke="#E8EEE7"
                              strokeWidth="13"
                            />
                            <circle
                              cx="80"
                              cy="80"
                              r={radius}
                              fill="none"
                              stroke="#236B43"
                              strokeWidth="13"
                              strokeLinecap="round"
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeDashoffset}
                              className="transition-all duration-700"
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-[36px] font-bold text-[#132A1E] leading-none">
                              {gardenData.gardenScore}
                            </span>
                            <span className="text-xs text-[#7A8A80] mt-1">out of 100</span>
                          </div>
                        </div>
                      </div>

                      <div className="sm:col-span-7 space-y-4">
                        {[
                          { label: 'Plant health', val: gardenData.subScores.plantHealth },
                          { label: 'Native diversity', val: gardenData.subScores.nativeDiversity },
                          {
                            label: 'Pollinator support',
                            val: gardenData.subScores.pollinatorSupport
                          },
                          { label: 'Safety', val: gardenData.subScores.safety }
                        ].map((bar) => (
                          <div key={bar.label}>
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-[#5B6B61] font-medium">{bar.label}</span>
                              <span className="text-[#132A1E] font-bold">{bar.val}%</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-[#EAEFE8] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#236B43] transition-all duration-700"
                                style={{ width: `${bar.val}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EDF1EB] flex items-center justify-between text-xs">
                    <span className="text-[#7A8A80]">Score updated from your latest scan</span>
                    <button
                      onClick={() => setActiveTab('insights')}
                      className="font-bold text-[#236B43] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View full analysis</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Card: Needs Your Attention */}
                <div className="lg:col-span-5 bg-white border border-[#E4EAE2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div>
                        <div className="text-[11px] font-bold tracking-[0.12em] text-[#7A8A80] uppercase">
                          THIS WEEK
                        </div>
                        <h2 className="text-xl font-bold text-[#132A1E] mt-1">
                          Needs your attention
                        </h2>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[#FBECE9] text-[#B43E2F] text-xs font-bold flex items-center justify-center">
                        {gardenData.attentionItems.length}
                      </span>
                    </div>

                    <div className="divide-y divide-[#EDF1EB]">
                      {gardenData.attentionItems.map((item) => {
                        const pillStyles =
                          item.badgeTone === 'danger'
                            ? 'bg-[#FBEAE8] text-[#B43E2F]'
                            : item.badgeTone === 'allergen'
                            ? 'bg-[#FAF0D7] text-[#9A6B16]'
                            : 'bg-[#FBF2DF] text-[#9E6E1A]';

                        return (
                          <button
                            key={item.id}
                            onClick={() => setActiveTab('action')}
                            className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F9FBF8] rounded-xl px-1.5 -mx-1.5 transition cursor-pointer"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <BotanicalThumb type={item.thumb} />
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-bold text-[#132A1E]">
                                    {item.name}
                                  </span>
                                  <span
                                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${pillStyles}`}
                                  >
                                    {item.badge}
                                  </span>
                                </div>
                                <div className="text-xs text-[#6B7B70] mt-0.5 truncate">
                                  {item.subtitle}
                                </div>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#7A8A80] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('action')}
                    className="mt-5 w-full py-3 rounded-xl border border-[#DCE4DA] bg-white hover:bg-[#F6F8F5] text-[#132A1E] text-xs font-bold transition cursor-pointer"
                  >
                    View action plan
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------------- */}
          {/* TAB 5: NEIGHBORHOOD CORRIDOR VIEW (Ashland, MA)                  */}
          {/* ---------------------------------------------------------------- */}
          {activeTab === 'neighborhood' && (
            <div className="space-y-6">
              <div>
                <div className="text-[11px] font-bold tracking-[0.14em] text-[#1E7848] uppercase mb-1.5">
                  ASHLAND, MA POLLINATOR CORRIDOR
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-[#132A1E]">
                  FLL Challengers’ local impact in Ashland, MA
                </h1>
                <p className="text-[14.5px] text-[#647469] mt-1">
                  Ecological connectivity across {currentLocationObj.ecoregion} ({currentLocationObj.zone}).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6">
                  <div className="text-xs text-[#647469] font-medium">Ashland Corridor Score</div>
                  <div className="text-3xl font-bold text-[#1E7848] mt-1">
                    {currentLocationObj.corridorScore} / 100
                  </div>
                  <div className="text-xs text-[#647469] mt-2">
                    FLL Challengers’ garden ({gardenData.gardenScore}) is{' '}
                    <strong className="text-[#132A1E]">
                      {gardenData.gardenScore >= currentLocationObj.corridorScore
                        ? `${gardenData.gardenScore - currentLocationObj.corridorScore} pts above`
                        : 'actively lifting'}
                    </strong>{' '}
                    the MetroWest town average.
                  </div>
                </div>

                <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6">
                  <div className="text-xs text-[#647469] font-medium">Connected Ashland Habitats</div>
                  <div className="text-3xl font-bold text-[#132A1E] mt-1">
                    {currentLocationObj.activeGardens}
                  </div>
                  <div className="text-xs text-[#647469] mt-2">
                    Yards, school beds & park buffers linking Ashland Town Forest to the Sudbury River.
                  </div>
                </div>

                <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6">
                  <div className="text-xs text-[#647469] font-medium">Top Ashland Habitat Need</div>
                  <div className="text-xl font-bold text-[#132A1E] mt-1.5">
                    Swamp Milkweed & Fall Asters
                  </div>
                  <div className="text-xs text-[#647469] mt-2">
                    Supports monarch breeding and late-September bumblebee queens before New England frost.
                  </div>
                </div>
              </div>

              {/* Ashland Habitat Stepping Stones */}
              <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#132A1E]">
                  Ashland Ecological Stepping-Stones
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentLocationObj.corridorHighlights.map((spot) => (
                    <div
                      key={spot.name}
                      className="p-4 rounded-xl bg-[#F6F8F5] border border-[#E5EAE2]"
                    >
                      <div className="text-sm font-bold text-[#1E7848]">{spot.name}</div>
                      <p className="text-xs text-[#647469] mt-1.5 leading-relaxed">{spot.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-[#132A1E]">
                      Middlesex County Invasive Watchlist (Ashland, MA)
                    </h2>
                    <p className="text-xs text-[#647469]">
                      Early removal keeps invasive seeds out of Ashland Town Forest and Sudbury River wetlands.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#E6F2EB] text-[#1E7848] text-xs font-semibold">
                    Mass. Prohibited Plant List
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  {[
                    {
                      name: 'Japanese Knotweed',
                      reports: '16 Ashland alerts',
                      note: 'Spreads along damp borders, roadside ditches, and wetland edges via tiny root fragments.'
                    },
                    {
                      name: 'Oriental Bittersweet',
                      reports: '24 Ashland alerts',
                      note: 'Twining woody vine with orange-red berries that girdles native New England oaks and maples.'
                    },
                    {
                      name: 'Garlic Mustard',
                      reports: '19 Ashland alerts',
                      note: 'Biennial shade invader; hand-pull whole taproots in spring before seed pods shatter.'
                    }
                  ].map((watch) => (
                    <div
                      key={watch.name}
                      className="p-4 rounded-xl bg-[#F6F8F5] border border-[#E5EAE2]"
                    >
                      <div className="text-sm font-bold text-[#132A1E]">{watch.name}</div>
                      <div className="text-xs font-semibold text-[#B43E2F] mt-0.5">
                        {watch.reports}
                      </div>
                      <p className="text-xs text-[#647469] mt-2 leading-relaxed">{watch.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------------- */}
          {/* TAB 6: LOCAL PLACES (Ashland & MetroWest MA Resources)           */}
          {/* ---------------------------------------------------------------- */}
          {activeTab === 'places' && (
            <div className="space-y-6">
              <div>
                <div className="text-[11px] font-bold tracking-[0.14em] text-[#236B43] uppercase mb-1.5">
                  LOCAL PLACES · {selectedCity.toUpperCase()}
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-[#132A1E]">
                  Native nurseries & habitat sanctuaries
                </h1>
                <p className="text-[14.5px] text-[#5B6B61] mt-1">
                  Trusted local sources for neonicotinoid-free native plants and regional inspiration in{' '}
                  {selectedCity}.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentLocationObj.places.map((place) => (
                  <div
                    key={place.name}
                    className="bg-white border border-[#E4EAE2] rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#E6F2EB] text-[#236B43] text-[11px] font-bold">
                          {place.type}
                        </span>
                        <span className="text-xs font-semibold text-[#6B7B70]">
                          {place.distance}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#132A1E]">{place.name}</h3>
                      <div className="text-xs text-[#7A8A80] mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#236B43]" />
                        <span>{place.address}</span>
                      </div>
                      <p className="text-xs text-[#5B6B61] mt-3 leading-relaxed">
                        {place.highlight}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[#EDF1EB] flex items-center justify-between">
                      <span className="text-[11px] text-[#236B43] font-semibold flex items-center gap-1">
                        <Leaf className="w-3.5 h-3.5" /> Carries Action Plan matches
                      </span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${place.name} ${place.address}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold text-[#132A1E] hover:text-[#236B43] flex items-center gap-1"
                      >
                        <span>Directions</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==================================================================== */}
      {/* SAFE INVASIVE REMOVAL GUIDE MODAL                                    */}
      {/* ==================================================================== */}
      {showRemovalModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E4EAE2] rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FBECE9] text-[#B84435] text-[11px] font-bold">
                  Safe Containment Protocol
                </span>
                <h2 className="text-xl font-bold text-[#132A1E] mt-1.5">
                  {gardenData.highPriorityAlert.title}
                </h2>
              </div>
              <button
                onClick={() => setShowRemovalModal(false)}
                className="p-1.5 rounded-lg text-[#6B7B70] hover:bg-[#F6F8F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#5B6B61] leading-relaxed">
              {gardenData.highPriorityAlert.description}
            </p>

            <div className="space-y-2.5">
              {gardenData.highPriorityAlert.steps.map((step, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-[#F6F8F5] border border-[#E4EAE2] flex items-start gap-3 text-xs text-[#132A1E]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#236B43] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={() => {
                  setShowRemovalModal(false);
                  showToast('Marked removal guide reviewed — stay safe with rhizome disposal!');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#236B43] hover:bg-[#1B5434] text-white text-xs font-semibold cursor-pointer"
              >
                Got it, understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

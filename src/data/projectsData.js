export const projectCategories = [
  {
    id: 'aiml',
    cardId: 'project-aiml',
    title: 'AI/ML',
    shortTitle: 'AI / ML',
    category: 'AI / Machine Learning',
    affiliation: 'Computer Vision & Signal AI',
    description:
      'Deep learning, computer vision, and acoustic/radar signal intelligence models built for real-world inference and analysis.',
    image: '/assets/projects/ai-vision.png',
    tags: ['PyTorch', 'OpenCV', 'Python', 'CNN', 'NumPy'],
    github: 'https://github.com/Hari92004',
    items: [
      {
        id: 'ai-caption-generator',
        title: 'AI Caption Generator',
        subtitle: 'BLIP & CLIP Offline Vision API',
        year: '2026',
        thumbnail: '/assets/projects/ai-caption-generator.png',
        stack: ['Python', 'FastAPI', 'BLIP', 'CLIP', 'PyTorch'],
        liveUrl: 'https://github.com/Hari92004/AI-caption-Generator-',
        sourceUrl: 'https://github.com/Hari92004/AI-caption-Generator-',
        overview:
          'A fully offline AI-powered Image Understanding API that combines BLIP for detailed image caption generation and CLIP for zero-shot mood and semantic scene classification over a high-performance FastAPI backend.',
        howItWorks: [
          {
            step: '01',
            title: 'Image Upload & Preprocessing',
            desc: 'Client sends an image to the FastAPI endpoint, where it is decoded, validated, and converted into normalized RGB tensors locally.',
          },
          {
            step: '02',
            title: 'BLIP Scene Captioning',
            desc: 'The offline BLIP vision-language model extracts visual features and generates a natural-language description of objects and actions.',
          },
          {
            step: '03',
            title: 'CLIP Zero-Shot Classification',
            desc: 'CLIP computes cosine similarity between image embeddings and custom mood/context prompts to classify emotional tone without retraining.',
          },
          {
            step: '04',
            title: 'Structured JSON Response',
            desc: 'FastAPI combines the generated caption and top mood/context scores into a clean JSON response ready for web, mobile, or desktop apps.',
          },
        ],
        highlights: [
          'Integrated BLIP (Bootstrapping Language-Image Pre-training) for rich descriptive captions.',
          'Added CLIP zero-shot mood, emotion, and semantic context classification.',
          'Exposed structured JSON responses via a high-performance FastAPI backend.',
          'Runs 100% offline locally with no external cloud APIs after initial model download.',
        ],
      },
      {
        id: 'ppd-ii-autonomous-driving',
        title: 'Autonomous Driving Perception & Planning',
        subtitle: 'ADAS • Multimodal Perception & Frenet Planning',
        year: '2026',
        thumbnail: '/assets/projects/ppd-ii-autonomous.png',
        stack: ['Python', 'YOLOv8', 'ONNX Runtime', 'LiDAR BEV', '77 GHz Radar'],
        liveUrl: 'https://github.com/Hari92004/PPD-II',
        sourceUrl: 'https://github.com/Hari92004/PPD-II',
        overview:
          'An end-to-end, offline-capable ADAS and autonomous driving perception, prediction, and path-planning pipeline engineered specifically for unstructured and dynamic Indian road conditions using synchronized Camera, 3D LiDAR BEV, and virtual 77 GHz mmWave radar.',
        howItWorks: [
          {
            step: '01',
            title: 'Multimodal Sensor Ingestion',
            desc: 'Synchronizes RGB camera frames, 3D LiDAR point clouds, and vehicle OBD telemetry across nuScenes and Indian Driving Dataset (IDD) streams.',
          },
          {
            step: '02',
            title: 'Model 1 — Perception & Tracking',
            desc: 'YOLOv8n (ONNX Runtime) detects vehicles, pedestrians, cattle, and road hazards while tracking multi-frame object trajectories.',
          },
          {
            step: '03',
            title: 'Model 2 & 3 — BEV & Radar Synthesis',
            desc: 'Projects detections into Bird’s-Eye View (BEV) occupancy grids and synthesizes virtual 77 GHz mmWave radar velocity profiles.',
          },
          {
            step: '04',
            title: 'Frenet Optimal Path Planning',
            desc: 'Generates collision-free, dynamically feasible steering and velocity trajectories in Frenet coordinates around dynamic obstacles.',
          },
        ],
        highlights: [
          'Trained and validated on synchronized nuScenes v1.0-mini & IDD Multimodal (8.9k pairs).',
          'Runs offline via ONNX Runtime for deterministic, low-latency ADAS inference.',
          'Includes custom Bird’s-Eye View (BEV) & 77 GHz mmWave radar simulation tools.',
          'Generates interactive HTML/JS simulation dashboards and trajectory reports.',
        ],
      },
      {
        id: 'drdo-signal-processing-gui',
        title: 'Doppler Radar & Acoustic Signal Processing GUI',
        subtitle: 'DRDO – PXE • FFT, STFT & Digital Filtering',
        year: '2026',
        thumbnail: '/assets/projects/drdo-signal-gui.png',
        stack: ['Python', 'MATLAB', 'NumPy', 'SciPy', 'Matplotlib'],
        liveUrl: 'https://github.com/Hari92004/Summer_Internship_Drdo',
        sourceUrl: 'https://github.com/Hari92004/Summer_Internship_Drdo',
        overview:
          'Interactive desktop signal analysis GUI built during my Summer Internship at DRDO – PXE Chandipur for preprocessing, digital filtering, and time-frequency visualization of Doppler radar and acoustic telemetry.',
        howItWorks: [
          {
            step: '01',
            title: 'Raw Signal Ingestion & Preprocessing',
            desc: 'Loads multi-channel Doppler radar and acoustic captures, applying DC offset removal, windowing, and noise normalization.',
          },
          {
            step: '02',
            title: 'Digital Filtering Pipeline',
            desc: 'Applies configurable low-pass, high-pass, and bandpass SciPy/MATLAB filters to isolate target signal frequencies.',
          },
          {
            step: '03',
            title: 'FFT & STFT Spectral Analysis',
            desc: 'Computes Fast Fourier Transform (FFT) spectra and Short-Time Fourier Transform (STFT) spectrograms to track Doppler shifts.',
          },
          {
            step: '04',
            title: 'Interactive GUI Visualization',
            desc: 'Renders synchronized time-domain waveforms, frequency plots, and spectrograms inside a clean operator dashboard.',
          },
        ],
        highlights: [
          'Developed an interactive GUI for end-to-end radar & acoustic signal analysis.',
          'Implemented FFT, STFT, and configurable digital filtering pipelines.',
          'Analysed real-world Doppler radar and acoustic wave telemetry.',
          'Built synchronized waveform and spectrogram preprocessing visualizations.',
        ],
      },
      {
        id: 'automated-web-scraper',
        title: 'Automated Web Scraper',
        subtitle: 'Selenium & Headless Chrome Automation',
        year: '2026',
        thumbnail: '/assets/projects/web-scraper.png',
        stack: ['Python', 'Selenium', 'Headless Chrome', 'Pandas', 'JSON / CSV'],
        liveUrl: 'https://github.com/Hari92004/Scraper',
        sourceUrl: 'https://github.com/Hari92004/Scraper',
        overview:
          'Automated browser-driven web scraping and data extraction pipeline built with Python, Selenium WebDriver, and Headless Chrome to render dynamic JavaScript pages, extract DOM elements cleanly, and export normalized datasets in JSON and CSV formats.',
        howItWorks: [
          {
            step: '01',
            title: 'Headless Chrome Session Launch',
            desc: 'Initializes Selenium WebDriver in headless Chrome mode with custom user-agent flags and waits for dynamic JavaScript rendering.',
          },
          {
            step: '02',
            title: 'Dynamic DOM Traversal & Extraction',
            desc: 'Uses explicit WebDriverWait conditions and XPath/CSS selectors to extract rendered titles, links, and multi-page listings.',
          },
          {
            step: '03',
            title: 'Data Cleaning & Deduplication',
            desc: 'Sanitizes extracted text, normalizes missing fields, and filters duplicate records before persistence.',
          },
          {
            step: '04',
            title: 'Structured JSON / CSV Export',
            desc: 'Exports clean, analysis-ready datasets directly into structured CSV spreadsheets and JSON files.',
          },
        ],
        highlights: [
          'Automated dynamic JavaScript-rendered websites using Selenium & Headless Chrome.',
          'Handled pagination, scrolling, explicit waits, and graceful timeout recovery.',
          'Cleaned and normalized extracted fields into structured CSV/JSON schemas.',
          'Designed for fast batch extraction and downstream ML/analytics workflows.',
        ],
      },
    ],
  },
  {
    id: 'iot',
    cardId: 'project-iot',
    title: 'Embedded & IoT',
    shortTitle: 'Embedded',
    category: 'IoT & Embedded',
    affiliation: 'LearnCorp Virtual Internship',
    description:
      'Connected microcontroller firmware, real-time cloud sensor telemetry, and smart home automation systems built on ESP8266 and Arduino.',
    image: '/assets/projects/iot-esp32.png',
    tags: ['ESP8266', 'Arduino C++', 'DHT11', 'Firebase', 'ThingSpeak', 'SinricPro'],
    github: 'https://github.com/Hari92004/IOT-data',
    items: [
      {
        id: 'smart-milling-machine',
        title: 'Smart Milling Machine',
        subtitle: 'Arduino Nano • IR Grain-Flow & Door Interlock',
        thumbnail: '/assets/projects/smart-milling-machine.png',
        stack: ['Arduino Nano', 'C++', 'IR Sensor', 'Push Button (INPUT_PULLUP)', 'Relay Module', 'Induction Motor', 'Veroboard'],
        liveUrl: 'https://github.com/Hari92004',
        sourceUrl: 'https://github.com/Hari92004',
        overview:
          'Automated grain milling controller built using an Arduino Nano, IR transmitter-receiver sensor, door safety push button (INPUT_PULLUP), relay module, and induction motor wired on a custom veroboard. Automatically starts grinding when grain drops, cuts power immediately if the chamber door is opened mid-run, and shuts off after 30 seconds of empty hopper state.',
        howItWorks: [
          {
            step: '01',
            title: 'Grain Flow Blocks IR Beam',
            desc: 'When grain falls through the feed chute, it blocks the IR transmitter-receiver beam, switching the IR sensor state OFF.',
          },
          {
            step: '02',
            title: 'Door Interlock & Motor Start',
            desc: 'Arduino Nano reads the door limit push button via INPUT_PULLUP; when the door is closed (pressed) and grain is flowing, the relay starts the induction motor.',
          },
          {
            step: '03',
            title: 'Mid-Run Door Open Power Cut',
            desc: 'If the door is opened mid-operation to check bucket fill-up, the push button releases, INPUT_PULLUP pulls HIGH, and Arduino immediately cuts relay power.',
          },
          {
            step: '04',
            title: '30-Second Empty-Hopper Shutoff',
            desc: 'Once all grain finishes grinding, the IR beam clears and stays active; after 30+ continuous seconds, Arduino cuts power and stops the motor.',
          },
        ],
        highlights: [
          'Assembled custom control circuit on veroboard with Arduino Nano and discrete wiring.',
          'Implemented hardware door safety interlock using a push button with INPUT_PULLUP resistor.',
          'Used optical IR transmitter-receiver detection with a 30-second dry-run auto-shutoff timer.',
          'Isolated AC induction motor switching safely through a relay module.',
        ],
      },
      {
        id: 'dht11-thingspeak-weather-station',
        title: 'Cloud Environmental Telemetry Node',
        subtitle: 'ESP8266 • DHT11 & ThingSpeak Analytics',
        thumbnail: '/assets/projects/cloud-weather-node.png',
        stack: ['ESP8266', 'DHT11', 'ThingSpeak', 'Arduino C++', 'Wi-Fi'],
        liveUrl: 'https://github.com/Hari92004/IOT-data/blob/main/DHT11_ThingSpeak_WeatherStation.ino',
        sourceUrl: 'https://github.com/Hari92004/IOT-data/blob/main/DHT11_ThingSpeak_WeatherStation.ino',
        overview:
          'Real-time IoT weather monitoring node (`DHT11_ThingSpeak_WeatherStation.ino`) that reads ambient temperature and humidity via a DHT11 sensor and streams live telemetry to ThingSpeak cloud dashboards over Wi-Fi.',
        howItWorks: [
          {
            step: '01',
            title: 'Wi-Fi & ThingSpeak Handshake',
            desc: 'Connects ESP8266 to local Wi-Fi and authenticates with the ThingSpeak channel write API key.',
          },
          {
            step: '02',
            title: 'DHT11 Environmental Sensing',
            desc: 'Polls temperature (°C) and relative humidity (%) from the DHT11 digital sensor pin.',
          },
          {
            step: '03',
            title: 'HTTP Field Payload Upload',
            desc: 'Maps temperature and humidity to ThingSpeak Fields 1 & 2 and transmits updates over HTTP.',
          },
          {
            step: '04',
            title: 'Live Cloud Charting',
            desc: 'Visualizes historical and real-time weather trends automatically on ThingSpeak graphs.',
          },
        ],
        highlights: [
          'Integrated DHT11 temperature & humidity sensing on ESP8266.',
          'Streamed live telemetry to ThingSpeak cloud channels over Wi-Fi.',
          'Handled invalid NaN sensor reads gracefully before cloud upload.',
          'Respects ThingSpeak channel rate limits with deterministic intervals.',
        ],
      },
      {
        id: 'esp8266-firebase-integration',
        title: 'Real-Time IoT Cloud Sync Engine',
        subtitle: 'ESP8266 • Firebase Realtime Database',
        thumbnail: '/assets/projects/firebase-iot-sync.png',
        stack: ['ESP8266', 'DHT11', 'Firebase Realtime DB', 'Arduino C++', 'Wi-Fi'],
        liveUrl: 'https://github.com/Hari92004/IOT-data/blob/main/ESP8266_DHT11_Firebase.ino',
        sourceUrl: 'https://github.com/Hari92004/IOT-data/blob/main/ESP8266_DHT11_Firebase.ino',
        overview:
          'Cloud-connected IoT telemetry node (`ESP8266_DHT11_Firebase.ino`) that captures live DHT11 temperature and humidity readings and syncs them directly to Firebase Realtime Database for instant web/mobile access.',
        howItWorks: [
          {
            step: '01',
            title: 'Wi-Fi & Firebase Auth',
            desc: 'Establishes Wi-Fi connectivity and initializes secure Firebase Realtime Database host and auth credentials.',
          },
          {
            step: '02',
            title: 'Live Sensor Readout',
            desc: 'Samples real-time temperature and humidity readings from the attached DHT11 sensor.',
          },
          {
            step: '03',
            title: 'Realtime DB Sync',
            desc: 'Pushes updated sensor key-value paths directly to Firebase Realtime Database nodes.',
          },
          {
            step: '04',
            title: 'Multi-Client Monitoring',
            desc: 'Allows any connected web or mobile dashboard to observe live state changes with sub-second sync.',
          },
        ],
        highlights: [
          'Connected ESP8266 directly to Google Firebase Realtime Database.',
          'Synced live DHT11 environmental readings in real time.',
          'Logged upload status and error diagnostics to Serial Monitor.',
          'Built for seamless integration with React/mobile IoT dashboards.',
        ],
      },
      {
        id: 'iot-relay-switch-sinricpro',
        title: 'Smart Home Appliance Controller',
        subtitle: 'ESP8266 • SinricPro Cloud & Voice Relay',
        thumbnail: '/assets/projects/sinricpro-smart-relay.png',
        stack: ['ESP8266', 'SinricPro', 'Relay Module', 'Arduino C++', 'Wi-Fi'],
        liveUrl: 'https://github.com/Hari92004/IOT-data/blob/main/IoT_Relay_Switch_SinricPro.ino',
        sourceUrl: 'https://github.com/Hari92004/IOT-data/blob/main/IoT_Relay_Switch_SinricPro.ino',
        overview:
          'Smart home appliance controller (`IoT_Relay_Switch_SinricPro.ino`) enabling remote switching of AC/DC loads through an ESP8266 microcontroller, relay module, and SinricPro cloud/voice integration.',
        howItWorks: [
          {
            step: '01',
            title: 'SinricPro WebSocket Connection',
            desc: 'Connects ESP8266 over Wi-Fi to the SinricPro cloud using App Key, App Secret, and Device ID.',
          },
          {
            step: '02',
            title: 'Remote Switch Callback',
            desc: 'Listens for incoming onPowerState commands from mobile app or voice assistants.',
          },
          {
            step: '03',
            title: 'Relay GPIO Actuation',
            desc: 'Drives the hardware relay GPIO pin HIGH/LOW to safely toggle connected electrical appliances.',
          },
          {
            step: '04',
            title: 'Bidirectional State Sync',
            desc: 'Reports live relay power state back to SinricPro so dashboard status always stays synchronized.',
          },
        ],
        highlights: [
          'Built remote smart-switch control using ESP8266 and SinricPro.',
          'Interfaced hardware relay module for real appliance switching.',
          'Implemented real-time power-state callbacks and cloud sync.',
          'Supports remote mobile & voice-assistant control over Wi-Fi.',
        ],
      },
    ],
  },
  {
    id: 'fullstack',
    cardId: 'project-fullstack',
    title: 'Full-Stack',
    shortTitle: 'Full-Stack',
    category: 'Full-Stack Development',
    affiliation: 'Production Web',
    description:
      'Modern responsive web applications, interactive developer tools, and full-stack platforms engineered for speed and clarity.',
    image: '/assets/projects/web-portal.png',
    tags: ['React 19', 'Tailwind CSS', 'JavaScript', 'Vite', 'REST'],
    github: 'https://github.com/Hari92004',
    items: [
      {
        id: 'dealzen-affiliate-platform',
        title: 'DealZen — Affiliate & Deal Discovery Platform',
        subtitle: 'React 19, TypeScript & Supabase Full-Stack',
        thumbnail: '/assets/projects/dealzen-affiliate.png',
        stack: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
        liveUrl: 'https://affilate-website-gamma.vercel.app',
        sourceUrl: 'https://github.com/Hari92004/Affilate_website',
        overview:
          'A high-performance, mobile-first affiliate shopping and deal curation web application powered by a React 19 + TypeScript SPA frontend and Supabase PostgreSQL 15+ backend with Auth, Storage Buckets, and Row-Level Security (RLS).',
        howItWorks: [
          {
            step: '01',
            title: 'Mobile-First React 19 Frontend',
            desc: 'React Router DOM renders curated categories, deal feeds, search filters, and product review pages smoothly.',
          },
          {
            step: '02',
            title: 'Supabase PostgreSQL Schema',
            desc: 'Fetches normalized product, category, and review records from PostgreSQL 15+ tables initialized via schema.sql.',
          },
          {
            step: '03',
            title: 'Storage & RLS Security',
            desc: 'Serves product media from Supabase Storage buckets while enforcing Row-Level Security policies for admin/public roles.',
          },
          {
            step: '04',
            title: 'Curated Deal Redirection',
            desc: 'Users explore verified offers and reviews with seamless redirection to merchant affiliate destinations.',
          },
        ],
        highlights: [
          'Built separate frontend (React 19 + TypeScript + Vite) and backend (Supabase SQL + RLS) architecture.',
          'Configured PostgreSQL 15+ schema, seed data, and storage buckets.',
          'Implemented responsive mobile-first deal cards and category navigation.',
          'Deployed live to production on Vercel at affilate-website-gamma.vercel.app.',
        ],
      },
    ],
  },
];

export function getCategoryById(categoryId) {
  return projectCategories.find((c) => c.id === categoryId) || projectCategories[0];
}

export function getProjectByIds(categoryId, projectId) {
  const category = getCategoryById(categoryId);
  const project = category.items.find((p) => p.id === projectId) || null;
  return { category, project };
}

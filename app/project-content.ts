export const projects = [
  {
    id: "01",
    name: "Visual Hardware IDE",
    href: "https://systems.pixelware.nl/",
    category: "Educational tools",
    description: "Explore CPU, cache, and memory behavior through interactive 3D simulations and an experimental C++ workspace.",
    visual: "network" as const,
  },
  {
    id: "02",
    name: "Project 02",
    category: "Trading systems",
    description: "A space for the next trading idea.",
    visual: "market" as const,
  },
  {
    id: "03",
    name: "Project 03",
    category: "Experimental software",
    description: "A space for something a little different.",
    visual: "binary" as const,
  },
  {
    id: "04",
    name: "Project 04",
    category: "Systems tooling",
    description: "A space for the next systems tool.",
    visual: "stack" as const,
  },
  {
    id: "05",
    name: "Project 05",
    category: "Data visualization",
    description: "A space to explore data through visuals.",
    visual: "blackhole" as const,
  },
  {
    id: "06",
    name: "Project 06",
    category: "Performance experiments",
    description: "A space to test ideas in performance.",
    visual: "latency" as const,
  },
];

export const about = [
  "At Warner Bros. Discovery, I led the caching work that cut search latency by about 98%.",
  "Here at Pixelware, I experiment with C++, Go and TypeScript.",
];

export const replayArticle = "/writing/itch-replay-engine.html";

// Public repositories fill any open slots after the portfolio projects.
export const repositories = [
  {
    id: "radish",
    name: "RadishDB",
    href: "https://github.com/okan-ozbek/radish",
    description: "A persistent key-value store written in C++23, inspired by Redis.",
    thumbnail: "storage",
    painting: "/library.webp",
  },
  {
    id: "orderbook",
    name: "Limit Order Book",
    href: "https://github.com/okan-ozbek/orderbook",
    description: "A C++ matching engine that fills orders by price and arrival time.",
    thumbnail: "orders",
    painting: "/bridge.webp",
  },
  {
    id: "stateforge",
    name: "StateForge",
    href: "https://github.com/pixelware-nl/stateforge",
    description: "A visual editor for building hierarchical state machines in Unity.",
    thumbnail: "states",
    painting: "/sphere.webp",
  },
];

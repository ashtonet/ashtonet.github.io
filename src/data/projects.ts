export type Project = {
  title: string
  languages: string[]
  categories: string[]
  image: string
  href: string
  description: string
  date?: string
  reportUrl?: string
  reportLabel?: string
  caseStudy?: {
    kicker?: string
    heading?: string
    overview: string[]
    highlights?: {
      title: string
      description: string
    }[]
    sections?: {
      title: string
      body: string
      points?: string[]
    }[]
  }
  versions?: {
    version: string
    title: string
    description: string
    technologies: string[]
    href?: string
    linkLabel?: string
  }[]
}

const oldSite = 'https://aethom00.github.io'

export const projects: Project[] = [
  {
    title: 'Geoguessr AI', languages: ['Python', 'TensorFlow', 'Keras'], categories: ['Python', 'Machine Learning'], image: `${oldSite}/new_images/world-map.png`, href: `${oldSite}/mhacks_geoguessr`,
    description: `Version 1 uses Mapillary panoramas to train an AI that guesses locations, displaying confidence regions and reaching a 90% prediction accuracy rate. Version 2 advances the work with a modified ResNet-50 computer vision architecture trained on 61,000 images, custom layers, and a Haversine distance-based loss function to identify locations across the United States despite seasonal and lighting changes.`
  },
  {
    title: 'Search Engine', languages: ['Python', 'MapReduce'], categories: ['Python', 'Web'], image: `${oldSite}/new_images/search_engine.jpeg`, href: `${oldSite}/485_p5`,
    description: `My team and I developed a scalable search engine similar to Google, using tf-idf for text analysis and PageRank for link analysis. We implemented a segmented inverted index through MapReduce programs, built a REST API for returning results, and designed the search interface. The project combined distributed systems, service-oriented architecture, parallel data processing, and full-stack development.`
  },
  {
    title: 'Autonomous Coding Agent',
    languages: ['Python', 'Strands', 'Bedrock', 'TypeScript', 'CDK', 'Fargate', 'DynamoDB'],
    categories: ['Python', 'Machine Learning', 'Web'],
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/autonomous-coding-agent',
    date: '2026',
    description: `A public-safe summary of an AWS agent that carries already-specified engineering tasks to a reviewed code change. The design weighs four possible approaches and places the model only where the work is mechanical but varied, with every real guarantee enforced by deterministic code rather than prompting.`,
    caseStudy: {
      kicker: 'Internal developer tooling',
      heading: 'Deterministic guarantees around a model that never has the final word.',
      overview: [
        `The model never chooses which tasks to work on, never opens the initial review, never merges, and never closes a task — those are all enforced in code, not by instruction. Empty changes are rejected automatically, and a human approves every merge.`,
        `The system runs on event-driven infrastructure: Fargate workers triggered by EventBridge and SNS, DynamoDB state with atomic task claims and rollback, and Bedrock accessed over PrivateLink. A proof run carried a task to a published, review-ready code change in 48 minutes with every analyzer passing.`,
      ],
      highlights: [
        {
          title: 'Deterministic guardrails',
          description: 'The model cannot self-assign, self-merge, or close its own work — those boundaries are enforced in code, not by instruction.',
        },
        {
          title: 'Event-driven infrastructure',
          description: 'Fargate workers triggered by EventBridge and SNS, with DynamoDB state, atomic task claims, and rollback.',
        },
        {
          title: 'Private model access',
          description: 'Bedrock accessed over PrivateLink, keeping model calls off the public internet.',
        },
        {
          title: 'Proven turnaround',
          description: 'A proof run carried a task to a published, review-ready code change in 48 minutes with every analyzer passing.',
        },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `My work centered on deciding exactly where a model should and shouldn't be trusted: weighing four possible architectures, then placing the model only where the work is mechanical but varied, and enforcing every safety-critical guarantee in deterministic code rather than relying on the model to behave.`,
          points: [
            'Evaluated four candidate architectures before committing to an event-driven design built on Fargate, EventBridge, SNS, and DynamoDB.',
            'Enforced task assignment, review-opening, merging, and task-closing entirely in code, with the model never making those calls itself.',
            'Rejected empty or no-op changes automatically, and required human approval before any merge.',
            'Routed all model calls through Bedrock over PrivateLink to keep them off the public internet.',
          ],
        },
        {
          title: 'Why it matters',
          body: `An autonomous agent is only trustworthy in a real engineering environment if the things that must never go wrong are guaranteed by code, not by the model's judgment. This project treats the model as a narrow tool for mechanical-but-varied work, surrounded by deterministic guardrails engineers can actually rely on.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `The hard part wasn't getting a model to write code — it was designing the surrounding system so that task selection, review, merging, and closure stay entirely under deterministic, human-approved control, while the model still moves real work forward end to end.`,
        },
      ],
    }
  },
  {
    title: 'AI Efficiency Dashboard',
    languages: ['SQL', 'dbt', 'Redshift', 'Airflow', 'QuickSight'],
    categories: ['SQL', 'Data'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/ai-efficiency-dashboard',
    date: '2026',
    description: `A public-safe summary of an AWS leadership-reporting project tracking AI tool usage and spend across the company. Scoped from an early four-visual prototype for senior leaders, the dashboard grew into 14 tables and views spanning a point-in-time organizational hierarchy, model-pricing data, and leader- and cohort-level spend facts, released to 2,000+ leaders and Finance staff. An audit of inherited cost data also surfaced and helped fix a token-counting error and a significant spend-reporting gap that had already reached leadership.`
  },
  {
    title: 'AI Efficiency Agent',
    languages: ['SQL', 'dbt', 'Spark', 'AWS Glue', 'Airflow'],
    categories: ['SQL', 'Data'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/ai-efficiency-agent',
    date: '2026',
    description: `A public-safe summary of the per-employee data layer behind an internal AI assistant that shows each of ~310K employees their own AI usage. Built nine Highly Confidential, self-only metrics — covering AI hours, internal spend, tokens, opportunity cost, and merged code changes — reconciled to the leadership dashboard with zero difference across 190T tokens. Also built the team's first backfill pipeline for Highly Confidential data and an isolated pre-production test pipeline that can never publish to production, so sensitive metric changes can be proven end to end before release.`
  },
  {
    title: 'Data Lake Column-Level Privacy',
    languages: ['Java', 'Smithy', 'DynamoDB', 'Athena', 'Redshift', 'Spark'],
    categories: ['Java', 'Data'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/data-lake-column-level-privacy',
    date: '2026',
    description: `A public-safe summary of designing column-level privacy enforcement across a large data lake, covering 18 protected columns and roughly 13 datasets with hundreds of active subscriptions. The design removed a multi-week privacy review from the path for most data consumers, and the Audible team adopted it as the template for its own CLI telemetry design.`
  },
  {
    title: 'Self-Service Data Access for Leadership',
    languages: ['Python', 'Bash', 'SQL', 'Redshift', 'IAM', 'Claude Code'],
    categories: ['Python', 'SQL', 'Data'],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/self-service-data-access-for-leadership',
    date: '2025 - 2026',
    description: `A public-safe summary of a self-initiated project giving company leaders secure, natural-language access to their own data, after noticing their questions often passed through two or three people before reaching an engineer. Designed a read-only analyst role validated with 33 of 33 access-policy simulations, and built a query CLI with short-lived credentials and an AI assistant that writes SQL from a self-rebuilding catalog of 800+ official metrics and checks its own results against published values. Now used directly by Finance and a VP, who built his own AI spend tools on top of it.`
  },
  {
    title: 'Tech Survey Platform',
    languages: ['Ruby on Rails', 'JavaScript', 'AWS Lambda', 'CloudWatch', 'S3'],
    categories: ['Web'],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/tech-survey-platform',
    date: '2025 - 2026',
    description: `A public-safe summary of shipping launch-blocking fixes for the company's annual internal developer survey, which collects around 100,000 responses a year from roughly 180,000 eligible employees. Fixes included a report cache that was showing stale cross-year results, download links that expired too quickly (now generated at the moment of each click), and an acknowledgment banner that could be bypassed with browser tools (content is now withheld until genuinely acknowledged). Also hardened security and auditability with dual-identity logging for admin impersonation and added each visitor's leadership chain to usage logs, supporting a launch that peaked at 513 requests per second with zero throttling and sub-0.23s p99 latency.`
  },
  {
    title: 'Alexa Kids Mode',
    languages: ['React Native', 'Kotlin', 'TypeScript'],
    categories: ['Web'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/alexa-kids-mode',
    date: '2024',
    description: `Built Kids Mode for Alexa's smart-display home screen on a 20+ engineer team, using native Kotlin modules and TypeScript to create a dedicated device mode, a shared kids-session hook, and a home-screen lock triggered by child voice and camera recognition that restricts notifications, sharing, feedback, and the Notification Center.`
  },
  {
    title: 'Instagram Clone', languages: ['Python', 'React', 'Flask', 'SQL'], categories: ['Python', 'Web'], image: `${oldSite}/new_images/instagram_clone.png`, href: `${oldSite}/instagram`, date: 'Winter 2024',
    description: `We created three versions of an Instagram clone: a static site, a dynamic server-rendered site, and a dynamic client-side application. The work progressed from HTML, Python, Jinja, and CSS templates to SQL, Flask, sessions, authentication, likes, comments, accounts, and posts. The final version used REST APIs, React, and JavaScript to eliminate hard reloads while adding infinite scroll and double-tap to like.`
  },
  {
    title: 'MadiTaylorPhoto Website',
    languages: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Web'],
    image: '/images/project-images/madi_taylor_photo.png',
    href: 'https://maditaylorphoto.com',
    date: 'Jun 2022 — Jul 2024',
    reportUrl: 'https://maditaylorphoto.com',
    reportLabel: 'Visit website',
    description: `A company website project for Madi Taylor Photo built and maintained with a focus on a seamless user experience. The work included front-end development with HTML, CSS, and JavaScript, payment-solution integration, form validation for smoother client transactions, and collaboration with a professional photographer to support high-quality marketing imagery.`
  },
  {
    title: 'Camping Simulator',
    languages: ['Unreal Engine 5', 'VR'],
    categories: ['XR'],
    image: '',
    href: `${oldSite}/campingSimulator/`,
    description: `A poly-art VR camping safety simulator that teaches real-world outdoor skills through hands-on interactions. Players can fish with motion controls, gather branches and build campfires, refill and use a canteen, store food safely away from bears, identify poison ivy, follow a park-ranger radio guide, and learn eco-friendly practices for preventing forest fires and protecting the campsite.`
  },
  {
    title: 'Pizza Delivery Scheduler',
    languages: ['C++'],
    categories: ['C/C++', 'Algorithms'],
    image: 'https://images.unsplash.com/photo-1695654390723-479197a8c4a3?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/pizza-delivery-scheduler',
    description: `An EECS 482 multithreaded pizza-delivery simulation built around synchronization, condition variables, and mutex-protected shared state. Driver threads and customer threads coordinate through a matcher that pairs available drivers with waiting customers using rectilinear distance, then enforces the full order lifecycle: driver readiness, customer requests, matching, driving to the delivery location, payment, and safe reuse of drivers for future orders.`
  },
  {
    title: 'User-Level Thread Library',
    languages: ['C++'],
    categories: ['C/C++'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
    href: '#/projects/user-level-thread-library',
    description: `An EECS 482 thread-library implementation that builds user-level threading primitives on top of a simulated CPU interface. The library manages thread control blocks, manually allocated stacks, ucontext-based context switching, FIFO ready queues, thread creation, yielding, joining, mutex ownership, condition-variable wait, signal, and broadcast behavior, while carefully disabling and re-enabling simulated interrupts around scheduler and synchronization critical sections.`
  },
  {
    title: 'Virtual Memory Pager',
    languages: ['C++'],
    categories: ['C/C++', 'Algorithms'],
    image: 'https://images.pexels.com/photos/6636474/pexels-photo-6636474.jpeg?cs=srgb&dl=pexels-sejio402-6636474.jpg&fm=jpg',
    href: '#/projects/virtual-memory-pager',
    description: `An EECS 482 virtual-memory pager that manages per-process arenas, page tables, physical frames, swap-backed pages, and shared file-backed mappings. The pager handles process creation and switching, page faults, zero-page optimization, copy-on-write behavior, dirty and reference tracking through page-table protection bits, swap block allocation, file block sharing, eviction, and a clock-style page replacement policy when physical memory fills.`
  },
  {
    title: 'Networked File Server',
    languages: ['C++', 'Boost', 'Sockets'],
    categories: ['C/C++'],
    image: 'https://images.pexels.com/photos/6466143/pexels-photo-6466143.jpeg?cs=srgb&dl=pexels-sejio402-6466143.jpg&fm=jpg',
    href: '#/projects/networked-file-server',
    description: `An EECS 482 networked file-system server that accepts client requests over sockets and implements file and directory operations on a block-based disk abstraction. The server supports reading, writing, creating, and deleting files or directories while validating ownership, pathnames, usernames, offsets, file types, disk capacity, and directory capacity. It uses per-block shared and exclusive locking, hand-over-hand directory traversal, threaded request handling, free-block allocation, and safe cleanup of deleted file-system resources.`
  },
  {
    title: 'Assembly Linker', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `${oldSite}/new_images/linker.png`, href: `${oldSite}/370_p2l`,
    description: `A linker that combines two to six assembly object files into a unified executable. It concatenates text and data segments, relocates symbolic addresses, resolves the special global Stack label, handles local labels, and detects duplicate globals, undefined labels, and invalid Stack definitions before generating machine code.`
  },
  {
    title: 'Assembly Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `${oldSite}/new_images/simulator.png`, href: `${oldSite}/370_p1s`,
    description: `A behavioral simulator capable of running an assembly machine-code program. It reads generated machine code, initializes registers and the program counter, parses opcodes and operands, executes until halt, and correctly handles two's-complement 16-bit offsets for load, store, and branch instructions.`
  },
  {
    title: 'Machine Code Generator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `${oldSite}/new_images/binary.png`, href: `${oldSite}/370_p2a`,
    description: `An assembler that translates assembly into machine code while supporting external references. It distinguishes local and global labels and produces Header, Text, Data, Symbol, and Relocation sections. Validation covers undefined locals, invalid branch targets, duplicate labels, oversized offsets, unknown opcodes, and illegal registers.`
  },
  {
    title: 'Pipeline Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `${oldSite}/new_images/processor.png`, href: `${oldSite}/370_p3`,
    description: `A cycle-accurate pipelined processor simulator with data forwarding and branch prediction. The implementation addresses data hazards through forwarding or targeted stalls and handles control hazards with predict-branch-not-taken behavior.`
  },
  {
    title: 'Cache Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `${oldSite}/new_images/cache.png`, href: `${oldSite}/370_p4`,
    description: `A configurable CPU cache integrated into an assembly behavioral simulator. It supports write-back and allocate-on-write policies, direct-mapped through fully associative layouts, and configurable cache, block, and associativity parameters.`
  },
  {
    title: 'Bank Simulator', languages: ['C++'], categories: ['C/C++'], image: `${oldSite}/new_images/bank.jpg`, href: `${oldSite}/281_p3`,
    description: `An online banking infrastructure simulator that parses user registrations and command streams, manages login sessions, validates and schedules transactions with a priority queue, detects potentially fraudulent activity, and calculates fees and loyalty discounts. It also supports transaction, revenue, customer-history, and daily-summary queries.`
  },
  {
    title: 'MST & TSP Calculator', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `${oldSite}/new_images/tsp.png`, href: `${oldSite}/281_p4`,
    description: `A graph toolkit with three modes: constructing a minimum spanning tree, quickly approximating a travelling salesperson route, and finding an optimal TSP route. It handles command-line modes, graph constraints, route order, and total-distance output.`
  },
  {
    title: 'Zombie Defense Game', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `${oldSite}/new_images/zombie.png`, href: `${oldSite}/281_p2`,
    description: `A priority-queue-driven survival game in which the player targets zombies based on distance, speed, and health. It supports verbose logs, statistics, median calculations, standardized random generation, and detailed victory or defeat reports while demonstrating templates, inheritance, polymorphism, testing, and efficient algorithms.`
  },
  {
    title: '3-D Puzzle Solver', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `${oldSite}/new_images/3-d.png`, href: `${oldSite}/281_p1`,
    description: `A command-line solver for layered 3-D maze puzzles. It validates maps, uses breadth-first or depth-first search based on runtime options, tracks position and button state, and outputs either a path list or annotated map while handling unsolvable inputs.`
  },
  {
    title: 'Image Resizing', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `${oldSite}/assets/img/old_photos/side_code.jpeg`, href: `${oldSite}/image_resizing`,
    description: `A content-aware PNG resizer built with seam carving. The algorithm calculates pixel importance and removes the lowest-energy seams, preserving visually important parts of an image while reducing its dimensions.`
  },
  {
    title: 'Euchre Simulation', languages: ['C++'], categories: ['C/C++'], image: `${oldSite}/assets/img/old_photos/euchre.jpeg`, href: `${oldSite}/euchre`,
    description: `An object-oriented simulation of Michigan's classic card game using inheritance, polymorphism, and advanced data structures. Games can mix human and computer players, with automated players following a strategy algorithm to compete against the opposing team.`
  },
  {
    title: 'Piazza Post Sorter', languages: ['C++'], categories: ['C/C++', 'Machine Learning'], image: `${oldSite}/assets/img/old_photos/BST.png`, href: `${oldSite}/bst`,
    description: `A trained text classifier that sorts discussion posts into topics. It uses recursive methods and binary search trees, learning from labeled paragraphs and improving its ability to categorize new posts as the training set grows.`
  },
  {
    title: 'Invariant Learning Experiments',
    languages: ['Python', 'NumPy', 'PyTorch', 'yfinance'],
    categories: ['Python', 'Machine Learning', 'Optimization'],
    image: 'https://images.unsplash.com/photo-1644325349124-d1756b79dd42?auto=format&fit=crop&fm=jpg&q=80&w=1800',
    href: 'https://github.com/ashtonet/ECE_553_Final_Project',
    reportUrl: 'https://github.com/ashtonet/ECE_553_Final_Project',
    reportLabel: 'View GitHub repo',
    description: `An ECE 553 final project exploring invariant learning under distribution shift. The work compares empirical risk minimization, invariant risk minimization, and IRM-Games across Colored MNIST, synthetic chain-equation data, and financial time-series environments, using controlled spurious correlations, trend regimes, volatility settings, and factor-based experiments to evaluate when models learn stable causal signals instead of brittle shortcuts.`
  },
  {
    title: 'Calculating Rocket Payloads', languages: ['C++'], categories: ['C/C++', 'Optimization'], image: `${oldSite}/assets/img/old_photos/rockets.png`, href: `${oldSite}/rocket`,
    description: `A numerical toolkit using finite-difference methods to optimize rocket fuel loads for a payload, calculate maximum reachable altitude under gravity and air resistance, and binary-search for the ideal fuel mass needed to reach a target height.`
  },
  {
    title: 'Office Hours API', languages: ['Python', 'C++', 'HTML'], categories: ['Python', 'C/C++', 'Web'], image: `${oldSite}/assets/img/old_photos/search.jpeg`, href: `${oldSite}/office_hours_api`,
    description: `The back end for an online office-hours queue. Linked-list structures push and pull students while the API exposes GET, POST, and DELETE operations to keep the queue and its web interface synchronized.`
  },
  {
    title: 'K-means Machine Learning', languages: ['C++', 'MATLAB'], categories: ['C/C++', 'MATLAB', 'Machine Learning'], image: `${oldSite}/assets/img/old_photos/k-means_final.png`, href: `${oldSite}/k-means`,
    description: `A clustering analysis of vehicle datasets containing fuel economy, cylinder count, displacement, and other attributes. A k-means implementation interprets these features and organizes the vehicle models into three distinct groups.`
  },
  {
    title: 'Quantum Fault Tolerance Library', languages: ['Python', 'Qiskit'], categories: ['Python', 'Quantum'], image: `${oldSite}/new_images/quantum_comp.jpg`, href: `${oldSite}/498_p3`,
    description: `A subset of a fault-tolerant quantum circuit library centered on the Steane error-correction code. It corrects single-qubit errors, creates fault-tolerant X, Y, Z, H, S, T, and CNOT circuits, and decodes measurements into logical states for more reliable quantum computation.`
  },
  {
    title: 'Quantum Study Group Coordinator', languages: ['Python', 'Qiskit'], categories: ['Python', 'Quantum'], image: `${oldSite}/new_images/studygroup.jpeg`, href: `${oldSite}/498_p2`,
    description: `A quantum study-group scheduler that uses Grover's algorithm and quantum counting to satisfy constraints expressed in conjunctive normal form. It includes Bitflip and Phase Oracles, solution optimization, and a counting circuit for estimating the number of feasible groupings.`
  },
  {
    title: 'Tumor Detection', languages: ['MATLAB'], categories: ['MATLAB'], image: `${oldSite}/assets/img/old_photos/brain_final.png`, href: `${oldSite}/tumor_detection`,
    description: `A MATLAB model that locates brain tumors and calculates appropriate radiation-beam intensity for treatment, balancing target coverage with the surrounding tissue.`
  },
  {
    title: 'Maze Solver', languages: ['MATLAB'], categories: ['MATLAB', 'Algorithms'], image: `${oldSite}/assets/img/old_photos/maze.jpeg`, href: `${oldSite}/maze`,
    description: `A maze-solving algorithm that can find an exit without prior knowledge of the maze or visibility ahead. It records visited positions, avoids repeating paths, and backtracks only when every unexplored direction leads to a dead end.`
  },
  {
    title: 'Computing Alaskan Precipitation', languages: ['Julia'], categories: ['Julia', 'Data'], image: `${oldSite}/assets/img/old_photos/alaska.png`, href: `${oldSite}/calculating_Alaskan_precipitation`,
    description: `A Julia data-analysis project that processes environmental databases to generate a geographic map of average rainfall across Alaska.`
  },
  {
    title: 'Segway Optimization', languages: ['Julia'], categories: ['Julia', 'Optimization'], image: `${oldSite}/assets/img/old_photos/segway.jpeg`, href: `${oldSite}/segway`,
    description: `A control-systems project using matrix methods to regulate Segway speed and feedback response. The final model implements a model-predictive balance controller capable of recovering from sudden pushes.`
  },
  {
    title: 'Personal Website', languages: ['HTML', 'CSS', 'JavaScript'], categories: ['Web'], image: `${oldSite}/assets/img/old_photos/website_final.png`, href: `${oldSite}/website`,
    description: `A portfolio that has grown through three distinct generations—from my first experiments with front-end development, through a larger project archive, to the modern site you are viewing now. Each version reflects a different stage in how I approach design, storytelling, and engineering on the web.`,
    versions: [
      {
        version: 'Version 1',
        title: 'The foundation',
        description: `The original portfolio began as a place to apply what I was learning in the University of Michigan courses SI 339 and EECS 201. Built with foundational HTML, CSS, and JavaScript, it established the structure and visual language of the site while giving me a practical space to learn responsive layouts, accessibility, and the basics of presenting technical work online.`,
        technologies: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        version: 'Version 2',
        title: 'The project archive',
        description: `The second generation expanded the site into a much deeper archive of coursework, experiments, and engineering projects. Individual project pages carried detailed write-ups and imagery, and the site grew organically as new work was completed. That archive preserved the progression of my work and became the content source for the portfolio that followed.`,
        technologies: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
        href: 'https://aethom00.github.io/mhacks_geoguessr',
        linkLabel: 'Visit the archived site',
      },
      {
        version: 'Version 3',
        title: 'The current portfolio',
        description: `The newest generation rethinks the portfolio as a cohesive, fast, and accessible experience rather than a collection of separate pages. It brings the full project archive into a shared design system, adds native case studies and richer interactive sections, and uses a modern React and TypeScript foundation that is easier to maintain and extend as my work continues to evolve.`,
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
        href: '#/',
        linkLabel: 'Explore the current site',
      },
    ],
  },
]

export const getProjectSlug = (project: Project) => project.title
  .toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '')

const projectSlugAliases: Record<string, string> = {
  'study-group-coordinator': 'quantum-study-group-coordinator',
  'ai-assisted-engineering-agent': 'autonomous-coding-agent',
  'automated-engineering-agent': 'autonomous-coding-agent',
}

export const getProjectBySlug = (slug: string) => {
  const canonicalSlug = projectSlugAliases[slug] ?? slug
  return projects.find((project) => getProjectSlug(project) === canonicalSlug)
}

export const projectCategories = ['All', 'C/C++', 'Python', 'Java', 'SQL', 'Data', 'Web', 'Machine Learning', 'Assembly', 'MATLAB', 'Julia', 'Quantum', 'Cryptography', 'Algorithms', 'Optimization', 'XR']

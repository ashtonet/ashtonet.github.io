export type Project = {
  title: string
  languages: string[]
  categories: string[]
  image: string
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

export const projects: Project[] = [
  {
    title: 'Geoguessr AI', languages: ['Python', 'TensorFlow', 'Keras'], categories: ['Python', 'Machine Learning'], image: `/images/project-archive/world-map.png`,
    description: `Version 1 uses Mapillary panoramas to train an AI that guesses locations, displaying confidence regions and reaching a 90% prediction accuracy rate. Version 2 advances the work with a modified ResNet-50 computer vision architecture trained on 61,000 images, custom layers, and a Haversine distance-based loss function to identify locations across the United States despite seasonal and lighting changes.`
  },
  {
    title: 'Search Engine', languages: ['Python', 'MapReduce'], categories: ['Python', 'Web'], image: `/images/project-archive/search_engine.jpeg`,
    description: `My team and I developed a scalable search engine similar to Google, using tf-idf for text analysis and PageRank for link analysis. We implemented a segmented inverted index through MapReduce programs, built a REST API for returning results, and designed the search interface. The project combined distributed systems, service-oriented architecture, parallel data processing, and full-stack development.`
  },
  {
    title: 'Autonomous Coding Agent',
    languages: ['Python', 'Strands', 'Bedrock', 'TypeScript', 'CDK', 'Fargate', 'DynamoDB'],
    categories: ['Python', 'Machine Learning', 'Web'],
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1800&q=80',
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
    date: '2026',
    description: `A public-safe summary of an AWS leadership-reporting project tracking AI tool usage and spend across the company. Scoped from an early four-visual prototype for senior leaders, the dashboard grew into 14 tables and views spanning a point-in-time organizational hierarchy, model-pricing data, and leader- and cohort-level spend facts, released to 2,000+ leaders and Finance staff. An audit of inherited cost data also surfaced and helped fix a token-counting error and a significant spend-reporting gap that had already reached leadership.`,
    caseStudy: {
      kicker: 'Leadership reporting',
      heading: 'From a four-visual prototype to the company’s AI-spend source of truth.',
      overview: [
        `What began as an early four-visual prototype for senior leaders grew into a 14-table and view data model spanning a point-in-time organizational hierarchy, model-pricing data, and leader- and cohort-level spend facts. The dashboard is now used directly by 2,000+ leaders and Finance staff to track AI tool usage and spend across the company.`,
        `Along the way, an audit of inherited cost data surfaced a token-counting error and a significant spend-reporting gap that had already reached leadership — both were fixed before they could compound further.`,
      ],
      highlights: [
        { title: 'Scoped from a prototype', description: 'Grew from an early four-visual prototype into a 14-table and view data model.' },
        { title: 'Point-in-time org hierarchy', description: 'Models the reporting structure accurately over time for leader- and cohort-level rollups.' },
        { title: 'Company-wide reach', description: 'Released to 2,000+ leaders and Finance staff as a decision-making tool.' },
        { title: 'Caught a real accounting error', description: 'An audit fixed a token-counting error and a spend-reporting gap that had already reached leadership.' },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `Turning an early prototype into a durable, trustworthy data model meant building out the organizational hierarchy, pricing, and spend-fact tables as first-class, point-in-time entities, then auditing the inherited pipeline underneath them rather than assuming it was correct.`,
          points: [
            'Scoped and built 14 tables and views from an early four-visual leadership prototype.',
            'Modeled a point-in-time organizational hierarchy so leader- and cohort-level rollups stay accurate as teams change over time.',
            'Audited inherited cost data and found a token-counting error and a significant spend-reporting gap already visible to leadership.',
            'Shipped fixes for both issues and released the dashboard to 2,000+ leaders and Finance staff.',
          ],
        },
        {
          title: 'Why it matters',
          body: `Leadership and Finance make real decisions about AI tooling and spend based on this data. A dashboard that looks authoritative but is quietly wrong is worse than no dashboard at all, which is why the audit mattered as much as the original build.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `The interesting part wasn't the four visuals — it was building the data model underneath them carefully enough that leadership could actually trust the numbers, and being willing to go back and fix what was already believed to be correct.`,
        },
      ],
    },
  },
  {
    title: 'AI Efficiency Agent',
    languages: ['SQL', 'dbt', 'Spark', 'AWS Glue', 'Airflow'],
    categories: ['SQL', 'Data'],
    image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=1800&q=80',
    date: '2026',
    description: `A public-safe summary of the per-employee data layer behind an internal AI assistant that shows each of ~310K employees their own AI usage. Built nine Highly Confidential, self-only metrics — covering AI hours, internal spend, tokens, opportunity cost, and merged code changes — reconciled to the leadership dashboard with zero difference across 190T tokens. Also built the team's first backfill pipeline for Highly Confidential data and an isolated pre-production test pipeline that can never publish to production, so sensitive metric changes can be proven end to end before release.`,
    caseStudy: {
      kicker: 'Per-employee AI insights',
      heading: 'Giving ~310,000 employees a trustworthy, private view of their own AI usage.',
      overview: [
        `This is the per-employee data layer behind an internal AI assistant that shows each of roughly 310,000 employees their own AI usage. Nine Highly Confidential, self-only metrics — covering AI hours, internal spend, tokens, opportunity cost, and merged code changes — reconcile exactly with the company's leadership dashboard, with zero difference across 190 trillion tokens.`,
        `The work also included the team's first backfill pipeline for Highly Confidential data, and an isolated pre-production test pipeline that can never publish to production, so sensitive metric changes can be proven end to end before anything ships.`,
      ],
      highlights: [
        { title: 'Nine self-only metrics', description: 'AI hours, spend, tokens, opportunity cost, and merged code changes, scoped to each employee’s own view.' },
        { title: 'Exact reconciliation', description: 'Matches the leadership dashboard with zero difference across 190 trillion tokens.' },
        { title: 'First HC backfill pipeline', description: 'Built the team’s first backfill pipeline for Highly Confidential data.' },
        { title: 'Safe-by-construction testing', description: 'An isolated pre-production pipeline that can never publish to production.' },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `Handling Highly Confidential, self-only data at this scale meant the data layer had to be provably correct before it ever reached an employee, and provably incapable of leaking into the wrong hands or the wrong environment.`,
          points: [
            'Built nine Highly Confidential, self-only metrics covering AI hours, spend, tokens, opportunity cost, and merged code changes.',
            'Reconciled every metric against the company leadership dashboard with zero difference across 190 trillion tokens.',
            'Built the team’s first backfill pipeline for Highly Confidential data.',
            'Built an isolated pre-production test pipeline that can never publish to production, so changes to sensitive metrics can be proven end to end before release.',
          ],
        },
        {
          title: 'Why it matters',
          body: `At ~310K employees, even a small reconciliation gap or a leaked pre-production test would be a real trust and privacy problem. Designing the pipeline so that can’t happen, rather than relying on process to catch it, was the core of the work.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `For sensitive, self-only data at this scale, trust has to be engineered in — through exact reconciliation and a test environment that is structurally unable to touch production — not just promised.`,
        },
      ],
    },
  },
  {
    title: 'Data Lake Column-Level Privacy',
    languages: ['Java', 'Smithy', 'DynamoDB', 'Athena', 'Redshift', 'Spark'],
    categories: ['Java', 'Data'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=80',
    date: '2026',
    description: `A public-safe summary of designing column-level privacy enforcement across a large data lake, covering 18 protected columns and roughly 13 datasets with hundreds of active subscriptions. The design removed a multi-week privacy review from the path for most data consumers, and the Audible team adopted it as the template for its own CLI telemetry design.`,
    caseStudy: {
      kicker: 'Data governance at scale',
      heading: 'Column-level privacy enforcement that replaced a multi-week review with a reusable template.',
      overview: [
        `This project designed column-level privacy enforcement across a large data lake, covering 18 protected columns across roughly 13 datasets with hundreds of active subscriptions, built on Athena, Redshift, and Spark with a Java and Smithy service layer backed by DynamoDB.`,
        `For most data consumers, the design removed a multi-week privacy review from the path to accessing data entirely. The Audible team later adopted the design as the template for its own CLI telemetry privacy design.`,
      ],
      highlights: [
        { title: 'Broad coverage', description: '18 protected columns enforced across roughly 13 datasets.' },
        { title: 'Hundreds of subscriptions', description: 'Enforced privacy for hundreds of active data subscriptions without manual review.' },
        { title: 'Removed a real bottleneck', description: 'Took a multi-week privacy review out of the path for most data consumers.' },
        { title: 'Adopted company-wide', description: 'The Audible team used this design as the template for its own CLI telemetry design.' },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `The goal was to make column-level privacy a property of the data platform itself — enforced consistently across Athena, Redshift, and Spark — rather than something every consuming team had to separately request and wait on a manual review for.`,
          points: [
            'Designed column-level privacy enforcement spanning 18 protected columns across roughly 13 datasets.',
            'Built the enforcement and subscription-tracking layer in Java and Smithy, backed by DynamoDB.',
            'Scaled the design to hundreds of active subscriptions without a per-consumer manual review.',
            'Removed a multi-week privacy review from the path for most data consumers.',
          ],
        },
        {
          title: 'Why it matters',
          body: `Privacy reviews exist for good reason, but a multi-week manual review for every data consumer doesn’t scale, and it pushes teams toward workarounds. Enforcing privacy automatically at the column level fixes the bottleneck without weakening the protection.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `Good privacy infrastructure should be close to invisible to the consumers it protects, and reusable enough that other teams adopt it rather than build their own version — which is exactly what happened when Audible templated this design for its own telemetry.`,
        },
      ],
    },
  },
  {
    title: 'Tech Survey Platform',
    languages: ['Ruby on Rails', 'JavaScript', 'AWS Lambda', 'CloudWatch', 'S3'],
    categories: ['Web'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80',
    date: '2025 - 2026',
    description: `A public-safe summary of shipping launch-blocking fixes for the company's annual internal developer survey, which collects around 100,000 responses a year from roughly 180,000 eligible employees. Fixes included a report cache that was showing stale cross-year results, download links that expired too quickly (now generated at the moment of each click), and an acknowledgment banner that could be bypassed with browser tools (content is now withheld until genuinely acknowledged). Also hardened security and auditability with dual-identity logging for admin impersonation and added each visitor's leadership chain to usage logs, supporting a launch that peaked at 513 requests per second with zero throttling and sub-0.23s p99 latency.`,
    caseStudy: {
      kicker: 'Company-wide survey infrastructure',
      heading: 'Launch-blocking fixes for a 100,000-response survey, proven at 513 requests per second.',
      overview: [
        `The company's annual internal developer survey collects around 100,000 responses a year from roughly 180,000 eligible employees. Ahead of launch, this work fixed three launch-blocking issues: a report cache showing stale cross-year results, download links that expired too quickly (now generated at the moment of each click), and an acknowledgment banner that could be bypassed with browser developer tools (content is now genuinely withheld until acknowledgment completes).`,
        `The work also hardened security and auditability with dual-identity logging for admin impersonation and each visitor's leadership chain added to usage logs, supporting a launch that peaked at 513 requests per second with zero throttling and sub-0.23s p99 latency.`,
      ],
      highlights: [
        { title: 'Three launch-blocking fixes', description: 'A stale cross-year report cache, expiring download links, and a bypassable acknowledgment banner.' },
        { title: 'Hardened auditability', description: 'Dual-identity logging for admin impersonation, plus each visitor’s leadership chain added to usage logs.' },
        { title: 'Proven at peak load', description: '513 requests per second with zero throttling and sub-0.23s p99 latency.' },
        { title: 'Company-wide scale', description: 'Roughly 180,000 eligible employees, around 100,000 responses a year.' },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `With a hard, annual launch deadline, the priority was finding and closing real correctness and security gaps before they could affect 100,000 respondents, rather than adding new features.`,
          points: [
            'Fixed a report cache that was serving stale results across survey years.',
            'Moved download-link generation to the moment of each click so links no longer expired before use.',
            'Closed a client-side bypass that let the acknowledgment banner be skipped with browser developer tools.',
            'Added dual-identity logging for admin impersonation and leadership-chain data to usage logs for auditability.',
          ],
        },
        {
          title: 'Why it matters',
          body: `An annual, company-wide survey has one launch window and no quiet rollback; a stale cache, a dead download link, or a bypassable acknowledgment is visible to tens of thousands of people at once, so these fixes had to be correct the first time.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `A lot of real engineering work is diagnosing subtle correctness and security gaps in an existing system under a hard deadline, then proving the fix holds at peak load — not building something new from scratch.`,
        },
      ],
    },
  },
  {
    title: 'Alexa Kids Mode',
    languages: ['React Native', 'Kotlin', 'TypeScript'],
    categories: ['Web'],
    image: 'https://images.unsplash.com/photo-1497169132349-e201761db064?auto=format&fit=crop&w=1800&q=80',
    date: '2024',
    description: `Built Kids Mode for Alexa's smart-display home screen on a 20+ engineer team, using native Kotlin modules and TypeScript to create a dedicated device mode, a shared kids-session hook, and a home-screen lock triggered by child voice and camera recognition that restricts notifications, sharing, feedback, and the Notification Center.`,
    caseStudy: {
      kicker: 'Smart-display safety feature',
      heading: 'A home-screen lock for kids, spanning React Native, native Kotlin, and on-device recognition.',
      overview: [
        `Kids Mode is a dedicated mode for Alexa's smart-display home screen, built on a 20+ engineer team. The work used native Kotlin modules alongside TypeScript to create the dedicated device mode and a shared kids-session hook used across the feature.`,
        `The mode is entered through a home-screen lock triggered by child voice and camera recognition, which restricts notifications, sharing, feedback, and the Notification Center while active.`,
      ],
      highlights: [
        { title: 'Cross-stack feature', description: 'Combines React Native, native Kotlin modules, and TypeScript in one device mode.' },
        { title: 'Shared kids-session hook', description: 'A reusable session abstraction used across the feature’s surfaces.' },
        { title: 'Multi-signal detection', description: 'The lock is triggered by both child voice and camera recognition.' },
        { title: 'Restricts sensitive surfaces', description: 'Notifications, sharing, feedback, and the Notification Center are restricted while active.' },
      ],
      sections: [
        {
          title: 'What I focused on',
          body: `A feature like this has to hold up across native and JavaScript layers at once, and has to fail toward restricting access rather than exposing it.`,
          points: [
            'Built native Kotlin modules bridged to a TypeScript device-mode implementation.',
            'Built a shared kids-session hook used consistently across the feature’s surfaces.',
            'Wired child voice and camera recognition signals into a single home-screen lock state.',
            'Restricted notifications, sharing, feedback, and the Notification Center while the lock is active.',
          ],
        },
        {
          title: 'Why it matters',
          body: `A child-safety feature on a shared household device only works if it is consistent and hard to bypass across every surface it touches, on a 20+ engineer team where many people could otherwise introduce a gap.`,
        },
        {
          title: 'Public-safe takeaway',
          body: `Safety features for children need the same engineering rigor as any other critical system — consistent state across native and JS layers, and a design that restricts by default rather than relying on a single UI toggle.`,
        },
      ],
    },
  },
  {
    title: 'Instagram Clone', languages: ['Python', 'React', 'Flask', 'SQL'], categories: ['Python', 'Web'], image: `/images/project-archive/instagram_clone.png`, date: 'Winter 2024',
    description: `We created three versions of an Instagram clone: a static site, a dynamic server-rendered site, and a dynamic client-side application. The work progressed from HTML, Python, Jinja, and CSS templates to SQL, Flask, sessions, authentication, likes, comments, accounts, and posts. The final version used REST APIs, React, and JavaScript to eliminate hard reloads while adding infinite scroll and double-tap to like.`
  },
  {
    title: 'MadiTaylorPhoto Website',
    languages: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Web'],
    image: '/images/project-images/madi_taylor_photo.png',
    date: 'Jun 2022 — Jul 2024',
    reportUrl: 'https://maditaylorphoto.com',
    reportLabel: 'Visit website',
    description: `A company website project for Madi Taylor Photo built and maintained with a focus on a seamless user experience. The work included front-end development with HTML, CSS, and JavaScript, payment-solution integration, form validation for smoother client transactions, and collaboration with a professional photographer to support high-quality marketing imagery.`
  },
  {
    title: 'Camping Simulator',
    languages: ['Unreal Engine 5', 'VR'],
    categories: ['XR'],
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1800&q=80',
    description: `A poly-art VR camping safety simulator that teaches real-world outdoor skills through hands-on interactions. Players can fish with motion controls, gather branches and build campfires, refill and use a canteen, store food safely away from bears, identify poison ivy, follow a park-ranger radio guide, and learn eco-friendly practices for preventing forest fires and protecting the campsite.`
  },
  {
    title: 'Pizza Delivery Scheduler',
    languages: ['C++'],
    categories: ['C/C++', 'Algorithms'],
    image: 'https://images.unsplash.com/photo-1695654390723-479197a8c4a3?auto=format&fit=crop&w=1800&q=80',
    description: `An EECS 482 multithreaded pizza-delivery simulation built around synchronization, condition variables, and mutex-protected shared state. Driver threads and customer threads coordinate through a matcher that pairs available drivers with waiting customers using rectilinear distance, then enforces the full order lifecycle: driver readiness, customer requests, matching, driving to the delivery location, payment, and safe reuse of drivers for future orders.`
  },
  {
    title: 'User-Level Thread Library',
    languages: ['C++'],
    categories: ['C/C++'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80',
    description: `An EECS 482 thread-library implementation that builds user-level threading primitives on top of a simulated CPU interface. The library manages thread control blocks, manually allocated stacks, ucontext-based context switching, FIFO ready queues, thread creation, yielding, joining, mutex ownership, condition-variable wait, signal, and broadcast behavior, while carefully disabling and re-enabling simulated interrupts around scheduler and synchronization critical sections.`
  },
  {
    title: 'Virtual Memory Pager',
    languages: ['C++'],
    categories: ['C/C++', 'Algorithms'],
    image: 'https://images.pexels.com/photos/6636474/pexels-photo-6636474.jpeg?cs=srgb&dl=pexels-sejio402-6636474.jpg&fm=jpg',
    description: `An EECS 482 virtual-memory pager that manages per-process arenas, page tables, physical frames, swap-backed pages, and shared file-backed mappings. The pager handles process creation and switching, page faults, zero-page optimization, copy-on-write behavior, dirty and reference tracking through page-table protection bits, swap block allocation, file block sharing, eviction, and a clock-style page replacement policy when physical memory fills.`
  },
  {
    title: 'Networked File Server',
    languages: ['C++', 'Boost', 'Sockets'],
    categories: ['C/C++'],
    image: 'https://images.pexels.com/photos/6466143/pexels-photo-6466143.jpeg?cs=srgb&dl=pexels-sejio402-6466143.jpg&fm=jpg',
    description: `An EECS 482 networked file-system server that accepts client requests over sockets and implements file and directory operations on a block-based disk abstraction. The server supports reading, writing, creating, and deleting files or directories while validating ownership, pathnames, usernames, offsets, file types, disk capacity, and directory capacity. It uses per-block shared and exclusive locking, hand-over-hand directory traversal, threaded request handling, free-block allocation, and safe cleanup of deleted file-system resources.`
  },
  {
    title: 'Assembly Linker', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `/images/project-archive/linker.png`,
    description: `A linker that combines two to six assembly object files into a unified executable. It concatenates text and data segments, relocates symbolic addresses, resolves the special global Stack label, handles local labels, and detects duplicate globals, undefined labels, and invalid Stack definitions before generating machine code.`
  },
  {
    title: 'Assembly Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `/images/project-archive/simulator.png`,
    description: `A behavioral simulator capable of running an assembly machine-code program. It reads generated machine code, initializes registers and the program counter, parses opcodes and operands, executes until halt, and correctly handles two's-complement 16-bit offsets for load, store, and branch instructions.`
  },
  {
    title: 'Machine Code Generator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `/images/project-archive/binary.png`,
    description: `An assembler that translates assembly into machine code while supporting external references. It distinguishes local and global labels and produces Header, Text, Data, Symbol, and Relocation sections. Validation covers undefined locals, invalid branch targets, duplicate labels, oversized offsets, unknown opcodes, and illegal registers.`
  },
  {
    title: 'Pipeline Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `/images/project-archive/processor.png`,
    description: `A cycle-accurate pipelined processor simulator with data forwarding and branch prediction. The implementation addresses data hazards through forwarding or targeted stalls and handles control hazards with predict-branch-not-taken behavior.`
  },
  {
    title: 'Cache Simulator', languages: ['C'], categories: ['C/C++', 'Assembly'], image: `/images/project-archive/cache.png`,
    description: `A configurable CPU cache integrated into an assembly behavioral simulator. It supports write-back and allocate-on-write policies, direct-mapped through fully associative layouts, and configurable cache, block, and associativity parameters.`
  },
  {
    title: 'Bank Simulator', languages: ['C++'], categories: ['C/C++'], image: `/images/project-archive/bank.jpg`,
    description: `An online banking infrastructure simulator that parses user registrations and command streams, manages login sessions, validates and schedules transactions with a priority queue, detects potentially fraudulent activity, and calculates fees and loyalty discounts. It also supports transaction, revenue, customer-history, and daily-summary queries.`
  },
  {
    title: 'MST & TSP Calculator', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `/images/project-archive/tsp.png`,
    description: `A graph toolkit with three modes: constructing a minimum spanning tree, quickly approximating a travelling salesperson route, and finding an optimal TSP route. It handles command-line modes, graph constraints, route order, and total-distance output.`
  },
  {
    title: 'Zombie Defense Game', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `/images/project-archive/zombie.png`,
    description: `A priority-queue-driven survival game in which the player targets zombies based on distance, speed, and health. It supports verbose logs, statistics, median calculations, standardized random generation, and detailed victory or defeat reports while demonstrating templates, inheritance, polymorphism, testing, and efficient algorithms.`
  },
  {
    title: '3-D Puzzle Solver', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `/images/project-archive/3-d.png`,
    description: `A command-line solver for layered 3-D maze puzzles. It validates maps, uses breadth-first or depth-first search based on runtime options, tracks position and button state, and outputs either a path list or annotated map while handling unsolvable inputs.`
  },
  {
    title: 'Image Resizing', languages: ['C++'], categories: ['C/C++', 'Algorithms'], image: `/images/project-archive/side_code.jpeg`,
    description: `A content-aware PNG resizer built with seam carving. The algorithm calculates pixel importance and removes the lowest-energy seams, preserving visually important parts of an image while reducing its dimensions.`
  },
  {
    title: 'Euchre Simulation', languages: ['C++'], categories: ['C/C++'], image: `/images/project-archive/euchre.jpeg`,
    description: `An object-oriented simulation of Michigan's classic card game using inheritance, polymorphism, and advanced data structures. Games can mix human and computer players, with automated players following a strategy algorithm to compete against the opposing team.`
  },
  {
    title: 'Piazza Post Sorter', languages: ['C++'], categories: ['C/C++', 'Machine Learning'], image: `/images/project-archive/BST.png`,
    description: `A trained text classifier that sorts discussion posts into topics. It uses recursive methods and binary search trees, learning from labeled paragraphs and improving its ability to categorize new posts as the training set grows.`
  },
  {
    title: 'Invariant Learning Experiments',
    languages: ['Python', 'NumPy', 'PyTorch', 'yfinance'],
    categories: ['Python', 'Machine Learning', 'Optimization'],
    image: 'https://images.unsplash.com/photo-1644325349124-d1756b79dd42?auto=format&fit=crop&fm=jpg&q=80&w=1800',
    reportUrl: 'https://github.com/ashtonet/ECE_553_Final_Project',
    reportLabel: 'View GitHub repo',
    description: `An ECE 553 final project exploring invariant learning under distribution shift. The work compares empirical risk minimization, invariant risk minimization, and IRM-Games across Colored MNIST, synthetic chain-equation data, and financial time-series environments, using controlled spurious correlations, trend regimes, volatility settings, and factor-based experiments to evaluate when models learn stable causal signals instead of brittle shortcuts.`
  },
  {
    title: 'Calculating Rocket Payloads', languages: ['C++'], categories: ['C/C++', 'Optimization'], image: `/images/project-archive/rockets.png`,
    description: `A numerical toolkit using finite-difference methods to optimize rocket fuel loads for a payload, calculate maximum reachable altitude under gravity and air resistance, and binary-search for the ideal fuel mass needed to reach a target height.`
  },
  {
    title: 'Office Hours API', languages: ['Python', 'C++', 'HTML'], categories: ['Python', 'C/C++', 'Web'], image: `/images/project-archive/search.jpeg`,
    description: `The back end for an online office-hours queue. Linked-list structures push and pull students while the API exposes GET, POST, and DELETE operations to keep the queue and its web interface synchronized.`
  },
  {
    title: 'K-means Machine Learning', languages: ['C++', 'MATLAB'], categories: ['C/C++', 'MATLAB', 'Machine Learning'], image: `/images/project-archive/k-means_final.png`,
    description: `A clustering analysis of vehicle datasets containing fuel economy, cylinder count, displacement, and other attributes. A k-means implementation interprets these features and organizes the vehicle models into three distinct groups.`
  },
  {
    title: 'Quantum Fault Tolerance Library', languages: ['Python', 'Qiskit'], categories: ['Python', 'Quantum'], image: `/images/project-archive/quantum_comp.jpg`,
    description: `A subset of a fault-tolerant quantum circuit library centered on the Steane error-correction code. It corrects single-qubit errors, creates fault-tolerant X, Y, Z, H, S, T, and CNOT circuits, and decodes measurements into logical states for more reliable quantum computation.`
  },
  {
    title: 'Quantum Study Group Coordinator', languages: ['Python', 'Qiskit'], categories: ['Python', 'Quantum'], image: `/images/project-archive/studygroup.jpeg`,
    description: `A quantum study-group scheduler that uses Grover's algorithm and quantum counting to satisfy constraints expressed in conjunctive normal form. It includes Bitflip and Phase Oracles, solution optimization, and a counting circuit for estimating the number of feasible groupings.`
  },
  {
    title: 'Tumor Detection', languages: ['MATLAB'], categories: ['MATLAB'], image: `/images/project-archive/brain_final.png`,
    description: `A MATLAB model that locates brain tumors and calculates appropriate radiation-beam intensity for treatment, balancing target coverage with the surrounding tissue.`
  },
  {
    title: 'Maze Solver', languages: ['MATLAB'], categories: ['MATLAB', 'Algorithms'], image: `/images/project-archive/maze.jpeg`,
    description: `A maze-solving algorithm that can find an exit without prior knowledge of the maze or visibility ahead. It records visited positions, avoids repeating paths, and backtracks only when every unexplored direction leads to a dead end.`
  },
  {
    title: 'Computing Alaskan Precipitation', languages: ['Julia'], categories: ['Julia', 'Data'], image: `/images/project-archive/alaska.png`,
    description: `A Julia data-analysis project that processes environmental databases to generate a geographic map of average rainfall across Alaska.`
  },
  {
    title: 'Segway Optimization', languages: ['Julia'], categories: ['Julia', 'Optimization'], image: `/images/project-archive/segway.jpeg`,
    description: `A control-systems project using matrix methods to regulate Segway speed and feedback response. The final model implements a model-predictive balance controller capable of recovering from sudden pushes.`
  },
  {
    title: 'Personal Website', languages: ['HTML', 'CSS', 'JavaScript'], categories: ['Web'], image: `/images/project-archive/website_final.png`,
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

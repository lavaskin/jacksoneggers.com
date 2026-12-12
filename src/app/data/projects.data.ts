import { ExperienceIdEnum } from "../models/enums/experience.enum";
import { ProjectIdEnum } from "../models/enums/projects.enum";
import { SkillEnum } from "../models/enums/skills.enum";
import Project from "../models/project.model";

const projectsData: Project[] = [
	{
		id: ProjectIdEnum.LeagueLookup,
		slug: 'league-lookup',
		title: 'League Lookup',
		tagline: 'Android champion encyclopedia backed by local caching and Riot API sync',
		year: '2020',
		role: 'Android Developer (Team of 4)',
		category: 'Academic',
		description: `Mobile Android application that queries the League of Legends API for character information and formats it into a filterable, sortable RecyclerView list. Data is persisted locally and synchronized on boot when upstream updates are available.`,
		overview: `Built with a team of four for an Oregon State University Mobile Development course, League Lookup focused on making Riot's sprawling champion dataset fast and browseable offline on Android devices.`,
		highlights: [
			'Built a responsive RecyclerView interface with multi-criteria filtering and live sorting.',
			'Implemented a local persistence layer that checks the remote API on app startup and refreshes only when version metadata changes.',
			'Collaborated in a 4-person Git workflow splitting UI fragments, API serialization, and local caching.'
		],
		architecture: [
			{ layer: 'Client', tech: 'Android / Java', detail: 'Native Activities, Fragments, and filterable RecyclerView adapters' },
			{ layer: 'Data Sync', tech: 'Riot Data Dragon API', detail: 'Boot-time version check with local storage fallback' },
		],
		links: [
			{
				title: 'GitHub',
				href: 'https://github.com/lavaskin/League-Lookup',
				icon: 'fab fa-github',
			},
		],
		skills: [ SkillEnum.Android, SkillEnum.Java ],
		relevantExperience: ExperienceIdEnum.OSU,
		images: [
			'assets/pictures/league/0.webp',
		],
	},
	{
		id: ProjectIdEnum.DrawAndPlay,
		slug: 'draw-and-play',
		title: 'Draw and Play',
		tagline: 'Turn hand-drawn paper mazes into playable Unity mobile levels via camera vision',
		year: '2021',
		role: 'Project Lead & Unity Developer',
		category: 'Academic',
		description: `Unity-based Android mobile game where players photograph a maze drawn on paper, convert the image into live 3D/2D game walls, and navigate through their own creation.`,
		overview: `Led the design and engineering of Draw and Play as an applied capstone-style project. The core challenge was bridging native Android camera/gallery capture cleanly into Unity and transforming messy hand-drawn strokes into navigable collision geometry.`,
		highlights: [
			'Authored a custom native Android Studio plugin in Java to bridge camera and gallery photo picking directly into Unity.',
			'Designed the image-to-level conversion pipeline turning thresholded sketches into playable collider meshes.',
			'Managed milestone planning, architecture decisions, and cross-team integration as project lead.'
		],
		architecture: [
			{ layer: 'Game Engine', tech: 'Unity / C#', detail: 'Image thresholding, wall generation, player physics & controls' },
			{ layer: 'Native Bridge', tech: 'Android Studio / Java', detail: 'Custom AAR plugin exposing camera & photo gallery intents to Unity' },
		],
		skills: [ SkillEnum.CSharp, SkillEnum.Java, SkillEnum.Android ],
		relevantExperience: ExperienceIdEnum.OSU,
	},
	{
		id: ProjectIdEnum.Slimes,
		slug: 'slimes-discord-bot',
		title: 'Slimes! Discord Bot',
		tagline: 'Procedural pixel-spliced collectible Discord bot paired with an Angular collection viewer',
		year: '2022 – 2026',
		role: 'Creator & Full-Stack Developer',
		category: 'Open Source',
		description: `Discord bot built with Python, discord.py, and Pillow featuring custom procedural image splicing so players can generate, collect, and trade unique slimes—paired with an Angular & Firebase web gallery.`,
		overview: `Slimes! combines a playful community economy inside Discord with a companion Angular web portal so collectors can browse their inventory outside of chat. Every slime sprite is dynamically composited on the fly from layered traits and palettes.`,
		highlights: [
			'Engineered a custom Pillow image-splicing pipeline that composites colorized layers and rarities into unique slime sprites.',
			'Implemented trading, rolling, and inventory persistence backed by Firebase.',
			'Built a companion Angular frontend (slimes.lavask.in) reading live Firebase data so users can browse collections cleanly.'
		],
		architecture: [
			{ layer: 'Bot Engine', tech: 'Python / discord.py / Pillow', detail: 'Command handling, trading mechanics, and dynamic sprite compositing' },
			{ layer: 'Web Portal', tech: 'Angular / TypeScript', detail: 'Collection browser and slime showcase UI' },
			{ layer: 'Backend', tech: 'Firebase', detail: 'Cloud datastore and static web hosting' },
		],
		links: [
			{
				title: 'Website',
				href: 'https://slimes.lavask.in',
				icon: 'fas fa-globe',
			},
			{
				title: 'GitHub',
				href: 'https://github.com/lavaskin/slimes-bot',
				icon: 'fab fa-github',
			},
			{
				title: 'Bot Invite',
				href: 'https://discord.com/api/oauth2/authorize?client_id=491793054894653452&permissions=8&scope=bot',
				icon: 'fas fa-robot',
			}
		],
		skills: [ SkillEnum.Python, SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Firebase ],
		relevantExperience: ExperienceIdEnum.Freelance,
		images: [
			'assets/pictures/slimes/0.webp',
			'assets/pictures/slimes/1.webp',
			'assets/pictures/slimes/2.webp',
		],
	},
	{
		id: ProjectIdEnum.CrannyGUI,
		slug: 'cranny-gui',
		title: 'Cranny GUI',
		tagline: 'Real-time platform monitoring interface for defense simulation software',
		year: '2023',
		role: 'Software Engineering Contractor',
		category: 'Enterprise',
		description: `Nuxt 3 and Vuetify 3 monitoring frontend for EtherForm's channel reactor platform, streaming REST API telemetry from a C++ Drogon backend into live charts and operational tables.`,
		overview: `Contracted with defense startup EtherForm Inc. to continue building out the real-time web interface for an internal platform monitoring suite alongside C++ Sensor Resource Manager and AFSIM integration work.`,
		highlights: [
			'Built real-time data visualizations and dense operational tables in Nuxt 3 and Vue.js.',
			'Integrated tightly with a high-throughput C++ Drogon REST API for live platform telemetry.',
			'Delivered alongside internal C++ tooling and AFSIM defense simulation research (screenshots omitted due to confidentiality).'
		],
		architecture: [
			{ layer: 'Frontend', tech: 'Nuxt 3 / Vue.js / Vuetify', detail: 'Live telemetry tables, graphs, and operator dashboards' },
			{ layer: 'Backend', tech: 'C++ / Drogon / Linux', detail: 'High-performance REST API feeding simulation state' },
		],
		skills: [ SkillEnum.VueJS, SkillEnum.Cpp, SkillEnum.Linux ],
		relevantExperience: ExperienceIdEnum.EtherForm,
	},
	{
		id: ProjectIdEnum.Stanford,
		slug: 'stanford-health-tracker',
		title: 'Stanford Health Tracking App',
		tagline: 'Cross-platform patient health logging app with graphing, streaks, and clinical admin tools',
		year: '2023',
		role: 'Software Engineer',
		category: 'Enterprise',
		description: `Cross-platform Flutter health tracking application where patients and providers log daily metrics—heart rate, weight, steps, and more—visualized with interactive graphs and streak notifications.`,
		overview: `At Buildable, I owned the core daily tracking experience and contributed across the full stack, spanning the Flutter mobile client, the .NET API backend, SQL storage, and the Angular administrative portal.`,
		highlights: [
			'Owned the primary health-tracking module supporting multi-metric daily logging, interactive trend charts, and streak notifications.',
			'Contributed across the .NET backend API, SQL schema updates, and Angular clinician admin dashboard.',
			'Delivered a consistent cross-platform UX across iOS and Android from a single Flutter codebase.'
		],
		architecture: [
			{ layer: 'Mobile App', tech: 'Flutter', detail: 'Cross-platform logging UI, custom metric graphs, and streak alerts' },
			{ layer: 'Admin Portal', tech: 'Angular', detail: 'Provider & study management web interface' },
			{ layer: 'API & Data', tech: '.NET / SQL', detail: 'REST backend and relational health metrics storage' },
		],
		skills: [ SkillEnum.Flutter, SkillEnum.Angular, SkillEnum.Dotnet, SkillEnum.SQL ],
		relevantExperience: ExperienceIdEnum.Buildable,
	},
	{
		id: ProjectIdEnum.Slidermetrix,
		slug: 'slidermetrix',
		title: 'Slidermetrix',
		tagline: 'Enterprise real-time dial-testing and live audience research platform',
		year: '2023 – 2024',
		role: 'Primary Frontend Developer',
		category: 'Enterprise',
		description: `Online dial-testing web application for Dialsmith featuring real-time audience polling, live video Q&A sessions, and comprehensive administrative tools for configuring research studies.`,
		overview: `Served as a primary developer on the modern Vue.js rewrite of Dialsmith's flagship enterprise research platform at Buildable, pairing low-latency participant feedback with rich study configuration workflows.`,
		highlights: [
			'Led major feature delivery on the Vue.js & Vuetify frontend port, modernizing complex legacy workflows.',
			'Implemented real-time dial-testing data polling synchronized alongside live video Q&A sessions.',
			'Built full-featured admin tools for study creation, participant management, and live test moderation, with supporting .NET fixes on AWS.'
		],
		architecture: [
			{ layer: 'Web Client', tech: 'Vue.js / Vuetify / JavaScript', detail: 'Real-time dial controls, live Q&A views, and study builder UI' },
			{ layer: 'Backend & Cloud', tech: '.NET / AWS', detail: 'Real-time polling backend and cloud infrastructure' },
		],
		links: [
			{
				title: 'Website',
				href: 'https://dialsmith.com/',
				icon: 'fas fa-globe',
			},
			{
				title: 'Overview PDF',
				href: 'https://www.dialsmith.com/wp-content/uploads/2021/01/Slidermetrix-overview-one-pager.pdf',
				icon: 'fas fa-file-pdf',
			}
		],
		skills: [ SkillEnum.VueJS, SkillEnum.JavaScript, SkillEnum.Dotnet, SkillEnum.AWS ],
		relevantExperience: ExperienceIdEnum.Buildable,
	},
	{
		id: ProjectIdEnum.CatholicTV,
		slug: 'catholictv',
		title: 'CatholicTV Streaming Suite',
		tagline: 'Multi-platform TV streaming apps and web portal serving millions of monthly viewers',
		year: '2022 – 2025',
		role: 'Primary Developer & Maintainer',
		category: 'Enterprise',
		description: `Streaming ecosystem for CatholicTV used by millions monthly across AppleTV, SamsungTV, Android/FireTV, and the web. Authored both the AppleTV and SamsungTV apps from scratch while maintaining Android/FireTV and web.`,
		overview: `My flagship multi-year responsibility at Buildable. Shipping reliable living-room media apps meant designing for remote-control focus navigation, live stream resilience, and vastly different TV runtimes under one cohesive user experience.`,
		highlights: [
			'Architected and built the native AppleTV (SwiftUI/tvOS) and SamsungTV (Tizen) streaming applications from scratch.',
			'Maintained and evolved the Android TV / FireTV application and primary Angular streaming website.',
			'Supported .NET, PHP, SQL, and AWS backend integrations delivering live broadcasts and on-demand catalogs to millions of monthly users.'
		],
		architecture: [
			{ layer: 'TV Clients', tech: 'SwiftUI (tvOS) / Tizen / Android TV', detail: 'Remote-first focus navigation, HLS playback, live & VOD catalogs' },
			{ layer: 'Web Platform', tech: 'Angular / PHP', detail: 'Public streaming site and content portals' },
			{ layer: 'Services', tech: '.NET / SQL / AWS', detail: 'Media APIs, scheduling feeds, and cloud delivery' },
		],
		links: [
			{
				title: 'Website',
				href: 'https://www.catholictv.org/',
				icon: 'fas fa-globe',
			},
			{
				title: 'AppleTV',
				href: 'https://apps.apple.com/us/app/catholictv/id323243305?platform=appleTV',
				icon: 'fab fa-apple',
			},
			{
				title: 'SamsungTV',
				href: 'https://www.samsung.com/us/appstore/app.do?appId=G17044009125',
				icon: 'fas fa-store',
			},
			{
				title: 'FireTV',
				href: 'https://www.amazon.com/Buildableworks-CatholicTV/dp/B09DZ5DGY2',
				icon: 'fab fa-amazon',
			}
		],
		skills: [ SkillEnum.Angular, SkillEnum.Dotnet, SkillEnum.AWS, SkillEnum.SQL, SkillEnum.Android, SkillEnum.SwiftUI, SkillEnum.PHP ],
		relevantExperience: ExperienceIdEnum.Buildable,
		images: [
			'assets/pictures/ctv/0.webp',
			'assets/pictures/ctv/1.webp',
			'assets/pictures/ctv/2.webp',
			'assets/pictures/ctv/3.webp',
			'assets/pictures/ctv/4.webp',
			'assets/pictures/ctv/5.webp',
		],
	},
	{
		id: ProjectIdEnum.TierlistMaker,
		slug: 'tierlist-maker',
		title: 'TierlistMaker',
		tagline: 'Fast Angular tier-list studio designed for comparing variations of ranked items',
		year: '2026',
		role: 'Solo Developer',
		category: 'Production',
		description: `Statically hosted Angular, PrimeNG, and Tailwind CSS web application for creating tier lists with first-class support for previewing and comparing variations of the same items you are ranking.`,
		overview: `Built to scratch an itch traditional tier-list makers ignore: smoothly previewing alternate art, variants, or versions of entries while dragging and arranging rankings in real time.`,
		highlights: [
			'Built a responsive drag-and-rank studio with Angular 21, PrimeNG, and Tailwind CSS.',
			'Added variation preview workflows so users can compare alternate states of ranked items without cluttering the board.',
			'Integrated Firebase persistence and static hosting at tierlist.lavask.in.'
		],
		architecture: [
			{ layer: 'Web App', tech: 'Angular / PrimeNG / Tailwind CSS', detail: 'Interactive tier builder with variant preview controls' },
			{ layer: 'Cloud', tech: 'Firebase', detail: 'Static edge hosting and cloud state backing' },
		],
		links: [
			{
				title: 'Live App',
				href: 'https://tierlist.lavask.in',
				icon: 'fas fa-globe',
			},
		],
		skills: [ SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.TailwindCSS, SkillEnum.Firebase ],
		images: [
			'assets/pictures/tierlist/0.webp',
			'assets/pictures/tierlist/1.webp',
			'assets/pictures/tierlist/2.webp',
		],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.QuizHelper,
		slug: 'quiz-helper',
		title: 'QuizHelper',
		tagline: 'Real-time multiplayer quiz authoring and live buzzer hosting platform',
		year: '2026',
		role: 'Solo Developer',
		category: 'Production',
		description: `Quiz creation and live game-show hosting web app built with Angular, PrimeNG, Tailwind CSS, and Firebase—letting hosts craft multi-format quizzes, invite friends, and run real-time buzzer rounds.`,
		overview: `Designed for trivia nights and friend-group game shows where sub-second buzzer ordering matters. Hosts build full quiz decks with varied question types and control the live lobby while contestants buzz in from any device.`,
		highlights: [
			'Built end-to-end quiz authoring supporting multiple question formats, scoring, and round control.',
			'Implemented live multiplayer buzzer rooms synchronized over Firebase for instant contestant lock-ins.',
			'Designed a cohesive visual system with Angular, Tailwind CSS, and PrimeNG following strict UI guidelines.'
		],
		architecture: [
			{ layer: 'Frontend', tech: 'Angular / PrimeNG / Tailwind CSS', detail: 'Host control room, quiz builder, and mobile-friendly contestant buzzers' },
			{ layer: 'Real-Time Sync', tech: 'Firebase', detail: 'Live room state, buzzer ordering, and static hosting' },
		],
		links: [
			{
				title: 'Live App',
				href: 'https://quiz.lavask.in',
				icon: 'fas fa-globe',
			},
		],
		skills: [ SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.TailwindCSS, SkillEnum.Firebase ],
		images: [
			'assets/pictures/quiz-helper/0.webp',
			'assets/pictures/quiz-helper/1.webp',
			'assets/pictures/quiz-helper/2.webp',
			'assets/pictures/quiz-helper/3.webp',
			'assets/pictures/quiz-helper/4.webp',
			'assets/pictures/quiz-helper/5.webp',
			'assets/pictures/quiz-helper/6.webp',
		],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.ReviewClipsCreator,
		slug: 'review-clips-creator',
		title: 'Review Clips Creator (rcc)',
		tagline: '.NET 10 + FFmpeg CLI that auto-slices and renders timed B-roll backdrops with NVENC',
		year: '2026',
		role: 'Author & Maintainer',
		category: 'Open Source',
		description: `.NET 10 CLI tool wrapping FFmpeg 6+ to automatically select, visually suppress, and stitch short clips from videos, folders, or globs into exact-runtime B-roll backdrops—complete with NVENC auto-detection and cue files.`,
		overview: `Created to automate hours of manual video editing for podcast and review backdrops. Feed rcc a feature film, folder of clips, or glob plus a target duration (or timed cue file), and it plans clip selection, constructs FFmpeg filter graphs, probes for NVIDIA NVENC hardware acceleration, and renders a muted, subtly darkened/blurred backdrop timed to the exact second.`,
		highlights: [
			'Detects GPU hardware acceleration (NVENC) at startup via a two-frame probe encode and falls back cleanly to software libx264.',
			'Clean 3-layer separation (ReviewClips.Core, ReviewClips.Ffmpeg, ReviewClips.Cli) keeping domain planning completely isolated from FFmpeg processes.',
			'Supports rendering profiles, commentary-aligned cue files, bounded source usage (--max-clips), and zero-fixture integration tests using FFmpeg lavfi synthesized sources.'
		],
		architecture: [
			{ layer: 'Domain Core', tech: '.NET 10 / C#', detail: 'Selection strategies, scoring, cue planning, and pipeline orchestration' },
			{ layer: 'Media Engine', tech: 'FFmpeg 6+ / ffprobe / NVENC', detail: 'Filter graph builder, hardware probe, extraction, and exact-duration stitching' },
			{ layer: 'Verification', tech: 'xUnit / lavfi', detail: 'Unit tests + self-contained synthesized FFmpeg integration tests' },
		],
		links: [
			{
				title: 'GitHub',
				href: 'https://github.com/lavaskin/rcc',
				icon: 'fab fa-github',
			},
		],
		skills: [ SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.Linux ],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.MentorRouletteTracker,
		slug: 'mentor-roulette-tracker',
		title: 'Mentor Roulette Tracker',
		tagline: 'Full-stack FFXIV duty tracking platform + open-source C# in-game Dalamud plugin',
		year: '2026',
		role: 'Creator & Full-Stack Architect',
		category: 'Production',
		featured: true,
		description: `End-to-end FFXIV Mentor Roulette analytics platform spanning an Angular + PrimeNG + Tailwind web app, an ASP.NET Core & SQL Server API, and an open-source C# Dalamud in-game plugin that logs every roulette run automatically.`,
		overview: `Tracking the 2,000-run FFXIV Mentor Roulette achievement by hand is tedious and error-prone. I built an entire connected ecosystem: players install the open-source Dalamud plugin inside FFXIV to capture every duty automatically (duty, job, clear/abandon, join-in-progress, wipe count, party deaths, elapsed time), which syncs through my custom C# API into SQL Server and visualizes personal & community analytics at mentorroulette.com.`,
		highlights: [
			'Built the public Angular web app with PrimeNG, Tailwind CSS, static route pre-rendering for SEO/speed, and a mocked-API Playwright E2E test suite.',
			'Engineered the open-source C# Dalamud plugin (mentor-roulette-plugin) with privacy-first telemetry (no character names or player IDs), offline queuing, and automatic retry when the API is unreachable.',
			'Designed the shared ASP.NET Core + SQL Server backend (ffxiv_api) with token-based plugin auth, semantic versioned releases, and ADRs documenting architecture tradeoffs.'
		],
		architecture: [
			{ layer: 'In-Game Plugin', tech: 'C# / .NET / Dalamud', detail: 'Auto-records Mentor Roulette runs in FFXIV with offline queue & privacy guarantees' },
			{ layer: 'Web App', tech: 'Angular / PrimeNG / Tailwind CSS', detail: 'Pre-rendered public pages, personal analytics, and Playwright E2E tests' },
			{ layer: 'API & Database', tech: 'ASP.NET Core / SQL Server', detail: 'Token-authenticated ingestion API and relational duty analytics' },
		],
		links: [
			{
				title: 'Website',
				href: 'https://mentorroulette.com',
				icon: 'fas fa-globe',
			},
			{
				title: 'Plugin GitHub',
				href: 'https://github.com/lavaskin/mentor-roulette-plugin',
				icon: 'fab fa-github',
			},
		],
		skills: [ SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.SQL, SkillEnum.TailwindCSS, SkillEnum.Playwright ],
		images: [
			'assets/pictures/mentor-roulette/0.webp',
			'assets/pictures/mentor-roulette/1.webp',
			'assets/pictures/mentor-roulette/2.webp',
			'assets/pictures/mentor-roulette/3.webp',
			'assets/pictures/mentor-roulette/4.webp',
			'assets/pictures/mentor-roulette/5.webp',
		],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.Guapish,
		slug: 'guapish-platform',
		title: 'GUAPISH Platform',
		tagline: 'Multi-app podcast & media ranking ecosystem: Angular 22 site, admin CMS, .NET 10 API & Discord bot',
		year: '2022 – 2026',
		role: 'Solo Full-Stack Architect',
		category: 'Production',
		description: `Complete full-stack platform for the GUAPISH Podcast—evolved from a static site into a shared ASP.NET Core 10 + SQL Server backend powering the Angular 22 public catalog (guapish.com), a PrimeNG admin CMS, podcast RSS hosting, and a Python Discord bot.`,
		overview: `What began as a simple static Angular site has grown into a self-hosted multi-application media ecosystem serving movie rankings, album reviews, and podcast episodes. A single ASP.NET Core 10 + SQL Server API anchors everything: public ETag-cached endpoints, RSS feed & Cloudflare R2 media delivery, role-based CMS administration, audit logging, and machine-readable CSV/JSON endpoints.`,
		highlights: [
			'Built a shared ASP.NET Core 10 + SQL Server backend (guapish-api) powering podcast RSS hosting, Cloudflare R2 media, audit logs, ETag caching, and public /data CSV/JSON feeds.',
			'Rebuilt guapish.com on Angular 22 served behind Caddy on the same origin as the API, alongside a dedicated Angular + PrimeNG + Tailwind CMS (guapish-admin) for weekly episode & review publishing.',
			'Maintained an open-source Python Discord bot (guapish-bot) integrated with the ecosystem for community commands.'
		],
		architecture: [
			{ layer: 'Public Site', tech: 'Angular 22 / TypeScript', detail: 'Same-origin SPA behind Caddy with advanced sorting, filtering & rankings' },
			{ layer: 'Admin CMS', tech: 'Angular / PrimeNG / Tailwind CSS', detail: 'Role-protected dashboard for managing episodes, movies, and albums' },
			{ layer: 'Core API', tech: 'ASP.NET Core 10 / SQL Server / Cloudflare R2', detail: 'Shared auth, podcast RSS feed, audit log, ETag caching & CSV/JSON exports' },
			{ layer: 'Community Bot', tech: 'Python / Pycord', detail: 'Discord integration for podcast community features' },
		],
		links: [
			{
				title: 'Website',
				href: 'https://guapish.com/',
				icon: 'fas fa-globe',
			},
			{
				title: 'Discord Bot GitHub',
				href: 'https://github.com/lavaskin/guapish-bot',
				icon: 'fab fa-github',
			},
		],
		skills: [ SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.SQL, SkillEnum.TailwindCSS, SkillEnum.Cloudflare, SkillEnum.Python ],
		images: [
			'assets/pictures/guapish/0.webp',
			'assets/pictures/guapish/1.webp',
			'assets/pictures/guapish/2.webp',
			'assets/pictures/guapish/3.webp',
			'assets/pictures/guapish/4.webp',
			'assets/pictures/guapish/5.webp',
			'assets/pictures/guapish/6.webp',
			'assets/pictures/guapish/7.webp',
		],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.ThisWebsite,
		slug: 'jacksoneggers-com',
		title: 'jacksoneggers.com',
		tagline: 'Crimson pixel-brutalist portfolio featuring a DOM-colliding HTML5 Canvas rain engine',
		year: '2022 – 2026',
		role: 'Designer & Developer',
		category: 'Open Source',
		description: `My personal portfolio built with Angular 22 and hosted on Firebase Hosting—featuring a crimson pixel-brutalist aesthetic, interactive DOM-colliding pixel rain physics, a visual experience/skill filter matrix, and project dossiers.`,
		overview: `Designed to break away from cookie-cutter developer templates. Every component on the page acts as a real physical collider for the HTML5 Canvas pixel rain engine, splashing drops and dripping off card edges while keeping performance smooth and text crisp.`,
		highlights: [
			'Built a custom HTML5 Canvas pixel rain simulation that tracks live DOM bounding boxes for collision splashes, edge runoff, wind angles, and pointer deflection.',
			'Implemented an interactive Experience + Skill filter matrix with URL query syncing, AND/OR matching, and dedicated project detail routes.',
			'Built with pure standalone Angular 22 signals and automated GitHub Actions deployment to Firebase Hosting.'
		],
		architecture: [
			{ layer: 'App Framework', tech: 'Angular 22 / Signals', detail: 'Standalone components, route dossiers, and reactive filter matrix' },
			{ layer: 'Visual Engine', tech: 'HTML5 Canvas / TypeScript', detail: 'Pixel-grid rain physics with live DOM collider synchronization' },
			{ layer: 'Deployment', tech: 'Firebase Hosting / GitHub Actions', detail: 'SPA rewrites and automated deploys on push' },
		],
		links: [
			{
				title: 'GitHub',
				href: 'https://github.com/lavaskin/jacksoneggers.com',
				icon: 'fab fa-github',
			},
		],
		skills: [ SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.Firebase ],
		relevantExperience: ExperienceIdEnum.Freelance,
	},
	{
		id: ProjectIdEnum.ServiceCenter,
		slug: 'service-center',
		title: 'Service Center',
		tagline: 'High-volume healthcare clearinghouse claims & eligibility platform serving 80,000+ organizations',
		year: '2025 – Present',
		role: 'Application Developer',
		category: 'Enterprise',
		featured: true,
		description: `Trusted by over 80,000 healthcare organizations, Office Ally's Service Center enables fast claims submission, real-time eligibility & benefits verification, and automated reimbursement workflows.`,
		overview: `As an Application Developer on the real-time clearinghouse team at Office Ally, I build new product features and maintain mission-critical workflows across our Angular frontend, .NET backend services, high-throughput SQL databases, and Kubernetes deployments.`,
		highlights: [
			'Develop and ship new customer-facing features and internal operational tools used daily by 80,000+ healthcare organizations.',
			'Work across Angular frontends, .NET manager/API services, and SQL data processing pipelines for real-time eligibility and claims submission.',
			'Operate within containerized Kubernetes environments focused on reliability and healthcare clearinghouse scale.'
		],
		architecture: [
			{ layer: 'Client Portal', tech: 'Angular / TypeScript', detail: 'Claims management, eligibility checks, and workflow tooling' },
			{ layer: 'Backend Services', tech: '.NET / C# / SQL', detail: 'Real-time clearinghouse managers and high-volume claims processing' },
			{ layer: 'Infrastructure', tech: 'Kubernetes', detail: 'Containerized deployments and resilient service scaling' },
		],
		links: [
			{
				title: 'Product Page',
				href: 'https://cms.officeally.com/products/service-center',
				icon: 'fas fa-globe',
			},
		],
		skills: [ SkillEnum.Dotnet, SkillEnum.CSharp, SkillEnum.Angular, SkillEnum.TypeScript, SkillEnum.SQL, SkillEnum.Kubernetes ],
		relevantExperience: ExperienceIdEnum.OfficeAlly,
		images: [
			'assets/pictures/service_center/claims_list.png',
			'assets/pictures/service_center/manage_claims.webp',
			'assets/pictures/service_center/upload_attachments.webp',
			'assets/pictures/service_center/remit_detail.webp',
			'assets/pictures/service_center/eligibility_promo.webp',
			'assets/pictures/service_center/claims_status_promo.webp',
		]
	}
];

export default [...projectsData].reverse();

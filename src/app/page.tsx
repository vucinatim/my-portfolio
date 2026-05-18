import { BlogPostCard } from '@/components/common/blog-post';
import Navbar from '@/components/common/navbar';
import ProjectItem from '@/components/common/project-item';
import ProjectListItem from '@/components/common/project-list-item';
import ResponsiveRadarChart from '@/components/common/radar-chart';
import ScrollIndicator from '@/components/common/scroll-indicator';
import RocketScene from '@/components/three/rocket-scene';
import Link from 'next/link';
import { Suspense } from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <Navbar />

      <div className="relative" id="three-root">
        {/* Hero Section */}
        <section
          className="relative z-10 flex items-center justify-center"
          style={{
            height: '100dvh',
          }}>
          <div className="flex flex-col items-center justify-center gap-4">
            <h1 className="text-center text-5xl font-bold md:text-7xl">
              Hi 👋
            </h1>
            <h4 className="text-center text-5xl font-bold md:text-7xl">
              I&apos;m Tim
            </h4>
          </div>
          <ScrollIndicator />
        </section>

        <Suspense>
          <RocketScene />
        </Suspense>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Current focus */}
      <section className="container mx-auto px-6 pt-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-baseline justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-500">
              Current focus ✨
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-gray-600">
              {new Date().toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <FocusCard
              name="Air Jam"
              status="Shipping"
              statusTone="emerald"
              description="Open-source party game framework where phones are the controllers and any screen is the host."
              href="https://airjam.io"
            />
            <FocusCard
              name="VizEngine V2"
              status="Rewriting"
              statusTone="sky"
              description="Deterministic rendering and AI-native scene authoring for audio-reactive video."
              href="https://www.viz-engine.com"
            />
            <FocusCard
              name="Yu-Gi-AI"
              status="Closed release"
              statusTone="amber"
              description="LLM-powered Yu-Gi-Oh deck builder and card vector-search engine."
              href="https://yu-gi-ai.com"
            />
            <FocusCard
              name="Magnify"
              status="Private"
              statusTone="pink"
              description="A private automation system for content production. Where my AI-native workflow thinking goes."
            />
          </div>

          <p className="mt-8 text-center text-sm text-gray-500 md:text-base">
            I build things where the browser does more than most people expect
            it to.
          </p>
        </div>
      </section>

      {/* Who Am I Section */}
      <section id="who-am-i" className="container mx-auto py-20 text-justify">
        <div>
          <h2 className="mb-4 text-3xl font-bold">Who am I 🤔</h2>
          <p className="text-lg text-gray-400">
            I&apos;m a software engineer based in Ljubljana, with a master&apos;s
            in computer science from FRI. By day I build AI products for
            clients at{' '}
            <Link
              href="https://www.zerodays.dev/"
              className="text-sky-500 hover:underline"
              target="_blank"
              rel="noopener noreferrer">
              Zerodays
            </Link>
            . The rest of the time I&apos;m imagining, designing, and
            vibecoding the stuff below.
          </p>
          <p className="mt-4 text-lg text-gray-400">
            What pulls me in is the place where art meets technology —
            building systems that hand you a unique experience, or a new tool
            for making something. Lately that keeps looking like multiplayer
            browser stuff, audio-reactive rendering, AI agents as actual users
            of the systems I make, and deterministic game engines. Mostly in
            TypeScript, mostly in the browser, mostly open source.
          </p>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="container mx-auto py-20">
        <h2 className="mb-4 text-3xl font-bold">Tech Stack 💻</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <div className="mb-8">
              <h3 className="mb-4 text-xl font-semibold text-zinc-300">
                Extensive knowledge and experience:
              </h3>
              <ul className="space-y-4">
                <SkillItem
                  label="TypeScript"
                  description="Typed JavaScript"
                  link="https://www.typescriptlang.org"
                />
                <SkillItem
                  label="React"
                  description="UI library"
                  link="https://reactjs.org"
                />
                <SkillItem
                  label="Next.js"
                  description="React framework"
                  link="https://nextjs.org"
                />
                <SkillItem
                  label="CSS & TailwindCSS"
                  description="Styling tools"
                  link="https://tailwindcss.com"
                />
                <SkillItem
                  label="shadcn/ui"
                  description="Component library"
                  link="https://ui.shadcn.com/"
                />
                <SkillItem
                  label="Zustand"
                  description="State management"
                  link="https://zustand-demo.pmnd.rs"
                />
                <SkillItem
                  label="Zod"
                  description="Runtime schemas"
                  link="https://zod.dev"
                />
                <SkillItem
                  label="TanStack Query"
                  description="Data fetching"
                  link="https://tanstack.com/query"
                />
                <SkillItem
                  label="Three.js & R3F"
                  description="3D graphics in React"
                  link="https://r3f.docs.pmnd.rs"
                />
                <SkillItem
                  label="React Native & Expo"
                  description="Mobile development"
                  link="https://reactnative.dev"
                />
                <SkillItem
                  label="Node.js"
                  description="Server-side JS"
                  link="https://nodejs.org"
                />
                <SkillItem
                  label="Postgres"
                  description="Database"
                  link="https://www.postgresql.org"
                />
                <SkillItem
                  label="Drizzle ORM"
                  description="Typesafe DB layer"
                  link="https://orm.drizzle.team"
                />
                <SkillItem
                  label="Inngest"
                  description="Durable workflows"
                  link="https://www.inngest.com"
                />
                <SkillItem
                  label="MCP & Agent SDKs"
                  description="LLMs as first-class users"
                  link="https://modelcontextprotocol.io"
                />
                <SkillItem
                  label="Unity with C#"
                  description="Game engine"
                  link="https://unity.com"
                />
                <SkillItem
                  label="Remotion"
                  description="Video creation"
                  link="https://www.remotion.dev"
                />
                <SkillItem
                  label="Ableton Live"
                  description="Music production"
                  link="https://www.ableton.com"
                />
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-semibold text-zinc-300">
                Things I have worked with and am familiar with:
              </h3>
              <ul className="space-y-4">
                <SkillItem
                  label="Python"
                  description="Scripts, ML, evals"
                  link="https://www.python.org"
                />
                <SkillItem
                  label="Flutter"
                  description="Cross-platform apps"
                  link="https://flutter.dev"
                />
                <SkillItem
                  label="Cloudflare"
                  description="R2, DNS, tunnels"
                  link="https://www.cloudflare.com"
                />
                <SkillItem
                  label="Railway"
                  description="App hosting"
                  link="https://railway.app"
                />
                <SkillItem
                  label="Supabase"
                  description="Backend as a service"
                  link="https://supabase.com"
                />
                <SkillItem
                  label="tRPC"
                  description="Type-safe APIs"
                  link="https://trpc.io"
                />
                <SkillItem
                  label="Figma"
                  description="Design tool"
                  link="https://www.figma.com"
                />
                <SkillItem
                  label="Blender"
                  description="3D modeling"
                  link="https://www.blender.org"
                />
                <SkillItem
                  label="Adobe Photoshop"
                  description="Image editing"
                  link="https://www.adobe.com/products/photoshop.html"
                />
                <SkillItem
                  label="Adobe Illustrator"
                  description="Vector graphics"
                  link="https://www.adobe.com/products/illustrator.html"
                />
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <ResponsiveRadarChart
              data={{
                Frontend: 10,
                Realtime: 9,
                Architecting: 9,
                Agents: 8,
                Backend: 8,
                Graphics: 8,
                Audio: 7,
              }}
              variables={[
                'Frontend',
                'Realtime',
                'Architecting',
                'Agents',
                'Backend',
                'Graphics',
                'Audio',
              ]}
            />
            <ResponsiveRadarChart
              color="rgb(236, 72, 153)"
              data={{
                Vibecoding: 10,
                Taste: 9,
                Curiosity: 9,
                Storytelling: 8,
                Improvising: 8,
                WorldBuilding: 8,
                NamingThings: 7,
              }}
              variables={[
                'Vibecoding',
                'Taste',
                'Curiosity',
                'Storytelling',
                'Improvising',
                'WorldBuilding',
                'NamingThings',
              ]}
            />
          </div>
        </div>
      </section>

      <section id="projects" className="container mx-auto py-20">
        <h2 className="mb-2 text-3xl font-bold text-white">Projects 🚀</h2>
        <p className="mb-8 text-gray-400">
          The stuff I keep coming back to. Most of it is open source, most of
          it is browser-native.
        </p>

        {/* Featured tier */}
        <div className="flex flex-col gap-8">
          <ProjectItem
            name="Air Jam"
            description="A React framework for room-based party games where phones are the controllers and any screen is the host. Currently my main thing."
            link="https://www.air-jam.app/"
            github="https://github.com/vucinatim/air-jam"
            image="/images/projects/air-jam.png"
            video="/videos/projects/air-jam.mp4"
            technologies={[
              'React',
              'TypeScript',
              'MCP',
              'WebSockets',
              'Playwright',
            ]}
            group="personal"
          />
          <ProjectItem
            name="VizEngine"
            description="Audio-reactive animation editor for the web. Think a lighter TouchDesigner that lives in the browser and exports video. Started as my master's thesis, now being rewritten for deterministic rendering and AI-native scene authoring."
            link="https://www.viz-engine.com/"
            github="https://github.com/vucinatim/viz-engine"
            image="/images/projects/viz-engine.png"
            video="/videos/projects/viz-engine.mp4"
            technologies={[
              'React',
              'Next.js',
              'Zustand',
              'Three.js',
              'Web Audio API',
            ]}
            group="personal"
          />
          <ProjectItem
            name="NoveLLM"
            description="A visual novel engine where story is authored but conversation is improvised — the composer writes the chord changes, the musicians improvise within them. Custom .vns scripting language, relationship/trust system, AI-generated character sprites and backgrounds. Currently a slice-of-life set in a fictionalized version of Zerodays. Private repo."
            image="/images/projects/novellm.webp"
            video="/videos/projects/novellm.mp4"
            technologies={[
              'React',
              'TypeScript',
              '.vns DSL',
              'Zustand',
              'Zod',
              'Hono',
              'Tauri',
              'Anthropic',
              'Gemini',
            ]}
            group="personal"
          />
          <ProjectItem
            name="Yu-Gi-AI"
            description="An LLM-powered Yu-Gi-Oh deck builder and card vector-search engine. Currently in closed release."
            link="https://yu-gi-ai.com"
            image="/images/projects/yu-gi-ai.png"
            video="/videos/projects/yu-gi-ai.mp4"
            technologies={[
              'Next.js',
              'TailwindCSS',
              'OpenAI',
              'Gemini',
              'Vercel AI SDK',
            ]}
            group="personal"
          />
          <ProjectItem
            name="Frame Lab"
            description="Multi-frame image generation tool for consistent character animations, with an interactive OpenPose editor on top of ComfyUI."
            link="https://frame-lab-chi.vercel.app/"
            github="https://github.com/vucinatim/frame-lab"
            image="https://raw.githubusercontent.com/vucinatim/frame-lab/main/public/frame-lab-gif.gif"
            technologies={[
              'Next.js',
              'TypeScript',
              'shadcn/ui',
              'Zustand',
              'Konva.js',
              'Replicate',
              'ComfyUI',
            ]}
            group="personal"
          />
          <ProjectItem
            name="Convex Lite"
            description="A self-hostable, open-source full-stack framework inspired by Convex. End-to-end typesafe, explicit invalidation, runs on your own Postgres."
            github="https://github.com/vucinatim/convex-lite"
            image="https://raw.githubusercontent.com/vucinatim/convex-lite/refs/heads/main/public/architecture.excalidraw.svg"
            technologies={['TypeScript', 'Express', 'Drizzle', 'SQLite']}
            group="personal"
          />
          <ProjectItem
            name="VRM Studio"
            description="Lightweight browser VTubing app powered by holistic webcam tracking. No install, no native app."
            link="https://vrm-studio.vercel.app/"
            github="https://github.com/vucinatim/vrm-studio"
            image="https://raw.githubusercontent.com/vucinatim/vrm-studio/refs/heads/main/public/images/screenshot.png"
            technologies={['React', 'WASM', 'Mediapipe', 'Three.js', 'R3F']}
            group="personal"
          />
        </div>

        {/* More stuff (text list with hover previews) */}
        <h3 className="mb-2 mt-16 text-xl font-semibold text-zinc-300">
          More stuff
        </h3>
        <p className="mb-6 text-sm text-gray-500">
          Smaller experiments, games, prototypes. Hover a name to preview.
        </p>
        <ul className="flex flex-col gap-1">
          <ProjectListItem
            emoji="🛠️"
            name="agentic-devtools"
            description="MCP-first devtools for AI agents"
            github="https://github.com/vucinatim/agentic-devtools"
            image="/images/projects/agentic-devtools.svg"
            fit="contain"
          />
          <ProjectListItem
            emoji="📱"
            name="mobile-harness"
            description="Android-first mobile debugging harness with CLI and MCP surfaces for hybrid app WebViews"
            github="https://github.com/vucinatim/mobile-harness"
            image="/images/projects/mobile-harness.png"
            fit="contain"
          />
          <ProjectListItem
            emoji="🍉"
            name="WatermelonDB Studio"
            description="developer tool for browsing and managing WatermelonDB databases on-device, no native client needed"
            github="https://github.com/vucinatim/watermelondb-studio"
            link="https://www.npmjs.com/package/watermelondb-studio"
            image="https://raw.githubusercontent.com/vucinatim/watermelondb-studio/main/assets/screenshot.png"
          />
          <ProjectListItem
            emoji="🤖"
            name="GitHub Reporter"
            description="self-hostable LLM reporting service for commits, PRs, and team shipping summaries"
            github="https://github.com/vucinatim/github-reporter"
            image="/images/projects/github-reporter.svg"
            fit="contain"
          />
          <ProjectListItem
            emoji="🔄"
            name="Zustand Sync"
            description="minimal server-authoritative multiplayer state sync prototype"
            github="https://github.com/vucinatim/zustand-sync"
            image="/images/projects/zustand-sync.svg"
            fit="contain"
          />
          <ProjectListItem
            emoji="🧩"
            name="react-modal-navigator"
            description="modal routing and multi-step dialog flows for React"
            github="https://github.com/vucinatim/react-modal-navigator"
            link="https://www.npmjs.com/package/react-modal-navigator"
            image="/images/projects/react-modal-navigator.gif"
          />
          <ProjectListItem
            emoji="🎨"
            name="react-gen-ui"
            description="generative UI library experiments for React"
            github="https://github.com/vucinatim/react-gen-ui"
            image="https://raw.githubusercontent.com/vucinatim/react-gen-ui/master/assets/example.gif"
            fit="contain"
          />
          <ProjectListItem
            emoji="🧠"
            name="Story Writer"
            description="AI-assisted long-form writing editor"
            github="https://github.com/vucinatim/story-writer"
          />
          <ProjectListItem
            emoji="🪸"
            name="Reaction-Diffusion Corals"
            description="Python sketch generating coral-like patterns via reaction-diffusion simulation, rendered in Blender"
            github="https://github.com/vucinatim/reaction-diffusion-corals"
            image="https://raw.githubusercontent.com/vucinatim/reaction-diffusion-corals/main/images/blender_psychadelic_growth_2.png"
          />
          <ProjectListItem
            emoji="🔊"
            name="Text → Image → Sound"
            description="multi-modal research project from FRI exploring cross-domain generation"
            github="https://github.com/vucinatim/text-to-image-to-sound"
            image="/images/projects/text-to-image-to-sound.svg"
            fit="contain"
          />
          <ProjectListItem
            emoji="🎮"
            name="Arena of Tanks"
            description="local multiplayer Unity tank battler on AirConsole"
            github="https://github.com/vucinatim/arena-of-tanks"
            image="/images/projects/arena-of-tanks.png"
          />
          <ProjectListItem
            emoji="💥"
            name="Breakout"
            description="browser breakout game built with R3F"
            github="https://github.com/vucinatim/three-playground"
            image="/images/projects/breakout.png"
          />
          <ProjectListItem
            emoji="🎬"
            name="YouTube Playlist Downloader"
            description="batch-download selected videos from a YouTube playlist as MP3"
            link="https://youtube-playlist-to-mp3.vercel.app"
            github="https://github.com/vucinatim/youtube-playlist-to-mp3"
            image="/images/projects/yt-to-mp3.png"
          />
          <ProjectListItem
            emoji="🏕️"
            name="Campin"
            description="short-lived camping reservations startup I co-created with friends"
            link="https://campin-frontend-lj93.vercel.app/"
            github="https://github.com/tjazsilovsek/campin-frontend"
            image="/images/projects/campin.png"
          />
        </ul>

        <div className="flex items-center justify-center py-16 text-center text-lg text-gray-500">
          there&apos;s more on
          <Link
            href="https://github.com/vucinatim"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-1 text-sky-500 hover:underline">
            github
          </Link>
          — i&apos;ll add the rest when i feel like it
        </div>
      </section>

      <section id="blog" className="container mx-auto py-20">
        <h2 className="mb-8 text-3xl font-bold text-white">Blog 📝</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <BlogPostCard
            href="https://dev.to/zerodays/building-an-interactive-3d-rocket-easter-egg-with-react-three-fiber-4pc"
            title="Building an Interactive 3D Rocket Easter Egg with React Three Fiber"
            image="https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fmaj98k0ljpzfm2a8n9dv.png"
            date={new Date('2024-09-17')}
          />
          <BlogPostCard
            href="https://dev.to/zerodays/beyond-the-popup-crafting-next-level-chrome-extensions-with-crxjs-3elg"
            title="Beyond the Popup: Crafting Next-Level Chrome Extensions with crxjs"
            imageOffset={[80, 0]}
            image="https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fitqva4rno7bxy7qx50or.png"
            date={new Date('2025-02-19')}
          />
          <BlogPostCard
            href="https://dev.to/vucinatim/a-developers-brush-stroke-nl7"
            title="A Developer's Brush Stroke"
            image="https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fkdyoa0sqp1rywj66kicj.png"
            date={new Date('2025-06-09')}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-pink-500">
        <div className="container mx-auto text-center text-sm text-gray-500">
          {'</> with ❤️ by Me.'}
        </div>
      </footer>
    </div>
  );
}

interface FocusCardProps {
  name: string;
  status: string;
  statusTone: 'emerald' | 'sky' | 'amber' | 'pink' | 'violet';
  description: string;
  href?: string;
}

const focusToneClass: Record<FocusCardProps['statusTone'], string> = {
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  sky: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  pink: 'border-pink-500/40 bg-pink-500/10 text-pink-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
};

const FocusCard = ({
  name,
  status,
  statusTone,
  description,
  href,
}: FocusCardProps) => {
  const content = (
    <div className="group h-full rounded-xl border border-gray-800 bg-white/[0.02] p-5 transition-colors hover:border-gray-700 hover:bg-white/[0.04]">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-zinc-100">{name}</h3>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${focusToneClass[statusTone]}`}>
          {status}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-gray-400">{description}</p>
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </Link>
  );
};

interface SkillItemProps {
  label: string;
  description: string;
  link: string;
}

const SkillItem = ({ label, description, link }: SkillItemProps) => (
  <li className="flex items-center space-x-4 font-mono text-sm sm:text-base">
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-sky-500 hover:underline">
      {label}
    </Link>
    <span className="text-gray-400">•</span>
    <span className="text-gray-400">{description}</span>
  </li>
);


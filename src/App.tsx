import type { ReactNode } from 'react'

const CONTACT = {
  email: 'ruslnhiniz11@gmail.com',
  phone: '+7 775 989 76 60',
  phoneHref: '+77759897660',
  github: 'https://github.com/RuslanKhinizov',
}

const PROJECTS = [
  {
    name: 'ParkGuard KZ V2',
    label: 'production · 12 cameras',
    context: 'Korgen Vision — built at INNOVA CORPORATION',
    body: 'Real-time parking-violation detection across 8–12 RTSP cameras. C++ DeepStream pipeline, YOLO11s on TensorRT, NvDCF tracking, OSNet re-identification. Kazakhstan plate recognition and automatic PDF penalty cards in KZ/RU/EN.',
    stack: ['C++/DeepStream', 'YOLO11s', 'Kafka', 'FastAPI', 'PostGIS', 'React'],
    metric: '4,700+ observations/sec · 566 automated tests',
    href: 'https://github.com/RuslanKhinizov/ParkGuard-KZ-V2-Linux',
  },
  {
    name: 'Turniket',
    label: 'access control · multi-school',
    context: 'University project',
    body: 'Turnstile access and attendance platform for a school network. Role-based access, live Socket.IO event feed, anti-passback logic, Excel reports. TCP bridge to ZKTeco palm-vein readers, decoupled from the panel via an HTTP ingest endpoint.',
    stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React 19', 'Docker'],
    metric: 'Optional Telegram notifications for parents',
    href: 'https://github.com/RuslanKhinizov/Turniket',
  },
  {
    name: 'AYU ColorizeX',
    label: 'diploma project · 93/100',
    context: 'Ahmet Yesevi University',
    body: 'Photo and video colorization and restoration as a full SaaS platform. Credit system, Stripe subscriptions, role-based access, admin panel with live GPU/CPU/RAM monitoring, four-language interface.',
    stack: ['PyTorch', 'DDColor', 'Real-ESRGAN', 'Celery/Redis', 'React 19'],
    metric: 'EN / TR / RU / KZ interface',
    href: 'https://github.com/RuslanKhinizov/AYU-Colorize-X',
  },
  {
    name: 'ParkGuard KZ',
    label: 'first version',
    context: 'Personal project',
    body: 'Vehicle detection with multi-object tracking and Kazakhstan plate OCR. Zone-based violation logic running against Hikvision IP cameras.',
    stack: ['YOLOv8', 'nomeroff-net', 'FastAPI', 'React'],
    metric: 'Live RTSP stream analysis',
    href: 'https://github.com/RuslanKhinizov/ParkGuard-KZ',
  },
  {
    name: 'Face-Tracking Attendance',
    label: 'classroom analytics',
    context: 'Personal project',
    body: 'Real-time face-recognition attendance for classrooms, with multi-camera support and an analytics dashboard.',
    stack: ['YOLOv5-Face', 'ArcFace', 'DeepSORT', 'FastAPI'],
    metric: 'Multi-camera',
    href: 'https://github.com/RuslanKhinizov/Face-Tracking-AI-Classroom-Attendance',
  },
  {
    name: 'Forest Fire Detection',
    label: 'custom-trained model',
    context: 'Personal project',
    body: 'YOLOv8 model trained to detect fire and smoke in video streams, served through a multi-camera dashboard with live MJPEG streaming and per-region alerts.',
    stack: ['YOLOv8', 'Flask', 'OpenCV'],
    metric: 'Per-region alerts',
    href: 'https://github.com/RuslanKhinizov/Forest-Fire-Detection',
  },
]

const STACK = [
  {
    group: 'Vision',
    items: 'Python · PyTorch · OpenCV · YOLOv8/v11 · TensorRT · NVIDIA DeepStream · detection & tracking · plate OCR (Nomeroff-net, PaddleOCR) · face recognition (ArcFace/InsightFace) · restoration (Real-ESRGAN, CodeFormer, DDColor)',
  },
  {
    group: 'Backend',
    items: 'FastAPI · Celery · Apache Kafka · Redis · PostgreSQL/PostGIS · SQLAlchemy (async) · Alembic · WebSocket/Socket.IO · Docker · Nginx · Prometheus/Grafana · MinIO',
  },
  {
    group: 'Frontend',
    items: 'React 19 · TypeScript · Vite · Tailwind CSS · Zustand · TanStack Query · Radix UI/shadcn · Recharts · i18next',
  },
  {
    group: 'Cameras',
    items: 'Hikvision and Dahua IP camera integration · RTSP · ISAPI · video-pipeline engineering',
  },
]

function Frame({ children }: { children: ReactNode }) {
  const corner =
    'pointer-events-none absolute h-3 w-3 border-signal transition-all duration-200 group-hover:h-5 group-hover:w-5'
  return (
    <div className="group relative">
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
      {children}
    </div>
  )
}

function Rail() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-16">
      <div>
        <Frame>
          <div className="px-5 py-6">
            <p className="font-mono text-[11px] tracking-[0.18em] text-probe uppercase">
              cv_engineer · 0.98
            </p>
            <h1 className="font-display mt-3 text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
              Ruslan
              <br />
              Khinizov
            </h1>
          </div>
        </Frame>

        <p className="text-slate-soft mt-6 max-w-sm text-[15px] leading-relaxed">
          Computer Vision Engineer and Fullstack Developer. I build real-time
          video-analytics systems end to end — from the GPU inference pipeline to
          the dashboard someone actually uses.
        </p>

        <nav className="mt-8 flex gap-5 font-mono text-xs tracking-wide uppercase">
          <a className="hover:text-signal border-b border-transparent pb-1 hover:border-signal" href="#work">
            Work
          </a>
          <a className="hover:text-signal border-b border-transparent pb-1 hover:border-signal" href="#stack">
            Stack
          </a>
          <a className="hover:text-signal border-b border-transparent pb-1 hover:border-signal" href="#background">
            Background
          </a>
        </nav>
      </div>

      <div className="mt-10 font-mono text-[13px] lg:mt-0">
        <ul className="space-y-1.5">
          <li>
            <a className="hover:text-signal" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </li>
          <li>
            <a className="hover:text-signal" href={`tel:${CONTACT.phoneHref}`}>
              {CONTACT.phone}
            </a>
          </li>
          <li>
            <a className="hover:text-signal" href={CONTACT.github} target="_blank" rel="noreferrer">
              github.com/RuslanKhinizov
            </a>
          </li>
        </ul>
        <p className="text-slate-soft mt-4 text-[11px] tracking-[0.16em] uppercase">
          Shymkent, Kazakhstan
        </p>
      </div>
    </header>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-16">
      <h2 className="font-mono text-[11px] tracking-[0.18em] text-probe uppercase">
        Selected work
      </h2>
      <div className="mt-8 space-y-12">
        {PROJECTS.map((p) => (
          <article key={p.name}>
            <Frame>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="block px-5 py-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {p.name}
                  </h3>
                  <span className="font-mono text-[11px] tracking-wide text-signal">
                    {p.label}
                  </span>
                </div>
                <p className="text-slate-soft mt-1 font-mono text-[11px]">
                  {p.context}
                </p>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed">{p.body}</p>
                <p className="border-rule text-slate-soft mt-4 border-t pt-3 font-mono text-[11px]">
                  {p.metric}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-probe">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </a>
            </Frame>
          </article>
        ))}
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="mt-24 scroll-mt-16">
      <h2 className="font-mono text-[11px] tracking-[0.18em] text-probe uppercase">
        Stack
      </h2>
      <dl className="mt-8 space-y-6">
        {STACK.map((s) => (
          <div key={s.group} className="border-rule border-t pt-4">
            <dt className="font-display text-lg font-bold tracking-tight">
              {s.group}
            </dt>
            <dd className="text-slate-soft mt-2 max-w-2xl font-mono text-[13px] leading-relaxed">
              {s.items}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Background() {
  return (
    <section id="background" className="mt-24 scroll-mt-16">
      <h2 className="font-mono text-[11px] tracking-[0.18em] text-probe uppercase">
        Background
      </h2>
      <div className="border-rule mt-8 space-y-6 border-t pt-4">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight">
            INNOVA CORPORATION
          </h3>
          <p className="text-slate-soft font-mono text-[11px]">
            Computer Vision Engineer &amp; Fullstack Developer · Shymkent · Jan 2026 — present
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
            Building ParkGuard KZ V2 across the whole stack: DeepStream inference
            in C++, Python microservices over Kafka, PostgreSQL/PostGIS, the
            React frontend, and the Prometheus/Grafana/Loki observability layer.
          </p>
        </div>
        <div className="border-rule border-t pt-4">
          <h3 className="font-display text-lg font-bold tracking-tight">
            Ahmet Yesevi University
          </h3>
          <p className="text-slate-soft font-mono text-[11px]">
            B.Sc. Computer Engineering · Shymkent
          </p>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
            Diploma project: AYU ColorizeX, scored 93/100. Self-taught frontend
            developer since the third year.
          </p>
        </div>
        <div className="border-rule border-t pt-4">
          <h3 className="font-display text-lg font-bold tracking-tight">Languages</h3>
          <p className="text-slate-soft mt-2 font-mono text-[13px]">
            Kazakh — native · Russian — fluent · Turkish — C1 · English — intermediate
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:grid lg:grid-cols-[22rem_1fr] lg:gap-16 lg:py-0">
      <Rail />
      <main className="mt-20 pb-24 lg:mt-0 lg:py-16">
        <Work />
        <Stack />
        <Background />
        <footer className="border-rule text-slate-soft mt-24 border-t pt-6 font-mono text-[11px]">
          Built with React and Vite. Source on{' '}
          <a className="hover:text-signal underline" href={`${CONTACT.github}/RuslanKhinizov.github.io`}>
            GitHub
          </a>
          .
        </footer>
      </main>
    </div>
  )
}

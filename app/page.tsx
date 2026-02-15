import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--rays-bg)] text-[var(--rays-fg)] font-sans selection:bg-[var(--rays-accent-subtle)] selection:text-[var(--rays-accent)]">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--rays-border)] transition-all duration-300">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-8 w-8 group-hover:scale-105 transition-transform">
               <img src="/logo.png" alt="Rays Logo" className="object-contain w-full h-full rounded-lg" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[var(--rays-fg)]">
              Rays
            </span>
          </Link>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-[var(--rays-muted)]">
            <Link
              href="#features"
              className="hover:text-[var(--rays-accent)] transition-colors"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="hover:text-[var(--rays-accent)] transition-colors"
            >
              How it works
            </Link>
            <Link
              href="#privacy"
              className="hover:text-[var(--rays-accent)] transition-colors"
            >
              Privacy
            </Link>
          </nav>
        </div>
      </header>

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-16 pb-24 sm:pt-32 sm:pb-32 lg:pb-40">
          <div className="absolute inset-0 -z-10 opacity-30 blur-3xl" aria-hidden="true">
             <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[var(--rays-accent-subtle)] to-[var(--rays-surface)] opacity-50" style={{ clipPath: 'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)' }}></div>
          </div>
          
          <div className="mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center rounded-full border border-[var(--rays-border)] bg-[var(--rays-surface)] px-3 py-1 text-xs font-semibold text-[var(--rays-accent)] shadow-sm mb-8 animate-[fadeInUp_0.5s_ease-out_forwards]">
              <span className="flex h-2 w-2 rounded-full bg-[var(--rays-accent)] mr-2"></span>
              Coming soon to iOS and Android
            </div>
            
            <h1 className="mx-auto max-w-3xl text-5xl font-extrabold tracking-tight text-[var(--rays-fg)] sm:text-7xl mb-6 animate-[fadeInUp_0.5s_ease-out_0.2s_forwards] opacity-0">
              Screenshot clutter,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--rays-accent)] to-teal-400">
                sorted.
              </span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-[var(--rays-muted)] leading-relaxed animate-[fadeInUp_0.5s_ease-out_0.4s_forwards] opacity-0">
              Rays intelligently finds screenshots in your library, extracts text and links
              on-device, and organizes them into a searchable, actionable timeline.
            </p>
            
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-[fadeInUp_0.5s_ease-out_0.6s_forwards] opacity-0">
               {/* Placeholder for App Store button or CTA */}
               <div className="rounded-xl border border-[var(--rays-border)] bg-[var(--rays-surface)] p-4 shadow-sm">
                 <p className="text-sm font-medium text-[var(--rays-muted)]">MVP in active development</p>
               </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section
          id="features"
          className="relative py-24 sm:py-32"
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--rays-fg)] sm:text-4xl">
                Intelligence, purely on-device.
              </h2>
              <p className="mt-4 text-lg text-[var(--rays-muted)]">
                Rays respects your privacy by processing everything locally.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="group relative overflow-hidden rounded-2xl bg-[var(--rays-surface)] p-8 shadow-sm border border-[var(--rays-border)] hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="mb-4 h-12 w-12 rounded-lg bg-[var(--rays-accent-subtle)] flex items-center justify-center text-[var(--rays-accent)]">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-bold text-[var(--rays-fg)]">Timeline View</h3>
                <p className="mt-3 text-[var(--rays-muted)] leading-relaxed">
                  A chronological feed of your screenshots, freed from the clutter of your camera roll.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group relative overflow-hidden rounded-2xl bg-[var(--rays-surface)] p-8 shadow-sm border border-[var(--rays-border)] hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                 <div className="mb-4 h-12 w-12 rounded-lg bg-[var(--rays-accent-subtle)] flex items-center justify-center text-[var(--rays-accent)]">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
                    </svg>
                 </div>
                <h3 className="text-lg font-bold text-[var(--rays-fg)]">On-device OCR</h3>
                <p className="mt-3 text-[var(--rays-muted)] leading-relaxed">
                  Blazing fast text extraction that occurs instantly on your phone. No data leaves your device.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group relative overflow-hidden rounded-2xl bg-[var(--rays-surface)] p-8 shadow-sm border border-[var(--rays-border)] hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                 <div className="mb-4 h-12 w-12 rounded-lg bg-[var(--rays-accent-subtle)] flex items-center justify-center text-[var(--rays-accent)]">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                 </div>
                <h3 className="text-lg font-bold text-[var(--rays-fg)]">Deep Search</h3>
                <p className="mt-3 text-[var(--rays-muted)] leading-relaxed">
                  Search extracted text, domains, or dates. Find that recipe or receipt from months ago in seconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works / Steps */}
        <section id="how-it-works" className="py-24 bg-[var(--rays-surface)] border-y border-[var(--rays-border)]">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--rays-fg)] sm:text-4xl text-center mb-16">
              How it works
            </h2>
            
            <div className="relative">
              {/* Vertical line for desktop */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--rays-border)] hidden md:block -translate-x-1/2"></div>

              <div className="space-y-12">
                {[
                  {
                    step: 1,
                    title: "Grant Access",
                    desc: "Allow Rays access to your photo library. We only read; we never modify or delete your original photos.",
                  },
                  {
                    step: 2,
                    title: "Smart Detection",
                    desc: "Rays filters for screenshots automatically, ignoring your camera photos and memes.",
                  },
                  {
                    step: 3,
                    title: "Local Processing",
                    desc: "The neural engine kicks in to extract text and links. All powered by the hardware in your pocket.",
                  },
                  {
                    step: 4,
                    title: "Search & Act",
                    desc: "Your screenshots are now a database. Search for keywords, tap links, and organize your digital life.",
                  },
                ].map((item, index) => (
                  <div key={item.step} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1 text-center md:text-left">
                       <div className={`p-6 rounded-2xl bg-[var(--rays-bg)] border border-[var(--rays-border)] shadow-sm ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                          <p className="text-[var(--rays-muted)]">{item.desc}</p>
                       </div>
                    </div>
                    
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--rays-accent)] text-white font-bold text-lg shadow-lg ring-4 ring-[var(--rays-surface)]">
                      {item.step}
                    </div>
                    
                    <div className="flex-1 md:block hidden"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--rays-fg)] text-center mb-16">
              Why use Rays?
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
               {[
                 { title: "Lost Links", desc: "Found a cool article but forgot the URL? Search the text you remember." },
                 { title: "Wifi Passwords", desc: "That photo of the router label is somewhere. Rays finds it." },
                 { title: "Shopping Lists", desc: "Screenshots of things to buy, all in one place." }
               ].map((card, i) => (
                 <div key={i} className="p-6 rounded-xl bg-[var(--rays-surface)] border border-[var(--rays-border)] hover:border-[var(--rays-accent)] transition-colors group">
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-[var(--rays-accent)] transition-colors">{card.title}</h3>
                    <p className="text-[var(--rays-muted)]">{card.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Privacy Note */}
        <section id="privacy" className="py-20 bg-[var(--rays-surface)] border-t border-[var(--rays-border)]">
           <div className="mx-auto max-w-3xl px-6 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--rays-accent-subtle)] text-[var(--rays-accent)] mb-6">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
                  </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">Privacy First</h2>
              <p className="text-[var(--rays-muted)] leading-relaxed">
                 Rays does not use a backend. There is no cloud storage. Extracted text, metadata, and the screenshots themselves never leave your device. We believe your personal data should stay personal.
              </p>
           </div>
        </section>
      </main>

      <footer className="border-t border-[var(--rays-border)] bg-[var(--rays-bg)]">
        <div className="mx-auto max-w-5xl px-6 py-12 flex flex-col md:flex-row justify-between items-center text-sm text-[var(--rays-muted)]">
          <p>© {new Date().getFullYear()} Rays. All processing on-device.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <Link href="#" className="hover:text-[var(--rays-fg)]">Terms</Link>
             <Link href="#" className="hover:text-[var(--rays-fg)]">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

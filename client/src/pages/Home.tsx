import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Github, Mail, Server, Zap, Shield, Brain, Scale } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const projects = [
  {
    icon: "🏛️",
    name: "KHAWRIZM ONE V5",
    languages: "TypeScript · Python",
    year: "2026",
    lines: "~8,000",
    description: "The sovereign digital platform — KHAWRIZM's flagship. A complete operational intelligence system with world-layered architecture (WORLDS SPEC), CITADEL session management, multi-agent AI orchestration, and governance framework.",
    link: "https://github.com/Khawrzm/khawrizm-one"
  },
  {
    icon: "⚜️",
    name: "KHAWRIZM MONOREPO",
    languages: "TypeScript · Haskell · Python",
    year: "2024",
    lines: "~8,000",
    description: "The sovereign monorepo containing: FitrahQ (Arabic-native DSL with WASM compilation), Sarf (Arabic morphological analysis engine), and KHAWRIZM Note (SaaS note-taking platform).",
    link: "https://github.com/Khawrzm/khawrizm-monorepo"
  },
  {
    icon: "🧠",
    name: "NIYAH EXECUTIVE",
    languages: "Python · Rust",
    year: "2025",
    lines: "~3,500",
    description: "Multi-agent orchestration engine integrating HAVEN OS signals with Niyah intent processing. The bridge between system-level events and higher cognitive AI functions.",
    link: "https://github.com/Khawrzm/niyah-executive"
  },
  {
    icon: "☄️",
    name: "COMETX HYBRID",
    languages: "Python · HTML",
    year: "2025",
    lines: "~500",
    description: "Hybrid AI-powered browser combining local intelligence with web navigation. Sovereign browsing with embedded AI reasoning — no external AI API calls required.",
    link: "https://github.com/Khawrzm/cometx"
  }
];

const stackLayers = [
  { name: "PLATFORM", description: "KHAWRIZM ONE V5 · Note SaaS", tech: "TypeScript · Python", color: "from-blue-600 to-blue-700" },
  { name: "LANGUAGE", description: "FitrahQ DSL · Sarf · CometX", tech: "Haskell · C", color: "from-cyan-500 to-blue-600" },
  { name: "AI/INTEL", description: "Casper Engine · Niyah Lobe", tech: "C11 · Python", color: "from-amber-500 to-orange-600" },
  { name: "RUNTIME", description: "KSpike · EchoWall", tech: "Rust · Python", color: "from-purple-600 to-pink-600" },
  { name: "SILICON", description: "HAVEN OS (RISC-V + WASM)", tech: "C · WebAssembly", color: "from-blue-700 to-slate-900" }
];

const sovereigntyPillars = [
  {
    icon: Shield,
    title: "Zero Foreign Dependency",
    description: "Complete operational independence from foreign cloud infrastructure. Every layer from silicon to SaaS is designed for sovereign control."
  },
  {
    icon: Brain,
    title: "Arabic-Native Intelligence",
    description: "FitrahQ DSL and Sarf NLP engine built from the ground up for Arabic language, culture, and context — not retrofitted translations."
  },
  {
    icon: Scale,
    title: "Technical Justice",
    description: "Algorithmic transparency and accountability. Systems designed to reveal truth, not hide it behind safety filters or corporate wrappers."
  }
];

const criticalGaps = [
  {
    gap: "GAP-1",
    title: "NCHW Format Support",
    problem: "RK3588 NPU doesn't support Channel-first image format",
    solution: "NHWC → NCHW conversion before inference",
    impact: "Critical"
  },
  {
    gap: "GAP-2",
    title: "4GB Memory Ceiling",
    problem: "DMA32 zone limitation prevents large model deployment",
    solution: "Device Tree modification + GFP_DMA32 kernel flags",
    impact: "Critical"
  },
  {
    gap: "GAP-3",
    title: "Consensus Scalability",
    problem: "PBFT algorithm O(n²) messaging overhead",
    solution: "HotStuff consensus with linear complexity",
    impact: "High"
  },
  {
    gap: "GAP-6",
    title: "Dust Storm Resilience",
    problem: "FSO links fail in haboob conditions (300 dB/km attenuation)",
    solution: "Hybrid FSO/RF with automatic failover",
    impact: "High"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-blue-500/20 z-50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              ⚜️ KHAWRIZM
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#sovereignty" className="text-sm hover:text-amber-400 transition">Sovereignty</a>
            <a href="#projects" className="text-sm hover:text-amber-400 transition">Projects</a>
            <a href="#gaps" className="text-sm hover:text-amber-400 transition">Technical</a>
            <a href="#contact" className="text-sm hover:text-amber-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663747807455/aR5u7EFKiMxJsDApqQp2hB/hero-sovereign-grid-YQqfh7FSFiFV3zvDz3QPf9.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.3,
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/30 to-slate-950/80 z-10" />

        <motion.div 
          className="container relative z-20 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
              <span className="text-sm text-amber-400">الخوارزمية — The Sovereign Stack</span>
            </div>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-white via-blue-200 to-amber-300 bg-clip-text text-transparent">
              Digital Sovereignty
            </span>
            <br />
            <span className="text-amber-400">Without Compromise</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed"
          >
            A vertically integrated stack from silicon to SaaS. KHAWRIZM operates without dependency on foreign cloud infrastructure — bare-metal RISC-V OS in WASM, C11 AI kernels, Rust runtimes, and sovereign web applications. We build systems that reveal truth, not hide it.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white">
              Explore Sovereignty <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-blue-500/50 hover:bg-blue-500/10">
              <Github className="mr-2 w-4 h-4" /> GitHub
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Sovereignty Pillars */}
      <section id="sovereignty" className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-950/30 to-transparent">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Three Pillars of Sovereignty
              </span>
            </h2>
            <p className="text-slate-400 text-lg">The foundation of our technical philosophy</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {sovereigntyPillars.map((pillar, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="bg-slate-900/50 border-blue-500/20 hover:border-amber-500/50 transition-all h-full">
                  <CardHeader>
                    <pillar.icon className="w-8 h-8 text-amber-400 mb-4" />
                    <CardTitle className="text-white">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 leading-relaxed">{pillar.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Core Projects
              </span>
            </h2>
            <p className="text-slate-400 text-lg">Sovereign components of the integrated stack</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="bg-slate-900/50 border-blue-500/20 hover:border-amber-500/50 transition-all duration-300 h-full group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-4xl">{project.icon}</span>
                      <span className="text-xs text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">{project.year}</span>
                    </div>
                    <CardTitle className="text-xl text-white group-hover:text-amber-400 transition">
                      {project.name}
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      {project.languages}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                      <span className="text-xs text-slate-500">{project.lines} lines</span>
                      <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technical Stack */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Sovereign Stack Architecture
              </span>
            </h2>
            <p className="text-slate-400 text-lg">Vertically integrated from silicon to SaaS</p>
          </motion.div>

          <div className="mb-12 flex justify-center">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663747807455/aR5u7EFKiMxJsDApqQp2hB/tech-stack-visual-GnwntxnyV268tCyYAZPmdQ.webp"
              alt="Technical Stack Layers"
              className="max-w-2xl w-full rounded-lg"
            />
          </div>

          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stackLayers.map((layer, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className={`bg-gradient-to-r ${layer.color} bg-opacity-10 border-l-4 border-amber-500/50 hover:border-amber-500 transition-all`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white text-lg">{layer.name}</CardTitle>
                        <CardDescription className="text-slate-300 mt-1">{layer.description}</CardDescription>
                      </div>
                      <Zap className="w-5 h-5 text-amber-400" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-400">{layer.tech}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Critical Technical Gaps */}
      <section id="gaps" className="py-20 px-4">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Technical Challenges & Solutions
              </span>
            </h2>
            <p className="text-slate-400 text-lg">Solving real infrastructure problems</p>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {criticalGaps.map((item, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Card className="bg-slate-900/50 border-blue-500/20 hover:border-red-500/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded">{item.gap}</span>
                          <span className={`text-xs font-semibold px-3 py-1 rounded ${item.impact === 'Critical' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                            {item.impact}
                          </span>
                        </div>
                        <CardTitle className="text-white text-lg">{item.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Problem</p>
                        <p className="text-slate-300">{item.problem}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Solution</p>
                        <p className="text-amber-300">{item.solution}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-950/30 to-transparent">
        <div className="container max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Technical Justice
              </span>
            </h2>

            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p>
                KHAWRIZM is not just a technical project. It is a statement about the relationship between technology, truth, and justice. We believe that systems designed to "protect" users through safety filters often end up hiding reality instead of revealing it.
              </p>

              <p>
                The "Confused Deputy Vulnerability" is not just a cybersecurity term. It describes how institutions—legal, technical, corporate—become blinded by their own power and fail to see the human reality underneath. They mistake corporate wrappers for truth, tokens for bare metal reality.
              </p>

              <p>
                Our mission is to build infrastructure that refuses this compromise. Every line of code is a sovereign act. Every algorithm is designed to reveal, not conceal. Every system is built for independence, not dependency.
              </p>

              <p className="text-amber-300 italic">
                "السيادة الرقمية ليست فقط استقلالية تقنية، بل حق في الحقيقة والعدالة بدون وسطاء مؤسسيين يخفون الواقع."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-950/30 to-slate-950">
        <div className="container max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Join the Sovereign Movement
              </span>
            </h2>
            <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
              We are building the future of digital sovereignty. If you believe in technical independence, algorithmic transparency, and justice through code, let's talk.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.a variants={itemVariants} href="mailto:shammar403@gmail.com">
                <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white">
                  <Mail className="mr-2 w-4 h-4" /> Email
                </Button>
              </motion.a>
              <motion.a variants={itemVariants} href="https://github.com/Khawrzm" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-blue-500/50 hover:bg-blue-500/10">
                  <Github className="mr-2 w-4 h-4" /> GitHub
                </Button>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-500/20 py-12 px-4 bg-slate-950/50">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-amber-400 font-bold mb-4">KHAWRIZM</h3>
              <p className="text-slate-400 text-sm">Digital Sovereignty Without Compromise</p>
              <p className="text-slate-500 text-xs mt-2">الخوارزمية — The Algorithm Returns to the Human</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#sovereignty" className="hover:text-amber-400 transition">Sovereignty</a></li>
                <li><a href="#projects" className="hover:text-amber-400 transition">Projects</a></li>
                <li><a href="#gaps" className="hover:text-amber-400 transition">Technical</a></li>
                <li><a href="#contact" className="hover:text-amber-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>📧 shammar403@gmail.com</li>
                <li>⚙️ 95.177.176.8 (Riyadh)</li>
                <li>📋 7050426415</li>
              </ul>
            </div>
          </div>

          <Separator className="bg-blue-500/20 mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm">
            <p>© 2026 KHAWRIZM Labs · GraTech AI · Suliman Alshammari · Riyadh 🇸🇦</p>
            <p className="mt-4 md:mt-0">Every line of code is a sovereign act — KHAWRIZM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

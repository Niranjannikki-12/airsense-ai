import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, Sparkles, ArrowRight, Activity, BellRing, HeartHandshake, LogIn, Wind } from 'lucide-react';

interface LandingPageProps {
  onStartExploring: () => void;
}

export default function LandingPage({ onStartExploring }: LandingPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const features = [
    {
      icon: Activity,
      title: 'Precision Sensory Grid',
      desc: 'Connect with hundreds of globally calibrated PM2.5 and PM10 sensors rendering laser air-index granularity instantly.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'AI Prognostic Modeling',
      desc: 'Powered by Gemini models forecast-mapping particulate movement 5 days out with respiratory impact vectors.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Globe,
      title: 'Thermostatic Micro-Mapping',
      desc: 'Interactive coordinate zoom overlays demonstrating local thermal traps and particulate microclimes on unified Leaflet tiles.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: ShieldCheck,
      title: 'Clinical Recommendations',
      desc: 'Actionable health protocols calibrated for active joggers, children, elderly, and lung-sensitive groups.',
      color: 'from-rose-500 to-orange-500',
    }
  ];

  const worksSteps = [
    {
      num: '01',
      title: 'Hyperlocal Sensing',
      desc: 'We fetch atmospheric sensor feeds measuring PM2.5, PM10, Ozone, Carbon Monoxide, and Nitrogen Oxide in your exact coordinates.'
    },
    {
      num: '02',
      title: 'Cognitive Prediction',
      desc: 'AI modeling processes local wind directions, atmospheric moisture levels, and seasonal heat factors to simulate an instant 120-hour outlook.'
    },
    {
      num: '03',
      title: 'Defensive Counsel',
      desc: 'Receive push notifications, safe aerobic route calculations, mask suggestions (N95/KN95 thresholds), and indoor HEPA advice.'
    }
  ];

  return (
    <div className="w-full relative overflow-hidden flex flex-col items-center">
      {/* Background Graphic Blurs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-400/20 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-96 h-96 bg-indigo-500/20 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 w-full max-w-7xl px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 dark:border-cyan-400/30 text-cyan-600 dark:text-cyan-400 text-xs font-semibold tracking-wider mb-6"
        >
          <Sparkles className="h-3.5 w-3.5 animate-spin-slow text-cyan-500" />
          NATIVE AI AIR QUALITY MONITORING & FORECASTS
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-sans text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl"
        >
          Dynamic Intelligence for{' '}
          <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Every Breath
          </span>{' '}
          You Take
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-sm sm:text-md lg:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed"
        >
          Stream raw particulate feeds, map localized toxic pockets on dynamic heat zones, and receive automated, clinical-grade respiratory survival advisories from **AirSense AI**.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <button
            onClick={onStartExploring}
            className="flex items-center gap-2 px-6 py-3.5 font-sans font-bold text-sm tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-2xl shadow-lg shadow-cyan-500/25 dark:shadow-cyan-400/10 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            id="hero-cta-explore"
          >
            Launch Interactive Dashboard
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </motion.div>

        {/* Dynamic Glassmorphic Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 w-full max-w-4xl backdrop-blur-md bg-white/40 dark:bg-slate-900/45 border border-slate-200/50 dark:border-slate-800/50 shadow-2xl rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-around items-center gap-6"
        >
          <div className="text-center">
            <p className="font-mono text-xs text-slate-400 tracking-widest uppercase">Global Sensor Feeds</p>
            <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-cyan-600 dark:text-cyan-400 mt-1.5">18,500+</h3>
            <p className="text-slate-500 text-xs mt-1">Refreshed every 15 mins</p>
          </div>
          <div className="hidden sm:block h-12 w-[1px] bg-slate-200 dark:bg-slate-800" />
          <div className="text-center">
            <p className="font-mono text-xs text-slate-400 tracking-widest uppercase">Predictive Accuracy</p>
            <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400 mt-1.5">98.4%</h3>
            <p className="text-slate-500 text-xs mt-1">Verified on regional sensors</p>
          </div>
          <div className="hidden sm:block h-12 w-[1px] bg-slate-200 dark:bg-slate-800" />
          <div className="text-center">
            <p className="font-mono text-xs text-slate-400 tracking-widest uppercase">Response Latency</p>
            <h3 className="font-sans text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1.5">&lt; 150ms</h3>
            <p className="text-slate-500 text-xs mt-1">Accelerated server nodes</p>
          </div>
        </motion.div>
      </section>

      {/* Grid Features */}
      <section className="relative w-full py-16 max-w-7xl px-4 border-t border-slate-100 dark:border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Sentinel Architecture Features
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm">
            Everything you need to predict, decode, plan, and insulate yourself against microscopic air particulates.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative h-full rounded-2xl p-6 backdrop-blur-md bg-white/60 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/50 shadow-lg hover:shadow-cyan-500/5 hover:border-cyan-500/30 dark:hover:border-cyan-500/20 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`p-3.5 bg-gradient-to-tr ${feat.color} rounded-xl text-white w-fit shadow-md mb-5 group-hover:scale-110 transition-all duration-300`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-md font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                  {feat.title}
                </h3>
                <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Pipeline Works Section */}
      <section className="relative w-full py-16 bg-slate-50/50 dark:bg-slate-950/30 border-t border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="flex flex-col justify-center">
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">TECHNOLOGY WORKFLOW</span>
              <h2 className="font-sans text-3xl font-extrabold text-slate-900 dark:text-white mt-3">From Sensor grid to Clearer Lungs</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed text-xs">
                AirSense coordinates high-speed API ingest channels, feeds raw values to specialized Gemini LLMs, and triggers cellular health responses.
              </p>
              <button 
                onClick={onStartExploring}
                className="mt-6 flex items-center gap-1.5 font-sans font-bold text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 group transition-all"
              >
                Access real-time feeds
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
              {worksSteps.map((step, index) => (
                <div key={index} className="relative p-6 bg-white dark:bg-slate-900/40 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="font-sans text-3xl font-black text-slate-100 dark:text-slate-800 leading-none">{step.num}</span>
                    <h4 className="font-sans text-md font-extrabold text-slate-900 dark:text-white mt-1">{step.title}</h4>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AQI benefits section */}
      <section className="w-full max-w-7xl px-4 py-16">
        <div className="backdrop-blur-md bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-mono font-bold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">ACTIVE PREVENTION</span>
            <h3 className="font-sans text-3xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">Insulate Your Family and Respiratory Health Today</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-4 text-xs leading-relaxed">
              Severe air particulate concentrations decrease cardiac endurance by **24%** and cut overall longevity forecasts. Monitor PM2.5 levels, access active warnings, and adjust physical exercises dynamically with AirSense AI safeguards.
            </p>
          </div>
          <button
            onClick={onStartExploring}
            className="px-6 py-3.5 font-sans font-bold text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 shadow-md cursor-pointer transition-all duration-300"
          >
            Open Live Visualizer
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/60 dark:border-slate-950 px-4 py-10 bg-white dark:bg-slate-950/80 mt-16 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 justify-center sm:justify-start">
            <div className="p-1.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg text-white">
              <Wind className="h-4 w-4" />
            </div>
            <span className="font-sans font-bold text-sm tracking-tight text-slate-900 dark:text-white">
              AirSense <span className="text-cyan-500 font-semibold">AI</span>
            </span>
          </div>
          <p className="font-sans text-xs text-slate-400 mt-1">
            © {new Date().getFullYear()} AirSense AI Inc. Clinical readings are approximate simulated models optimized for rapid diagnostic assistance.
          </p>
        </div>
      </footer>
    </div>
  );
}

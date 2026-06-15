import { Check, ShieldCheck, HeartHandshake, Eye, AlertOctagon, HelpCircle, Activity } from 'lucide-react';
import { CityAirQuality, HealthRecommendation } from '../types';

interface HealthRecommendationPanelProps {
  cityData: CityAirQuality;
}

export default function HealthRecommendationPanel({ cityData }: HealthRecommendationPanelProps) {
  
  // High fidelity database of recommendations mapped directly to AQI classifications
  const recommendations: Record<string, HealthRecommendation> = {
    good: {
      status: 'good',
      range: '0 – 50',
      color: 'text-emerald-500',
      bgClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-200',
      textClass: 'text-emerald-500',
      description: 'The surrounding air quality is excellent and represents zero immediate health threat to the public.',
      generalAdvice: 'You can freely engage in intense outdoor workouts, jogs, garden parties, or open up residential windows to allow natural ventilation.',
      outdoorActivities: 'No restriction. Perfect conditions for outdoor runs, high-altitude hiking, cardio, or cycle commutes.',
      sensitiveGroups: 'Completely safe for pediatric age brackets, asthma subjects, and the elderly.',
      protectiveMeasures: [
        'Open up home and workspace windows to flush out internal CO₂ and introduce pure outdoor oxygen.',
        'Perfect day to schedule active outdoor sports, training, or long-distance cardiac exercise.',
        'Zero protective masks or filtration devices are required outdoors.'
      ]
    },
    moderate: {
      status: 'moderate',
      range: '51 – 100',
      color: 'text-amber-500',
      bgClass: 'bg-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-200',
      textClass: 'text-amber-500',
      description: 'Inoffensive air quality overall, although some chemical gases or particulates may affect highly susceptible individuals.',
      generalAdvice: 'Most individuals can carry out standard activities. However, rare people with severe asthma may feel minor chest tightness.',
      outdoorActivities: 'Safe for general workouts. Extremely sensitive joggers should monitor their coughing thresholds and take breaks.',
      sensitiveGroups: 'Children with pre-existing asthmatic symptoms should monitor throat scratchiness.',
      protectiveMeasures: [
        'Individuals with extreme respiratory hypersensitivity should monitor symptoms before scheduling heavy outdoors cardio.',
        'Slightly limit long-duration outdoor heavy lifting if chest irritation becomes noticeable.',
        'Keep standard household systems on light air circulation settings.'
      ]
    },
    sensitive: {
      status: 'sensitive',
      range: '101 – 150',
      color: 'text-orange-500',
      bgClass: 'bg-orange-500/10 border-orange-500/20 text-orange-850 dark:text-orange-200',
      textClass: 'text-orange-500',
      description: 'Widespread atmospheric smog. Members of sensitive groups may experience mild breathing discomfort.',
      generalAdvice: 'Active children, senior citizens, and patients with cardiac or respiratory conditions should limit prolonged outdoor exposure.',
      outdoorActivities: 'Moderate your outdoors workouts. Shift high-strain gym training sessions indoors where possible.',
      sensitiveGroups: 'Asthmatic patients, elders, and young infants must avoid heavy outdoor play or sports training.',
      protectiveMeasures: [
        'Close windows to prevent external PM2.5 particles from diffusing into indoor living zones.',
        'Sensitive individuals should carry emergency respiratory inhalers during routine outer commutes.',
        'Consider wearing standard medical masks if you walk or commute near heavy diesel traffic lines.'
      ]
    },
    unhealthy: {
      status: 'unhealthy',
      range: '151 – 200',
      color: 'text-red-500',
      bgClass: 'bg-red-500/10 border-red-500/20 text-red-800 dark:text-red-200',
      textClass: 'text-red-500',
      description: 'Hostile air concentrations. The general populace is highly likely to experience visible physical health effects.',
      generalAdvice: 'Everyone should take proactive steps to limit outdoor activities. Prolonged breathing of this air leads to immediate fatigue.',
      outdoorActivities: 'Postpone outdoor jogs, cardio activities, or soccer games. Shift all physical activities deep indoors.',
      sensitiveGroups: 'Absolute restriction. High respiratory inflammation threat. Keep sensitive groups entirely inside air-conditioned spaces.',
      protectiveMeasures: [
        'We strongly recommend deploying certified KN95 or N95 masks when stepping outdoors.',
        'Deploy HEPA air purifiers inside household or office rooms on high filtration modes.',
        'Set vehicular climate controls and air conditioners strictly to Internal Recirculation Mode.'
      ]
    },
    very_unhealthy: {
      status: 'very_unhealthy',
      range: '201 – 300',
      color: 'text-purple-500',
      bgClass: 'bg-purple-500/10 border-purple-500/20 text-purple-800 dark:text-purple-200',
      textClass: 'text-purple-500',
      description: 'Severe health warning. Health alert indicating extremely high risks of pulmonary damage to everyone.',
      generalAdvice: 'Widespread symptoms of scratchy throat, coughing, eyes burning, and physical fatigue. Strictly reduce any outdoor travel.',
      outdoorActivities: 'Strictly prohibited. Cancel physical workouts outdoors. Do not commute by bicycle or by foot without respiratory defenses.',
      sensitiveGroups: 'Severe emergency risk. Sensitive subjects must stay indoors. Run high-efficiency purifiers in sealed environments.',
      protectiveMeasures: [
        'A professional, well-sealed N95 or superior respirator mask is mandatory for any outdoor exposure.',
        'Seal any home vent crevices or window drafts to maintain clean, recycled indoor environments.',
        'Deploy carbon-activated HEPA filtration to eliminate toxic gases (O3, NO2).'
      ]
    },
    hazardous: {
      status: 'hazardous',
      range: '301+',
      color: 'text-rose-600 dark:text-rose-450',
      bgClass: 'bg-rose-500/20 border-rose-500/30 text-rose-900 dark:text-rose-200',
      textClass: 'text-rose-600 dark:text-rose-450',
      description: 'Critical atmospheric hazard. Widespread respiratory crisis and accelerated health impacts to everyone.',
      generalAdvice: 'Extreme health emergency. Keep all doors, vents, and windows tightly sealed. Zero outdoor walks under any pretext.',
      outdoorActivities: 'Absolute outdoor avoidance. Shift essential transportation/commutes to sealed, air-purified vehicles.',
      sensitiveGroups: 'Emergency alert level. Keep pediatric groups, asthma patients, and seniors under constant monitoring for any chest constriction.',
      protectiveMeasures: [
        'An N95 respirator must be tightly fitted and sealed to your nose if exiting is unavoidable.',
        'Continuously operate high-capacity medical HEPA air filters in all active indoor rooms.',
        'Contact medical responders instantly if you feel continuous coughing or shortness of breath.'
      ]
    }
  };

  const rec: HealthRecommendation = recommendations[cityData.status] || recommendations.good;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      
      {/* Header section */}
      <div>
        <span className="text-xs font-mono font-extrabold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">HEALTH PROTECTION</span>
        <h2 className="font-sans text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
          Clinical Guidance & Safety Advisories
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
          Calibrated medical suggestions dynamically derived from the particulate density score in <b>{cityData.name}</b>.
        </p>
      </div>

      {/* Main recommendation display */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Warning Ribbon Box */}
        <div className={`rounded-3xl p-6 border ${rec.bgClass} flex flex-col justify-between shadow-xl relative overflow-hidden transition-all duration-300`}>
          <div className="absolute top-2 right-2 opacity-10">
            <AlertOctagon className="h-24 w-24" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[9px] tracking-widest uppercase font-bold text-slate-400">ACTIVE STATUS</span>
            </div>
            
            <h3 className="font-sans text-xl font-black uppercase tracking-wide">
              {rec.status.replace('_', ' ')}
            </h3>
            
            <p className="font-mono text-[10px] mt-1.5 opacity-80 uppercase font-bold">
              CONSOLIDATED AQI RANGE: {rec.range}
            </p>

            <div className="border-t border-slate-350 dark:border-slate-700 my-4" />

            <p className="font-sans text-xs leading-relaxed opacity-95">
              {rec.description}
            </p>
          </div>

          <div className="mt-8 p-3 rounded-xl bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 rotate-12 flex-shrink-0 text-cyan-500" />
            <span className="text-[10px] font-medium tracking-wide leading-tight">Your respiratory sentinel is active. Take control of your lung safety.</span>
          </div>
        </div>

        {/* Section Breakdown Grid */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
            <h3 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-5 flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-cyan-500" />
              Dynamic Exercise & Outdoor Action Advice
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* General Outdoors Advice */}
              <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-805/40">
                <h4 className="font-sans text-[11px] font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5 text-blue-500" />
                  General Public Exertion
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {rec.generalAdvice}
                </p>
              </div>

              {/* Physical Sports Thresholds */}
              <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-805/40">
                <h4 className="font-sans text-[11px] font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Aerobic & Cardio Exercising
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {rec.outdoorActivities}
                </p>
              </div>

              {/* Sensitive Pediatric Groupings */}
              <div className="md:col-span-2 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-805/40">
                <h4 className="font-sans text-[11px] font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1">
                  <AlertOctagon className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
                  Elders, Children, and Asthma Demographics
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {rec.sensitiveGroups}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed clinical protective checklist */}
      <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h3 className="font-sans font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-5 flex items-center gap-1.5">
          <HelpCircle className="h-4 w-4 text-cyan-500" />
          Clinically Recommended Defenses for {cityData.name}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rec.protectiveMeasures.map((measure, index) => (
            <div key={index} className="flex gap-3 items-start p-4 rounded-2xl border border-slate-100 dark:border-slate-900">
              <div className="p-1 bg-cyan-500/10 rounded-lg text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5">
                <Check className="h-4 w-4 stroke-[3px]" />
              </div>
              <p className="font-sans text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {measure}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

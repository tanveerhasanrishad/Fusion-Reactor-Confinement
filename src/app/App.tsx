import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  ReferenceArea, ReferenceLine,
} from "recharts";
import {
  Atom, Activity, Zap, Thermometer, Shield, BookOpen,
  ChevronRight, ChevronLeft, RotateCcw, CheckCircle, AlertTriangle,
  Globe, Radio, Star, Info,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Lang = "en" | "bn";
type FusionResult = "achieved" | "unstable" | null;

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg: "#050A12",
  surface: "#0B1422",
  surface2: "#0D1929",
  cyan: "#00E5FF",
  blue: "#3B82F6",
  orange: "#FF8A3D",
  green: "#22C55E",
  yellow: "#FACC15",
  red: "#EF4444",
  textPri: "#F8FAFC",
  textSec: "#94A3B8",
  border: "rgba(0,229,255,0.18)",
};

// ─── Translations ─────────────────────────────────────────────────────────────
const T: Record<Lang, Record<string, any>> = {
  en: {
    lang_btn: "বাংলা",
    sim_badge: "EDUCATIONAL SIMULATION",
    screens: ["", "Attract", "Introduction", "Reactor", "Plasma", "Magnetic Field", "Stability", "Fusion", "Result", "Summary", "Learn More"],
    // Screen 1
    s1_title: "Fusion Reactor Confinement",
    s1_sub: "100 Million Degree Plasma Torus Controller",
    s1_cta: "TOUCH TO BEGIN",
    s1_hint: "Discover how powerful magnetic fields confine plasma hotter than the Sun.",
    s1_tag1: "INTERACTIVE", s1_tag2: "SCIENCE", s1_tag3: "90-SECOND CHALLENGE",
    // Screen 2
    s2_title: "What is Nuclear Fusion?",
    s2_intro: "The same process that powers the Sun — now in your hands.",
    s2_step: "STEP 01  ·  UNDERSTAND",
    s2_stat1: "100 MILLION °C",
    s2_stat2: "MAGNETIC CONFINEMENT",
    s2_stat3: "ZERO CO₂",
    s2_c1t: "What is Plasma?",
    s2_c1b: "Heat hydrogen beyond 100 million °C and electrons separate from atoms, creating plasma — the fourth state of matter.",
    s2_c2t: "What is a Tokamak?",
    s2_c2b: "A donut-shaped magnetic chamber that uses powerful electromagnetic fields to confine extremely hot plasma.",
    s2_c3t: "Why Does It Matter?",
    s2_c3b: "Fusion could provide abundant low-carbon energy using hydrogen fuel, with no carbon emissions during operation.",
    s2_cta: "Start the Reactor",
    // Screen 3
    s3_title: "Reactor Overview",
    s3_sub: "Explore the machine that keeps 100 million °C plasma away from the walls.",
    s3_step: "STEP 02  ·  EXPLORE",
    s3_status_title: "SIMULATION STATUS",
    s3_status_plasma: "PLASMA: 50M°C",
    s3_status_conf: "CONFINEMENT: READY",
    s3_parts: {
      plasma:   { label: "Plasma Chamber",       desc: "The region where ultra-hot plasma is confined, reaching temperatures hotter than the Sun's core." },
      coils:    { label: "Superconducting Coils", desc: "Powerful magnets chilled to −269 °C create fields that control and confine the plasma." },
      vessel:   { label: "Vacuum Vessel",         desc: "A sealed chamber 10× more empty than deep space, keeping walls and impurities away from the plasma." },
      divertor: { label: "Divertor",              desc: "Removes heat and helium ash from the plasma, protecting the reactor walls from extreme heat fluxes." },
      heating:  { label: "Heating Systems",       desc: "40 MW of neutral beams and microwave energy heat the plasma beyond the threshold for fusion reactions." },
    },
    s3_cta: "Control the Plasma",
    // Screen 4
    s4_title: "Plasma Control",
    s4_sub: "Adjust the conditions to prepare the plasma for magnetic confinement.",
    s4_step: "STEP 03  ·  PREPARE PLASMA",
    s4_mission_title: "YOUR MISSION",
    s4_mission_body: "Bring the plasma into the optimal fusion zone.",
    s4_temp: "Plasma Temperature",
    s4_temp_u: "Million °C",
    s4_dens: "Particle Density",
    s4_dens_u: "× 10²⁰ /m³",
    s4_fuel: "Fuel Mix",
    s4_readiness: "FUSION READINESS",
    s4_hint_cold: "TOO COLD — PLASMA WILL NOT IGNITE",
    s4_hint_near: "APPROACHING FUSION CONDITIONS",
    s4_hint_good: "APPROACHING FUSION CONDITIONS",
    s4_hint_optimal: "OPTIMAL CONDITIONS — READY FOR CONFINEMENT",
    s4_hint_hot: "WARNING — PLASMA INSTABILITY RISK",
    s4_reset: "RESET",
    s4_cta: "Apply Magnetic Confinement",
    // Screen 5
    s5_title: "Magnetic Field Control",
    s5_sub: "Adjust the magnetic fields to keep the plasma centered inside the reactor.",
    s5_step: "STEP 04  ·  CONFINE PLASMA",
    s5_mission_title: "YOUR MISSION",
    s5_mission_body: "Keep the plasma stable. Too little magnetic field causes plasma loss; too much reduces confinement quality.",
    s5_tor: "Toroidal Field",
    s5_tor_u: "Tesla",
    s5_pol: "Poloidal Field",
    s5_pol_u: "Tesla",
    s5_conf: "CONFINEMENT QUALITY",
    s5_hint_low: "PLASMA ESCAPING — INCREASE FIELD STRENGTH",
    s5_hint_mid: "CONFINEMENT IMPROVING — ADJUST FURTHER",
    s5_hint_high: "PLASMA STABLE — READY FOR STABILITY CHECK",
    s5_status_title: "REACTOR STATUS",
    s5_status_plasma: "PLASMA",
    s5_status_conf: "CONFINEMENT",
    s5_status_active: "ACTIVE",
    s5_status_sim: "SIMULATION DATA",
    s5_tip: "Aim for 70% or above to proceed",
    s5_reset: "RESET",
    s5_cta: "Run Stability Check",
    // Screen 6
    s6_title: "Stability Monitor",
    s6_sub: "Check whether your plasma confinement is stable.",
    s6_step: "STEP 05  ·  TEST STABILITY",
    s6_chart_label: "STABILITY OVER TIME",
    s6_beta: "STABILITY", s6_disrupt: "DISRUPTION RISK",
    s6_conf_t: "CONFINEMENT TIME", s6_q: "Q FACTOR",
    s6_stability: "PLASMA STABILITY",
    s6_hint_unstable: "UNSTABLE — ADJUST MAGNETIC FIELD",
    s6_hint_stable: "STABLE — GOOD CONFINEMENT",
    s6_hint_optimal: "OPTIMAL — FUSION READY",
    s6_cta_locked: "Reach 70% stability to continue.",
    s6_sim_data: "SIMULATION DATA",
    s6_sim_temp: "PLASMA TEMPERATURE",
    s6_sim_tor: "TOROIDAL FIELD",
    s6_sim_pol: "POLOIDAL FIELD",
    s6_running: "Analysing…",
    s6_cta: "Attempt Fusion",
    // Screen 7 — Fusion Attempt
    s7fa_step: "STEP 06  ·  ATTEMPT FUSION",
    s7fa_title: "FUSION ATTEMPT",
    s7fa_sub: "Initiate the fusion reaction and observe the reactor response.",
    s7fa_status: "REACTOR STATUS",
    s7fa_warn_title: "Ready to initiate fusion.",
    s7fa_warn_body: "Review the reactor parameters before starting the fusion sequence.",
    s7fa_cta: "INITIATE FUSION",
    s7fa_back: "← Back to Stability",
    s7fa_seq: "FUSION SEQUENCE",
    s7fa_stage1: "Plasma Heating",
    s7fa_stage2: "Magnetic Confinement",
    s7fa_stage3: "Plasma Stabilization",
    s7fa_stage4: "Fusion Reaction",
    s7fa_edu: "Successful fusion requires sufficient temperature, density, confinement and stability.",
    s7fa_plasma_temp: "PLASMA TEMPERATURE",
    s7fa_tor: "TOROIDAL FIELD",
    s7fa_pol: "POLOIDAL FIELD",
    s7fa_stability: "STABILITY",
    s7fa_conf: "CONFINEMENT QUALITY",
    s7fa_readiness: "FUSION READINESS",
    // Screen 8: Fusion Result
    s8res_step: "STEP 07  ·  FUSION RESULT",
    s8res_title_success: "FUSION SUCCESS",
    s8res_title_fail: "PLASMA DISRUPTED",
    s8res_sub_success: "The plasma reached fusion conditions and produced net energy.",
    s8res_sub_fail: "The plasma lost confinement before fusion could be sustained.",
    s8res_achieved: "FUSION REACTION ACHIEVED",
    s8res_achieved_sub: "Plasma successfully maintained under magnetic confinement.",
    s8res_failed: "CONFINEMENT FAILURE",
    s8res_failed_sub: "Plasma destabilised and disrupted before ignition.",
    s8res_temp: "PLASMA TEMPERATURE",
    s8res_stab: "STABILITY",
    s8res_conf: "CONFINEMENT",
    s8res_energy: "FUSION ENERGY",
    s8res_q: "ENERGY GAIN (Q)",
    s8res_output: "ENERGY OUTPUT",
    s8res_net: "NET ENERGY PRODUCED",
    s8res_edu: "Fusion occurs when extremely hot plasma is sufficiently confined so that hydrogen nuclei can overcome repulsion and release energy. This simulation demonstrates the basic relationship between temperature, magnetic confinement and plasma stability.",
    s8res_again: "RUN SIMULATION AGAIN",
    s8res_view: "VIEW RESULTS",
    s8res_tip: "Tip: Temperature 80–120 M°C  ·  Density 5–8  ·  Toroidal 8–12 T",
    // Screen 8a legacy keys (kept for compatibility)
    s7a_title: "Fusion Achieved!",
    s7a_sub: "Q > 1  ·  Net Positive Energy Output",
    s7a_body: "You successfully confined and ignited plasma to fusion conditions. The reactor produced more energy than it consumed — a historic milestone for clean energy science.",
    s7a_learn: "Learn More",
    s7a_reset: "Try Again",
    // Screen 8b legacy keys
    s7b_title: "Plasma Unstable",
    s7b_sub: "Disruption Detected — Emergency Shutdown",
    s7b_body: "The plasma lost magnetic confinement and disrupted. This is a normal part of fusion research — every disruption teaches us more about plasma physics.",
    s7b_retry: "Try Again",
    s7b_tip: "Tip: Temperature 80–120 M°C  ·  Density 5–8  ·  Toroidal 8–12 T",
    // Screen 9: Simulation Results
    s9res_step: "STEP 08  ·  SIMULATION RESULTS",
    s9res_title: "SIMULATION RESULTS",
    s9res_sub: "Review your reactor performance and understand the outcome.",
    s9res_summary_success: "FUSION REACTION — SUCCESSFUL",
    s9res_summary_success_body: "The reactor achieved stable fusion conditions and produced net energy.",
    s9res_summary_fail: "FUSION REACTION — UNSUCCESSFUL",
    s9res_summary_fail_body: "The plasma lost magnetic confinement before fusion conditions could be sustained.",
    s9res_temp: "PLASMA TEMPERATURE",
    s9res_stab: "STABILITY",
    s9res_conf: "CONFINEMENT",
    s9res_energy: "FUSION ENERGY",
    s9res_q: "ENERGY GAIN (Q)",
    s9res_perf: "PERFORMANCE SUMMARY",
    s9res_perf_temp: "Temperature",
    s9res_perf_stab: "Plasma Stability",
    s9res_perf_conf: "Magnetic Confinement",
    s9res_perf_read: "Fusion Readiness",
    s9res_what: "WHAT HAPPENED?",
    s9res_what_body: "Increasing plasma temperature and maintaining strong magnetic confinement allowed the plasma to remain stable long enough for fusion conditions to be achieved. The balance of these parameters is critical to sustaining a fusion reaction.",
    s9res_again: "RUN SIMULATION AGAIN",
    s9res_learn: "LEARN MORE ABOUT FUSION",
    s9res_back: "← Back",
    // Screen 10 (was 9): Learn More
    s8_title: "Learn More About Fusion",
    s8_sub: "The future of energy is being built right now",
    s8_facts: "Key Facts",
    s8_reactors: "Real-World Reactors",
    s8_f1: "ITER (France) will use 10 GW of magnetic energy — 23,000 tonnes of superconducting magnets.",
    s8_f2: "1 litre of seawater holds enough deuterium to equal the energy of 300 litres of petrol.",
    s8_f3: "NIF (USA) achieved fusion ignition in December 2022 — the first time Q > 1 in history.",
    s8_f4: "A fusion plant emits zero CO₂ and produces only short-lived radioactive waste.",
    s8_r1: "ITER — Cadarache, France (2025–)", s8_r1d: "35-nation collaboration · 500 MW fusion power goal",
    s8_r2: "JET — Culham, UK (1983–2023)",    s8_r2d: "World record 59 MJ fusion energy in 2022",
    s8_r3: "NIF — California, USA",           s8_r3d: "Laser fusion · First net energy gain 2022",
    s8_r4: "KSTAR — Daejeon, South Korea",    s8_r4d: "Plasma held at 100M°C for 48 sec (2024)",
    s8_cta: "Return to Start",
    // Nav
    back: "Back", next: "Next",
  },
  bn: {
    lang_btn: "English",
    sim_badge: "শিক্ষামূলক সিমুলেশন",
    screens: ["", "আকর্ষণ", "ভূমিকা", "রিঅ্যাক্টর", "প্লাজমা", "চৌম্বক ক্ষেত্র", "স্থিতিশীলতা", "ফিউশন", "ফলাফল", "সারসংক্ষেপ", "আরও জানুন"],
    // Screen 1
    s1_title: "ফিউশন রিঅ্যাক্টর আবদ্ধকরণ",
    s1_sub: "১০ কোটি ডিগ্রি প্লাজমা টোরাস নিয়ন্ত্রক",
    s1_cta: "শুরু করতে স্পর্শ করুন",
    s1_hint: "আবিষ্কার করুন কীভাবে শক্তিশালী চৌম্বক ক্ষেত্র সূর্যের চেয়ে গরম প্লাজমাকে আবদ্ধ করে।",
    s1_tag1: "ইন্টারঅ্যাক্টিভ", s1_tag2: "বিজ্ঞান", s1_tag3: "৯০-সেকেন্ড চ্যালেঞ্জ",
    // Screen 2
    s2_title: "পারমাণবিক ফিউশন কী?",
    s2_intro: "সূর্যকে শক্তি দেওয়া একই প্রক্রিয়া — এখন আপনার হাতে।",
    s2_step: "ধাপ ০১  ·  বোঝার পালা",
    s2_stat1: "১০ কোটি °সে",
    s2_stat2: "চৌম্বক আবদ্ধতা",
    s2_stat3: "শূন্য CO₂",
    s2_c1t: "প্লাজমা কী?",
    s2_c1b: "হাইড্রোজেনকে ১০ কোটি °সে-র বেশি গরম করলে ইলেকট্রন পরমাণু থেকে আলাদা হয়ে প্লাজমা তৈরি করে — পদার্থের চতুর্থ অবস্থা।",
    s2_c2t: "টোকামাক কী?",
    s2_c2b: "একটি ডোনাট-আকৃতির চৌম্বক কক্ষ যা শক্তিশালী বৈদ্যুতিক চৌম্বক ক্ষেত্র ব্যবহার করে অতি গরম প্লাজমাকে আবদ্ধ করে।",
    s2_c3t: "এটি কেন গুরুত্বপূর্ণ?",
    s2_c3b: "ফিউশন হাইড্রোজেন জ্বালানি ব্যবহার করে প্রচুর কম-কার্বন শক্তি দিতে পারে, পরিচালনায় কোনো কার্বন নির্গমন ছাড়াই।",
    s2_cta: "রিঅ্যাক্টর চালু করুন",
    // Screen 3
    s3_title: "রিঅ্যাক্টর সংক্ষিপ্ত বিবরণ",
    s3_sub: "১০ কোটি °C প্লাজমাকে দেয়াল থেকে দূরে রাখে এমন মেশিনটি অন্বেষণ করুন।",
    s3_step: "ধাপ ০২  ·  অন্বেষণ করুন",
    s3_status_title: "সিমুলেশন স্ট্যাটাস",
    s3_status_plasma: "প্লাজমা: ৫০M°C",
    s3_status_conf: "আবদ্ধতা: প্রস্তুত",
    s3_parts: {
      plasma:   { label: "প্লাজমা চেম্বার",        desc: "যে অঞ্চলে অতি-গরম প্লাজমা আবদ্ধ থাকে, যা সূর্যের কেন্দ্রের চেয়েও বেশি তাপমাত্রায় পৌঁছায়।" },
      coils:    { label: "সুপারকন্ডাক্টিং কয়েল",  desc: "−২৬৯ °সে-তে শীতল শক্তিশালী চুম্বক প্লাজমা নিয়ন্ত্রণ ও আবদ্ধকরণের ক্ষেত্র তৈরি করে।" },
      vessel:   { label: "ভ্যাকুয়াম ভেসেল",        desc: "গভীর মহাকাশের চেয়ে ১০ গুণ বেশি শূন্য সিলড চেম্বার যা দেয়াল ও অশুদ্ধতা প্লাজমা থেকে দূরে রাখে।" },
      divertor: { label: "ডাইভার্টর",               desc: "প্লাজমা থেকে তাপ ও হিলিয়াম ছাই অপসারণ করে রিঅ্যাক্টর দেয়ালকে চরম তাপ থেকে রক্ষা করে।" },
      heating:  { label: "হিটিং সিস্টেম",            desc: "৪০ মেগাওয়াট নিরপেক্ষ বিম ও মাইক্রোওয়েভ শক্তি প্লাজমাকে ফিউশন প্রতিক্রিয়ার সীমা ছাড়িয়ে উত্তপ্ত করে।" },
    },
    s3_cta: "প্লাজমা নিয়ন্ত্রণ করুন",
    // Screen 4
    s4_title: "প্লাজমা নিয়ন্ত্রণ",
    s4_sub: "চৌম্বক আবদ্ধকরণের জন্য প্লাজমা প্রস্তুত করতে অবস্থা সামঞ্জস্য করুন।",
    s4_step: "ধাপ ০৩  ·  প্লাজমা প্রস্তুত করুন",
    s4_mission_title: "আপনার মিশন",
    s4_mission_body: "প্লাজমাকে সর্বোত্তম ফিউশন জোনে নিয়ে আসুন।",
    s4_temp: "প্লাজমা তাপমাত্রা",
    s4_temp_u: "মিলিয়ন °সে",
    s4_dens: "কণার ঘনত্ব",
    s4_dens_u: "× ১০²⁰ /মি³",
    s4_fuel: "জ্বালানি মিশ্রণ",
    s4_readiness: "ফিউশন প্রস্তুতি",
    s4_hint_cold: "অত্যন্ত শীতল — প্লাজমা জ্বলবে না",
    s4_hint_near: "ফিউশন অবস্থার কাছে যাচ্ছেন",
    s4_hint_good: "ফিউশন অবস্থার কাছে যাচ্ছেন",
    s4_hint_optimal: "সর্বোত্তম অবস্থা — আবদ্ধকরণের জন্য প্রস্তুত",
    s4_hint_hot: "সতর্কতা — প্লাজমা অস্থিরতার ঝুঁকি",
    s4_reset: "রিসেট",
    s4_cta: "চৌম্বক আবদ্ধকরণ প্রয়োগ করুন",
    // Screen 5
    s5_title: "চৌম্বক ক্ষেত্র নিয়ন্ত্রণ",
    s5_sub: "রিঅ্যাক্টরের ভেতরে প্লাজমা কেন্দ্রীভূত রাখতে চৌম্বক ক্ষেত্র সামঞ্জস্য করুন।",
    s5_step: "ধাপ ০৪  ·  প্লাজমা আবদ্ধ করুন",
    s5_mission_title: "আপনার মিশন",
    s5_mission_body: "প্লাজমা স্থিতিশীল রাখুন। খুব কম চৌম্বক ক্ষেত্র প্লাজমা হারানোর কারণ হয়; অনেক বেশি আবদ্ধতার মান কমায়।",
    s5_tor: "টরোইডাল ক্ষেত্র",
    s5_tor_u: "টেসলা",
    s5_pol: "পোলোইডাল ক্ষেত্র",
    s5_pol_u: "টেসলা",
    s5_conf: "আবদ্ধতার মান",
    s5_hint_low: "প্লাজমা বের হয়ে যাচ্ছে — ক্ষেত্রের শক্তি বাড়ান",
    s5_hint_mid: "আবদ্ধতা উন্নত হচ্ছে — আরও সামঞ্জস্য করুন",
    s5_hint_high: "প্লাজমা স্থিতিশীল — স্থিতিশীলতা পরীক্ষার জন্য প্রস্তুত",
    s5_status_title: "রিঅ্যাক্টর স্ট্যাটাস",
    s5_status_plasma: "প্লাজমা",
    s5_status_conf: "আবদ্ধতা",
    s5_status_active: "সক্রিয়",
    s5_status_sim: "সিমুলেশন ডেটা",
    s5_tip: "এগিয়ে যেতে ৭০% বা তার বেশি লক্ষ্য করুন",
    s5_reset: "রিসেট",
    s5_cta: "স্থিতিশীলতা পরীক্ষা চালান",
    // Screen 6
    s6_title: "স্থিতিশীলতা পর্যবেক্ষণ",
    s6_sub: "আপনার প্লাজমা আবদ্ধকরণ স্থিতিশীল কিনা পরীক্ষা করুন।",
    s6_step: "ধাপ ০৫  ·  স্থিতিশীলতা পরীক্ষা",
    s6_chart_label: "সময়ের সাথে স্থিতিশীলতা",
    s6_beta: "স্থিতিশীলতা", s6_disrupt: "ব্যাঘাতের ঝুঁকি",
    s6_conf_t: "আবদ্ধকরণ সময়", s6_q: "কিউ ফ্যাক্টর",
    s6_stability: "প্লাজমা স্থিতিশীলতা",
    s6_hint_unstable: "অস্থিতিশীল — চৌম্বক ক্ষেত্র সামঞ্জস্য করুন",
    s6_hint_stable: "স্থিতিশীল — ভালো আবদ্ধকরণ",
    s6_hint_optimal: "সর্বোত্তম — ফিউশনের জন্য প্রস্তুত",
    s6_cta_locked: "চালিয়ে যেতে ৭০% স্থিতিশীলতায় পৌঁছান।",
    s6_sim_data: "সিমুলেশন ডেটা",
    s6_sim_temp: "প্লাজমা তাপমাত্রা",
    s6_sim_tor: "টরোয়েডাল ক্ষেত্র",
    s6_sim_pol: "পোলোয়েডাল ক্ষেত্র",
    s6_running: "বিশ্লেষণ চলছে…",
    s6_cta: "ফিউশন চেষ্টা করুন",
    // Screen 7 — Fusion Attempt
    s7fa_step: "ধাপ ০৬  ·  ফিউশন চেষ্টা",
    s7fa_title: "ফিউশন চেষ্টা",
    s7fa_sub: "ফিউশন বিক্রিয়া শুরু করুন এবং রিঅ্যাক্টরের প্রতিক্রিয়া পর্যবেক্ষণ করুন।",
    s7fa_status: "রিঅ্যাক্টর স্ট্যাটাস",
    s7fa_warn_title: "ফিউশন শুরু করতে প্রস্তুত।",
    s7fa_warn_body: "ফিউশন সিকোয়েন্স শুরু করার আগে রিঅ্যাক্টরের প্যারামিটারগুলো পর্যালোচনা করুন।",
    s7fa_cta: "ফিউশন শুরু করুন",
    s7fa_back: "← স্থিতিশীলতায় ফিরুন",
    s7fa_seq: "ফিউশন ক্রম",
    s7fa_stage1: "প্লাজমা উত্তাপ",
    s7fa_stage2: "চৌম্বক আবদ্ধতা",
    s7fa_stage3: "প্লাজমা স্থিতিশীলকরণ",
    s7fa_stage4: "ফিউশন বিক্রিয়া",
    s7fa_edu: "সফল ফিউশনের জন্য পর্যাপ্ত তাপমাত্রা, ঘনত্ব, আবদ্ধতা এবং স্থিতিশীলতা প্রয়োজন।",
    s7fa_plasma_temp: "প্লাজমা তাপমাত্রা",
    s7fa_tor: "টরোয়েডাল ক্ষেত্র",
    s7fa_pol: "পোলোয়েডাল ক্ষেত্র",
    s7fa_stability: "স্থিতিশীলতা",
    s7fa_conf: "আবদ্ধকরণ মান",
    s7fa_readiness: "ফিউশন প্রস্তুতি",
    // Screen 8: Fusion Result
    s8res_step: "ধাপ ০৭  ·  ফিউশন ফলাফল",
    s8res_title_success: "ফিউশন সফল",
    s8res_title_fail: "প্লাজমা ব্যাহত",
    s8res_sub_success: "প্লাজমা ফিউশন অবস্থায় পৌঁছেছে এবং নেট শক্তি উৎপন্ন করেছে।",
    s8res_sub_fail: "প্লাজমা ফিউশন টিকিয়ে রাখার আগেই আবদ্ধতা হারিয়েছে।",
    s8res_achieved: "ফিউশন বিক্রিয়া সম্পন্ন",
    s8res_achieved_sub: "চৌম্বক আবদ্ধতায় প্লাজমা সফলভাবে বজায় রাখা হয়েছে।",
    s8res_failed: "আবদ্ধতা ব্যর্থতা",
    s8res_failed_sub: "প্লাজমা ইগনিশনের আগে অস্থির হয়ে ব্যাহত হয়েছে।",
    s8res_temp: "প্লাজমা তাপমাত্রা",
    s8res_stab: "স্থিতিশীলতা",
    s8res_conf: "আবদ্ধতা",
    s8res_energy: "ফিউশন শক্তি",
    s8res_q: "শক্তি লাভ (Q)",
    s8res_output: "শক্তি আউটপুট",
    s8res_net: "নেট শক্তি উৎপাদিত",
    s8res_edu: "ফিউশন ঘটে যখন অত্যন্ত গরম প্লাজমা পর্যাপ্তভাবে আবদ্ধ থাকে যাতে হাইড্রোজেন নিউক্লিয়াস বিকর্ষণ অতিক্রম করে শক্তি নির্গত করতে পারে।",
    s8res_again: "আবার সিমুলেশন চালান",
    s8res_view: "ফলাফল দেখুন",
    s8res_tip: "পরামর্শ: তাপমাত্রা ৮০–১২০ M°সে  ·  ঘনত্ব ৫–৮  ·  টরোইডাল ৮–১২ T",
    // Screen 7a legacy keys
    s7a_title: "ফিউশন সম্পন্ন!",
    s7a_sub: "Q > ১  ·  নেট পজিটিভ শক্তি আউটপুট",
    s7a_body: "আপনি সফলভাবে প্লাজমা আবদ্ধ করে ফিউশন অবস্থায় পৌঁছেছেন। রিঅ্যাক্টর ইনপুটের চেয়ে বেশি শক্তি উৎপন্ন করেছে — পরিষ্কার শক্তি বিজ্ঞানে একটি ঐতিহাসিক মাইলফলক।",
    s7a_learn: "আরও জানুন",
    s7a_reset: "আবার চেষ্টা করুন",
    // Screen 7b legacy keys
    s7b_title: "প্লাজমা অস্থির",
    s7b_sub: "ব্যাঘাত সনাক্ত — জরুরি শাটডাউন",
    s7b_body: "প্লাজমা চৌম্বক আবদ্ধতা হারিয়ে ব্যাহত হয়েছে। এটি ফিউশন গবেষণার স্বাভাবিক অংশ — প্রতিটি ব্যাঘাত থেকে বিজ্ঞানীরা আরও শেখেন।",
    s7b_retry: "আবার চেষ্টা করুন",
    s7b_tip: "পরামর্শ: তাপমাত্রা ৮০–১২০ M°সে  ·  ঘনত্ব ৫–৮  ·  টরোইডাল ৮–১২ T",
    // Screen 9: Simulation Results
    s9res_step: "ধাপ ০৮  ·  সিমুলেশন ফলাফল",
    s9res_title: "সিমুলেশন ফলাফল",
    s9res_sub: "আপনার রিঅ্যাক্টরের কার্যকারিতা পর্যালোচনা করুন এবং ফলাফল বুঝুন।",
    s9res_summary_success: "ফিউশন বিক্রিয়া — সফল",
    s9res_summary_success_body: "রিঅ্যাক্টর স্থিতিশীল ফিউশন অবস্থা অর্জন করেছে এবং নেট শক্তি উৎপন্ন করেছে।",
    s9res_summary_fail: "ফিউশন বিক্রিয়া — ব্যর্থ",
    s9res_summary_fail_body: "ফিউশন অবস্থা টিকিয়ে রাখার আগেই প্লাজমা চৌম্বক আবদ্ধতা হারিয়েছে।",
    s9res_temp: "প্লাজমা তাপমাত্রা",
    s9res_stab: "স্থিতিশীলতা",
    s9res_conf: "আবদ্ধতা",
    s9res_energy: "ফিউশন শক্তি",
    s9res_q: "শক্তি লাভ (Q)",
    s9res_perf: "কার্যক্ষমতা সারসংক্ষেপ",
    s9res_perf_temp: "তাপমাত্রা",
    s9res_perf_stab: "প্লাজমা স্থিতিশীলতা",
    s9res_perf_conf: "চৌম্বক আবদ্ধতা",
    s9res_perf_read: "ফিউশন প্রস্তুতি",
    s9res_what: "কী ঘটেছে?",
    s9res_what_body: "প্লাজমার তাপমাত্রা বৃদ্ধি এবং শক্তিশালী চৌম্বক আবদ্ধতা বজায় রাখা ফিউশন অবস্থা অর্জনের জন্য যথেষ্ট সময় প্লাজমাকে স্থিতিশীল রাখতে সাহায্য করেছে।",
    s9res_again: "আবার সিমুলেশন চালান",
    s9res_learn: "ফিউশন সম্পর্কে আরও জানুন",
    s9res_back: "← পিছনে",
    // Screen 10 (was 9): Learn More
    s8_title: "ফিউশন সম্পর্কে আরও জানুন",
    s8_sub: "শক্তির ভবিষ্যত এখনই তৈরি হচ্ছে",
    s8_facts: "মূল তথ্য",
    s8_reactors: "বাস্তব-বিশ্বের রিঅ্যাক্টর",
    s8_f1: "ITER (ফ্রান্স) ১০ GW চৌম্বক শক্তি ব্যবহার করবে — ২৩,০০০ টন সুপারকন্ডাক্টিং ম্যাগনেট।",
    s8_f2: "১ লিটার সমুদ্রের জলে এত ডিউটেরিয়াম আছে যা ৩০০ লিটার পেট্রলের সমতুল্য শক্তি দেবে।",
    s8_f3: "NIF (USA) ডিসেম্বর ২০২২-এ ফিউশন ইগনিশন অর্জন করে — ইতিহাসে প্রথমবার Q > ১।",
    s8_f4: "একটি ফিউশন প্ল্যান্ট শূন্য CO₂ নির্গত করে এবং শুধুমাত্র স্বল্পকালীন তেজস্ক্রিয় বর্জ্য উৎপন্ন করে।",
    s8_r1: "ITER — কাডারাশ, ফ্রান্স (২০২৫–)", s8_r1d: "৩৫টি দেশের সহযোগিতা · ৫০০ MW লক্ষ্যমাত্রা",
    s8_r2: "JET — কালহ্যাম, UK (১৯৮৩–২০২৩)",   s8_r2d: "২০২২ সালে ৫৯ MJ বিশ্ব রেকর্ড",
    s8_r3: "NIF — ক্যালিফোর্নিয়া, USA",          s8_r3d: "লেজার ফিউশন · ২০২২ সালে নেট শক্তি লাভ",
    s8_r4: "KSTAR — দায়েজন, দক্ষিণ কোরিয়া",    s8_r4d: "১০০M°সে-এ ৪৮ সেকেন্ড প্লাজমা ধরে রেখেছে (২০২৪)",
    s8_cta: "শুরুতে ফিরে যান",
    // Nav
    back: "পিছনে", next: "পরবর্তী",
  },
};

// ─── Utilities ────────────────────────────────────────────────────────────────
function calcQuality(temp: number, dens: number, tor: number, pol: number, fuel: number) {
  const tScore = Math.max(0, 1 - Math.abs(temp - 100) / 90);
  const dScore = Math.max(0, 1 - Math.abs(dens - 6) / 8);
  const torScore = Math.max(0, 1 - Math.abs(tor - 10) / 12);
  const polScore = Math.max(0, 1 - Math.abs(pol - 3) / 4);
  const fuelScore = Math.max(0, 1 - Math.abs(fuel - 50) / 50);
  return tScore * 0.35 + dScore * 0.20 + torScore * 0.25 + polScore * 0.10 + fuelScore * 0.10;
}

function plasmaColor(temp: number) {
  if (temp < 40) return C.blue;
  if (temp < 75) return "#00BFFF";
  if (temp < 125) return C.cyan;
  if (temp < 155) return C.orange;
  return C.red;
}

// ─── Tokamak SVG ──────────────────────────────────────────────────────────────
function TokamakViz({ temp = 50, dens = 3, tor = 5, pol = 2, quality = 0.3, size = "md" }: {
  temp?: number; dens?: number; tor?: number; pol?: number; quality?: number; size?: "sm" | "md" | "lg";
}) {
  const pc = plasmaColor(temp);
  const glow = 0.25 + quality * 0.75;
  const tubeW = 34 + dens * 2.2;

  return (
    <svg
      viewBox="0 0 580 370"
      className="w-full h-full"
      style={{ maxHeight: size === "lg" ? 340 : size === "sm" ? 180 : 270 }}
    >
      <defs>
        <filter id="tk-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="tk-sglow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="tk-atm" cx="50%" cy="55%">
          <stop offset="0%" stopColor={pc} stopOpacity={glow * 0.28} />
          <stop offset="55%" stopColor={pc} stopOpacity={glow * 0.08} />
          <stop offset="100%" stopColor={C.bg} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmosphere */}
      <ellipse cx="290" cy="198" rx="268" ry="175" fill="url(#tk-atm)" />

      {/* Outer boundary line */}
      <ellipse cx="290" cy="205" rx={200 + tubeW / 2} ry={100 + tubeW / 4}
        fill="none" stroke={pc} strokeWidth="1" strokeOpacity="0.22" />

      {/* Tube body glow */}
      <ellipse cx="290" cy="205" rx="200" ry="100"
        fill="none" stroke={pc} strokeWidth={tubeW + 16} strokeOpacity="0.07"
        filter="url(#tk-sglow)" />

      {/* Tube body */}
      <ellipse cx="290" cy="205" rx="200" ry="100"
        fill="none" stroke={pc} strokeWidth={tubeW} strokeOpacity={0.28 + quality * 0.38} />

      {/* Tube bright edge */}
      <ellipse cx="290" cy="205" rx="200" ry="100"
        fill="none" stroke={pc} strokeWidth="3.5" strokeOpacity={glow}
        filter="url(#tk-glow)" />

      {/* Inner boundary */}
      <ellipse cx="290" cy="205" rx={200 - tubeW / 2} ry={100 - tubeW / 4}
        fill="none" stroke={pc} strokeWidth="1" strokeOpacity="0.18" />

      {/* Toroidal field lines (dashed concentric rings) */}
      {[-16, -8, 0, 8, 16].map((d, i) => (
        <ellipse key={i} cx="290" cy={205 + d * 0.4}
          rx={200 + d} ry={100 + d * 0.38}
          fill="none" stroke={C.cyan} strokeWidth="0.8"
          strokeOpacity={(0.07 + (tor / 15) * 0.22) * glow}
          strokeDasharray="9 14" />
      ))}

      {/* Poloidal field lines (small ellipses around tube) */}
      {Array.from({ length: 12 }, (_, i) => {
        const ang = (i / 12) * Math.PI * 2;
        const cx = 290 + Math.cos(ang) * 200;
        const cy = 205 + Math.sin(ang) * 100;
        const deg = (i / 12) * 360 + 90;
        const sc = 0.5 + Math.abs(Math.cos(ang)) * 0.35;
        const op = (0.12 + (pol / 5) * 0.28) * glow;
        return (
          <ellipse key={i} cx={cx} cy={cy}
            rx={22 * sc} ry={34}
            fill="none" stroke={C.blue}
            strokeWidth="1.5" strokeOpacity={op}
            transform={`rotate(${deg},${cx},${cy})`} />
        );
      })}

      {/* Label strip */}
      <text x="290" y="50" textAnchor="middle"
        fill={C.textSec} fontSize="10.5"
        fontFamily="'JetBrains Mono', monospace" letterSpacing="2.5">
        TOKAMAK CROSS-SECTION  ·  MAGNETIC CONFINEMENT
      </text>

      {/* Callout: plasma core */}
      <line x1="220" y1="200" x2="165" y2="148"
        stroke={C.textSec} strokeWidth="0.7" strokeDasharray="3 3" />
      <text x="160" y="143" textAnchor="end"
        fill={pc} fontSize="10" fontFamily="'JetBrains Mono', monospace">PLASMA CORE</text>

      {/* Callout: coils */}
      <line x1="486" y1="205" x2="520" y2="168"
        stroke={C.textSec} strokeWidth="0.7" strokeDasharray="3 3" />
      <text x="524" y="164" textAnchor="start"
        fill={C.blue} fontSize="10" fontFamily="'JetBrains Mono', monospace">FIELD COILS</text>

      {/* Live readout */}
      <text x="290" y="330" textAnchor="middle"
        fill={pc} fontSize="13"
        fontFamily="'JetBrains Mono', monospace" fontWeight="600">
        {temp}M°C  ·  {dens}×10²⁰/m³  ·  {tor}T
      </text>
    </svg>
  );
}

// ─── Idle Tokamak SVG (attract screen only) ──────────────────────────────────
function IdleTokamakSVG() {
  // Center (310,255), major radius 235h / 118v, tube ~50px wide
  const torusPath =
    "M 545 255 A 235 118 0 0 1 310 373 A 235 118 0 0 1 75 255 A 235 118 0 0 1 310 137 A 235 118 0 0 1 545 255";

  const particles = [
    { sz: 5,   col: "#00E5FF", dur: "3.6s", begin: "0s"    },
    { sz: 3.5, col: "#ffffff", dur: "3.0s", begin: "-0.35s" },
    { sz: 4.5, col: "#00E5FF", dur: "4.2s", begin: "-0.72s" },
    { sz: 3,   col: "#3B82F6", dur: "3.8s", begin: "-1.15s" },
    { sz: 5,   col: "#00E5FF", dur: "3.3s", begin: "-1.58s" },
    { sz: 3.5, col: "#ffffff", dur: "4.7s", begin: "-2.00s" },
    { sz: 3,   col: "#3B82F6", dur: "3.2s", begin: "-2.55s" },
    { sz: 4,   col: "#00E5FF", dur: "4.0s", begin: "-3.10s" },
    { sz: 3.5, col: "#ffffff", dur: "3.5s", begin: "-3.60s" },
    { sz: 4.5, col: "#3B82F6", dur: "4.4s", begin: "-0.90s" },
  ];

  return (
    <svg viewBox="0 0 620 510" className="w-full" style={{ maxHeight: 470, overflow: "visible" }}>
      <defs>
        <filter id="i-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="i-sglow" x="-90%" y="-90%" width="280%" height="280%">
          <feGaussianBlur stdDeviation="24" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="i-pglow" x="-400%" y="-400%" width="900%" height="900%">
          <feGaussianBlur stdDeviation="4.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="i-atm" cx="50%" cy="50%">
          <stop offset="0%"   stopColor="#00E5FF" stopOpacity="0.20" />
          <stop offset="30%"  stopColor="#3B82F6" stopOpacity="0.10" />
          <stop offset="65%"  stopColor="#050A12" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#050A12" stopOpacity="0"    />
        </radialGradient>
        {/* Hidden torus path for particle animateMotion */}
        <path id="i-torus-path" d={torusPath} />
      </defs>

      {/* Wide atmosphere halo */}
      <ellipse cx="310" cy="255" rx="308" ry="248" fill="url(#i-atm)" />

      {/* ── Magnetic field arcs (external field topology) ───────────────────── */}
      {/* Top-loop arcs — three nested curves arching above the torus */}
      {[
        { cp: 22,  dx: 0,  op: 0.22, delay: "0s" },
        { cp: 68,  dx: 35, op: 0.17, delay: "1.2s" },
        { cp: 110, dx: 68, op: 0.12, delay: "2.4s" },
      ].map(({ cp, dx, op, delay }, i) => (
        <path key={`ta-${i}`}
          d={`M ${75 + dx} 255 Q 310 ${cp} ${545 - dx} 255`}
          fill="none" stroke="#3B82F6" strokeWidth={1.4 - i * 0.25}
          style={{ opacity: op, animation: `field-breathe 5s ease-in-out ${delay} infinite` }} />
      ))}
      {/* Bottom-loop arcs */}
      {[
        { cp: 490, dx: 0,  op: 0.22, delay: "0.6s" },
        { cp: 444, dx: 35, op: 0.17, delay: "1.8s" },
        { cp: 400, dx: 68, op: 0.12, delay: "3.0s" },
      ].map(({ cp, dx, op, delay }, i) => (
        <path key={`ba-${i}`}
          d={`M ${75 + dx} 255 Q 310 ${cp} ${545 - dx} 255`}
          fill="none" stroke="#3B82F6" strokeWidth={1.4 - i * 0.25}
          style={{ opacity: op, animation: `field-breathe 5s ease-in-out ${delay} infinite` }} />
      ))}

      {/* ── Pulsing halo rings (scale from torus center) ─────────────────────── */}
      <g transform="translate(310,255)">
        {[0, 1.17, 2.33].map((delay, i) => (
          <ellipse key={i} cx="0" cy="0" rx="235" ry="118"
            fill="none" stroke="#00E5FF" strokeWidth={2 - i * 0.45}
            style={{ animation: `idle-ring-pulse 3.5s ease-out ${delay}s infinite` }} />
        ))}
      </g>

      {/* ── Torus tube layers ────────────────────────────────────────────────── */}
      {/* Deep bloom */}
      <ellipse cx="310" cy="255" rx="235" ry="118"
        fill="none" stroke="#00E5FF" strokeWidth="78" strokeOpacity="0.045"
        filter="url(#i-sglow)" />
      {/* Soft outer tube */}
      <ellipse cx="310" cy="255" rx="235" ry="118"
        fill="none" stroke="#00E5FF" strokeWidth="54" strokeOpacity="0.13" />
      {/* Mid luminous tube */}
      <ellipse cx="310" cy="255" rx="235" ry="118"
        fill="none" stroke="#00E5FF" strokeWidth="36" strokeOpacity="0.30"
        filter="url(#i-glow)" />
      {/* Inner hot core */}
      <ellipse cx="310" cy="255" rx="235" ry="118"
        fill="none" stroke="#00E5FF" strokeWidth="16" strokeOpacity="0.55"
        filter="url(#i-glow)" />
      {/* Crisp bright edge */}
      <ellipse cx="310" cy="255" rx="235" ry="118"
        fill="none" stroke="#00E5FF" strokeWidth="3.5" strokeOpacity="1"
        filter="url(#i-glow)" />

      {/* Outer boundary hairline */}
      <ellipse cx="310" cy="255" rx="285" ry="143"
        fill="none" stroke="#00E5FF" strokeWidth="0.7" strokeOpacity="0.14" />
      {/* Inner boundary hairline */}
      <ellipse cx="310" cy="255" rx="188" ry="94"
        fill="none" stroke="#00E5FF" strokeWidth="0.7" strokeOpacity="0.18" />

      {/* ── Toroidal field-line dashes (concentric ellipses inside tube) ──────── */}
      {[-24, -12, 0, 12, 24].map((d, i) => (
        <ellipse key={i} cx="310" cy={255 + d * 0.42}
          rx={235 + d} ry={118 + d * 0.42}
          fill="none" stroke="#00E5FF" strokeWidth="0.75"
          strokeOpacity={0.16 - Math.abs(d) * 0.003}
          strokeDasharray="11 19" />
      ))}

      {/* ── Poloidal cross-section ellipses (around tube circumference) ─────── */}
      {Array.from({ length: 18 }, (_, i) => {
        const ang = (i / 18) * Math.PI * 2;
        const cx = 310 + Math.cos(ang) * 235;
        const cy = 255 + Math.sin(ang) * 118;
        const deg = (i / 18) * 360 + 90;
        const sc = 0.40 + Math.abs(Math.cos(ang)) * 0.48;
        const op = 0.20 + Math.abs(Math.sin(ang)) * 0.10;
        return (
          <ellipse key={i} cx={cx} cy={cy}
            rx={28 * sc} ry={44}
            fill="none" stroke="#3B82F6"
            strokeWidth="1.3" strokeOpacity={op}
            transform={`rotate(${deg},${cx},${cy})`} />
        );
      })}

      {/* ── Plasma particles travelling around the torus ─────────────────────── */}
      {particles.map(({ sz, col, dur, begin }, i) => (
        <circle key={i} r={sz} fill={col} filter="url(#i-pglow)">
          <animateMotion dur={dur} repeatCount="indefinite" begin={begin}>
            <mpath href="#i-torus-path" />
          </animateMotion>
        </circle>
      ))}

      {/* ── Bottom caption ───────────────────────────────────────────────────── */}
      <text x="310" y="498" textAnchor="middle"
        fill="#94A3B8" fontSize="10"
        fontFamily="'JetBrains Mono', monospace" letterSpacing="3">
        MAGNETIC CONFINEMENT  ·  TOKAMAK CONFIGURATION  ·  100M °C
      </text>
    </svg>
  );
}

// ─── Reactor Diagram SVG (Screen 3) ──────────────────────────────────────────
function ReactorDiagramSVG({ selected }: { selected: string | null }) {
  const meta: Record<string, { num: string; color: string; dotX: number; dotY: number; labelX: number; labelY: number; anchor: string; shortName: string }> = {
    plasma:   { num: "01", color: "#FF8A3D", dotX: 310, dotY: 112, labelX: 310, labelY: 46,  anchor: "middle", shortName: "PLASMA" },
    coils:    { num: "02", color: "#3B82F6", dotX: 508, dotY: 210, labelX: 556, labelY: 198, anchor: "start",  shortName: "COILS" },
    vessel:   { num: "03", color: "#00E5FF", dotX: 436, dotY: 130, labelX: 484, labelY: 62,  anchor: "start",  shortName: "VESSEL" },
    divertor: { num: "04", color: "#FACC15", dotX: 310, dotY: 310, labelX: 310, labelY: 370, anchor: "middle", shortName: "DIVERTOR" },
    heating:  { num: "05", color: "#22C55E", dotX: 120, dotY: 150, labelX: 8,   labelY: 136, anchor: "start",  shortName: "HEATING" },
  };

  const tubeW = 44;
  const activeColor = selected ? (meta[selected]?.color ?? "#00E5FF") : "#00E5FF";

  return (
    <svg viewBox="0 0 620 390" className="w-full" style={{ maxHeight: 278, overflow: "visible" }}>
      <defs>
        <filter id="rd-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="rd-sglow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="16" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="rd-dot" x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="rd-atm" cx="50%" cy="54%">
          <stop offset="0%" stopColor={activeColor} stopOpacity="0.18"/>
          <stop offset="55%" stopColor={activeColor} stopOpacity="0.05"/>
          <stop offset="100%" stopColor="#050A12" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Background atmosphere */}
      <ellipse cx="310" cy="215" rx="295" ry="195" fill="url(#rd-atm)"/>

      {/* ── Selected-part highlight overlay ── */}
      {selected === "plasma" && (
        <ellipse cx="310" cy="210" rx="200" ry="100"
          fill="none" stroke="#FF8A3D" strokeWidth={tubeW + 12}
          strokeOpacity="0.25" filter="url(#rd-sglow)"/>
      )}
      {selected === "coils" && Array.from({ length: 14 }, (_, i) => {
        const ang = (i / 14) * Math.PI * 2;
        const cx = 310 + Math.cos(ang) * 200;
        const cy = 210 + Math.sin(ang) * 100;
        const deg = (i / 14) * 360 + 90;
        const sc = 0.38 + Math.abs(Math.cos(ang)) * 0.48;
        return (
          <ellipse key={i} cx={cx} cy={cy} rx={30 * sc} ry={48}
            fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeOpacity="0.65"
            transform={`rotate(${deg},${cx},${cy})`} filter="url(#rd-glow)"/>
        );
      })}
      {selected === "vessel" && <>
        <ellipse cx="310" cy="210" rx={200 + tubeW / 2 + 14} ry={100 + tubeW / 4 + 7}
          fill="none" stroke="#00E5FF" strokeWidth="2.5" strokeOpacity="0.70" filter="url(#rd-glow)"/>
        <ellipse cx="310" cy="210" rx={200 - tubeW / 2 - 14} ry={100 - tubeW / 4 - 7}
          fill="none" stroke="#00E5FF" strokeWidth="2" strokeOpacity="0.50" filter="url(#rd-glow)"/>
      </>}
      {selected === "divertor" && (
        <path d={`M ${310 - 200} 210 A 200 100 0 0 0 ${310 + 200} 210`}
          fill="none" stroke="#FACC15" strokeWidth={tubeW + 10}
          strokeOpacity="0.38" filter="url(#rd-sglow)" strokeLinecap="round"/>
      )}
      {selected === "heating" && [
        [62, 170, 165, 196],
        [55, 210, 160, 210],
        [62, 250, 165, 224],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="#22C55E" strokeWidth="2.5" strokeOpacity="0.85"
          strokeDasharray="7 5" filter="url(#rd-glow)"/>
      ))}

      {/* ── Torus base ── */}
      <ellipse cx="310" cy="210" rx="200" ry="100"
        fill="none" stroke={activeColor} strokeWidth={tubeW + 18} strokeOpacity="0.06"
        filter="url(#rd-sglow)"/>
      <ellipse cx="310" cy="210" rx="200" ry="100"
        fill="none" stroke={activeColor} strokeWidth={tubeW} strokeOpacity="0.26"/>
      <ellipse cx="310" cy="210" rx="200" ry="100"
        fill="none" stroke={activeColor} strokeWidth="3.5" strokeOpacity="0.92"
        filter="url(#rd-glow)"/>
      {/* Boundary hairlines */}
      <ellipse cx="310" cy="210" rx={200 + tubeW / 2} ry={100 + tubeW / 4}
        fill="none" stroke={activeColor} strokeWidth="0.8" strokeOpacity="0.22"/>
      <ellipse cx="310" cy="210" rx={200 - tubeW / 2} ry={100 - tubeW / 4}
        fill="none" stroke={activeColor} strokeWidth="0.8" strokeOpacity="0.18"/>
      {/* Field dashes */}
      {[-16, -8, 0, 8, 16].map((d, i) => (
        <ellipse key={i} cx="310" cy={210 + d * 0.40}
          rx={200 + d} ry={100 + d * 0.40}
          fill="none" stroke={activeColor} strokeWidth="0.7"
          strokeOpacity="0.10" strokeDasharray="10 18"/>
      ))}

      {/* ── Annotation dots + labels ── */}
      {Object.entries(meta).map(([key, { num, color, dotX, dotY, labelX, labelY, anchor, shortName }]) => {
        const isSel = selected === key;
        const dotR = isSel ? 13 : 8;
        return (
          <g key={key}>
            {/* Connector line */}
            <line x1={dotX} y1={dotY} x2={labelX} y2={labelY - 2}
              stroke={color} strokeWidth={isSel ? 1.5 : 0.8}
              strokeOpacity={isSel ? 0.90 : 0.32} strokeDasharray="4 6"/>
            {/* Outer glow ring on selected */}
            {isSel && (
              <circle cx={dotX} cy={dotY} r={dotR + 8}
                fill={color} fillOpacity="0.12"
                stroke={color} strokeWidth="1" strokeOpacity="0.45"/>
            )}
            {/* Dot */}
            <circle cx={dotX} cy={dotY} r={dotR}
              fill={color} fillOpacity={isSel ? 1 : 0.52}
              filter={isSel ? "url(#rd-dot)" : undefined}/>
            {/* Number in dot */}
            <text x={dotX} y={dotY + 4.5} textAnchor="middle"
              fill="#050A12" fontSize={isSel ? "8.5" : "7.5"}
              fontFamily="'JetBrains Mono', monospace" fontWeight="700">
              {num}
            </text>
            {/* Label */}
            <text x={labelX} y={labelY} textAnchor={anchor}
              fill={color} fillOpacity={isSel ? 1.0 : 0.48}
              fontSize={isSel ? "10.5" : "9.5"}
              fontFamily="'JetBrains Mono', monospace"
              fontWeight={isSel ? "700" : "400"}
              letterSpacing="1.8">
              {num} · {shortName}
            </text>
          </g>
        );
      })}

      {/* Caption */}
      <text x="310" y="27" textAnchor="middle"
        fill="#94A3B8" fontSize="9"
        fontFamily="'JetBrains Mono', monospace" letterSpacing="2.5">
        TOKAMAK  ·  ANNOTATED SCHEMATIC
      </text>
    </svg>
  );
}

// ─── Gauge Ring ───────────────────────────────────────────────────────────────
function GaugeRing({ value, max, label, color, sz = 110 }: {
  value: number; max: number; label: string; color: string; sz?: number;
}) {
  const pct = Math.min(value / max, 1);
  const r = 38; const circ = 2 * Math.PI * r;
  const arc = circ * 0.75 * pct;
  const offset = circ * 0.25;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={sz} height={sz} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#0D1929" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9"
          strokeDasharray={`${arc} ${circ}`}
          strokeDashoffset={-offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 0.6s ease", transform: "rotate(-225deg)", transformOrigin: "50px 50px" }} />
        <text x="50" y="55" textAnchor="middle"
          fill={color} fontSize="17" fontWeight="700"
          fontFamily="'JetBrains Mono', monospace">
          {Math.round(pct * 100)}
        </text>
      </svg>
      <span className="text-center text-xs leading-tight px-1"
        style={{ color: C.textSec, fontFamily: "Inter" }}>{label}</span>
    </div>
  );
}

// ─── Kiosk Slider ─────────────────────────────────────────────────────────────
function KioskSlider({ value, min, max, step, onChange, color = C.cyan }: {
  value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; color?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="relative w-full flex items-center" style={{ height: 56 }}>
      <div className="absolute w-full rounded-full" style={{ height: 10, background: "#0D1929" }} />
      <div className="absolute rounded-full" style={{
        height: 10, width: `${pct}%`,
        background: `linear-gradient(to right, ${C.blue}, ${color})`,
        transition: "width 0.1s ease",
      }} />
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="absolute w-full cursor-pointer opacity-0"
        style={{ height: 56, zIndex: 10 }} />
      <div className="absolute rounded-full border-2 pointer-events-none"
        style={{
          width: 26, height: 26,
          left: `calc(${pct}% - 13px)`,
          background: color, borderColor: color,
          boxShadow: `0 0 14px ${color}, 0 0 28px ${color}40`,
          transition: "left 0.1s ease",
        }} />
    </div>
  );
}

// ─── Fusion Slider (Screen 4) — shows optimal zone band on track ──────────────
function FusionSlider({
  value, min, max, step, onChange, color, optMin, optMax,
}: {
  value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; color: string; optMin: number; optMax: number;
}) {
  const pct     = ((value  - min) / (max - min)) * 100;
  const oMinPct = ((optMin - min) / (max - min)) * 100;
  const oMaxPct = ((optMax - min) / (max - min)) * 100;
  const oCtrPct = (oMinPct + oMaxPct) / 2;

  return (
    <div className="relative w-full select-none" style={{ height: 66 }}>
      {/* "★ TARGET" label above optimal centre */}
      <div className="absolute pointer-events-none" style={{
        top: 0, left: `${oCtrPct}%`, transform: "translateX(-50%)",
        fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
        color: C.green, letterSpacing: 1.5, whiteSpace: "nowrap", opacity: 0.85,
      }}>★ TARGET</div>

      {/* Track background */}
      <div className="absolute" style={{
        height: 14, top: 26, left: 0, right: 0,
        borderRadius: 7, background: "#0D1929",
      }}/>

      {/* Optimal zone band */}
      <div className="absolute pointer-events-none" style={{
        height: 14, top: 26,
        left: `${oMinPct}%`, width: `${oMaxPct - oMinPct}%`,
        borderRadius: 7,
        background: "rgba(34,197,94,0.20)",
        border: "1px solid rgba(34,197,94,0.50)",
      }}/>

      {/* Optimal centre tick */}
      <div className="absolute pointer-events-none" style={{
        width: 3, height: 22, top: 22,
        left: `calc(${oCtrPct}% - 1.5px)`,
        background: C.green, borderRadius: 2, opacity: 0.80,
      }}/>

      {/* Value fill */}
      <div className="absolute pointer-events-none" style={{
        height: 14, top: 26, left: 0,
        width: `${Math.min(pct, 100)}%`,
        borderRadius: 7,
        background: `linear-gradient(to right, ${C.blue}55, ${color}cc)`,
        transition: "width 0.08s ease",
      }}/>

      {/* Handle */}
      <div className="absolute pointer-events-none" style={{
        width: 40, height: 40, top: 13,
        left: `calc(${pct}% - 20px)`,
        borderRadius: "50%",
        background: color,
        border: "3px solid rgba(255,255,255,0.22)",
        boxShadow: `0 0 18px ${color}99, 0 0 36px ${color}44`,
        transition: "left 0.08s ease",
      }}/>

      {/* Native range (invisible, full area for touch) */}
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="absolute w-full cursor-pointer opacity-0"
        style={{ height: 66, top: 0, zIndex: 10 }}/>
    </div>
  );
}

// ─── Panel card ───────────────────────────────────────────────────────────────
function Panel({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  return (
    <div className={`relative rounded-xl ${className}`} style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      ...style,
    }}>
      {/* Corner brackets */}
      <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-xl"
        style={{ borderColor: C.cyan }} />
      <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr-xl"
        style={{ borderColor: C.cyan }} />
      <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl-xl"
        style={{ borderColor: C.cyan }} />
      <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-xl"
        style={{ borderColor: C.cyan }} />
      {children}
    </div>
  );
}

// ─── Status chip ──────────────────────────────────────────────────────────────
function Chip({ label, type }: { label: string; type: "good" | "warn" | "bad" | "info" }) {
  const m = {
    good: { bg: "rgba(34,197,94,0.14)", bc: C.green, tc: C.green },
    warn: { bg: "rgba(250,204,21,0.14)", bc: C.yellow, tc: C.yellow },
    bad:  { bg: "rgba(239,68,68,0.14)", bc: C.red, tc: C.red },
    info: { bg: "rgba(0,229,255,0.10)", bc: C.cyan, tc: C.cyan },
  }[type];
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border"
      style={{ background: m.bg, borderColor: m.bc, color: m.tc, fontFamily: "'JetBrains Mono', monospace" }}>
      {label}
    </span>
  );
}

// ─── Big CTA button ───────────────────────────────────────────────────────────
function CtaBtn({ onClick, children, color = C.cyan, disabled = false }: {
  onClick: () => void; children: React.ReactNode; color?: string; disabled?: boolean;
}) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="flex items-center justify-center gap-3 rounded-2xl font-semibold tracking-wide transition-all active:scale-95 disabled:opacity-40"
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        background: disabled ? "#0D1929" : `${color}22`,
        border: `2px solid ${disabled ? "#1E3A5F" : color}`,
        color: disabled ? C.textSec : color,
        boxShadow: disabled ? "none" : `0 0 24px ${color}44`,
        fontSize: 18, padding: "18px 36px",
        minHeight: 64,
      }}>
      {children}
    </button>
  );
}

// ─── Language toggle ──────────────────────────────────────────────────────────
function LangBtn({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  const t = T[lang];
  return (
    <button onClick={onToggle}
      className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium border transition-all active:scale-95"
      style={{
        fontFamily: "Inter, sans-serif",
        background: "rgba(0,229,255,0.08)",
        borderColor: C.border, color: C.cyan,
      }}>
      <Globe size={16} /> {t.lang_btn}
    </button>
  );
}

// ─── Screen header ────────────────────────────────────────────────────────────
function Header({ screen, lang, onToggleLang }: { screen: number; lang: Lang; onToggleLang: () => void }) {
  const t = T[lang];
  const steps = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const stepIdx = steps.indexOf(screen);
  return (
    <div className="flex items-center justify-between px-6 py-3 flex-shrink-0"
      style={{ borderBottom: `1px solid ${C.border}`, background: `${C.surface}cc` }}>
      {/* Branding */}
      <div className="flex items-center gap-3">
        <Atom size={20} color={C.cyan} />
        <span className="hidden sm:block text-sm font-medium" style={{ color: C.textSec, fontFamily: "Inter" }}>
          {t.sim_badge}
        </span>
      </div>
      {/* Step progress */}
      <div className="flex items-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className="rounded-full transition-all"
            style={{
              width: screen === s ? 24 : 7, height: 7,
              background: i <= stepIdx ? C.cyan : "#1E3A5F",
              transition: "all 0.3s ease",
            }} />
        ))}
      </div>
      <LangBtn lang={lang} onToggle={onToggleLang} />
    </div>
  );
}

// ─── Nav bar ──────────────────────────────────────────────────────────────────
function NavBar({ onBack, onNext, nextLabel, nextIcon, nextColor, nextDisabled = false }: {
  onBack: () => void; onNext: () => void; nextLabel: string;
  nextIcon?: React.ReactNode; nextColor?: string; nextDisabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 px-6 pb-6 pt-4 flex-shrink-0">
      <button onClick={onBack}
        className="flex items-center gap-2 rounded-xl px-5 py-4 font-medium border transition-all active:scale-95 flex-shrink-0"
        style={{
          fontFamily: "'Space Grotesk', sans-serif", fontSize: 16,
          background: "rgba(148,163,184,0.08)", borderColor: "#1E3A5F",
          color: C.textSec, minHeight: 60,
        }}>
        <ChevronLeft size={20} />
      </button>
      <CtaBtn onClick={onNext} color={nextColor} disabled={nextDisabled}>
        {nextLabel} {nextIcon}
      </CtaBtn>
    </div>
  );
}

// ─── Custom chart tooltip ─────────────────────────────────────────────────────
const ChartTip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2 text-sm border"
      style={{ background: C.surface2, borderColor: C.border, color: C.cyan,
        fontFamily: "'JetBrains Mono', monospace" }}>
      {payload[0].value}%
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState(1);
  const [lang, setLang] = useState<Lang>("en");
  const [temp, setTemp] = useState(50);
  const [dens, setDens] = useState(3);
  const [fuel, setFuel] = useState(50);
  const [tor, setTor] = useState(5);
  const [pol, setPol] = useState(2);
  const [stabData, setStabData] = useState<{ t: number; v: number }[]>([]);
  const [stabReady, setStabReady] = useState(false);
  const [fusionResult, setFusionResult] = useState<FusionResult>(null);
  const [selectedPart, setSelectedPart] = useState<string | null>("plasma");
  const intRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const t = T[lang];
  const quality = calcQuality(temp, dens, tor, pol, fuel);
  const confPct = Math.round(quality * 100);
  const pc = plasmaColor(temp);

  // Stability simulation
  useEffect(() => {
    if (screen !== 6) return;
    setStabData([]);
    setStabReady(false);
    let i = 0;
    intRef.current = setInterval(() => {
      const base = quality * 100;
      const noise = (Math.random() - 0.5) * 14;
      const wave = Math.sin(i * 0.45) * 7;
      const v = Math.max(4, Math.min(99, base + noise + wave));
      setStabData(prev => [...prev, { t: i, v: Math.round(v) }]);
      i++;
      if (i >= 28) {
        clearInterval(intRef.current!);
        setStabReady(true);
      }
    }, 110);
    return () => { if (intRef.current) clearInterval(intRef.current); };
  }, [screen]);

  const handleReset = () => {
    setScreen(1); setTemp(50); setDens(3); setFuel(50);
    setTor(5); setPol(2); setStabData([]); setStabReady(false); setFusionResult(null); setSelectedPart("plasma");
  };

  const handleAttemptFusion = () => {
    setScreen(7);
  };

  const handleInitiateFusion = () => {
    const avg = stabData.length > 0
      ? stabData.reduce((s, d) => s + d.v, 0) / stabData.length : 0;
    setFusionResult(avg > 60 ? "achieved" : "unstable");
    setScreen(8);
  };

  const go = (s: number) => setScreen(s);
  const toggleLang = () => setLang(l => l === "en" ? "bn" : "en");

  // Derived metrics for screen 6
  const betaVal = Math.round(confPct * 0.78);
  const disruptRisk = Math.round((1 - quality) * 100);
  const confTime = (quality * 8.2).toFixed(1);
  const qFactor = (quality * 1.8).toFixed(2);

  const parts = t.s3_parts as Record<string, { label: string; desc: string }>;

  const GLOBAL_CSS = `
    @keyframes plasma-pulse { 0%,100%{opacity:.55;transform:scale(1)} 50%{opacity:1;transform:scale(1.04)} }
    @keyframes idle-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
    @keyframes idle-cta { 0%,100%{box-shadow:0 0 32px #00E5FF55,0 0 64px #00E5FF22} 50%{box-shadow:0 0 72px #00E5FFaa,0 0 120px #00E5FF55} }
    @keyframes star-twinkle { 0%,100%{opacity:.3} 50%{opacity:1} }
    @keyframes scan { 0%{transform:translateY(-60px)} 100%{transform:translateY(100vh)} }
    @keyframes count-up { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes success-ring { 0%{transform:scale(0.7);opacity:0} 60%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }
    @keyframes disruption { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-4px)} 40%,80%{transform:translateX(4px)} }
    @keyframes idle-ring-pulse { 0%{opacity:.4;transform:scale(1)} 100%{opacity:0;transform:scale(1.68)} }
    @keyframes field-breathe { 0%,100%{opacity:.7} 50%{opacity:1} }
    @keyframes torus-breathe { 0%,100%{filter:brightness(.9) drop-shadow(0 0 18px #00E5FF44)} 50%{filter:brightness(1.06) drop-shadow(0 0 48px #00E5FF88)} }
    @keyframes cta-enter { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes meter-fill { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes particle-rise { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-48px) scale(0.3)} }
  @keyframes success-flash { 0%,100%{opacity:0.06} 50%{opacity:0.18} }
    input[type=range]::-webkit-slider-thumb{appearance:none;width:0;height:0}
    input[type=range]::-moz-range-thumb{appearance:none;width:0;height:0;border:none}
    ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#0B1422} ::-webkit-scrollbar-thumb{background:#1E3A5F;border-radius:4px}
  `;

  // ── Screen 1: Idle / Attract ─────────────────────────────────────────────────
  const Screen1 = () => (
    <div className="relative flex flex-col min-h-screen overflow-hidden select-none"
      style={{ background: C.bg }}>
      <style>{GLOBAL_CSS}</style>

      {/* ── Starfield (deterministic positions, no flicker on re-render) ─────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 80 }, (_, i) => {
          const x   = ((i * 127.3 + 47)  % 100).toFixed(2);
          const y   = ((i * 73.7  + 19)  % 100).toFixed(2);
          const sz  = (i % 3) + 1;
          const op  = (0.08 + (i % 5) * 0.07).toFixed(2);
          const dur = 2 + (i % 4);
          const del = ((i * 0.31) % 5).toFixed(2);
          return (
            <div key={i} className="absolute rounded-full" style={{
              width: sz, height: sz,
              left: `${x}%`, top: `${y}%`,
              background: i % 9 === 0 ? "#00E5FF" : "#ffffff",
              opacity: Number(op),
              animation: `star-twinkle ${dur}s ease-in-out ${del}s infinite`,
            }} />
          );
        })}
      </div>

      {/* ── Subtle tech grid ─────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: [
          "linear-gradient(rgba(0,229,255,0.022) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(0,229,255,0.022) 1px, transparent 1px)",
        ].join(","),
        backgroundSize: "64px 64px",
      }} />

      {/* ── Scan line ────────────────────────────────────────────────────────── */}
      <div className="absolute inset-x-0 h-px pointer-events-none"
        style={{ background: `linear-gradient(to right, transparent, ${C.cyan}55, transparent)`,
          animation: "scan 9s linear infinite" }} />

      {/* ── Top bar ──────────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex items-start justify-between px-7 pt-6 flex-shrink-0">
        {/* Left: reactor identity */}
        <div className="flex flex-col gap-0.5">
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
            letterSpacing: 4, color: C.textSec }}>FUSION REACTOR</p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
            letterSpacing: 4, color: C.textSec }}>CONFINEMENT</p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8.5,
            letterSpacing: 2, color: `${C.textSec}66`, marginTop: 2 }}>
            100M°C PLASMA TORUS CONTROLLER
          </p>
        </div>
        {/* Right: sim badge + lang toggle */}
        <div className="flex flex-col items-end gap-2">
          <LangBtn lang={lang} onToggle={toggleLang} />
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 border"
            style={{ background: "rgba(0,229,255,0.07)", borderColor: `${C.cyan}44`,
              color: C.cyan, fontFamily: "'JetBrains Mono', monospace", fontSize: 9.5, letterSpacing: 2 }}>
            <span style={{ width: 6, height: 6, background: C.green, borderRadius: "50%", display: "inline-block",
              animation: "star-twinkle 1.8s ease-in-out infinite" }} />
            {t.sim_badge}
          </div>
        </div>
      </div>

      {/* ── Central torus ────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-3 min-h-0"
        style={{ animation: "torus-breathe 5s ease-in-out infinite" }}>
        <IdleTokamakSVG />
      </div>

      {/* ── Bottom content ───────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 pb-10 gap-4 flex-shrink-0">

        {/* Main headline */}
        <h1 className="font-extrabold leading-none"
          style={{ fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(22px, 4.2vw, 52px)", color: C.textPri,
            lineHeight: 1.08, letterSpacing: "-0.02em" }}>
          CAN YOU CONTROL<br />
          <span style={{ color: C.cyan }}>100 MILLION °C</span><br />
          PLASMA?
        </h1>

        {/* Supporting text */}
        <p style={{ fontFamily: "Inter, sans-serif",
          fontSize: "clamp(13px, 1.6vw, 17px)", color: C.textSec,
          maxWidth: 440, lineHeight: 1.65 }}>
          {t.s1_hint}
        </p>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap justify-center">
          {[t.s1_tag1, t.s1_tag2, t.s1_tag3].map((tag: string) => (
            <Chip key={tag} label={tag} type="info" />
          ))}
        </div>

        {/* Primary CTA — large, glowing, unmissable */}
        <button onClick={() => go(2)}
          className="w-full max-w-md rounded-2xl font-extrabold tracking-widest transition-all active:scale-95 relative overflow-hidden"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(17px, 2.4vw, 24px)",
            padding: "22px 48px",
            minHeight: 80,
            background: `linear-gradient(135deg, rgba(0,229,255,0.12) 0%, rgba(59,130,246,0.20) 100%)`,
            border: `2.5px solid ${C.cyan}`,
            color: C.cyan,
            animation: "idle-cta 2.8s ease-in-out infinite",
          }}>
          {/* Inner shine line */}
          <span className="absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(to right, transparent, ${C.cyan}88, transparent)` }} />
          {t.s1_cta}
        </button>
      </div>
    </div>
  );

  // ── Screen 2: Onboarding ─────────────────────────────────────────────────────
  const Screen2 = () => {
    const cards = [
      {
        num: "01",
        icon: <Thermometer size={38} color={C.orange} />,
        accent: C.orange,
        title: t.s2_c1t,
        stat: t.s2_stat1,
        body: t.s2_c1b,
      },
      {
        num: "02",
        icon: <Atom size={38} color={C.cyan} />,
        accent: C.cyan,
        title: t.s2_c2t,
        stat: t.s2_stat2,
        body: t.s2_c2b,
      },
      {
        num: "03",
        icon: <Zap size={38} color={C.green} />,
        accent: C.green,
        title: t.s2_c3t,
        stat: t.s2_stat3,
        body: t.s2_c3b,
      },
    ];

    return (
      <div className="flex flex-col flex-1 overflow-y-auto">

        {/* ── Title block ────────────────────────────────────────────────────── */}
        <div className="px-6 pt-5 pb-4 flex-shrink-0">
          {/* Step divider */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1"
              style={{ background: `linear-gradient(to right, ${C.cyan}55, transparent)` }} />
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10, letterSpacing: 3, color: C.cyan,
            }}>
              {t.s2_step}
            </span>
            <div className="h-px flex-1"
              style={{ background: `linear-gradient(to left, ${C.cyan}55, transparent)` }} />
          </div>

          <h2 className="font-bold leading-tight mb-2" style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(20px, 3.8vw, 32px)",
            color: C.textPri, letterSpacing: "-0.01em",
          }}>
            {t.s2_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 15, color: C.textSec, lineHeight: 1.5 }}>
            {t.s2_intro}
          </p>
        </div>

        {/* ── Cards ──────────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-3 px-6 pb-4" style={{ flex: 1 }}>
          {cards.map(({ num, icon, accent, title, stat, body }) => (
            <div key={num}
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: C.surface,
                border: `1px solid ${accent}30`,
                flex: 1, minHeight: 120,
              }}>

              {/* Left accent bar */}
              <div className="absolute left-0 inset-y-0 w-[3px]"
                style={{ background: `linear-gradient(to bottom, ${accent}dd, ${accent}55)` }} />

              {/* Top-right corner bracket */}
              <span className="absolute top-0 right-0 w-5 h-5 border-t border-r rounded-tr-2xl"
                style={{ borderColor: `${accent}44` }} />
              {/* Bottom-right corner bracket */}
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r rounded-br-2xl"
                style={{ borderColor: `${accent}44` }} />

              <div className="flex items-start gap-5 px-5 py-5 pl-6 h-full">

                {/* Icon + number */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div className="rounded-2xl flex items-center justify-center"
                    style={{
                      width: 76, height: 76,
                      background: `${accent}12`,
                      border: `1.5px solid ${accent}50`,
                      boxShadow: `0 0 24px ${accent}28`,
                    }}>
                    {icon}
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, color: `${accent}88`,
                    fontWeight: 700, letterSpacing: 1,
                  }}>
                    {num}
                  </span>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="font-bold mb-2" style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(15px, 2.4vw, 20px)",
                    color: C.textPri,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}>
                    {title}
                  </h3>

                  {/* Key stat */}
                  <div className="inline-flex items-center gap-2 rounded-lg px-3 py-1 mb-3"
                    style={{
                      background: `${accent}14`,
                      border: `1px solid ${accent}40`,
                    }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: accent }} />
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11, color: accent,
                      fontWeight: 700, letterSpacing: 1,
                    }}>
                      {stat}
                    </span>
                  </div>

                  <p style={{
                    fontFamily: "Inter",
                    fontSize: "clamp(13px, 1.7vw, 15px)",
                    color: C.textSec, lineHeight: 1.65,
                  }}>
                    {body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── Screen 3: Reactor Overview ───────────────────────────────────────────────
  const partKeys = ["plasma", "coils", "vessel", "divertor", "heating"] as const;
  const partColors: Record<string, string> = {
    plasma: C.orange, coils: C.blue, vessel: C.cyan, divertor: C.yellow, heating: C.green,
  };
  const partIcons: Record<string, React.ReactNode> = {
    plasma:   <Thermometer size={20} color={C.orange} />,
    coils:    <Radio size={20} color={C.blue} />,
    vessel:   <Shield size={20} color={C.cyan} />,
    divertor: <Activity size={20} color={C.yellow} />,
    heating:  <Zap size={20} color={C.green} />,
  };
  const partShort: Record<string, string> = {
    plasma: "PLASMA", coils: "COILS", vessel: "VESSEL", divertor: "DIVERTOR", heating: "HEATING",
  };

  const Screen3 = () => (
    <div className="flex flex-col flex-1 overflow-y-auto">
      {/* Title block */}
      <div className="px-6 pt-5 pb-3 flex-shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${C.blue}55, transparent)` }}/>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 3, color: C.blue }}>
            {t.s3_step}
          </span>
          <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${C.blue}55, transparent)` }}/>
        </div>
        <h2 className="font-bold mb-1" style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(20px, 3.8vw, 30px)",
          color: C.textPri, letterSpacing: "-0.01em",
          textTransform: "uppercase",
        }}>
          {t.s3_title}
        </h2>
        <p style={{ fontFamily: "Inter", fontSize: 14, color: C.textSec }}>{t.s3_sub}</p>
      </div>

      {/* Annotated reactor diagram */}
      <div className="px-6 flex-shrink-0">
        <Panel className="flex items-center justify-center overflow-hidden" style={{ minHeight: 240, padding: "8px 4px 4px" }}>
          <ReactorDiagramSVG selected={selectedPart} />
        </Panel>
      </div>

      {/* 5 hotspot buttons */}
      <div className="px-6 pt-3 flex-shrink-0">
        <div className="flex gap-2">
          {partKeys.map((k, i) => {
            const col = partColors[k];
            const isSel = selectedPart === k;
            return (
              <button key={k} onClick={() => setSelectedPart(isSel ? null : k)}
                className="flex-1 flex flex-col items-center gap-1.5 rounded-xl border transition-all active:scale-95"
                style={{
                  paddingTop: 10, paddingBottom: 10,
                  background: isSel ? `${col}1A` : C.surface,
                  borderColor: isSel ? col : C.border,
                  boxShadow: isSel ? `0 0 18px ${col}40` : "none",
                  minHeight: 72,
                }}>
                <span className="flex items-center justify-center w-9 h-9 rounded-lg"
                  style={{ background: `${col}20`, border: `1.5px solid ${col}55` }}>
                  {partIcons[k]}
                </span>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 7.5, letterSpacing: 0.6,
                  color: isSel ? col : C.textSec,
                  fontWeight: isSel ? 700 : 400,
                  textAlign: "center", lineHeight: 1.35,
                }}>
                  {`0${i + 1}`}<br/>{partShort[k]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Info panel + status card */}
      <div className="px-6 pt-3 pb-5 flex gap-3 flex-shrink-0">
        {/* Info panel */}
        <div className="flex-1">
          {selectedPart ? (
            <Panel className="p-4 h-full" style={{ borderColor: `${partColors[selectedPart]}55` }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${partColors[selectedPart]}20`,
                    border: `1.5px solid ${partColors[selectedPart]}55`,
                  }}>
                  {partIcons[selectedPart]}
                </div>
                <h3 className="font-bold" style={{
                  fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: C.textPri,
                  textTransform: "uppercase", letterSpacing: "0.04em",
                }}>
                  {parts[selectedPart].label}
                </h3>
              </div>
              <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, lineHeight: 1.65 }}>
                {parts[selectedPart].desc}
              </p>
            </Panel>
          ) : (
            <Panel className="p-4 h-full flex items-center justify-center" style={{ minHeight: 88 }}>
              <p style={{ fontFamily: "Inter", fontSize: 13, color: `${C.textSec}66`, textAlign: "center" }}>
                Select a component above to learn more
              </p>
            </Panel>
          )}
        </div>

        {/* Status card */}
        <Panel className="p-4 flex-shrink-0" style={{ minWidth: 148, borderColor: `${C.green}44` }}>
          <p className="font-bold mb-3" style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
            color: C.textSec, letterSpacing: 2.2,
          }}>
            {t.s3_status_title}
          </p>
          {[
            { label: t.s3_status_plasma, color: C.orange },
            { label: t.s3_status_conf,   color: C.green  },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }}/>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10, color, letterSpacing: 0.5, fontWeight: 600,
              }}>
                {label}
              </span>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );

  // ── Screen 4: Plasma Control ─────────────────────────────────────────────────
  const Screen4 = () => {
    const tScore = Math.max(0, 1 - Math.abs(temp - 100) / 90);
    const dScore = Math.max(0, 1 - Math.abs(dens - 6)   / 8);
    const fScore = Math.max(0, 1 - Math.abs(fuel - 50)  / 40);
    const readinessPct = Math.round((tScore * 0.50 + dScore * 0.30 + fScore * 0.20) * 100);
    const readColor = readinessPct >= 70 ? C.green : readinessPct >= 40 ? C.yellow : C.red;

    const statusInfo =
      temp  < 60           ? { label: t.s4_hint_cold,    type: "bad"  as const, icon: <AlertTriangle size={15} color={C.red}    /> } :
      temp  > 135          ? { label: t.s4_hint_hot,      type: "warn" as const, icon: <AlertTriangle size={15} color={C.yellow} /> } :
      readinessPct >= 65   ? { label: t.s4_hint_optimal,  type: "good" as const, icon: <CheckCircle   size={15} color={C.green}  /> }
                           : { label: t.s4_hint_near,      type: "warn" as const, icon: <AlertTriangle size={15} color={C.yellow} /> };

    const resetSliders = () => { setTemp(50); setDens(3); setFuel(50); };

    return (
      <div className="flex flex-col flex-1 overflow-y-auto">

        {/* ── Step + title ── */}
        <div className="px-6 pt-5 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${C.orange}55, transparent)` }}/>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 3, color: C.orange }}>
              {t.s4_step}
            </span>
            <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${C.orange}55, transparent)` }}/>
          </div>
          <h2 className="font-bold mb-1" style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(20px, 3.8vw, 30px)",
            color: C.textPri, letterSpacing: "-0.01em", textTransform: "uppercase",
          }}>
            {t.s4_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 14, color: C.textSec }}>{t.s4_sub}</p>
        </div>

        {/* ── TokamakViz — reacts to slider changes ── */}
        <div className="px-6 flex-shrink-0">
          <Panel className="flex items-center justify-center overflow-hidden" style={{ minHeight: 152 }}>
            <TokamakViz temp={temp} dens={dens} tor={tor} pol={pol} quality={quality} size="sm"/>
          </Panel>
        </div>

        {/* ── Mission card ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <div className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background: `${C.orange}10`, border: `1px solid ${C.orange}50` }}>
            <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${C.orange}22`, border: `1px solid ${C.orange}60` }}>
              <Star size={14} color={C.orange}/>
            </span>
            <div>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
                color: C.orange, letterSpacing: 2.2, marginBottom: 2 }}>
                {t.s4_mission_title}
              </p>
              <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textPri, lineHeight: 1.45 }}>
                {t.s4_mission_body}
              </p>
            </div>
          </div>
        </div>

        {/* ── Three sliders ── */}
        <div className="px-6 pt-3 flex flex-col gap-2 flex-shrink-0">

          {/* Slider 1 — Temperature */}
          <Panel className="p-5">
            <div className="flex justify-between items-baseline mb-1">
              <label className="flex items-center gap-2" style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: C.textPri,
              }}>
                <Thermometer size={17} color={C.orange}/> {t.s4_temp}
              </label>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: pc }}>
                {temp}
                <span style={{ fontSize: 12, fontWeight: 400, color: C.textSec }}> {t.s4_temp_u}</span>
              </span>
            </div>
            <FusionSlider value={temp} min={10} max={150} step={1}
              onChange={setTemp} color={pc} optMin={80} optMax={120}/>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 0.5,
            }}>
              <span>10M°C</span>
              <span style={{ color: C.green }}>OPTIMAL: 100M°C</span>
              <span>150M°C</span>
            </div>
          </Panel>

          {/* Slider 2 — Particle density */}
          <Panel className="p-5">
            <div className="flex justify-between items-baseline mb-1">
              <label className="flex items-center gap-2" style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: C.textPri,
              }}>
                <Activity size={17} color={C.blue}/> {t.s4_dens}
              </label>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: C.blue }}>
                {dens}
                <span style={{ fontSize: 12, fontWeight: 400, color: C.textSec }}> {t.s4_dens_u}</span>
              </span>
            </div>
            <FusionSlider value={dens} min={1} max={12} step={0.5}
              onChange={setDens} color={C.blue} optMin={5} optMax={8}/>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 0.5,
            }}>
              <span>LOW</span>
              <span style={{ color: C.green }}>OPTIMAL: 5 – 8</span>
              <span>HIGH</span>
            </div>
          </Panel>

          {/* Slider 3 — Fuel mix */}
          <Panel className="p-5">
            <div className="flex justify-between items-baseline mb-1">
              <label style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: C.textPri,
              }}>
                {t.s4_fuel}
              </label>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: C.textSec }}>
                D:{fuel}%&nbsp;&nbsp;T:{100 - fuel}%
              </span>
            </div>
            <FusionSlider value={fuel} min={10} max={90} step={1}
              onChange={setFuel} color={C.green} optMin={42} optMax={58}/>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 0.5,
            }}>
              <span>100% D</span>
              <span style={{ color: C.green }}>TARGET: 50/50</span>
              <span>100% T</span>
            </div>
          </Panel>
        </div>

        {/* ── Fusion Readiness meter + status ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <Panel className="p-5">
            {/* Header row */}
            <div className="flex justify-between items-center mb-3">
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                color: C.textSec, letterSpacing: 2.5,
              }}>
                {t.s4_readiness}
              </span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 28,
                fontWeight: 700, color: readColor,
                transition: "color 0.3s ease",
              }}>
                {readinessPct}%
              </span>
            </div>

            {/* Progress bar */}
            <div className="relative" style={{ height: 18, borderRadius: 9, background: "#0D1929", overflow: "hidden" }}>
              {/* Optimal zone tint (65–100%) */}
              <div className="absolute top-0 bottom-0" style={{
                left: "65%", right: 0,
                background: "rgba(34,197,94,0.11)",
              }}/>
              {/* Live fill */}
              <div className="absolute top-0 bottom-0 left-0" style={{
                width: `${readinessPct}%`,
                background: readColor,
                borderRadius: 9,
                boxShadow: readinessPct >= 70 ? `0 0 14px ${C.green}80` : "none",
                transition: "width 0.3s ease, background 0.3s ease, box-shadow 0.3s ease",
              }}/>
            </div>

            {/* Bar labels */}
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
              letterSpacing: 0.5,
            }}>
              <span style={{ color: C.red }}>NOT READY</span>
              <span style={{ color: C.green }}>✓ FUSION ZONE  65%+</span>
            </div>

            {/* Status feedback */}
            <div className="mt-3 flex items-center gap-2.5 rounded-lg px-3 py-2.5" style={{
              background: statusInfo.type === "good" ? `${C.green}14`
                         : statusInfo.type === "warn" ? `${C.yellow}12`
                         : `${C.red}12`,
              border: `1px solid ${statusInfo.type === "good" ? C.green
                                 : statusInfo.type === "warn" ? C.yellow
                                 : C.red}44`,
              transition: "background 0.3s ease, border-color 0.3s ease",
            }}>
              {statusInfo.icon}
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, fontWeight: 700, letterSpacing: 0.8,
                color: statusInfo.type === "good" ? C.green
                     : statusInfo.type === "warn" ? C.yellow
                     : C.red,
              }}>
                {statusInfo.label}
              </span>
            </div>
          </Panel>
        </div>

        {/* ── Reset ── */}
        <div className="px-6 pt-2 pb-5 flex justify-end flex-shrink-0">
          <button onClick={resetSliders}
            className="flex items-center gap-2 rounded-lg px-4 py-2 border transition-all active:scale-95"
            style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
              letterSpacing: 1.5, color: C.textSec,
              borderColor: C.border, background: C.surface,
            }}>
            <RotateCcw size={13} color={C.textSec}/> {t.s4_reset}
          </button>
        </div>

      </div>
    );
  };

  // ── Screen 5: Magnetic Field ─────────────────────────────────────────────────
  const Screen5 = () => {
    const confColor  = confPct >= 70 ? C.green : confPct >= 45 ? C.yellow : C.red;
    const confStatus =
      confPct < 45 ? { label: t.s5_hint_low,  type: "bad"  as const, icon: <AlertTriangle size={15} color={C.red}    /> }
    : confPct < 70 ? { label: t.s5_hint_mid,  type: "warn" as const, icon: <AlertTriangle size={15} color={C.yellow} /> }
                   : { label: t.s5_hint_high, type: "good" as const, icon: <CheckCircle   size={15} color={C.green}  /> };
    const resetFields = () => { setTor(5); setPol(2); };

    return (
      <div className="flex flex-col flex-1 overflow-y-auto">

        {/* ── Step + title ── */}
        <div className="px-6 pt-5 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${C.cyan}55, transparent)` }}/>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 3, color: C.cyan }}>
              {t.s5_step}
            </span>
            <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${C.cyan}55, transparent)` }}/>
          </div>
          <h2 className="font-bold mb-1" style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(18px, 3.6vw, 28px)",
            color: C.textPri, letterSpacing: "-0.01em", textTransform: "uppercase",
          }}>
            {t.s5_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 14, color: C.textSec }}>{t.s5_sub}</p>
        </div>

        {/* ── Tokamak (left) + Reactor Status (right) ── */}
        <div className="px-6 pt-2 flex gap-3 flex-shrink-0">
          {/* TokamakViz — field line density shifts visually with tor/pol */}
          <Panel
            className="flex-1 flex items-center justify-center overflow-hidden"
            style={{ minHeight: 218, borderColor: `${confColor}55`,
              boxShadow: confPct < 45 ? `0 0 24px ${C.red}28` : confPct >= 70 ? `0 0 24px ${C.green}22` : "none",
              transition: "box-shadow 0.4s ease, border-color 0.4s ease" }}>
            <TokamakViz temp={temp} dens={dens} tor={tor} pol={pol} quality={quality} size="sm"/>
          </Panel>

          {/* Reactor Status card */}
          <Panel className="p-4 flex-shrink-0 flex flex-col" style={{ minWidth: 162 }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 2.2, marginBottom: 8 }}>
              {t.s5_status_title}
            </p>
            <div style={{ height: 1, background: C.border, marginBottom: 8 }}/>

            {/* Plasma temp */}
            <div className="flex items-start gap-2 mb-3">
              <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: C.orange }}/>
              <div>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
                  color: C.textSec, letterSpacing: 1.5, marginBottom: 1 }}>
                  {t.s5_status_plasma}
                </p>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
                  fontWeight: 700, color: C.orange }}>
                  {temp}M°C
                </p>
              </div>
            </div>

            {/* Confinement status */}
            <div className="flex items-start gap-2 mb-3">
              <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                style={{ background: confColor, transition: "background 0.3s" }}/>
              <div>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
                  color: C.textSec, letterSpacing: 1.5, marginBottom: 1 }}>
                  {t.s5_status_conf}
                </p>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                  fontWeight: 700, color: confColor, transition: "color 0.3s" }}>
                  {t.s5_status_active}
                </p>
              </div>
            </div>

            <div style={{ height: 1, background: C.border, marginBottom: 8 }}/>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
              color: C.textSec, letterSpacing: 1.8, marginBottom: 6 }}>
              {t.s5_status_sim}
            </p>

            {/* Telemetry rows */}
            {([
              ["TOROIDAL", `${tor} T`,      C.cyan  ],
              ["POLOIDAL", `${pol} T`,      C.blue  ],
              ["QUALITY",  `${confPct}%`,   confColor],
            ] as [string, string, string][]).map(([lbl, val, col]) => (
              <div key={lbl} className="flex justify-between items-baseline mb-1.5">
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
                  color: C.textSec, letterSpacing: 1 }}>{lbl}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                  fontWeight: 700, color: col }}>{val}</span>
              </div>
            ))}
          </Panel>
        </div>

        {/* ── Mission card ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <div className="rounded-xl px-4 py-3 flex items-center gap-3"
            style={{ background: `${C.cyan}0D`, border: `1px solid ${C.cyan}44` }}>
            <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${C.cyan}18`, border: `1px solid ${C.cyan}55` }}>
              <Radio size={14} color={C.cyan}/>
            </span>
            <div>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
                color: C.cyan, letterSpacing: 2.2, marginBottom: 2 }}>
                {t.s5_mission_title}
              </p>
              <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textPri, lineHeight: 1.45 }}>
                {t.s5_mission_body}
              </p>
            </div>
          </div>
        </div>

        {/* ── Field sliders ── */}
        <div className="px-6 pt-3 flex flex-col gap-2 flex-shrink-0">

          {/* Toroidal Field */}
          <Panel className="p-5">
            <div className="flex justify-between items-baseline mb-1">
              <label className="flex items-center gap-2" style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: C.textPri,
              }}>
                <Radio size={17} color={C.cyan}/> {t.s5_tor}
              </label>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: C.cyan }}>
                {tor}
                <span style={{ fontSize: 12, fontWeight: 400, color: C.textSec }}> {t.s5_tor_u}</span>
              </span>
            </div>
            <FusionSlider value={tor} min={1} max={14} step={0.5}
              onChange={setTor} color={C.cyan} optMin={8} optMax={12}/>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 0.5,
            }}>
              <span>1T</span>
              <span style={{ color: C.green }}>OPTIMAL: 8 – 12T</span>
              <span>14T</span>
            </div>
          </Panel>

          {/* Poloidal Field */}
          <Panel className="p-5">
            <div className="flex justify-between items-baseline mb-1">
              <label className="flex items-center gap-2" style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: C.textPri,
              }}>
                <Shield size={17} color={C.blue}/> {t.s5_pol}
              </label>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: C.blue }}>
                {pol}
                <span style={{ fontSize: 12, fontWeight: 400, color: C.textSec }}> {t.s5_pol_u}</span>
              </span>
            </div>
            <FusionSlider value={pol} min={0.5} max={4} step={0.1}
              onChange={setPol} color={C.blue} optMin={2} optMax={4}/>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
              color: C.textSec, letterSpacing: 0.5,
            }}>
              <span>0.5T</span>
              <span style={{ color: C.green }}>OPTIMAL: 2 – 4T</span>
              <span>4T</span>
            </div>
          </Panel>
        </div>

        {/* ── Confinement Quality meter ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <Panel className="p-5">
            <div className="flex justify-between items-center mb-3">
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                color: C.textSec, letterSpacing: 2.5 }}>
                {t.s5_conf}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 28,
                fontWeight: 700, color: confColor, transition: "color 0.3s ease" }}>
                {confPct}%
              </span>
            </div>

            {/* Bar */}
            <div className="relative" style={{ height: 18, borderRadius: 9, background: "#0D1929", overflow: "hidden" }}>
              <div className="absolute top-0 bottom-0" style={{
                left: "65%", right: 0,
                background: "rgba(34,197,94,0.11)",
              }}/>
              <div className="absolute top-0 bottom-0 left-0" style={{
                width: `${confPct}%`,
                background: confColor,
                borderRadius: 9,
                boxShadow: confPct >= 70 ? `0 0 14px ${C.green}80` : "none",
                transition: "width 0.35s ease, background 0.35s ease, box-shadow 0.35s ease",
              }}/>
            </div>
            <div className="flex justify-between mt-1" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: 0.5,
            }}>
              <span style={{ color: C.red }}>PLASMA ESCAPING</span>
              <span style={{ color: C.green }}>✓ CONFINEMENT ZONE  70%+</span>
            </div>

            {/* Status feedback */}
            <div className="mt-3 flex items-center gap-2.5 rounded-lg px-3 py-2.5" style={{
              background: confStatus.type === "good" ? `${C.green}14`
                         : confStatus.type === "warn" ? `${C.yellow}12`
                         : `${C.red}12`,
              border: `1px solid ${confStatus.type === "good" ? C.green
                                 : confStatus.type === "warn" ? C.yellow
                                 : C.red}44`,
              transition: "background 0.3s ease, border-color 0.3s ease",
            }}>
              {confStatus.icon}
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, fontWeight: 700, letterSpacing: 0.8,
                color: confStatus.type === "good" ? C.green
                     : confStatus.type === "warn" ? C.yellow
                     : C.red,
              }}>
                {confStatus.label}
              </span>
            </div>
          </Panel>
        </div>

        {/* ── Reset ── */}
        <div className="px-6 pt-2 pb-5 flex justify-end flex-shrink-0">
          <button onClick={resetFields}
            className="flex items-center gap-2 rounded-lg px-4 py-2 border transition-all active:scale-95"
            style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
              letterSpacing: 1.5, color: C.textSec,
              borderColor: C.border, background: C.surface,
            }}>
            <RotateCcw size={13} color={C.textSec}/> {t.s5_reset}
          </button>
        </div>

      </div>
    );
  };

  // ── Screen 6: Stability Monitor ──────────────────────────────────────────────
  const Screen6 = () => {
    const stabColor = confPct >= 90 ? C.green : confPct >= 70 ? C.green : confPct >= 45 ? C.yellow : C.red;
    const stabStatus =
      confPct >= 90 ? { label: t.s6_hint_optimal,  type: "good" as const, icon: <Zap size={18} color={C.green}/> }
    : confPct >= 70 ? { label: t.s6_hint_stable,   type: "good" as const, icon: <CheckCircle size={18} color={C.green}/> }
                   : { label: t.s6_hint_unstable, type: "bad"  as const, icon: <AlertTriangle size={18} color={C.red}/> };
    const chartColor = confPct >= 70 ? C.green : confPct >= 45 ? C.yellow : C.red;
    const torusAnim = confPct >= 70
      ? "torus-breathe 3s ease-in-out infinite"
      : (confPct < 45 && stabReady ? "disruption 0.5s ease-in-out infinite" : undefined);

    return (
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* ── Step + header ── */}
        <div className="px-6 pt-4 pb-3 flex-shrink-0">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${C.cyan}55,transparent)` }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 2, color: C.cyan, opacity: 0.7 }}>
              {t.s6_step}
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${C.cyan}55)` }} />
          </div>
          <h2 className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, color: C.textPri, lineHeight: 1.15 }}>
            {t.s6_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, marginTop: 2 }}>{t.s6_sub}</p>
        </div>

        {/* ── Main two-column row ── */}
        <div className="px-6 flex gap-4 flex-shrink-0" style={{ minHeight: 220 }}>
          {/* TokamakViz panel */}
          <Panel className="flex items-center justify-center flex-1 p-3" style={{
            border: `1.5px solid ${stabColor}44`,
            boxShadow: `0 0 24px ${stabColor}22`,
            transition: "border-color 0.6s, box-shadow 0.6s",
          }}>
            <div style={{ animation: torusAnim, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TokamakViz temp={temp} dens={dens} tor={tor} pol={pol} quality={quality} size="sm" />
            </div>
            {/* Unstable warning overlay */}
            {confPct < 45 && stabReady && (
              <div className="absolute inset-0 flex items-end justify-center pb-2 rounded-xl pointer-events-none">
                <div className="flex items-center gap-1 px-2 py-0.5 rounded"
                  style={{ background: `${C.red}22`, border: `1px solid ${C.red}55` }}>
                  <AlertTriangle size={11} color={C.red}/>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: C.red, letterSpacing: 1 }}>DISRUPTION RISK</span>
                </div>
              </div>
            )}
          </Panel>

          {/* Stability over time chart */}
          <Panel className="flex-1 p-3" style={{ minWidth: 0 }}>
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1.5, color: C.textSec }}>
                {t.s6_chart_label}
              </span>
              {!stabReady && <Chip label={t.s6_running} type="info" />}
            </div>
            <ResponsiveContainer width="100%" height={158}>
              <AreaChart data={stabData} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
                <defs>
                  <linearGradient id="stabGrad6" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartColor} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={C.bg} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" />
                <XAxis dataKey="t" tick={{ fill: C.textSec, fontSize: 9, fontFamily: "'JetBrains Mono',monospace" }} />
                <YAxis domain={[0, 100]} tick={{ fill: C.textSec, fontSize: 9, fontFamily: "'JetBrains Mono',monospace" }} />
                <Tooltip content={<ChartTip />} />
                <ReferenceArea y1={70} y2={100}
                  fill="rgba(34,197,94,0.07)"
                  label={{ value: "SAFE ZONE ✓", position: "insideTopRight",
                    fill: C.green, opacity: 0.55, fontSize: 8,
                    fontFamily: "'JetBrains Mono',monospace" }} />
                <ReferenceLine y={70}
                  stroke={C.green} strokeWidth={1.5} strokeDasharray="5 6" strokeOpacity={0.6} />
                <Area type="monotone" dataKey="v"
                  stroke={chartColor} strokeWidth={2.5}
                  fill="url(#stabGrad6)" dot={false} animationDuration={0} />
              </AreaChart>
            </ResponsiveContainer>
          </Panel>
        </div>

        {/* ── 4 result cards ── */}
        <div className="px-6 pt-3 grid gap-3 flex-shrink-0" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
          {/* STABILITY */}
          <Panel className="p-3 flex flex-col gap-1">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1.5, color: C.textSec }}>
              {t.s6_beta}
            </span>
            <span className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, color: stabColor, lineHeight: 1 }}>
              {confPct}<span style={{ fontSize: 14, fontWeight: 400 }}>%</span>
            </span>
            <div className="rounded-full overflow-hidden mt-1" style={{ height: 4, background: "#1E3A5F" }}>
              <div style={{ width: `${confPct}%`, height: "100%", background: stabColor, transition: "width 0.5s, background 0.5s", borderRadius: 99 }} />
            </div>
          </Panel>
          {/* DISRUPTION RISK */}
          <Panel className="p-3 flex flex-col gap-1">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1.5, color: C.textSec }}>
              {t.s6_disrupt}
            </span>
            <span className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, color: disruptRisk > 55 ? C.red : disruptRisk > 30 ? C.yellow : C.green, lineHeight: 1 }}>
              {disruptRisk}<span style={{ fontSize: 14, fontWeight: 400 }}>%</span>
            </span>
            <div className="rounded-full overflow-hidden mt-1" style={{ height: 4, background: "#1E3A5F" }}>
              <div style={{ width: `${disruptRisk}%`, height: "100%", background: disruptRisk > 55 ? C.red : disruptRisk > 30 ? C.yellow : C.green, transition: "width 0.5s, background 0.5s", borderRadius: 99 }} />
            </div>
          </Panel>
          {/* CONFINEMENT TIME */}
          <Panel className="p-3 flex flex-col gap-1">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1.5, color: C.textSec }}>
              {t.s6_conf_t}
            </span>
            <div className="flex items-end gap-1">
              <span className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, color: C.cyan, lineHeight: 1 }}>
                {confTime}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: C.textSec, paddingBottom: 3 }}>s</span>
            </div>
            <Shield size={16} color={C.blue} style={{ marginTop: 2 }} />
          </Panel>
          {/* Q FACTOR */}
          <Panel className="p-3 flex flex-col gap-1">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1.5, color: C.textSec }}>
              {t.s6_q}
            </span>
            <div className="flex items-end gap-1">
              <span className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, color: parseFloat(qFactor) >= 1 ? C.green : C.yellow, lineHeight: 1 }}>
                {qFactor}
              </span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: C.textSec, paddingBottom: 3 }}>Q</span>
            </div>
            <Zap size={16} color={C.orange} style={{ marginTop: 2 }} />
          </Panel>
        </div>

        {/* ── Overall status ── */}
        <div className="px-6 pt-3 pb-1 flex-shrink-0">
          <Panel className="p-4" style={{
            border: `1.5px solid ${stabColor}55`,
            background: `linear-gradient(135deg,${stabColor}08 0%,${C.surface} 100%)`,
          }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {stabStatus.icon}
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, letterSpacing: 1.5, color: stabColor }}>
                  {stabStatus.label}
                </span>
              </div>
              <span className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 32, color: stabColor }}>
                {confPct}%
              </span>
            </div>
            {/* Progress bar */}
            <div className="rounded-full overflow-hidden mt-3" style={{ height: 6, background: "#1E3A5F" }}>
              <div style={{
                width: `${confPct}%`, height: "100%", borderRadius: 99,
                background: `linear-gradient(90deg,${stabColor}88,${stabColor})`,
                transition: "width 0.6s, background 0.6s",
                boxShadow: confPct >= 70 ? `0 0 8px ${stabColor}88` : undefined,
              }} />
            </div>
            {/* 70% tick marker */}
            <div className="relative" style={{ height: 12, marginTop: 2 }}>
              <div style={{ position: "absolute", left: "70%", top: 0, transform: "translateX(-50%)" }}>
                <div style={{ width: 1, height: 6, background: C.green, opacity: 0.7 }} />
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: C.green, opacity: 0.7, whiteSpace: "nowrap" }}>70%</span>
              </div>
            </div>
          </Panel>
        </div>

        {/* ── Simulation data + locked hint ── */}
        <div className="px-6 pt-2 pb-5 flex gap-4 flex-shrink-0">
          <Panel className="flex-1 p-3">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.textSec }}>
              {t.s6_sim_data}
            </span>
            <div className="grid gap-1 mt-2" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
              {[
                { label: t.s6_sim_temp, value: `${temp}M°C`, color: temp >= 100 ? C.orange : C.cyan },
                { label: t.s6_sim_tor,  value: `${tor}T`,    color: tor >= 8  ? C.cyan   : C.yellow },
                { label: t.s6_sim_pol,  value: `${pol}T`,    color: pol >= 2  ? C.cyan   : C.yellow },
              ].map(({ label, value, color }) => (
                <div key={label}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: C.textSec, letterSpacing: 1 }}>{label}</div>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, color }}>{value}</div>
                </div>
              ))}
            </div>
          </Panel>
          {/* CTA locked hint */}
          {stabReady && confPct < 70 && (
            <Panel className="flex items-center gap-2 px-4" style={{ border: `1px solid ${C.orange}44`, background: `${C.orange}0a` }}>
              <AlertTriangle size={18} color={C.orange} />
              <span style={{ fontFamily: "Inter", fontSize: 12, color: C.orange, lineHeight: 1.4, maxWidth: 180 }}>
                {t.s6_cta_locked}
              </span>
            </Panel>
          )}
        </div>
      </div>
    );
  };

  // ── Screen 7: Fusion Attempt ─────────────────────────────────────────────────
  const Screen7 = () => {
    const readinessPct = Math.round(confPct * 0.9);
    const fusionColor = confPct >= 70 ? C.green : confPct >= 45 ? C.yellow : C.red;
    const statusRows = [
      { label: t.s7fa_plasma_temp, value: `${temp}M°C`,  color: temp >= 80 ? C.orange : C.cyan },
      { label: t.s7fa_tor,         value: `${tor} T`,    color: tor  >= 8  ? C.cyan   : C.yellow },
      { label: t.s7fa_pol,         value: `${pol} T`,    color: pol  >= 2  ? C.cyan   : C.yellow },
      { label: t.s7fa_stability,   value: `${confPct}%`, color: fusionColor },
      { label: t.s7fa_conf,        value: `${confPct}%`, color: fusionColor },
      { label: t.s7fa_readiness,   value: `${readinessPct}%`, color: readinessPct >= 70 ? C.green : C.yellow },
    ];
    const stages = [
      { label: t.s7fa_stage1, done: true,  icon: <CheckCircle size={16} color={C.green}/> },
      { label: t.s7fa_stage2, done: true,  icon: <CheckCircle size={16} color={C.green}/> },
      { label: t.s7fa_stage3, done: true,  icon: <CheckCircle size={16} color={C.green}/> },
      { label: t.s7fa_stage4, done: false, icon: <Zap         size={16} color={C.cyan }/> },
    ];
    return (
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* ── Step + header ── */}
        <div className="px-6 pt-4 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${C.orange}55,transparent)` }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 2, color: C.orange, opacity: 0.85 }}>
              {t.s7fa_step}
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${C.orange}55)` }} />
          </div>
          <h2 className="font-bold tracking-widest" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, color: C.textPri, letterSpacing: 3 }}>
            {t.s7fa_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, marginTop: 2 }}>{t.s7fa_sub}</p>
        </div>

        {/* ── Main row: reactor viz + status ── */}
        <div className="px-6 flex gap-4 flex-shrink-0" style={{ minHeight: 230 }}>
          {/* Large reactor visualization */}
          <Panel className="relative flex items-center justify-center flex-1 p-4 overflow-hidden" style={{
            border: `1.5px solid ${C.cyan}55`,
            boxShadow: `0 0 40px ${C.cyan}18, 0 0 80px ${C.cyan}0a`,
            background: `radial-gradient(ellipse at center,#001428 0%,${C.surface} 100%)`,
          }}>
            {/* Energy ring pulses behind the torus */}
            {[1, 1.25, 1.55].map((scale, i) => (
              <div key={i} className="absolute rounded-full pointer-events-none"
                style={{
                  width: 180 * scale, height: 90 * scale,
                  border: `1px solid ${C.cyan}`,
                  opacity: 0,
                  animation: `idle-ring-pulse ${1.8 + i * 0.55}s ease-out ${i * 0.6}s infinite`,
                  top: "50%", left: "50%",
                  transform: "translate(-50%,-50%)",
                }} />
            ))}
            {/* Torus */}
            <div style={{ animation: "torus-breathe 2.5s ease-in-out infinite", zIndex: 1 }}>
              <TokamakViz temp={temp} dens={dens} tor={tor} pol={pol} quality={quality} size="md" />
            </div>
            {/* Cyan energy shimmer overlay */}
            <div className="absolute inset-0 rounded-xl pointer-events-none" style={{
              background: `radial-gradient(ellipse 60% 40% at 50% 50%, ${C.cyan}08 0%, transparent 70%)`,
            }} />
            {/* Corner decoration */}
            {[["top-2 left-2","right"], ["top-2 right-2","left"], ["bottom-2 left-2","right"], ["bottom-2 right-2","left"]].map(([pos, dir], i) => (
              <div key={i} className={`absolute ${pos} flex flex-col gap-0.5 pointer-events-none`}
                style={{ width: 16, height: 16,
                  borderTop: i < 2 ? `1.5px solid ${C.cyan}44` : undefined,
                  borderBottom: i >= 2 ? `1.5px solid ${C.cyan}44` : undefined,
                  borderLeft: dir === "right" ? `1.5px solid ${C.cyan}44` : undefined,
                  borderRight: dir === "left" ? `1.5px solid ${C.cyan}44` : undefined,
                }} />
            ))}
          </Panel>

          {/* Status + Warning column */}
          <div className="flex flex-col gap-3" style={{ width: 210 }}>
            {/* Reactor status panel */}
            <Panel className="flex-1 p-3">
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.cyan, opacity: 0.7 }}>
                {t.s7fa_status}
              </span>
              <div className="flex flex-col gap-1.5 mt-2">
                {statusRows.map(({ label, value, color }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: C.textSec, letterSpacing: 0.5 }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
            {/* Warning/instruction panel */}
            <Panel className="p-3" style={{ border: `1px solid ${C.cyan}55`, background: `${C.cyan}08` }}>
              <div className="flex items-start gap-2 mb-1">
                <Info size={14} color={C.cyan} style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 600, color: C.cyan }}>
                  {t.s7fa_warn_title}
                </span>
              </div>
              <p style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.5, paddingLeft: 22 }}>
                {t.s7fa_warn_body}
              </p>
            </Panel>
          </div>
        </div>

        {/* ── Fusion Sequence ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.textSec }}>
            {t.s7fa_seq}
          </span>
          <div className="grid gap-2 mt-2" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
            {stages.map(({ label, done, icon }, idx) => (
              <Panel key={label} className="p-3 flex flex-col gap-2"
                style={{
                  border: done ? `1px solid ${C.green}33` : `1px solid ${C.cyan}44`,
                  background: done ? `${C.green}06` : `${C.cyan}06`,
                  position: "relative", overflow: "hidden",
                }}>
                {/* Stage number */}
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1,
                    color: done ? C.green : C.cyan, opacity: 0.6 }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {icon}
                </div>
                <span style={{ fontFamily: "Inter", fontSize: 11, fontWeight: 600,
                  color: done ? C.green : C.textSec, lineHeight: 1.3 }}>
                  {label}
                </span>
                {/* Status bar at bottom */}
                <div className="rounded-full" style={{ height: 2, background: done ? C.green : "#1E3A5F" }}>
                  {done && (
                    <div style={{ width: "100%", height: "100%", borderRadius: 99,
                      background: `linear-gradient(90deg,${C.green}88,${C.green})` }} />
                  )}
                </div>
                {/* Pending indicator */}
                {!done && (
                  <div className="absolute top-2 right-2">
                    <div className="rounded-full" style={{ width: 6, height: 6,
                      background: C.cyan, animation: "plasma-pulse 1.5s ease-in-out infinite" }} />
                  </div>
                )}
              </Panel>
            ))}
          </div>
        </div>

        {/* ── Educational note ── */}
        <div className="px-6 pt-2 flex-shrink-0">
          <Panel className="p-3 flex items-start gap-2" style={{ border: `1px solid #1E3A5F` }}>
            <BookOpen size={13} color={C.textSec} style={{ flexShrink: 0, marginTop: 1 }} />
            <span style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.55, fontStyle: "italic" }}>
              {t.s7fa_edu}
            </span>
          </Panel>
        </div>

        {/* ── Action buttons ── */}
        <div className="px-6 pt-3 pb-5 flex flex-col gap-3 flex-shrink-0">
          {/* INITIATE FUSION — primary */}
          <button onClick={handleInitiateFusion}
            className="flex items-center justify-center gap-3 rounded-2xl font-bold transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, letterSpacing: 2,
              paddingTop: 18, paddingBottom: 18,
              background: `linear-gradient(135deg,${C.cyan}22 0%,${C.blue}33 100%)`,
              border: `2px solid ${C.cyan}`,
              color: C.cyan,
              boxShadow: `0 0 40px ${C.cyan}44, 0 0 80px ${C.cyan}18`,
              animation: "idle-cta 3s ease-in-out infinite",
            }}>
            <Zap size={22} color={C.cyan} />
            {t.s7fa_cta}
            <Zap size={22} color={C.cyan} />
          </button>
          {/* BACK TO STABILITY — secondary */}
          <button onClick={() => go(6)}
            className="flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 14,
              paddingTop: 13, paddingBottom: 13,
              background: "transparent",
              border: `1px solid #1E3A5F`,
              color: C.textSec,
            }}>
            <ChevronLeft size={18} color={C.textSec} />
            {t.s7fa_back}
          </button>
        </div>
      </div>
    );
  };

  // ── Screen 8: Fusion Result ──────────────────────────────────────────────────
  const Screen8 = () => {
    const success = fusionResult === "achieved";
    const fusionEnergy = Math.round(quality * 220);
    const meterPct = Math.min(100, Math.round(quality * 100));

    if (success) {
      const metrics = [
        { label: t.s8res_temp,   val: `${temp}M°C`,      color: C.orange },
        { label: t.s8res_stab,   val: `${confPct}%`,      color: C.green  },
        { label: t.s8res_conf,   val: `${confPct}%`,      color: C.green  },
        { label: t.s8res_energy, val: `${fusionEnergy} MJ`, color: C.cyan },
        { label: t.s8res_q,      val: `${qFactor}`,       color: parseFloat(qFactor) >= 1 ? C.green : C.yellow },
      ];
      // Particle positions: scattered around the torus area
      const particles = [
        { x: 24, y: 20, delay: 0    }, { x: 72, y: 10, delay: 0.2  },
        { x: 84, y: 65, delay: 0.4  }, { x: 15, y: 60, delay: 0.6  },
        { x: 50, y: 8,  delay: 0.3  }, { x: 90, y: 35, delay: 0.7  },
        { x: 10, y: 40, delay: 0.1  }, { x: 60, y: 75, delay: 0.5  },
      ];

      return (
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* ── Step + header ── */}
          <div className="px-6 pt-4 pb-2 flex-shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${C.green}88,transparent)` }} />
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 2, color: C.green, opacity: 0.85 }}>
                {t.s8res_step}
              </span>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${C.green}88)` }} />
            </div>
            <h2 className="font-bold tracking-widest" style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, letterSpacing: 3,
              background: `linear-gradient(90deg,${C.green},${C.cyan})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              {t.s8res_title_success}
            </h2>
            <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, marginTop: 2 }}>{t.s8res_sub_success}</p>
          </div>

          {/* ── Main two-column row ── */}
          <div className="px-6 flex gap-4 flex-shrink-0" style={{ minHeight: 220 }}>
            {/* Left: enhanced reactor visualization */}
            <Panel className="relative flex items-center justify-center flex-1 p-4 overflow-hidden" style={{
              border: `1.5px solid ${C.green}66`,
              boxShadow: `0 0 48px ${C.green}22, 0 0 96px ${C.green}0c`,
              background: `radial-gradient(ellipse 70% 60% at 50% 50%, #001a08 0%, ${C.surface} 100%)`,
            }}>
              {/* Success flash overlay */}
              <div className="absolute inset-0 rounded-xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at center, ${C.green}18 0%, transparent 70%)`,
                  animation: "success-flash 2.5s ease-in-out infinite" }} />
              {/* Radial energy waves */}
              {[1, 1.3, 1.65, 2.05].map((scale, i) => (
                <div key={i} className="absolute rounded-full pointer-events-none"
                  style={{
                    width: 160 * scale, height: 80 * scale,
                    border: `1.5px solid ${i < 2 ? C.green : C.cyan}`,
                    opacity: 0,
                    animation: `idle-ring-pulse ${2 + i * 0.5}s ease-out ${i * 0.5}s infinite`,
                    top: "50%", left: "50%",
                    transform: "translate(-50%,-50%)",
                  }} />
              ))}
              {/* Particle burst dots */}
              {particles.map((p, i) => (
                <div key={i} className="absolute pointer-events-none rounded-full"
                  style={{
                    width: 4 + (i % 3), height: 4 + (i % 3),
                    left: `${p.x}%`, top: `${p.y}%`,
                    background: i % 2 === 0 ? C.green : C.cyan,
                    boxShadow: `0 0 6px ${i % 2 === 0 ? C.green : C.cyan}`,
                    animation: `particle-rise ${1.4 + (i % 3) * 0.3}s ease-out ${p.delay}s infinite`,
                  }} />
              ))}
              {/* Torus — max power */}
              <div style={{ animation: "torus-breathe 2s ease-in-out infinite", zIndex: 1,
                filter: `drop-shadow(0 0 24px ${C.green}88) drop-shadow(0 0 48px ${C.cyan}44)` }}>
                <TokamakViz temp={Math.max(temp, 100)} dens={Math.max(dens, 5)} tor={Math.max(tor, 10)} pol={Math.max(pol, 3)} quality={Math.max(quality, 0.9)} size="md" />
              </div>
              {/* Corner brackets */}
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
                <div key={i} className="absolute pointer-events-none" style={{
                  top: cy ? undefined : 8, bottom: cy ? 8 : undefined,
                  left: cx ? undefined : 8, right: cx ? 8 : undefined,
                  width: 18, height: 18,
                  borderTop:    !cy ? `2px solid ${C.green}55` : undefined,
                  borderBottom:  cy ? `2px solid ${C.green}55` : undefined,
                  borderLeft:   !cx ? `2px solid ${C.green}55` : undefined,
                  borderRight:   cx ? `2px solid ${C.green}55` : undefined,
                }} />
              ))}
            </Panel>

            {/* Right: success panel + metrics */}
            <div className="flex flex-col gap-3" style={{ width: 220 }}>
              {/* ✓ FUSION REACTION ACHIEVED */}
              <Panel className="p-3" style={{
                border: `1.5px solid ${C.green}88`,
                background: `linear-gradient(135deg,${C.green}12 0%,${C.surface} 100%)`,
                boxShadow: `0 0 20px ${C.green}18`,
                animation: "success-ring 0.6s cubic-bezier(0.34,1.56,0.64,1) both",
              }}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ width: 22, height: 22, background: C.green, boxShadow: `0 0 10px ${C.green}88` }}>
                    <CheckCircle size={14} color="#000" />
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 1.5, color: C.green, fontWeight: 700 }}>
                    {t.s8res_achieved}
                  </span>
                </div>
                <p style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.4, paddingLeft: 30 }}>
                  {t.s8res_achieved_sub}
                </p>
              </Panel>

              {/* 5 metric cards */}
              <div className="flex flex-col gap-1.5 flex-1">
                {metrics.map(({ label, val, color }) => (
                  <Panel key={label} className="flex items-center justify-between px-3 py-2">
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 1, color: C.textSec }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, color }}>
                      {val}
                    </span>
                  </Panel>
                ))}
              </div>
            </div>
          </div>

          {/* ── Energy output section ── */}
          <div className="px-6 pt-3 flex-shrink-0">
            <Panel className="p-4" style={{
              border: `1.5px solid ${C.green}44`,
              background: `linear-gradient(135deg,${C.green}0a 0%,${C.surface} 60%,${C.cyan}06 100%)`,
            }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.textSec }}>
                    {t.s8res_output}
                  </span>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: C.green, letterSpacing: 1, marginTop: 2 }}>
                    {t.s8res_net}
                  </div>
                </div>
                <div className="flex items-baseline gap-1">
                  <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 34, fontWeight: 800,
                    background: `linear-gradient(90deg,${C.green},${C.cyan})`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    animation: "count-up 0.6s ease 0.3s both",
                  }}>
                    +{fusionEnergy}
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, color: C.green }}>MJ</span>
                </div>
              </div>
              {/* Animated energy meter */}
              <div className="rounded-full overflow-hidden" style={{ height: 10, background: "#0D1929" }}>
                <div style={{
                  width: `${meterPct}%`, height: "100%",
                  background: `linear-gradient(90deg,${C.green}99,${C.green},${C.cyan})`,
                  borderRadius: 99,
                  transformOrigin: "left center",
                  animation: "meter-fill 1.5s cubic-bezier(0.25,0.46,0.45,0.94) 0.4s both",
                  boxShadow: `0 0 12px ${C.green}88, 0 0 24px ${C.green}44`,
                }} />
              </div>
              {/* Tick marks */}
              <div className="flex justify-between mt-1 px-0.5">
                {["0", "25%", "50%", "75%", "100%"].map(l => (
                  <span key={l} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: C.textSec, opacity: 0.5 }}>{l}</span>
                ))}
              </div>
            </Panel>
          </div>

          {/* ── Educational note ── */}
          <div className="px-6 pt-2 flex-shrink-0">
            <Panel className="p-3 flex items-start gap-2" style={{ border: `1px solid #1E3A5F` }}>
              <BookOpen size={13} color={C.textSec} style={{ flexShrink: 0, marginTop: 1 }} />
              <p style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.55, fontStyle: "italic" }}>
                {t.s8res_edu}
              </p>
            </Panel>
          </div>

          {/* ── Action buttons ── */}
          <div className="px-6 pt-3 pb-5 flex gap-3 flex-shrink-0">
            {/* RUN SIMULATION AGAIN — secondary */}
            <button onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all active:scale-95"
              style={{
                fontFamily: "'Space Grotesk',sans-serif", fontSize: 14,
                paddingTop: 14, paddingBottom: 14,
                background: "transparent",
                border: `1.5px solid #1E3A5F`,
                color: C.textSec,
              }}>
              <RotateCcw size={17} color={C.textSec} />
              {t.s8res_again}
            </button>
            {/* VIEW RESULTS — primary */}
            <button onClick={() => go(9)}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-bold transition-all active:scale-95"
              style={{
                fontFamily: "'Space Grotesk',sans-serif", fontSize: 15,
                paddingTop: 14, paddingBottom: 14,
                background: `linear-gradient(135deg,${C.cyan}22 0%,${C.blue}33 100%)`,
                border: `1.5px solid ${C.cyan}`,
                color: C.cyan,
                boxShadow: `0 0 20px ${C.cyan}33`,
              }}>
              <BookOpen size={18} color={C.cyan} />
              {t.s8res_view}
            </button>
          </div>
        </div>
      );
    }

    // ── Failure state ────────────────────────────────────────────────────────────
    return (
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* Step + header */}
        <div className="px-6 pt-4 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${C.red}66,transparent)` }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 2, color: C.red, opacity: 0.85 }}>
              {t.s8res_step}
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${C.red}66)` }} />
          </div>
          <h2 className="font-bold tracking-widest" style={{
            fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, letterSpacing: 2, color: C.red,
          }}>
            {t.s8res_title_fail}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, marginTop: 2 }}>{t.s8res_sub_fail}</p>
        </div>

        {/* Main row */}
        <div className="px-6 flex gap-4 flex-shrink-0" style={{ minHeight: 210 }}>
          {/* Reactor (unstable state) */}
          <Panel className="relative flex items-center justify-center flex-1 overflow-hidden" style={{
            border: `1.5px solid ${C.red}55`,
            background: `radial-gradient(ellipse at center,#1a0200 0%,${C.surface} 100%)`,
          }}>
            <div style={{ animation: "disruption 0.5s ease-in-out infinite", filter: `drop-shadow(0 0 16px ${C.red}88)` }}>
              <TokamakViz temp={20} dens={2} tor={3} pol={1} quality={0.1} size="sm" />
            </div>
            <div className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ background: `radial-gradient(ellipse at center,${C.red}10 0%,transparent 70%)`,
                animation: "success-flash 1.2s ease-in-out infinite" }} />
          </Panel>

          {/* Failure panel + tip */}
          <div className="flex flex-col gap-3" style={{ width: 220 }}>
            <Panel className="p-3" style={{ border: `1.5px solid ${C.red}55`, background: `${C.red}08` }}>
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={16} color={C.red} />
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 1.5, color: C.red, fontWeight: 700 }}>
                  {t.s8res_failed}
                </span>
              </div>
              <p style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.4, paddingLeft: 24 }}>
                {t.s8res_failed_sub}
              </p>
            </Panel>
            <Panel className="flex-1 p-3">
              <div className="flex items-start gap-2">
                <Info size={13} color={C.yellow} style={{ flexShrink: 0, marginTop: 1 }} />
                <p style={{ fontFamily: "Inter", fontSize: 11, color: C.yellow, lineHeight: 1.55 }}>
                  {t.s8res_tip}
                </p>
              </div>
            </Panel>
            <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {[
                { label: t.s8res_stab, val: `${confPct}%`, color: C.red },
                { label: t.s8res_q,    val: qFactor,       color: C.yellow },
              ].map(({ label, val, color }) => (
                <Panel key={label} className="p-2 text-center">
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color }}>{val}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: C.textSec, letterSpacing: 1, marginTop: 2 }}>{label}</div>
                </Panel>
              ))}
            </div>
          </div>
        </div>

        {/* Educational */}
        <div className="px-6 pt-3 flex-shrink-0">
          <Panel className="p-3 flex items-start gap-2" style={{ border: `1px solid #1E3A5F` }}>
            <BookOpen size={13} color={C.textSec} style={{ flexShrink: 0, marginTop: 1 }} />
            <p style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec, lineHeight: 1.55, fontStyle: "italic" }}>
              {t.s8res_edu}
            </p>
          </Panel>
        </div>

        {/* Buttons */}
        <div className="px-6 pt-3 pb-5 flex gap-3 flex-shrink-0">
          <button onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-bold transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 15,
              paddingTop: 14, paddingBottom: 14,
              background: `${C.orange}18`,
              border: `1.5px solid ${C.orange}`,
              color: C.orange,
            }}>
            <RotateCcw size={18} color={C.orange} />
            {t.s8res_again}
          </button>
          <button onClick={() => go(9)}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 14,
              paddingTop: 14, paddingBottom: 14,
              background: "transparent",
              border: `1px solid #1E3A5F`,
              color: C.textSec,
            }}>
            <BookOpen size={17} color={C.textSec} />
            {t.s8res_view}
          </button>
        </div>
      </div>
    );
  };

  // ── Screen 9: Simulation Results ─────────────────────────────────────────────
  const Screen9 = () => {
    const success = fusionResult === "achieved";
    const fusionEnergy = Math.round(quality * 220);
    const accentColor = success ? C.green : C.red;
    const summaryLabel = success ? t.s9res_summary_success : t.s9res_summary_fail;
    const summaryBody  = success ? t.s9res_summary_success_body : t.s9res_summary_fail_body;

    // Performance bars: score 0–100 for each parameter
    const tempScore = Math.round(Math.max(0, 1 - Math.abs(temp - 100) / 90) * 100);
    const stabScore = confPct;
    const confScore = confPct;
    const readScore = Math.round(quality * 100);
    const perfBars = [
      { label: t.s9res_perf_temp, score: tempScore,  color: temp >= 80 ? C.orange : C.yellow },
      { label: t.s9res_perf_stab, score: stabScore,  color: stabScore >= 70 ? C.green : C.yellow },
      { label: t.s9res_perf_conf, score: confScore,  color: confScore >= 70 ? C.green : C.yellow },
      { label: t.s9res_perf_read, score: readScore,  color: readScore >= 70 ? C.cyan  : C.yellow },
    ];
    const metrics = [
      { label: t.s9res_temp,   val: `${temp}M°C`,       color: C.orange },
      { label: t.s9res_stab,   val: `${confPct}%`,      color: success ? C.green : C.yellow },
      { label: t.s9res_conf,   val: `${confPct}%`,      color: success ? C.green : C.yellow },
      { label: t.s9res_energy, val: `${fusionEnergy} MJ`, color: C.cyan },
      { label: t.s9res_q,      val: qFactor,            color: parseFloat(qFactor) >= 1 ? C.green : C.yellow },
    ];

    return (
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* ── Step + header ── */}
        <div className="px-6 pt-4 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3 mb-2">
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${C.cyan}55,transparent)` }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: 2, color: C.cyan, opacity: 0.75 }}>
              {t.s9res_step}
            </span>
            <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${C.cyan}55)` }} />
          </div>
          <h2 className="font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 24, color: C.textPri, letterSpacing: 2 }}>
            {t.s9res_title}
          </h2>
          <p style={{ fontFamily: "Inter", fontSize: 13, color: C.textSec, marginTop: 2 }}>{t.s9res_sub}</p>
        </div>

        {/* ── Summary banner ── */}
        <div className="px-6 pb-2 flex-shrink-0">
          <Panel className="p-4" style={{
            border: `1.5px solid ${accentColor}66`,
            background: `linear-gradient(135deg,${accentColor}12 0%,${C.surface} 100%)`,
            boxShadow: `0 0 24px ${accentColor}14`,
          }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-full flex items-center justify-center flex-shrink-0"
                style={{ width: 28, height: 28, background: accentColor, boxShadow: `0 0 14px ${accentColor}88` }}>
                {success
                  ? <CheckCircle size={17} color="#000" />
                  : <AlertTriangle size={16} color="#000" />}
              </div>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: 1.5, color: accentColor, fontWeight: 700 }}>
                {summaryLabel}
              </span>
            </div>
            <p style={{ fontFamily: "Inter", fontSize: 12, color: C.textSec, lineHeight: 1.5, paddingLeft: 43 }}>
              {summaryBody}
            </p>
          </Panel>
        </div>

        {/* ── Two-column: result cards + performance bars ── */}
        <div className="px-6 flex gap-4 flex-shrink-0">
          {/* Left: 5 result metric cards */}
          <div className="flex flex-col gap-2" style={{ width: 210 }}>
            {metrics.map(({ label, val, color }) => (
              <Panel key={label} className="flex items-center justify-between px-3 py-2">
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 0.8, color: C.textSec }}>
                  {label}
                </span>
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 700, color }}>
                  {val}
                </span>
              </Panel>
            ))}
          </div>

          {/* Right: performance summary bars */}
          <Panel className="flex-1 p-4">
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.textSec, display: "block", marginBottom: 12 }}>
              {t.s9res_perf}
            </span>
            <div className="flex flex-col gap-3">
              {perfBars.map(({ label, score, color }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontFamily: "Inter", fontSize: 11, color: C.textSec }}>{label}</span>
                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 700, color }}>{score}%</span>
                  </div>
                  <div className="rounded-full overflow-hidden" style={{ height: 7, background: "#0D1929" }}>
                    <div style={{
                      width: `${score}%`, height: "100%", borderRadius: 99,
                      background: `linear-gradient(90deg,${color}88,${color})`,
                      transformOrigin: "left center",
                      animation: "meter-fill 1.2s cubic-bezier(0.25,0.46,0.45,0.94) both",
                      boxShadow: score >= 70 ? `0 0 8px ${color}66` : undefined,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* ── WHAT HAPPENED? educational panel ── */}
        <div className="px-6 pt-3 flex-shrink-0">
          <Panel className="p-4" style={{ border: `1px solid ${C.cyan}22` }}>
            <div className="flex items-center gap-2 mb-2">
              <Info size={14} color={C.cyan} />
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 2, color: C.cyan, opacity: 0.75 }}>
                {t.s9res_what}
              </span>
            </div>
            <p style={{ fontFamily: "Inter", fontSize: 12, color: C.textSec, lineHeight: 1.6, paddingLeft: 22 }}>
              {t.s9res_what_body}
            </p>
          </Panel>
        </div>

        {/* ── Three action buttons ── */}
        <div className="px-6 pt-3 pb-5 flex-shrink-0">
          {/* Top row: RUN AGAIN + LEARN MORE */}
          <div className="flex gap-3 mb-3">
            <button onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all active:scale-95"
              style={{
                fontFamily: "'Space Grotesk',sans-serif", fontSize: 13,
                paddingTop: 13, paddingBottom: 13,
                background: "transparent",
                border: `1.5px solid #1E3A5F`,
                color: C.textSec,
              }}>
              <RotateCcw size={16} color={C.textSec} />
              {t.s9res_again}
            </button>
            {/* LEARN MORE — only button that goes to Learn More page */}
            <button onClick={() => go(10)}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-bold transition-all active:scale-95"
              style={{
                fontFamily: "'Space Grotesk',sans-serif", fontSize: 13,
                paddingTop: 13, paddingBottom: 13,
                background: `linear-gradient(135deg,${C.cyan}18 0%,${C.blue}28 100%)`,
                border: `1.5px solid ${C.cyan}`,
                color: C.cyan,
                boxShadow: `0 0 16px ${C.cyan}28`,
              }}>
              <BookOpen size={16} color={C.cyan} />
              {t.s9res_learn}
            </button>
          </div>
          {/* Back button */}
          <button onClick={() => go(8)}
            className="w-full flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all active:scale-95"
            style={{
              fontFamily: "'Space Grotesk',sans-serif", fontSize: 13,
              paddingTop: 11, paddingBottom: 11,
              background: "transparent",
              border: `1px solid #1E3A5F`,
              color: C.textSec,
            }}>
            {t.s9res_back}
          </button>
        </div>
      </div>
    );
  };

  // ── Screen 10: Learn More ────────────────────────────────────────────────────
  const Screen10 = () => (
    <div className="flex flex-col flex-1 px-6 py-4 gap-5 overflow-y-auto">
      <div>
        <h2 className="font-bold mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, color: C.textPri }}>
          {t.s8_title}
        </h2>
        <p style={{ fontFamily: "Inter", fontSize: 15, color: C.textSec }}>{t.s8_sub}</p>
      </div>
      {/* Facts */}
      <div>
        <p className="text-sm font-semibold mb-3 flex items-center gap-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.cyan }}>
          <Star size={15} color={C.cyan} /> {t.s8_facts}
        </p>
        <div className="flex flex-col gap-3">
          {[t.s8_f1, t.s8_f2, t.s8_f3, t.s8_f4].map((f: string, i: number) => (
            <Panel key={i} className="p-4">
              <div className="flex gap-3">
                <span className="font-mono text-sm font-bold flex-shrink-0 mt-0.5"
                  style={{ color: C.orange }}>0{i + 1}</span>
                <p style={{ fontFamily: "Inter", fontSize: 14, color: C.textSec, lineHeight: 1.6 }}>{f}</p>
              </div>
            </Panel>
          ))}
        </div>
      </div>
      {/* Reactors */}
      <div>
        <p className="text-sm font-semibold mb-3 flex items-center gap-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.blue }}>
          <Atom size={15} color={C.blue} /> {t.s8_reactors}
        </p>
        <div className="flex flex-col gap-2">
          {([
            { name: t.s8_r1, desc: t.s8_r1d, color: C.cyan },
            { name: t.s8_r2, desc: t.s8_r2d, color: C.blue },
            { name: t.s8_r3, desc: t.s8_r3d, color: C.orange },
            { name: t.s8_r4, desc: t.s8_r4d, color: C.green },
          ] as { name: string; desc: string; color: string }[]).map(({ name, desc, color }) => (
            <Panel key={name} className="p-4 flex items-center gap-3">
              <div className="w-1.5 self-stretch rounded-full flex-shrink-0" style={{ background: color }} />
              <div>
                <p className="font-semibold text-sm mb-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.textPri }}>{name}</p>
                <p className="text-xs" style={{ fontFamily: "Inter", color: C.textSec }}>{desc}</p>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── Render ──────────────────────────────────────────────────────────────────
  if (screen === 1) return <Screen1 />;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: C.bg, color: C.textPri }}>
      <style>{GLOBAL_CSS}</style>
      <Header screen={screen} lang={lang} onToggleLang={toggleLang} />

      {/* Screen content */}
      <motion.div key={screen} className="flex flex-col flex-1 overflow-hidden"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}>
        {screen === 2 && <Screen2 />}
        {screen === 3 && <Screen3 />}
        {screen === 4 && <Screen4 />}
        {screen === 5 && <Screen5 />}
        {screen === 6 && <Screen6 />}
        {screen === 7 && <Screen7 />}
        {screen === 8 && <Screen8 />}
        {screen === 9 && <Screen9 />}
        {screen === 10 && <Screen10 />}
      </motion.div>

      {/* Navigation */}
      {screen !== 7 && screen !== 8 && screen !== 9 && (
        <NavBar
          onBack={() => screen === 2 ? go(1) : go(screen - 1)}
          onNext={() => {
            if (screen === 6) { if (stabReady && confPct >= 70) handleAttemptFusion(); }
            else if (screen === 10) handleReset();
            else go(screen + 1);
          }}
          nextLabel={
            screen === 6 ? t.s6_cta
            : screen === 10 ? t.s8_cta
            : screen === 2 ? t.s2_cta
            : screen === 3 ? t.s3_cta
            : screen === 4 ? t.s4_cta
            : screen === 5 ? t.s5_cta
            : t.next
          }
          nextIcon={
            screen === 10 ? <RotateCcw size={20} />
            : screen === 6 ? <Zap size={20} />
            : <ChevronRight size={20} />
          }
          nextColor={
            screen === 6 ? (stabReady && confPct >= 70 ? C.green : C.cyan)
            : screen === 10 ? C.orange
            : C.cyan
          }
          nextDisabled={screen === 6 && (!stabReady || confPct < 70)}
        />
      )}
    </div>
  );
}

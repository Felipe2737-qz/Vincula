
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Upload, Cpu, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HowItWorksPage = () => {
  const { t } = useLanguage();

  const steps = [
    { icon: Upload, ...t.howItWorks.steps[0] },
    { icon: Cpu, ...t.howItWorks.steps[1] },
    { icon: CheckCircle, ...t.howItWorks.steps[2] },
  ];

  return (
    <>
      <Helmet>
        <title>{t.howItWorks.title}</title>
      </Helmet>
      
      <div className="min-h-screen bg-slate-950 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    {t.howItWorks.title}
                </h1>
                <p className="text-xl text-slate-400">
                    {t.howItWorks.subtitle}
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
                <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-slate-800 via-violet-900 to-slate-800 z-0" />

                {steps.map((step, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="relative z-10 flex flex-col items-center text-center"
                    >
                        <div className="w-24 h-24 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-8 shadow-xl shadow-black/50">
                            <step.icon className="w-10 h-10 text-violet-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                        <p className="text-slate-400 leading-relaxed max-w-sm">
                            {step.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </>
  );
};

export default HowItWorksPage;

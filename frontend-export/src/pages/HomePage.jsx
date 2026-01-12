
import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Clock, Search, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const featureIcons = [MessageCircle, Sparkles, Clock, Search];

  return (
    <>
      <Helmet>
        <title>Víncula - AI Relationship Analyst</title>
        <meta name="description" content={t.home.heroDescription} />
      </Helmet>

      <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
        
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-violet-700/20 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-pink-500/10 rounded-full blur-[100px] -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-900/30 border border-violet-500/30 mb-8 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-pink-500" />
                <span className="text-sm font-medium text-violet-200">AI Powered Psychology</span>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
                {t.home.heroTitle}
              </span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {t.home.heroDescription}
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Button 
                size="lg" 
                className="bg-violet-600 hover:bg-violet-700 text-white px-8 h-14 text-lg shadow-lg shadow-violet-600/25 transition-all hover:scale-105"
                onClick={() => navigate('/chat')}
              >
                {t.home.ctaButton}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white h-14 text-lg"
                onClick={() => navigate('/how-it-works')}
              >
                {t.home.secondaryCta}
              </Button>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-slate-900/50 relative border-y border-slate-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                  {t.home.analyzesTitle}
                </span>
              </h2>
              <p className="text-slate-400 text-lg">{t.home.analyzesSubtitle}</p>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {t.home.features.map((feature, index) => {
                const Icon = featureIcons[index];
                return (
                  <motion.div 
                    key={index} 
                    className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500/50 transition-colors group"
                    variants={itemVariants}
                  >
                    <div className="w-12 h-12 rounded-lg bg-slate-900 flex items-center justify-center mb-4 group-hover:bg-violet-900/20 transition-colors">
                      <Icon className="w-6 h-6 text-violet-400 group-hover:text-violet-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">
                      {feature.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-violet-900/50 to-pink-900/50 border border-violet-500/30 rounded-3xl p-12 text-center relative overflow-hidden">
               <div className="absolute inset-0 bg-grid-white/[0.02]" />
               <div className="relative z-10">
                 <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                   {t.home.readyToKnow}
                 </h2>
                 <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700 text-white px-10 h-14 text-lg font-semibold shadow-lg shadow-green-600/20"
                  onClick={() => navigate('/chat')}
                 >
                   {t.home.ctaButton}
                 </Button>
               </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default HomePage;

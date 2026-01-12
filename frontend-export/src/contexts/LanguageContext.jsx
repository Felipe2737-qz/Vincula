
import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const planStructures = {
  basic: { bonds: 50 },
  intermediate: { bonds: 120 },
  advanced: { bonds: 250 },
  premium: { bonds: 1000 }
};

const pricing = {
  basic: { BRL: 4.50, USD: 1.00, EUR: 0.99, GBP: 0.90 },
  intermediate: { BRL: 10.00, USD: 2.00, EUR: 1.99, GBP: 1.75 },
  advanced: { BRL: 20.00, USD: 4.00, EUR: 3.99, GBP: 2.90 },
  premium: { BRL: 75.00, USD: 14.00, EUR: 12.99, GBP: 11.00 }
};

const formatPrice = (amount, currency) => {
  const formats = {
    BRL: (val) => `R$ ${val.toFixed(2).replace('.', ',')}`,
    USD: (val) => `$${val.toFixed(2)}`,
    EUR: (val) => `€${val.toFixed(2)}`,
    GBP: (val) => `£${val.toFixed(2)}`
  };
  return formats[currency] ? formats[currency](amount) : `${amount.toFixed(2)}`;
};

const baseTranslations = {
  nav: {
    home: 'Home',
    howItWorks: 'How it Works',
    aiAssistant: 'Relationship Chat',
    plans: 'Plans',
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Logout',
    profile: 'Profile',
    settings: 'Settings',
    language: 'Language',
    currency: 'Currency'
  },
  home: {
    heroTitle: 'Discover in minutes if he or she is really interested in you',
    heroDescription: 'Víncula uses smart technology to analyze text patterns, response times, and behavioral psychology to give you clarity on your relationships.',
    ctaButton: 'Start Analysis Now',
    secondaryCta: 'How it Works',
    analyzesTitle: 'What Víncula Analyzes',
    analyzesSubtitle: 'Our technology looks deeper than just words',
    readyToKnow: 'Ready to know the truth?',
    features: [
      { title: 'Text Patterns', desc: 'Analyzes tone, frequency, and length of messages.' },
      { title: 'Emoji Meaning', desc: 'Decodes the hidden emotional meaning behind emojis.' },
      { title: 'Response Timing', desc: 'Interprets what delays and quick replies really mean.' },
      { title: 'Relationship Indicators', desc: 'Identifies signs of interest, cooling off, or mixed signals.' }
    ]
  },
  howItWorks: {
    title: 'How It Works',
    subtitle: 'From confusion to clarity in 3 simple steps',
    steps: [
      { title: 'Upload or Paste', desc: 'Paste the chat conversation or specific messages you want to analyze.' },
      { title: 'Smart Analysis', desc: 'Our system processes the interaction against millions of relationship patterns.' },
      { title: 'Get Clarity', desc: 'Receive a detailed psychological breakdown and advice on your next move.' }
    ]
  },
  aiAssistant: {
    title: 'Relationship Guide',
    placeholder: 'Paste a message here or ask: "What does it mean when..."',
    suggestionsTitle: 'Try asking:',
    suggestions: [
      'Analyze this text: "I guess we can hang out sometime"',
      'Why does he take 4 hours to reply but is online?',
      'Is she flirting or just being nice?',
      'Help me draft a text to ask him out'
    ],
    plans: {
      title: 'Choose Your Plan',
      subtitle: 'Invest in your peace of mind',
      basic: { name: 'Starter', desc: '50 Vínculos - Quick clarity' },
      intermediate: { name: 'Basic', desc: '120 Vínculos - Deep dive' },
      advanced: { name: 'Advanced', desc: '250 Vínculos - Full relationship tracking' },
      premium: { name: 'Premium', desc: '1000 Vínculos - Mastery' },
      buy: 'Select Plan'
    }
  },
  payment: {
    title: 'Secure Checkout',
    secureEncrypted: 'Payments are secure and encrypted',
    summary: 'Order Summary',
    total: 'Total'
  },
  auth: {
    loginTitle: 'Welcome Back',
    loginSubtitle: 'Enter your credentials to access your account',
    signupTitle: 'Create Account',
    signupSubtitle: 'Start your journey to clarity today',
    recoveryTitle: 'Reset Password',
    recoverySubtitle: 'Enter your email to receive a reset link',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Full Name',
    forgotPassword: 'Forgot password?',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    login: 'Log In',
    signup: 'Sign Up',
    sendLink: 'Send Reset Link',
    resetPassword: 'Reset Password',
    backToLogin: 'Back to Login',
    passwordStrength: 'Password Strength',
    terms: 'I accept the Terms of Service and Privacy Policy',
    weak: 'Weak',
    fair: 'Fair',
    good: 'Good',
    strong: 'Strong',
    passwordsDoNotMatch: 'Passwords do not match',
    invalidEmail: 'Invalid email address',
    required: 'Field is required'
  },
  settings: {
    title: 'Account Settings',
    profile: 'Profile',
    security: 'Security',
    preferences: 'Preferences',
    dangerZone: 'Danger Zone',
    updateProfile: 'Update Profile',
    changePassword: 'Change Password',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    deleteAccount: 'Delete Account',
    deleteConfirm: 'Are you sure you want to delete your account? This action cannot be undone.',
    cancel: 'Cancel',
    save: 'Save Changes'
  },
  cookie: {
    text: 'We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.',
    acceptAll: 'Accept All',
    reject: 'Reject',
    settings: 'Cookie Settings'
  }
};

export const translations = {
  en: baseTranslations,
  pt: {
    ...baseTranslations,
    nav: {
      home: 'Início',
      howItWorks: 'Como Funciona',
      aiAssistant: 'Chat',
      plans: 'Planos',
      login: 'Entrar',
      signup: 'Cadastrar',
      logout: 'Sair',
      profile: 'Perfil',
      settings: 'Configurações',
      language: 'Idioma',
      currency: 'Moeda'
    },
    auth: {
      loginTitle: 'Bem-vindo de volta',
      loginSubtitle: 'Entre com suas credenciais',
      signupTitle: 'Criar Conta',
      signupSubtitle: 'Comece sua jornada hoje',
      recoveryTitle: 'Redefinir Senha',
      recoverySubtitle: 'Digite seu e-mail para receber o link',
      email: 'E-mail',
      password: 'Senha',
      confirmPassword: 'Confirmar Senha',
      name: 'Nome Completo',
      forgotPassword: 'Esqueceu a senha?',
      dontHaveAccount: "Não tem uma conta?",
      alreadyHaveAccount: "Já tem uma conta?",
      login: 'Entrar',
      signup: 'Cadastrar',
      sendLink: 'Enviar Link',
      resetPassword: 'Redefinir Senha',
      backToLogin: 'Voltar para Login',
      passwordStrength: 'Força da Senha',
      terms: 'Aceito os Termos de Uso e Política de Privacidade',
      weak: 'Fraca',
      fair: 'Média',
      good: 'Boa',
      strong: 'Forte',
      passwordsDoNotMatch: 'As senhas não coincidem',
      invalidEmail: 'E-mail inválido',
      required: 'Campo obrigatório'
    },
    settings: {
      title: 'Configurações da Conta',
      profile: 'Perfil',
      security: 'Segurança',
      preferences: 'Preferências',
      dangerZone: 'Zona de Perigo',
      updateProfile: 'Atualizar Perfil',
      changePassword: 'Alterar Senha',
      currentPassword: 'Senha Atual',
      newPassword: 'Nova Senha',
      deleteAccount: 'Excluir Conta',
      deleteConfirm: 'Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.',
      cancel: 'Cancelar',
      save: 'Salvar Alterações'
    },
    cookie: {
      text: 'Usamos cookies para melhorar sua experiência, oferecer conteúdo personalizado e analisar nosso tráfego.',
      acceptAll: 'Aceitar Tudo',
      reject: 'Rejeitar',
      settings: 'Configurações'
    }
  },
  es: {
    ...baseTranslations,
    nav: {
      home: 'Inicio',
      howItWorks: 'Cómo Funciona',
      aiAssistant: 'Chat',
      plans: 'Planes',
      login: 'Acceder',
      signup: 'Registrarse',
      logout: 'Salir',
      profile: 'Perfil',
      settings: 'Ajustes',
      language: 'Idioma',
      currency: 'Moneda'
    },
    cookie: {
      text: 'Utilizamos cookies para mejorar su experiencia de navegación, ofrecer contenido personalizado y analizar nuestro tráfico.',
      acceptAll: 'Aceptar Todo',
      reject: 'Rechazar',
      settings: 'Ajustes'
    }
  },
  fr: {
    ...baseTranslations,
    nav: {
      home: 'Accueil',
      howItWorks: 'Comment ça marche',
      aiAssistant: 'Chat',
      plans: 'Forfaits',
      login: 'Connexion',
      signup: 'S\'inscrire',
      logout: 'Déconnexion',
      profile: 'Profil',
      settings: 'Paramètres',
      language: 'Langue',
      currency: 'Devise'
    },
    cookie: {
      text: 'Nous utilisons des cookies pour améliorer votre expérience de navigation, proposer un contenu personnalisé et analyser notre trafic.',
      acceptAll: 'Tout Accepter',
      reject: 'Rejeter',
      settings: 'Paramètres'
    }
  },
  de: {
    ...baseTranslations,
    nav: {
      home: 'Startseite',
      howItWorks: 'Funktionsweise',
      aiAssistant: 'Chat',
      plans: 'Preise',
      login: 'Anmelden',
      signup: 'Registrieren',
      logout: 'Abmelden',
      profile: 'Profil',
      settings: 'Einstellungen',
      language: 'Sprache',
      currency: 'Währung'
    },
    cookie: {
      text: 'Wir verwenden Cookies, um Ihr Surferlebnis zu verbessern, personalisierte Inhalte bereitzustellen und unseren Datenverkehr zu analysieren.',
      acceptAll: 'Alle Akzeptieren',
      reject: 'Ablehnen',
      settings: 'Einstellungen'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('pt'); 
  const [currency, setCurrency] = useState('BRL');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    const savedCurrency = localStorage.getItem('currency');
    
    if (savedLanguage && Object.keys(translations).includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
    
    if (savedCurrency && ['BRL', 'USD', 'EUR', 'GBP'].includes(savedCurrency)) {
      setCurrency(savedCurrency);
    } else if (savedLanguage === 'pt') {
      setCurrency('BRL');
    } else if (savedLanguage === 'en') {
      setCurrency('USD');
    } else if (savedLanguage === 'es' || savedLanguage === 'fr' || savedLanguage === 'de') {
      setCurrency('EUR');
    } else {
      setCurrency('USD');
    }
  }, []);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    const defaultCurrencies = { 'pt': 'BRL', 'en': 'USD', 'es': 'EUR', 'fr': 'EUR', 'de': 'EUR' };
    const newCurrency = defaultCurrencies[lang] || 'USD';
    setCurrency(newCurrency);
    localStorage.setItem('currency', newCurrency);
  };

  const switchCurrency = (curr) => {
    setCurrency(curr);
    localStorage.setItem('currency', curr);
  };

  const getPrice = (planKey) => {
    return formatPrice(pricing[planKey][currency], currency);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ 
      language, 
      switchLanguage, 
      currency,
      switchCurrency,
      t, 
      planStructures,
      pricing,
      getPrice,
      formatPrice
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

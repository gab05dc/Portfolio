import React, { useState, useEffect } from 'react';
import { 
  User, 
  GraduationCap, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Search, 
  Mail, 
  Home, 
  ChevronRight, 
  ExternalLink,
  Server,
  Network,
  ShieldCheck,
  Cpu,
  Globe,
  Github,
  Linkedin,
  FileText,
  Menu,
  X,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const Section = ({ id, title, children, icon: Icon }: { id: string, title: string, children: React.ReactNode, icon: any }) => (
  <section id={id} className="py-20 px-6 max-w-6xl mx-auto scroll-mt-20">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-600 rounded-lg text-white">
          <Icon size={24} />
        </div>
        <h2 className="text-3xl font-bold text-slate-100">{title}</h2>
      </div>
      <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
    </motion.div>
    {children}
  </section>
);

const Card = ({ title, subtitle, date, description, tags, icon: Icon }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-800 hover:shadow-md transition-all"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-3">
        {Icon && <div className="p-2 bg-blue-900/20 text-blue-400 rounded-lg"><Icon size={20} /></div>}
        <div>
          <h3 className="font-bold text-lg text-slate-100">{title}</h3>
          <p className="text-blue-400 font-medium text-sm">{subtitle}</p>
        </div>
      </div>
      {date && <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{date}</span>}
    </div>
    <p className="text-slate-200 text-sm leading-relaxed mb-4">{description}</p>
    {tags && (
      <div className="flex flex-wrap gap-2">
        {tags.map((tag: string) => (
          <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-200 text-[10px] font-bold uppercase tracking-wider rounded-md">
            {tag}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);

export default function App() {
  const [activePage, setActivePage] = useState('accueil');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Chat state for Veille section
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    { role: 'ai', content: "Bonjour ! Je suis votre assistant spécialisé sur la veille ransomware et cybersécurité des PME. Posez-moi vos questions sur le fonctionnement des ransomwares, les moyens de défense ou l'actualité cyber." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isTyping) return;
    
    const text = userInput.trim();
    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', content: text }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: text,
        config: {
          systemInstruction: `Tu es un assistant spécialisé en cybersécurité, expert des ransomwares ciblant les PME et entreprises privées. 
Tu réponds uniquement aux questions liées à ce sujet de veille technologique dans le cadre d'un BTS SIO option SISR.
Tes réponses sont claires, concises (3-5 phrases maximum), pédagogiques et adaptées à un étudiant BTS.
Tu utilises des exemples concrets et des chiffres récents quand c'est pertinent.
Si la question est hors sujet, redirige poliment vers le thème de la veille.
Réponds toujours en français.`,
        },
      });
      
      setChatMessages(prev => [...prev, { role: 'ai', content: response.text || "Je n'ai pas pu générer de réponse." }]);
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { role: 'ai', content: "Une erreur est survenue. Vérifiez votre connexion et réessayez." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const navLinks = [
    { name: 'Accueil', id: 'accueil', icon: Home },
    { name: 'À propos', id: 'propos', icon: User },
    { name: 'Formation', id: 'formation', icon: GraduationCap },
    { name: 'Compétences', id: 'competences', icon: Code },
    { name: 'E5', id: 'e5', icon: FileText },
    { name: 'Expérience', id: 'experience', icon: Briefcase },
    { name: 'Projet', id: 'projet', icon: FolderOpen },
    { name: 'Veille', id: 'veille', icon: Search },
    { name: 'Contact', id: 'contact', icon: Mail },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'accueil':
        return (
          <motion.section 
            key="accueil"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-slate-950"
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#2563eb_0%,transparent_50%)]"></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-6 py-3 bg-blue-900/30 text-blue-400 text-lg lg:text-xl font-bold uppercase tracking-widest rounded-full mb-8">
                  Étudiant 19 ans BTS SIO SISR - 2ème année
                </span>
                <h1 className="text-6xl lg:text-9xl font-black text-slate-100 leading-[0.9] mb-12 tracking-tighter">
                  GABRIEL <br />
                  <span className="text-blue-500 italic">DRAZIC</span>
                </h1>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => setActivePage('propos')} className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2">
                    Me découvrir <ChevronRight size={20} />
                  </button>
                  <button onClick={() => setActivePage('projet')} className="px-8 py-4 bg-slate-900 text-slate-100 border border-slate-800 font-bold rounded-2xl hover:bg-slate-800 transition-all flex items-center gap-2">
                    Voir mes projets
                  </button>
                  <a 
                    href="/CV_Gabriel_Drazic.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-white/10 text-white border border-white/10 font-bold rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2"
                  >
                    <FileText size={20} /> Télécharger mon CV
                  </a>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden lg:block relative"
              >
                <div className="w-full aspect-square bg-blue-600 rounded-[40px] rotate-6 absolute inset-0 opacity-10"></div>
                <div className="w-full aspect-square bg-slate-900 rounded-[40px] shadow-2xl relative overflow-hidden flex items-center justify-center border border-slate-800 p-12">
                  <div className="grid grid-cols-2 gap-8 w-full">
                    {[Server, Network, ShieldCheck, Cpu].map((Icon, i) => (
                      <motion.div 
                        key={i}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, delay: i * 0.5, repeat: Infinity }}
                        className="p-8 bg-blue-900/20 rounded-3xl flex items-center justify-center text-blue-400"
                      >
                        <Icon size={48} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
        );
      case 'propos':
        return (
          <motion.div key="propos" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="propos" title="À Propos" icon={User}>
              <div className="grid lg:grid-cols-3 gap-12 items-start">
                <div className="lg:col-span-2 space-y-6 text-lg text-slate-200 leading-relaxed">
                  <p>
                    Je me nomme <strong>Gabriel</strong>, je suis étudiant au lycée <strong>Saint Charles de Foucauld</strong> en deuxième année de <strong>BTS SIO</strong> option <strong>SISR</strong> (Solutions d’Infrastructure, Systèmes et Réseaux). J’aime comprendre comment les systèmes fonctionnent, analyser, tester, découvrir de nouvelles technologies et progresser au fil des projets. J’apprends du mieux possible en ayant la possibilité de pratiquer au cours de projet scolaire ou lors de stages.
                  </p>
                  <p>
                    Mise à part l’informatique, je suis très investi dans le sport, je pratique du <strong>MMA</strong> et de la <strong>musculation</strong>. Ces activités physiques me permettent de décompresser au quotidien. J’aime aussi les films et séries, un moyen pour moi de conserver une grande curiosité et de plonger dans de nouveaux univers.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-6 pt-6">
                    <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800">
                      <h4 className="font-bold text-slate-100 mb-2">Ma Vision</h4>
                      <p className="text-sm">L'informatique n'est pas qu'un outil, c'est le socle de la stratégie d'entreprise moderne.</p>
                    </div>
                    <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800">
                      <h4 className="font-bold text-slate-100 mb-2">Mes Valeurs</h4>
                      <p className="text-sm">Rigueur, curiosité technologique et esprit d'équipe sont mes moteurs au quotidien.</p>
                    </div>
                  </div>

                  <div className="pt-8">
                    <h3 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
                      <GraduationCap className="text-blue-400" /> Parcours Scolaire
                    </h3>
                    <div className="space-y-8">
                      <div className="relative pl-8 border-l-2 border-slate-800">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-950"></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                          <h4 className="text-xl font-bold text-slate-100">BTS SIO option SISR</h4>
                          <span className="text-blue-400 font-mono text-sm">2024 — 2026</span>
                        </div>
                        <p className="text-slate-300 font-medium">Campus La Madone</p>
                        <p className="text-slate-300 text-sm">9 rue des Roses 75018 Paris</p>
                        <p className="text-slate-200 mt-2 text-sm italic">Actuellement en deuxième année.</p>
                      </div>

                      <div className="relative pl-8 border-l-2 border-slate-800">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-slate-700 rounded-full border-4 border-slate-950"></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                          <h4 className="text-xl font-bold text-slate-100">BAC STMG option Gestion Finance</h4>
                          <span className="text-slate-300 font-mono text-sm">2023 — 2024</span>
                        </div>
                        <p className="text-slate-300 font-medium">Lycée Saint Charles de Foucauld</p>
                        <p className="text-slate-300 text-sm">5 Rue de la Madone 75018 Paris</p>
                      </div>

                      <div className="relative pl-8 border-l-2 border-slate-800">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-950"></div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                          <h4 className="text-xl font-bold text-slate-100">PSC1</h4>
                          <span className="text-slate-300 font-mono text-sm">2023 — 2024</span>
                        </div>
                        <p className="text-slate-200 text-sm">Prévention et Secours Civiques de niveau 1</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-900/20">
                    <h3 className="text-xl font-bold mb-6">Informations</h3>
                    <ul className="space-y-4">
                      <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="opacity-70">Âge</span>
                        <span className="font-semibold">19 ans</span>
                      </li>
                      <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="opacity-70">Localisation</span>
                        <span className="font-semibold">Paris, 75018</span>
                      </li>
                      <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="opacity-70">Statut</span>
                        <span className="font-semibold">Étudiant SISR</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-70">Langues</span>
                        <span className="font-semibold">Français, Anglais (A2)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'formation':
        return (
          <motion.div key="formation" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="formation" title="Formation" icon={GraduationCap}>
              <div className="max-w-4xl space-y-12">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <GraduationCap className="text-blue-400 w-6 h-6" />
                    </div>
                    Présentation du BTS SIO
                  </h3>
                  <p className="text-lg text-slate-200 leading-relaxed">
                    C'est une formation de deux ans qui couvre autant la gestion des réseaux que le développement d'applications. Elle se divise en deux options : SISR pour ceux qui s'orientent vers les infrastructures et les systèmes, SLAM pour ceux qui préfèrent le développement. Les stages en entreprise font partie intégrante du cursus ; c'est à ce moment que nous confrontons la théorie à la pratique.
                  </p>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <Network className="text-blue-400 w-6 h-6" />
                    </div>
                    Option SISR
                  </h3>
                  <p className="text-lg text-slate-200 leading-relaxed">
                    L'option SISR forme à l'administration des serveurs, à la configuration des équipements réseau, à la virtualisation et à la gestion de la sécurité des systèmes d'information. Elle s'adresse à ceux qui veulent comprendre comment un réseau fonctionne, pourquoi il peut être vulnérable et comment le protéger. La cybersécurité y occupe une place centrale, c'est un domaine en constante évolution qui ouvre des débouchés variés après le BTS.
                  </p>
                </div>

                <div className="p-8 bg-slate-900/50 rounded-3xl border border-slate-800">
                  <h4 className="text-xl font-bold text-slate-100 mb-6">
                    Les diplômés peuvent s’orienter vers des postes tels que :
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Administrateur systèmes et réseaux",
                      "Technicien support informatique",
                      "Administrateur de bases de données",
                      "Technicien réseau / technicien sécurité",
                      "Responsable ou assistant informatique"
                    ].map((job, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-slate-950/50 rounded-xl border border-slate-800/50">
                        <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <span className="text-slate-300">{job}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'competences':
        return (
          <motion.div key="competences" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="competences" title="Compétences" icon={Code}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Réseaux & Infrastructure */}
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all group">
                  <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                      <Network className="text-blue-400 w-5 h-5" />
                    </div>
                    Réseaux & Infrastructure
                  </h3>
                  <div className="space-y-3">
                    {[
                      'TCP/IP, HTTP, Modèle OSI',
                      'Routeurs, Commutateurs, VLAN',
                      'PacketTracer (Maquettage infrastructure)'
                    ].map(skill => (
                      <div key={skill} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <span className="text-slate-200 text-sm leading-tight">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Systèmes & Sécurité */}
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all group">
                  <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                      <Server className="text-blue-400 w-5 h-5" />
                    </div>
                    Systèmes & Sécurité
                  </h3>
                  <div className="space-y-3">
                    {[
                      'Windows & Linux (Client/Serveur)',
                      'Domaine AD, Rôle serveur DHCP, DNS',
                      'Cybersécurité (RGPD, CNIL, 12 règles PME)',
                      'Virtualisation : VirtualBox',
                      'Gestion de Parcs & Incidents'
                    ].map(skill => (
                      <div key={skill} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <span className="text-slate-200 text-sm leading-tight">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dev & Données */}
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all group">
                  <h3 className="text-xl font-bold text-slate-100 flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                      <Code className="text-blue-400 w-5 h-5" />
                    </div>
                    Dev & Données
                  </h3>
                  <div className="space-y-3">
                    {[
                      'Langages : HTML, PHP, Python',
                      'SGBD : ACCESS, MySQL, SQL'
                    ].map(skill => (
                      <div key={skill} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <span className="text-slate-200 text-sm leading-tight">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'e5':
        return (
          <motion.div key="e5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="e5" title="Épreuve E5" icon={FileText}>
              <div className="max-w-4xl space-y-8">
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 shadow-sm">
                  <p className="text-lg text-slate-200 leading-relaxed">
                    L’épreuve E5 du BTS SIO repose sur la création d’un portfolio mettant en avant plusieurs réalisations effectuées durant la formation, en lien avec l’option choisie (SISR ou SLAM). Ces réalisations s’inscrivent dans des contextes professionnels simulés ou réels, où l’objectif est de répondre à des besoins informatiques concrets, comme l’amélioration d’une infrastructure existante ou le développement d’une solution adaptée. À travers cette épreuve, il s’agit de démontrer sa capacité à comprendre une problématique, à proposer des solutions pertinentes et à les mettre en œuvre en mobilisant ses compétences techniques. Le portfolio permet ainsi de présenter les projets réalisés, d’expliquer les démarches adoptées et de prendre du recul sur le travail effectué.
                  </p>
                </div>
                
                <div className="flex justify-center pt-4">
                  <a 
                    href="/Tableau_de_synthese.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 flex items-center gap-3"
                  >
                    <FileText size={24} /> Voir mon tableau de synthèse (PDF)
                  </a>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'experience':
        return (
          <motion.div key="experience" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="experience" title="Expérience Professionnelle" icon={Briefcase}>
              <div className="space-y-8">
                <Card 
                  title="Stage de 5 semaines"
                  subtitle="Nexia"
                  date="5 Janvier - 6 Février 2026"
                  description="J'ai réalisé un stage lors de ma seconde année de BTS dans l'entreprise nommée Nexia, issue d'une récente fusion entre deux entreprises (ACA et SEFICO). Nexia possède plusieurs sites, j'ai donc eu l'opportunité d'intervenir sur ces différents lieux, principalement dans le 16e, mais aussi dans le 17e, à Argenteuil et à Montesson. Mes principales activités furent l'installation de nouveaux postes informatiques, environ 200 PC étaient à remplacer. Sur ces postes, j'ai effectué les diverses mises à jour et complété plusieurs tableaux Excel en y renseignant les informations demandées. J'ai ensuite intégré ces PC dans l'Active Directory avant de les attribuer aux collaborateurs de l'entreprise."
                  tags={["Active Directory", "Centreon", "Debian", "Support"]}
                  icon={Briefcase}
                />
                <Card 
                  title="Stage de 5 semaines"
                  subtitle="La Poste"
                  date="5 Mai - 6 Juin 2025"
                  description="Durant mon stage à La Poste, j'ai participé à des tâches informatiques telles que l'assistance aux utilisateurs de premier niveau, l'inventaire du matériel et la mise à jour des logiciels."
                  tags={["Support niveau 1", "Vérification logiciels"]}
                  icon={Briefcase}
                />
              </div>
            </Section>
          </motion.div>
        );
      case 'projet':
        return (
          <motion.div key="projet" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="projet" title="Mes Projets" icon={FolderOpen}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group relative overflow-hidden rounded-3xl bg-slate-900 aspect-video">
                  <img 
                    src="https://picsum.photos/seed/network/800/450" 
                    alt="Projet Réseau" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-slate-900 to-transparent">
                    <h3 className="text-2xl font-bold text-white mb-2">Infrastructure Hybride</h3>
                    <p className="text-slate-300 text-sm mb-4">Mise en place d'un tunnel VPN entre un site local et un VPC AWS.</p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase rounded-full">AWS</span>
                      <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-bold uppercase rounded-full">pfSense</span>
                    </div>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl bg-slate-900 aspect-video">
                  <img 
                    src="https://picsum.photos/seed/server/800/450" 
                    alt="Projet Serveur" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-slate-900 to-transparent">
                    <h3 className="text-2xl font-bold text-white mb-2">Cluster de Virtualisation</h3>
                    <p className="text-slate-300 text-sm mb-4">Déploiement d'un cluster Proxmox avec stockage partagé Ceph.</p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase rounded-full">Proxmox</span>
                      <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-bold uppercase rounded-full">Ceph</span>
                    </div>
                  </div>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'veille':
        return (
          <motion.div key="veille" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="veille" title="Veille Technologique" icon={Search}>
              <div className="space-y-12">
                {/* Header Section */}
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-emerald-500"></div>
                  <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">BTS SIO option SISR — Épreuve E5</div>
                  <h3 className="text-3xl font-black text-slate-100 mb-2">Ransomwares & PME</h3>
                  <p className="text-slate-300 text-lg mb-6 italic">"Les ransomwares ciblant les entreprises privées : fonctionnement et moyens de défense"</p>
                  <div className="flex flex-wrap gap-2">
                    {['Cybersécurité', 'Infrastructure réseau', 'PME', 'ANSSI', '2025'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-wider rounded-full border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 text-center">
                    <div className="text-4xl font-black text-red-500 mb-2">60%</div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-tighter">des victimes de ransomware en France sont des PME/ETI</p>
                  </div>
                  <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 text-center">
                    <div className="text-4xl font-black text-amber-500 mb-2">+126%</div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-tighter">d'attaques ransomware au 1er trimestre 2025 vs 2024</p>
                  </div>
                  <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 text-center">
                    <div className="text-4xl font-black text-blue-500 mb-2">280k€</div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-tighter">coût moyen d'une attaque pour une PME en France</p>
                  </div>
                </div>

                {/* 3 Axes */}
                <div className="space-y-4">
                  {[
                    { id: '01', title: "Fonctionnement d'un ransomware", desc: "Infiltration du système → chiffrement des données → demande de rançon. Les attaquants détruisent les sauvegardes accessibles avant de chiffrer." },
                    { id: '02', title: "Pourquoi les PME sont ciblées", desc: "Données sensibles, faible maturité en sécurité, budgets IT limités. L'exploitation de vulnérabilités est en cause dans 29% des attaques (Sophos, 2026)." },
                    { id: '03', title: "Moyens de défense", desc: "Règle de sauvegarde 3-2-1, mises à jour régulières, segmentation réseau (VLAN), authentification forte (MFA), sensibilisation des collaborateurs." }
                  ].map(axis => (
                    <div key={axis.id} className="flex gap-6 p-6 bg-slate-900/30 rounded-2xl border border-slate-800 items-start">
                      <div className="text-3xl font-black text-slate-800 leading-none">{axis.id}</div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-100 mb-1">{axis.title}</h4>
                        <p className="text-sm text-slate-300 leading-relaxed">{axis.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Push / Pull Section */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Passif - Push */}
                  <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 flex flex-col h-full">
                    <div className="inline-block px-3 py-1 bg-blue-900/30 text-blue-400 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 w-fit">Passif — Push</div>
                    <h4 className="text-xl font-bold text-slate-100 mb-2">Google Alertes</h4>
                    <p className="text-sm text-slate-400 mb-6 italic">L'information vient à moi automatiquement</p>
                    
                    <div className="flex items-center gap-2 mb-8 bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">Nouvel article</span>
                      <ChevronRight size={14} className="text-slate-600" />
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">Google</span>
                      <ChevronRight size={14} className="text-slate-600" />
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">Mon e-mail</span>
                    </div>

                    <div className="space-y-4 mt-auto">
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">Mots-clés</p>
                          <p className="text-sm text-slate-200">«ransomware entreprise France», «cyberattaque PME 2025»</p>
                        </div>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">Avantage</p>
                          <p className="text-sm text-slate-200">Aucune action requise, réception en temps réel.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actif - Pull */}
                  <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 flex flex-col h-full">
                    <div className="inline-block px-3 py-1 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 w-fit">Actif — Pull</div>
                    <h4 className="text-xl font-bold text-slate-100 mb-2">Recherche manuelle</h4>
                    <p className="text-sm text-slate-400 mb-6 italic">Je vais chercher l'information moi-même</p>
                    
                    <div className="flex items-center gap-2 mb-8 bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">Moi</span>
                      <ChevronRight size={14} className="text-slate-600" />
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">Requête</span>
                      <ChevronRight size={14} className="text-slate-600" />
                      <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded">ANSSI / LeMagIT</span>
                    </div>

                    <div className="space-y-4 mt-auto">
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">Sources</p>
                          <p className="text-sm text-slate-200">cert.ssi.gouv.fr, lemagit.fr, 01net.com</p>
                        </div>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-500 uppercase">Avantage</p>
                          <p className="text-sm text-slate-200">Recherche ciblée sur des sources officielles et fiables.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-900/30 rounded-2xl border-l-4 border-blue-600 text-slate-300 text-sm leading-relaxed italic">
                  Ces deux méthodes sont <strong>complémentaires</strong> : le Push assure une veille continue et automatique, le Pull permet d'approfondir un sujet sur des sources de référence. Leur combinaison garantit une veille exhaustive et de qualité.
                </div>

                {/* AI Chat Section */}
                <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden">
                  <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 bg-emerald-500 rounded-full ${isTyping ? 'animate-pulse' : ''}`}></div>
                      <span className="text-sm font-bold text-slate-100">Assistant IA — Veille Ransomware</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Posez vos questions</span>
                  </div>
                  <div className="p-6 h-80 overflow-y-auto space-y-4 bg-slate-950/50 scroll-smooth">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} max-w-[85%] ${msg.role === 'user' ? 'ml-auto' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${msg.role === 'ai' ? 'bg-blue-900/30 border border-blue-800 text-blue-400' : 'bg-emerald-900/30 border border-emerald-800 text-emerald-400'}`}>
                          {msg.role === 'ai' ? 'IA' : 'MOI'}
                        </div>
                        <div className={`p-3 rounded-2xl text-sm text-slate-200 border ${msg.role === 'ai' ? 'bg-slate-900 border-slate-800 rounded-tl-none' : 'bg-blue-900/20 border-blue-800/30 rounded-tr-none'}`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-3 max-w-[85%]">
                        <div className="w-8 h-8 rounded-full bg-blue-900/30 border border-blue-800 flex items-center justify-center text-[10px] font-bold text-blue-400 shrink-0">IA</div>
                        <div className="p-3 bg-slate-900 rounded-2xl rounded-tl-none border border-slate-800 flex gap-1 items-center">
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce"></div>
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce delay-75"></div>
                          <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce delay-150"></div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4 bg-slate-900 border-t border-slate-800">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Posez une question sur les ransomwares..." 
                        className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={isTyping || !userInput.trim()}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <Send size={16} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {[
                        "Comment fonctionne un ransomware ?",
                        "Pourquoi les PME sont ciblées ?",
                        "Quels sont les moyens de défense ?"
                      ].map(suggestion => (
                        <button 
                          key={suggestion}
                          onClick={() => { setUserInput(suggestion); }}
                          className="text-[10px] px-3 py-1 bg-slate-800 text-slate-400 rounded-full border border-slate-700 hover:border-blue-500 hover:text-blue-400 transition-all"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-4 text-center">Veille technologique — BTS SIO SISR · Sources : ANSSI, CERT-FR, Sophos, Orange Cyberdefense</p>
                  </div>
                </div>
              </div>
            </Section>
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Section id="contact" title="Contact" icon={Mail}>
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <h3 className="text-3xl font-bold text-slate-100">Travaillons ensemble.</h3>
                  <p className="text-lg text-slate-200">
                    Vous avez un projet, une opportunité de stage ou simplement une question ? N'hésitez pas à me contacter via le formulaire ou mes réseaux sociaux.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-slate-900 rounded-2xl border border-slate-800">
                      <div className="p-3 bg-blue-900/20 text-blue-400 rounded-xl"><Mail size={24} /></div>
                      <div>
                        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Email</p>
                        <p className="font-bold text-slate-100">gabriel.drazic1@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-slate-900 rounded-2xl border border-slate-800">
                      <div className="p-3 bg-blue-900/20 text-blue-400 rounded-xl"><Linkedin size={24} /></div>
                      <div>
                        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Téléphone</p>
                        <p className="font-bold text-slate-100">07 67 46 77 83</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <form className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-sm space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-100">Nom</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-100" placeholder="Votre nom" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-100">Email</label>
                      <input type="email" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-100" placeholder="votre@email.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-100">Sujet</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-100" placeholder="Sujet de votre message" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-100">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none text-slate-100" placeholder="Votre message..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20">
                    Envoyer le message
                  </button>
                </form>
              </div>
            </Section>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30 selection:text-blue-100 bg-slate-950 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter text-blue-500 cursor-pointer"
            onClick={() => setActivePage('accueil')}
          >
            PORTFOLIO
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => setActivePage(link.id)}
                className={`px-4 py-2 text-sm font-semibold transition-colors rounded-full ${activePage === link.id ? 'text-blue-400 bg-blue-900/20' : 'text-slate-200 hover:text-blue-400 hover:bg-blue-900/10'}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link.name}
                  onClick={() => {
                    setActivePage(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 p-4 text-xl font-bold border-b border-slate-800 w-full text-left ${activePage === link.id ? 'text-blue-400' : 'text-slate-100'}`}
                >
                  <link.icon className={activePage === link.id ? 'text-blue-400' : 'text-blue-500'} size={24} />
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div 
            className="text-xl font-black tracking-tighter text-blue-500 cursor-pointer"
            onClick={() => setActivePage('accueil')}
          >
            PORTFOLIO
          </div>
          <p className="text-slate-300 text-sm font-medium">
            © 2026 Gabriel Drazic - Portfolio BTS SIO SISR. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 text-slate-300 hover:text-blue-400 transition-colors"><Github size={20} /></a>
            <a href="#" className="p-2 text-slate-300 hover:text-blue-400 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="p-2 text-slate-300 hover:text-blue-400 transition-colors"><Globe size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Globe, X, ExternalLink, Download, Play, MapPin, Activity, Package, Target, Calendar, CheckCircle, Star, Zap, TrendingUp, Sparkles, Rocket, Hash, Cpu } from 'lucide-react';

// --- Gemini API 辅助函数 ---
const callGeminiWithRetry = async (prompt, systemInstruction, retries = 5) => {
  const apiKey = ""; 
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const payload = { contents: [{ parts: [{ text: prompt }] }], systemInstruction: { parts: [{ text: systemInstruction }] } };
  const delays = [1000, 2000, 4000, 8000, 16000];
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      return result.candidates?.[0]?.content?.parts?.[0]?.text || "AI generation completed but returned no text.";
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(res => setTimeout(res, delays[i]));
    }
  }
};

// --- 翻译与内容数据 ---
const translations = {
  zh: {
    nav: { about: '关于我', experience: '履历', projects: '核心项目', media: '视觉资产', resume: '下载简历' },
    hero: {
      name: '赵海玲',
      enName: 'Hayley Zhao',
      title: '内容策划的跨文化实践者（APAC Focus）',
      tags: ['内容策略 · 本地化 · 项目管理', '泰语流利，英语工作交流', '从0-1体系构建'],
      scroll: '向下滚动'
    },
    about: {
      title: '关于我',
      btnText: '点击方块解锁个人画像',
      modalTitle: '个人画像',
      quote: '“在我们不断向前的途中，不要忘了我们为何出发。”',
      content: '精通泰语与英语，拥有多年家电（海尔）与智能家电（添可）的海外实战经验。擅长将总部战略转化为高转化率的本地化内容。致力于用跨文化视角打破市场壁垒，驱动品牌声量与销售的双效增长。'
    },
    experience: {
      tag: '履历',
      title: '品牌内容实战轨迹',
      jobs: [
        {
          period: '2025.02 — 至今 · 苏州',
          company: '苏州添可科技有限公司',
          role: '渠道营销经理 · 亚太',
          icon: <Zap size={24} />,
          points: [
            '主导新加坡、马来西亚、泰国、香港新品发布会内容策划，活动参与超万人，首周销售额达月目标50%',
            '从零搭建亚太多国内容体系及资产库，产出200+高质量素材，区域营销效率提升30%'
          ]
        },
        {
          period: '2022.09 — 2025.01 · 中东',
          company: '海尔海外电器有限公司',
          role: '中东运营经理',
          icon: <MapPin size={24} />,
          points: [
            '本地化内容策略制定，深度竞品分析，成功提升市场份额15%',
            '搭建海外直发业务运营体系，项目按时交付率95%+，建立内容复盘机制'
          ]
        },
        {
          period: '2018.09 — 2022.09 · 泰国',
          company: '海尔海外 · 泰国市场',
          role: '厨电产品经理 & 品牌营销经理',
          icon: <Package size={24} />,
          points: [
            '策划空气炸锅差异化内容，3个月售出5万台，创品类记录；中高端产品销量占比提至40%',
            '从零搭建泰国社媒矩阵，3个月粉丝破50万；TikTok挑战赛VV超当地人口2倍，搜索量增200%'
          ]
        }
      ]
    },
    projects: {
      tag: '作品',
      title: '内容策划案例分类',
      subtitle: '跨区域上市 · 社交媒体战役 · 本地化内容体系 —— 每项都包含策略、执行与可衡量的成果。',
      featureLabel: '核心重点全案',
      strategyTag: '策略拆解',
      categories: [
        {
          title: '跨国上市全案策划',
          icon: <Rocket size={20} className="text-[#A2D2FF]" />,
          cases: [
            {
              title: '添可亚太四国同步新品上市',
              desc: '针对新加坡、马来西亚、泰国、香港进行用户洞察，制定差异化内容策略，设计brief与脚本模板，搭建资产库与效果追踪体系。',
              result: '成果：品牌声量+300% · 首周销售额达月目标50% · 项目策划时间节省40%',
              details: ['多国洞察', '脚本模板', '资产库搭建', '效果追踪'],
              metrics: [
                { label: '品牌声量', val: '+300%', icon: <TrendingUp size={14} /> },
                { label: '首周达成', val: '50%', icon: <Activity size={14} /> },
                { label: '效率提升', val: '40%', icon: <Activity size={14} /> }
              ],
              image: 'https://pic1.imgdb.cn/item/69bfad53ccd26bacb4d86ab5.jpg',
            }
          ]
        },
        {
          title: '社交媒体增长战役',
          icon: <Hash size={20} className="text-[#84DCC6]" />,
          cases: [
            {
              title: '泰国TikTok挑战赛 #海尔活力厨房',
              desc: '策划植入产品卖点的短视频挑战赛，联合KOL引爆UGC，实现互动量百万级。',
              result: '成果：VV超当地人口2倍 · 品牌搜索量+200%',
              image: 'https://pic1.imgdb.cn/item/69bfae27ccd26bacb4d86e8b.jpg',
            },
            {
              title: '泰国社交媒体矩阵从0到1',
              desc: '制定Facebook、Line、Instagram内容策略，建立效果监测体系。',
              result: '成果：3个月粉丝破50万 · 互动率行业领先',
              image: 'https://pic1.imgdb.cn/item/69c003bdccd26bacb4d993fe.jpg',
            }
          ]
        },
        {
          title: '本地化内容 & 资产构建',
          icon: <Globe size={20} className="text-[#FFD6BA]" />,
          cases: [
            {
              title: '泰国厨电内容资产库与差异化',
              desc: '建立产品全周期内容计划，开发本土化场景化素材。',
              result: '成果：空气炸锅3个月售5万台 · 中高端占比40%',
              image: 'https://pic1.imgdb.cn/item/69bfbe1fccd26bacb4d8dadd.jpg',
            },
            {
              title: '海尔马拉松品牌活动内容策划',
              desc: '通过故事化内容传播提升品牌美誉度，整合全渠道传播素材。',
              result: '成果：美誉度提升 · 搜索量增200%',
              image: 'https://pic1.imgdb.cn/item/69bfbfbeccd26bacb4d8db11.jpg',
            }
          ]
        }
      ]
    },
    media: {
      tag: '视觉资产',
      title: '视觉呈现与内容资产',
      subtitle: '深耕内容不仅在于策略，更在于对最终视觉表达的极致把控。',
      videoLabel: '主推营销概念长视频 / 品牌微电影',
      galleryLabel: '方案与平面视觉展示',
      videoPlaceholder: '点击播放品牌视觉大片',
      strategyLabel: '设计策划思路',
      videoStrategy: '视频以“科技改变生活”为主线，将海尔家电从功能产品升级为智能伙伴。三步策略：情感共鸣→技术信任→价值升华，用科技温度实现差异化。',
      graphics: [
        {
          title: '线下发布会主视觉',
          img: 'https://pic1.imgdb.cn/item/69bfaed9ccd26bacb4d8713f.jpg',
          strategy: '以双品牌联合为核心，聚焦产品质感，传递专业科技发布会调性。'
        },
        {
          title: '社媒互动海报',
          img: 'https://pic1.imgdb.cn/item/69bfadd5ccd26bacb4d86d29.jpg',
          strategy: '借情人节氛围种草洗地机，适配移动端社媒裂变传播。'
        },
        {
          title: '产品卖点长图',
          img: 'https://pic1.imgdb.cn/item/69bfae71ccd26bacb4d86fa1.jpg',
          strategy: '以当地美食场景承载灶具参数，模块化排版适配滑动阅读，强化产品生活感。'
        }
      ]
    },
    ai: { btnText: 'AI 追问', error: 'AI 暂时无法响应。', label: 'Hayley 深度解答：' },
    footer: { rights: '© 2026 Hayley Zhao. All rights reserved.', text: '用策略驱动创意，以内容赋能商业' }
  },
  en: {
    nav: { about: 'About', experience: 'Journey', projects: 'Key Projects', media: 'Media Assets', resume: 'Resume' },
    hero: {
      name: 'Hayley Zhao',
      enName: 'Zhao Hailing',
      title: 'Cross-cultural Content Strategist (APAC Focus)',
      tags: ['Content Strategy · Localization · Project Management', 'Fluent Thai, Working English', '0-1 System Building'],
      scroll: 'Scroll Down'
    },
    about: {
      title: 'About Me',
      btnText: 'Click to unlock persona',
      modalTitle: 'Personal Persona',
      quote: '"As we keep moving forward, let us not forget why we started."',
      content: 'Fluent in Thai and English, expert in translating HQ strategy into high-conversion localized content. Dedicated to breaking market barriers with a cross-cultural perspective to drive brand and sales growth.'
    },
    experience: {
      tag: 'Experience',
      title: 'Brand Content Journey',
      jobs: [
        {
          period: '2025.02 — Present · Suzhou',
          company: 'Tineco Technology Co., Ltd.',
          role: 'Channel Marketing Manager · APAC',
          icon: <Zap size={24} />,
          points: [
            'Led content planning for SG, MY, TH, and HK launches. W1 sales reached 50% target.',
            'Established APAC content system boosting efficiency by 30%.'
          ]
        },
        {
          period: '2022.09 — 2025.01 · Middle East',
          company: 'Haier Overseas Electric',
          role: 'Operations Manager',
          icon: <MapPin size={24} />,
          points: [
            'Developed localized content strategy, increasing market share by 15%.',
            'Built direct-sales ops system with 95%+ delivery rate.'
          ]
        },
        {
          period: '2018.09 — 2022.09 · Thailand',
          company: 'Haier Overseas · Thailand',
          role: 'Kitchen Product & Brand Manager',
          icon: <Package size={24} />,
          points: [
            'Sold 50k air fryers in 3 months; increased premium product share to 40%.',
            'Built social media matrix with 500k+ fans; TikTok challenge VV 2x local population.'
          ]
        }
      ]
    },
    projects: {
      tag: 'Work',
      title: 'Content Case Categories',
      subtitle: 'Cross-regional Launch · Social Media Campaigns · Localized Systems.',
      featureLabel: 'Featured Project',
      strategyTag: 'Strategy',
      categories: [
        {
          title: 'Multinational Launch',
          icon: <Target size={20} className="text-[#A2D2FF]" />,
          cases: [
            {
              title: 'Tineco APAC 4-Country Launch',
              desc: 'User insights for SG, MY, TH, HK; differentiated strategy and asset tracking systems.',
              result: 'Result: Buzz +300% · W1 Sales hit 50% target',
              details: ['Cross-country Insight', 'Brief Templates', 'Asset Library', 'Effect Tracking'],
              metrics: [
                { label: 'Brand Buzz', val: '+300%', icon: <TrendingUp size={14} /> },
                { label: 'W1 Target', val: '50%', icon: <Activity size={14} /> },
                { label: 'Efficiency', val: '40%', icon: <Activity size={14} /> }
              ],
              image: 'https://pic1.imgdb.cn/item/69bfad53ccd26bacb4d86ab5.jpg',
            }
          ]
        },
        {
          title: 'Social Media Growth',
          icon: <Package size={20} className="text-[#84DCC6]" />,
          cases: [
            {
              title: 'Thai TikTok Challenge',
              desc: 'Integrated product USPs in short videos, collaborating with KOLs to ignite UGC.',
              result: 'Result: VV 2x local population · Search +200%',
              image: 'https://pic1.imgdb.cn/item/69bfae27ccd26bacb4d86e8b.jpg',
            },
            {
              title: 'Social Media 0 to 1',
              desc: 'Developed Facebook, Line, Instagram content strategies and monitoring systems.',
              result: 'Result: 500k Fans in 3mo · Leading Interaction',
              image: 'https://pic1.imgdb.cn/item/69c003bdccd26bacb4d993fe.jpg',
            }
          ]
        },
        {
          title: 'Localized Systems',
          icon: <Globe size={20} className="text-[#FFD6BA]" />,
          cases: [
            {
              title: 'Thai Asset Library',
              desc: 'Full-cycle planning and scenario-based assets to support all channels.',
              result: 'Result: 50k Air Fryers sold · 40% Premium Share',
              image: 'https://pic1.imgdb.cn/item/69bfbe1fccd26bacb4d8dadd.jpg',
            },
            {
              title: 'Marathon Storytelling',
              desc: 'Enhanced brand reputation through storytelling and integrated media assets.',
              result: 'Result: Reputation Uplift · Search +200%',
              image: 'https://pic1.imgdb.cn/item/69bfbfbeccd26bacb4d8db11.jpg',
            }
          ]
        }
      ]
    },
    media: {
      tag: 'Media',
      title: 'Visual Assets',
      subtitle: 'Controlling visual expression to empower strategy.',
      videoLabel: 'Flagship Concept Video',
      galleryLabel: 'Visual Displays',
      videoPlaceholder: 'Play Brand Visual',
      strategyLabel: 'Strategy Rationale',
      videoStrategy: 'The video uses “technology transforms life” as the core narrative, repositioning Haier appliances from functional products to intelligent companions. Three-step strategy: emotional resonance → technical credibility → value elevation, using “warm technology” to achieve differentiation.',
      graphics: [
        { title: 'Event KV', img: 'https://pic1.imgdb.cn/item/69bfaed9ccd26bacb4d8713f.jpg', strategy: 'Focus on dual-brand collaboration, highlight product quality, and convey professional tech conference tone.' },
        { title: 'Interactive Poster', img: 'https://pic1.imgdb.cn/item/69bfadd5ccd26bacb4d86d29.jpg', strategy: 'Leverage Valentine\'s vibe to promote vacuum, fit for mobile social media viral spread.' },
        { title: 'Infographic', img: 'https://pic1.imgdb.cn/item/69bfae71ccd26bacb4d86fa1.jpg', strategy: 'Embed stove specs in local food scenes, use modular layout for scrolling, enhance product\'s lifestyle appeal.' }
      ]
    },
    ai: { btnText: 'AI Elaborate', error: 'AI unavailable.', label: 'Hayley\'s Detail:' },
    footer: { rights: '© 2026 Hayley Zhao. All rights reserved.', text: 'Strategy drives creativity.' }
  }
};

// --- 自定义 Hooks：添加防卡死兜底机制 ---
const useScrollReveal = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const currentRef = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { 
        setIsVisible(true); 
        observer.unobserve(currentRef); 
      }
    }, { threshold: 0, rootMargin: '300px' }); 
    observer.observe(currentRef);

    const fallbackTimer = setTimeout(() => setIsVisible(true), 1500);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);
  return [ref, isVisible];
};

// --- 纪念碑谷风格 3D 组件 ---
const colors = {
  mint: { top: '#D0EDE1', left: '#BEE3DB', right: '#98C9C0' },
  coral: { top: '#FFE2D1', left: '#FFD6BA', right: '#E8A598' },
  lavender: { top: '#EBE9FB', left: '#D9D7F1', right: '#B8B5D9' },
  blue: { top: '#CDE5FF', left: '#A2D2FF', right: '#7EB2E6' },
  gold: { top: '#FFF5D1', left: '#FFE9A6', right: '#E5C365' },
  white: { top: '#FFFFFF', left: '#F4F5F7', right: '#E2E8F0' },
};

const IsoCube = ({ x, y, size, colorObj = colors.white, label }) => {
  const top = `M ${x} ${y} L ${x + size} ${y - size / 2} L ${x + size * 2} ${y} L ${x + size} ${y + size / 2} Z`;
  const left = `M ${x} ${y} L ${x + size} ${y + size / 2} L ${x + size} ${y + size * 1.5} L ${x} ${y + size} Z`;
  const right = `M ${x + size * 2} ${y} L ${x + size} ${y + size / 2} L ${x + size} ${y + size * 1.5} L ${x + size * 2} ${y + size} Z`;
  return (
    <g className="transition-transform duration-1000 ease-out hover:-translate-y-4 cursor-pointer">
      <path d={top} fill={colorObj.top} />
      <path d={left} fill={colorObj.left} />
      <path d={right} fill={colorObj.right} />
      {label && (
        <text x={x + size} y={y + size / 4} textAnchor="middle" fill="#666" fontSize={size * 0.3} fontWeight="900" transform={`skewY(26.5)`} opacity="0.5">{label}</text>
      )}
    </g>
  );
};

const IsoStaircase = ({ x, y, size }) => (
  <g transform={`translate(${x}, ${y})`}>
    <IsoCube x={0} y={0} size={size} colorObj={colors.mint} />
    <IsoCube x={size} y={size/2} size={size} colorObj={colors.lavender} />
    <IsoCube x={size*2} y={size} size={size} colorObj={colors.blue} />
    <IsoCube x={size*3} y={size*1.5} size={size} colorObj={colors.coral} />
  </g>
);

const GlobalParallaxBackground = ({ scrollY }) => {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] overflow-hidden">
      <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-80">
        <g transform={`translate(50, ${700 + scrollY * -0.1})`}>
          <IsoStaircase x={0} y={0} size={60} />
          <IsoCube x={120} y={-120} size={40} colorObj={colors.gold} />
        </g>
        <g transform={`translate(1100, ${500 + scrollY * -0.25})`}>
          <IsoCube x={0} y={0} size={50} colorObj={colors.coral} />
          <IsoCube x={50} y={-75} size={30} colorObj={colors.lavender} />
        </g>
        <g transform={`translate(900, ${100 + scrollY * -0.45})`}>
          <IsoCube x={0} y={0} size={70} colorObj={colors.blue} />
          <IsoCube x={70} y={35} size={70} colorObj={colors.mint} />
        </g>
        <g transform={`translate(200, ${200 + scrollY * -0.15})`}>
           <IsoCube x={0} y={0} size={35} colorObj={colors.lavender} />
        </g>
      </svg>
    </div>
  );
};

const HeroStairs = () => {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
      <g transform="translate(150, 200)">
        <ellipse cx="80" cy="120" rx="140" ry="50" fill="#E2E8F0" opacity="0.6" style={{ filter: 'blur(15px)' }} />
        <IsoCube x={0} y={0} size={40} colorObj={colors.white} label="TH" />
        <IsoCube x={40} y={-20} size={40} colorObj={colors.mint} label="MY" />
        <IsoCube x={80} y={-40} size={40} colorObj={colors.lavender} label="SG" />
        <IsoCube x={80} y={-80} size={40} colorObj={colors.blue} />
        <IsoCube x={40} y={-100} size={40} colorObj={colors.coral} label="CN" />
        <IsoCube x={-20} y={-120} size={25} colorObj={colors.gold} />
      </g>
    </svg>
  );
};

// --- 主程序 ---
export default function App() {
  const [lang, setLang] = useState('zh');
  const t = translations[lang];
  const [scrollY, setScrollY] = useState(0);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [aiResponses, setAiResponses] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAIExtract = async (pointText, jobIdx, pointIdx) => {
    const key = `${jobIdx}-${pointIdx}`;
    if (aiResponses[key] && !aiResponses[key].loading && aiResponses[key].text) {
      setAiResponses(p => { const n = {...p}; delete n[key]; return n; });
      return;
    }
    setAiResponses(prev => ({ ...prev, [key]: { loading: true, text: '', error: '' } }));
    try {
      const prompt = `Resume bullet point: "${pointText}"`;
      const systemPrompt = `You are Hayley Zhao. Elaborate professionally in 2 sentences. Language: ${lang === 'zh' ? 'Chinese' : 'English'}. No markdown.`;
      const aiText = await callGeminiWithRetry(prompt, systemPrompt);
      setAiResponses(prev => ({ ...prev, [key]: { loading: false, text: aiText, error: '' } }));
    } catch (err) {
      setAiResponses(prev => ({ ...prev, [key]: { loading: false, text: '', error: t.ai.error } }));
    }
  };

  const globalStyles = `
    .reveal-hidden { opacity: 0; transform: translateY(30px); }
    .reveal-visible { opacity: 1; transform: translateY(0); transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
    .glass-nav { background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(24px); border-bottom: 1px solid rgba(255,255,255,0.8); }
    .glass-card { background: rgba(255, 255, 255, 0.5); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.7); }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
  `;

  return (
    <div className="min-h-screen bg-transparent text-gray-900 font-sans overflow-x-hidden selection:bg-[#BEE3DB]">
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />

      <GlobalParallaxBackground scrollY={scrollY} />

      {/* 导航栏 */}
      <nav className="fixed top-0 w-full z-50 glass-nav shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#A2D2FF] to-[#BEE3DB] text-white flex items-center justify-center rounded-lg shadow-sm">H</div>
            Hayley.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-[#A2D2FF] transition-colors">{t.nav.about}</a>
            <a href="#experience" className="hover:text-[#A2D2FF] transition-colors">{t.nav.experience}</a>
            <a href="#projects" className="hover:text-[#A2D2FF] transition-colors">{t.nav.projects}</a>
            <a href="#media" className="hover:text-[#A2D2FF] transition-colors">{t.nav.media}</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="w-16 h-8 rounded-full bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all font-bold text-xs text-gray-700"
            >
              {lang === 'zh' ? 'EN' : 'ZH'}
            </button>
            <button className="hidden sm:flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-transform hover:-translate-y-0.5">
              {t.nav.resume} <Download size={14} />
            </button>
          </div>
        </div>
      </nav>

      {/* 首屏 Hero */}
      <section className="relative min-h-screen flex items-center pt-20 z-10">
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-gray-900 leading-tight">
                {t.hero.name} <span className="text-3xl md:text-5xl text-gray-400 font-light ml-2">{t.hero.enName}</span>
              </h1>
              <p className="text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#7EB2E6] to-[#84DCC6]">
                {t.hero.title}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {t.hero.tags.map((tag, i) => (
                <span key={i} className="px-5 py-2.5 rounded-full glass-card text-sm font-bold text-gray-700 shadow-sm flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${i===0?'bg-[#A2D2FF]':i===1?'bg-[#FFD6BA]':'bg-[#BEE3DB]'}`}></div>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full h-[400px] md:h-[600px]">
            <HeroStairs />
          </div>
        </div>
      </section>

      {/* 关于我 About Me */}
      <section id="about" className="py-24 z-10 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <SectionHeader title={t.about.title} color="bg-[#FFE9A6]" align="center" />
          <RevealText>
            <div className="mt-8 flex flex-col items-center">
              <p className="text-gray-500 mb-8 tracking-widest uppercase text-sm font-bold">{t.about.btnText}</p>
              <button 
                onClick={() => setIsAboutModalOpen(true)}
                className="relative w-48 h-48 group outline-none hover:scale-105 transition-transform duration-500"
              >
                <div className="absolute inset-0 bg-[#FFF5D1] rounded-3xl rotate-12 opacity-60 blur-lg group-hover:rotate-45 transition-transform duration-700"></div>
                <div className="absolute inset-0 glass-card rounded-3xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 z-10">
                   <svg viewBox="0 0 100 100" className="w-24 h-24">
                    <IsoCube x={20} y={30} size={30} colorObj={colors.gold} />
                  </svg>
                </div>
              </button>
            </div>
          </RevealText>
        </div>

        {isAboutModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-md" onClick={() => setIsAboutModalOpen(false)}></div>
            <div className="relative w-full max-w-lg glass-card rounded-3xl p-10 shadow-2xl animate-fade-in-up border border-white">
              <button onClick={() => setIsAboutModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors">
                <X size={24} />
              </button>
              <div className="w-12 h-12 rounded-2xl bg-[#FFE9A6] flex items-center justify-center mb-6"><Globe className="text-[#D4A300]" /></div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">{t.about.modalTitle}</h3>
              <div className="mb-6 pl-4 border-l-4 border-[#FFD970]">
                <p className="text-lg font-medium text-[#D4A300] italic leading-relaxed">{t.about.quote}</p>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed font-light">{t.about.content}</p>
            </div>
          </div>
        )}
      </section>

      {/* 履历 Experience */}
      <section id="experience" className="py-24 bg-white/40 backdrop-blur-xl border-y border-white/60 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag={t.experience.tag} title={t.experience.title} />
          <RevealText>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
               {t.experience.jobs.map((job, idx) => {
                  const colorBase = idx === 0 ? 'from-[#A2D2FF] to-[#7EB2E6]' : idx === 1 ? 'from-[#FFE9A6] to-[#E5C365]' : 'from-[#BEE3DB] to-[#84DCC6]';
                  const colorText = idx === 0 ? 'text-[#7EB2E6]' : idx === 1 ? 'text-[#D4A300]' : 'text-[#65BCA6]';
                  const bgLight = idx === 0 ? 'bg-[#CDE5FF]/30' : idx === 1 ? 'bg-[#FFF5D1]/40' : 'bg-[#D0EDE1]/40';
                  return (
                    <div key={idx} className="glass-card p-8 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-white relative overflow-hidden group">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorBase} text-white flex items-center justify-center mb-6 shadow-md transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                        {job.icon}
                      </div>
                      <h4 className="text-2xl font-extrabold text-gray-900 mb-2 leading-tight">{job.company}</h4>
                      <div className={`text-md font-bold mb-3 flex items-center gap-2 ${colorText}`}><Target size={16} /> {job.role}</div>
                      <div className="text-xs font-bold text-gray-400 mb-8 flex items-center gap-2 tracking-wider"><Calendar size={14} /> {job.period}</div>
                      <ul className="space-y-5 relative z-10">
                        {job.points.map((point, pIdx) => {
                          const aiKey = `${idx}-${pIdx}`;
                          const isAILoading = aiResponses[aiKey]?.loading;
                          return (
                            <li key={pIdx} className="group/item">
                              <div className={`flex gap-3 text-sm text-gray-700 leading-relaxed ${bgLight} p-4 rounded-2xl border border-white/80 hover:bg-white transition-colors`}>
                                <CheckCircle size={18} className={`${colorText} shrink-0 mt-0.5`} />
                                <span className="flex-1">
                                  {point}
                                  <button onClick={() => handleAIExtract(point, idx, pIdx)} disabled={isAILoading} className="inline-flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full border border-gray-200 bg-white text-gray-400 hover:text-[#A2D2FF] hover:border-[#A2D2FF] transition-all text-[10px] font-bold opacity-0 group-hover/item:opacity-100 shadow-sm active:scale-95 uppercase tracking-wider">
                                    {isAILoading ? <span className="w-2.5 h-2.5 border-2 border-t-transparent border-[#A2D2FF] rounded-full animate-spin inline-block"></span> : <Star size={10} />} {t.ai.btnText}
                                  </button>
                                </span>
                              </div>
                              {aiResponses[aiKey]?.text && (
                                <div className="mt-3 ml-8 bg-white/90 backdrop-blur-md border border-gray-100 rounded-xl p-4 shadow-md animate-fade-in-up">
                                  <div className={`flex items-center gap-2 text-[10px] font-bold mb-2 uppercase tracking-wider ${colorText}`}><Cpu size={14} /> {t.ai.label}</div>
                                  <div className="text-xs text-gray-600 leading-relaxed font-medium">{aiResponses[aiKey].text}</div>
                                </div>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  );
               })}
            </div>
          </RevealText>
        </div>
      </section>

      {/* 项目作品 Projects */}
      <section id="projects" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag={t.projects.tag} title={t.projects.title} subtitle={t.projects.subtitle} />
          <div className="mt-12 space-y-16">
            {t.projects.categories.map((category, catIdx) => (
              <RevealText key={catIdx} delay={catIdx * 100}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center justify-between border-b border-gray-200/50 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white shadow-sm rounded-xl border border-gray-100">{category.icon}</div>
                    {category.title}
                  </div>
                  {category.cases.length === 1 && <span className="text-[10px] font-bold text-[#A2D2FF] tracking-[0.2em] uppercase opacity-80">{t.projects.featureLabel}</span>}
                </h3>
                
                {category.cases.length === 1 ? (
                  <div className="group glass-card rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#A2D2FF]/30 transition-all duration-700 border border-white flex flex-col lg:flex-row min-h-[450px]">
                    <div className="lg:w-3/5 h-[300px] lg:h-auto relative overflow-hidden bg-gray-100">
                      <img src={category.cases[0].image} alt={category.cases[0].title} className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10"></div>
                    </div>
                    <div className="lg:w-2/5 p-10 lg:p-14 flex flex-col bg-white/40 backdrop-blur-sm relative">
                      <div className="mb-6">
                         <h4 className="text-3xl font-extrabold text-gray-900 mb-4 leading-tight group-hover:text-[#7EB2E6] transition-colors">{category.cases[0].title}</h4>
                         <p className="text-md text-gray-600 font-medium leading-relaxed">{category.cases[0].desc}</p>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {category.cases[0].metrics?.map((m, mi) => (
                          <div key={mi} className="bg-white/60 rounded-2xl p-3 border border-white flex flex-col items-center shadow-sm">
                            <div className="text-[#7EB2E6] mb-1">{m.icon}</div>
                            <div className="text-xs font-black text-gray-900">{m.val}</div>
                            <div className="text-[9px] text-gray-400 font-bold uppercase mt-1">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto pt-8 border-t border-gray-200/50 flex flex-col gap-6">
                        <div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                             <Sparkles size={12} className="text-[#A2D2FF]" /> {t.projects.strategyTag}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {category.cases[0].details?.map((tag, ti) => (
                              <span key={ti} className="px-3 py-1 rounded-full bg-white border border-[#CDE5FF] text-[10px] font-bold text-[#7EB2E6] shadow-sm">{tag}</span>
                            ))}
                          </div>
                        </div>
                        <div className="bg-[#CDE5FF]/30 border border-[#A2D2FF]/40 rounded-2xl p-5 flex items-start gap-3">
                          <Activity size={20} className="text-[#7EB2E6] shrink-0 mt-0.5" />
                          <div className="text-sm font-bold text-[#4a7ab0] leading-snug">{category.cases[0].result}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.cases.map((proj, idx) => (
                      <div key={idx} className="group glass-card rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#A2D2FF]/30 transition-all duration-500 border border-white flex flex-col">
                        <div className="h-56 relative overflow-hidden bg-gray-100">
                          <img src={proj.image} alt={proj.title} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <div className="p-8 flex flex-col flex-1 bg-white/40">
                          <h4 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-[#7EB2E6] transition-colors">{proj.title}</h4>
                          <p className="text-sm text-gray-600 mb-6 font-medium leading-relaxed flex-1">{proj.desc}</p>
                          <div className="mt-auto bg-[#CDE5FF]/30 border border-[#A2D2FF]/40 rounded-2xl p-4 flex items-start gap-3">
                            <Activity size={18} className="text-[#7EB2E6] shrink-0 mt-0.5" />
                            <div className="text-sm font-bold text-[#4a7ab0] leading-snug">{proj.result}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </RevealText>
            ))}
          </div>
        </div>
      </section>

      {/* 视觉资产 Media */}
      <section id="media" className="py-24 bg-white/40 backdrop-blur-xl border-y border-white/60 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader tag={t.media.tag} title={t.media.title} subtitle={t.media.subtitle} />
          
          <div className="flex flex-col gap-12 mt-8">
            <RevealText>
              <div>
                <h4 className="text-sm font-bold text-[#7EB2E6] uppercase tracking-widest mb-4 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#A2D2FF]"></span> {t.media.videoLabel}</h4>
                <div className="flex flex-col lg:flex-row gap-6 items-stretch">
                  <div className="relative w-full lg:w-3/4 aspect-video glass-card rounded-[2rem] overflow-hidden group cursor-pointer shadow-lg p-2">
                    <video src="https://raw.githubusercontent.com/zhaohayley56-dev/picture-storage/8eed1a788c5f08f2eec28ee0d319af05efecb40b/528812186.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover rounded-3xl opacity-90" />
                    <div className="absolute inset-2 rounded-3xl bg-gray-900/20 group-hover:bg-gray-900/40 transition-colors flex items-center justify-center flex-col gap-4">
                      <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center"><Play fill="white" size={32} className="ml-2 text-white" /></div>
                      <span className="text-white font-medium tracking-wide translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">{t.media.videoPlaceholder}</span>
                    </div>
                  </div>
                  <div className="w-full lg:w-1/4 flex flex-col justify-center">
                    <div className="glass-card p-6 lg:p-8 rounded-[2rem] border border-white shadow-sm h-full flex flex-col justify-center bg-white/60">
                      <div className="text-[11px] font-bold text-[#7EB2E6] uppercase tracking-widest mb-4 flex items-center gap-1.5"><Star size={12} /> {t.media.strategyLabel}</div>
                      <p className="text-sm text-gray-700 leading-relaxed font-medium">{t.media.videoStrategy}</p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealText>
            
            <RevealText delay={200}>
              <div>
                <h4 className="text-sm font-bold text-[#65BCA6] uppercase tracking-widest mb-6 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#BEE3DB]"></span> {t.media.galleryLabel}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {t.media.graphics.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                      <GalleryItem img={item.img} label={item.title} onClick={() => setSelectedImage(item)} />
                      <div className="px-2">
                        <div className="text-[11px] font-bold text-[#65BCA6] uppercase tracking-widest mb-2 flex items-center gap-1.5"><Star size={12} /> {t.media.strategyLabel}</div>
                        <p className="text-sm text-gray-600 leading-relaxed font-medium bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm">{item.strategy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealText>
          </div>
          
        </div>
      </section>

      {/* 灯箱 Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md cursor-pointer" onClick={() => setSelectedImage(null)}></div>
          <div className="relative max-w-5xl w-full h-[65vh] flex items-center justify-center animate-fade-in-up mb-6 pointer-events-none">
             <img src={selectedImage.img} alt={selectedImage.title} className="max-h-full max-w-full object-contain rounded-xl shadow-2xl pointer-events-auto" />
             <button onClick={() => setSelectedImage(null)} className="absolute -top-12 right-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white pointer-events-auto"><X size={20} /></button>
          </div>
          <div className="relative z-10 w-full max-w-2xl bg-white/95 rounded-2xl p-6 shadow-2xl animate-fade-in-up">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
            <div className="w-10 h-1 bg-[#A2D2FF] rounded-full mb-3"></div>
            <p className="text-gray-700 leading-relaxed text-sm font-medium"><span className="font-bold text-[#65BCA6] mr-2">[{t.media.strategyLabel}]</span>{selectedImage.strategy}</p>
          </div>
        </div>
      )}

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12 relative z-10 border-t-4 border-[#A2D2FF]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-8"><div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center transform rotate-12"><div className="w-6 h-6 bg-[#A2D2FF] rounded-md"></div></div></div>
          <p className="text-xl font-medium text-gray-300 mb-8">{t.footer.text}</p>
          <div className="text-gray-600 text-sm">{t.footer.rights}</div>
        </div>
      </footer>
    </div>
  );
}

// 辅助组件
const SectionHeader = ({ tag, title, subtitle, align = "left" }) => {
  const [ref, isVisible] = useScrollReveal();
  
  // 智能断句安全检查：防止空标题引发崩溃
  const safeTitle = title || '';
  const isChinese = safeTitle.length > 0 && safeTitle.charCodeAt(0) > 255;
  const splitIndex = isChinese ? 4 : (safeTitle.indexOf(' ') > 0 ? safeTitle.indexOf(' ') : safeTitle.length);
  const part1 = safeTitle.substring(0, splitIndex);
  const part2 = safeTitle.substring(splitIndex);

  return (
    <div ref={ref} className={`mb-8 ${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${align === 'center' ? 'flex flex-col items-center text-center' : ''}`}>
      {tag && <span className="inline-block px-4 py-1.5 bg-white border border-[#CDE5FF] rounded-full text-xs font-bold tracking-widest text-[#7EB2E6] uppercase mb-4 shadow-sm">{tag}</span>}
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">{part1}<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A2D2FF] to-[#84DCC6]">{part2}</span></h2>
      {subtitle && <p className="text-gray-500 mt-4 max-w-3xl text-lg font-light leading-relaxed">{subtitle}</p>}
    </div>
  );
};

const RevealText = ({ children, delay = 0 }) => {
  const [ref, isVisible] = useScrollReveal();
  return <div ref={ref} className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

const GalleryItem = ({ img, label, onClick }) => (
  <div onClick={onClick} className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] glass-card cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 p-2 border border-white">
    <img src={img} alt={label} className="w-full h-full object-cover object-top bg-white/30 rounded-[1.5rem] transform group-hover:scale-105 transition-transform duration-700 ease-out" />
    <div className="absolute inset-2 rounded-[1.5rem] bg-gradient-to-t from-gray-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
      <div className="text-white">
        <div className="font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{label}</div>
        <div className="text-xs text-[#CDE5FF] mt-2 flex items-center gap-1">View Detail <ExternalLink size={12} /></div>
      </div>
    </div>
  </div>
);
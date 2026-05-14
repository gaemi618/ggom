/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  MapPin, 
  Building2, 
  Users, 
  LockKeyhole, 
  UnlockKeyhole, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight,
  Fingerprint,
  Eye,
  EyeOff,
  User
} from 'lucide-react';

const TEAM_NACHAL = {
  name: '나찰 (羅刹)',
  subtitle: 'All-Female Tactical Unit',
  description: '여성들로만 이루어진 천무보안의 최정예 특수 경호팀. 빠르고 은밀하며, 완벽한 임무 수행 능력과 치명적인 전투력을 자랑합니다.'
};

const TEAM_YACHA = {
  name: '야차 (夜叉)',
  subtitle: 'All-Male Tactical Unit',
  description: '남성들로만 이루어진 천무보안의 압도적 무력 부대. 폭발적인 물리력과 철통같은 방어력으로 모든 위협을 분쇄합니다.'
};

const PERSONNEL = [
  {
    id: 'gamin',
    name: '김가민',
    role: '경호실장',
    team: '천무보안 본부',
    age: 32,
    gender: '♀',
    nationality: '한국인',
    height: '183cm',
    mbti: 'INTJ',
    secret: '동성애자(레즈비언) + 마미 + 오너',
    imageStr: 'KGM',
    imageUrl: 'https://i.postimg.cc/BQkhB92Y/kkompeupil-gamin.png',
  },
  {
    id: 'kitsumi',
    name: '키츠미',
    role: '나찰팀 팀장',
    team: '나찰팀',
    age: 27,
    gender: '♀',
    nationality: '일본인',
    height: '177cm',
    mbti: 'ESFP',
    secret: '동성애자(레즈비언) + 사디스트 + 헌터',
    imageStr: 'KTS',
    imageUrl: 'https://i.postimg.cc/jdm840zK/kkompeupil-kicheumi.png',
  },
  {
    id: 'sorian',
    name: '소리안',
    role: '나찰팀 신입 경호원',
    team: '나찰팀',
    age: 22,
    gender: '♀',
    nationality: '한국 호주 혼혈인',
    height: '168cm',
    mbti: 'ESFJ',
    secret: '양성애자(무자각 레즈비언) + 바닐라 + 무자각 리틀',
    imageStr: 'SRA',
    imageUrl: 'https://i.postimg.cc/dtpWjP8s/kkompeupil-solian.png',
  },
  {
    id: 'suhwan',
    name: '도수환',
    role: '야차팀 팀장',
    team: '야차팀',
    age: 32,
    gender: '♂',
    nationality: '한국인',
    height: '188cm',
    mbti: 'ISTJ',
    secret: '이성애자 + 대디 + 도미넌트',
    imageStr: 'DSH',
    imageUrl: 'https://i.postimg.cc/J4vT5VbM/kkompeupil-suhwan.png',
  },
  {
    id: 'salvatore',
    name: '살바토레',
    role: '야차팀 경호원',
    team: '야차팀',
    age: 22,
    gender: '♂',
    nationality: '한국계 이탈리아인',
    height: '183cm',
    mbti: 'ENTP',
    secret: '이성애자 + 디그레이더 + 스팽커',
    imageStr: 'SLV',
    imageUrl: 'https://i.postimg.cc/CLXvsTjF/kkompeupil-silba.png',
  }
];

const BUILDING_FLOORS = [
  { floor: '20F', name: '경호실장실', type: 'executive' },
  { floor: '19F', name: '회의실', type: 'common' },
  { floor: '18F', name: '야차팀 전용 휴게실', type: 'yacha' },
  { floor: '17F', name: '나찰팀 전용 휴게실', type: 'nachal' },
  { floor: '16F', name: '정보분석실 & 감시 통제실', type: 'tech' },
  { floor: '2F~15F', name: '일반 경호 인력 사무 구역', type: 'common' },
  { floor: '1F', name: '접견 로비와 보안 검색대', type: 'public' },
  { floor: 'B1', name: '나찰팀 전용 훈련실', type: 'nachal' },
  { floor: 'B2', name: '야차팀 전용 훈련실', type: 'yacha' },
];

const CTA_LINK = 'https://share.crack.wrtn.ai/wgrb7u';

function PersonCard({ person }: { person: typeof PERSONNEL[0], key?: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden relative group"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-6 gap-6">
          <div className="w-28 h-28 bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-700 overflow-hidden shrink-0 shadow-lg">
            {person.imageUrl ? (
              <img src={person.imageUrl} alt={person.name} className="w-full h-full object-cover" />
            ) : (
              <span className="font-mono text-xl text-neutral-400 font-bold tracking-widest">{person.imageStr}</span>
            )}
          </div>
          <div className="text-right">
            <h3 className="text-2xl font-sans font-light text-white mb-1">{person.name}</h3>
            <p className="text-red-500 font-light tracking-wide text-sm">{person.role}</p>
          </div>
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-neutral-500 text-sm">팀</span>
            <span className="text-neutral-300 text-sm font-medium">{person.team}</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-neutral-500 text-sm">성별/나이</span>
            <span className="text-neutral-300 text-sm font-medium">{person.gender} / {person.age}세</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-neutral-500 text-sm">국적</span>
            <span className="text-neutral-300 text-sm font-medium">{person.nationality}</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-neutral-500 text-sm">신장</span>
            <span className="text-neutral-300 text-sm font-medium">{person.height}</span>
          </div>
          <div className="flex justify-between border-b border-neutral-800 pb-2">
            <span className="text-neutral-500 text-sm">MBTI</span>
            <span className="text-neutral-300 text-sm font-medium">{person.mbti}</span>
          </div>
        </div>

        <button 
          onClick={() => setRevealed(!revealed)}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg border transition-all duration-300 ${
            revealed 
              ? 'bg-red-950/30 border-red-900/50 text-red-500' 
              : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:bg-neutral-700 hover:text-white'
          }`}
        >
          {revealed ? <UnlockKeyhole size={16} /> : <LockKeyhole size={16} />}
          <span className="text-sm font-bold tracking-widest">{revealed ? 'CLASSIFIED INFO UNLOCKED' : 'VIEW CLASSIFIED INFO'}</span>
        </button>

        <AnimatePresence>
          {revealed && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4"
            >
              <div className="bg-red-950/20 border border-red-900/30 p-4 rounded-lg flex items-start gap-3">
                <ShieldAlert className="text-red-500 shrink-0 mt-0.5" size={18} />
                <p className="text-red-400 text-sm leading-relaxed font-mono">
                  [기밀 정보] {person.secret}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm group-hover:bg-red-600 transition-colors">
            <ShieldAlert className="text-black" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-sans font-light text-2xl tracking-tighter ml-1">천무(天武)보안</span>
            <span className="text-neutral-500 text-[10px] tracking-[0.3em] uppercase mt-1">Cheonmu Security</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">회사 소개</a>
          <a href="#teams" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">경호팀</a>
          <a href="#infrastructure" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">본사 시설</a>
          <a href="#personnel" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">핵심 인력</a>
          <a 
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-neutral-200 transition-colors flex items-center gap-2"
          >
            경호 신청하기
            <ArrowRight size={16} />
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-neutral-400 hover:text-white">회사 소개</a>
              <a href="#teams" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-neutral-400 hover:text-white">경호팀</a>
              <a href="#infrastructure" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-neutral-400 hover:text-white">본사 시설</a>
              <a href="#personnel" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-neutral-400 hover:text-white">핵심 인력</a>
              <a 
                href={CTA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white px-5 py-3 rounded-sm text-center font-bold"
              >
                경호 신청하기
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-black text-neutral-300 font-sans selection:bg-red-900/50 selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Cheonmu Security HQ" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-red-600" />
              <span className="text-red-500 font-sans italic tracking-widest text-lg font-bold uppercase drop-shadow-[0_0_8px_rgba(220,38,38,0.5)]">Absolute Protection</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-sans font-thin text-white leading-[1.2] mb-8 tracking-tighter">
              당신의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">안전</span>은<br />
              우리의 <span className="text-red-600 font-medium">절대선</span>입니다.
            </h1>
            <p className="text-xl text-neutral-400 mb-12 max-w-2xl leading-relaxed font-light tracking-wide">
              천무(天武)보안은 하늘의 무력으로 어떤 위협에서도 클라이언트를 지켜내는 대한민국 최상위 프리미엄 경호 기업입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={CTA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-sm text-lg font-bold transition-all flex items-center justify-center gap-3 group"
              >
                <span>지금 경호 신청하기</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#about"
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-sm text-lg font-bold transition-all flex items-center justify-center backdrop-blur-sm"
              >
                <span>더 알아보기</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-sans font-light text-white leading-[1.3] tracking-tighter">압도적 무력,<br />치밀한 정보력.</h2>
              <div className="w-20 h-1 bg-red-600"></div>
              <p className="text-lg text-neutral-400 leading-relaxed">
                천무보안은 서울특별시에 본사를 둔 세계적 수준의 민간 군사 기업(PMC)급 경호 업체입니다. 단순한 방어를 넘어, 잠재적 위협을 사전에 감지하고 섬멸합니다.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed">
                우리의 요원들은 특수부대, 정보기관, 무술 고수 출신으로 구성되어 있으며, 클라이언트의 프라이버시를 절대적으로 보장합니다.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col items-center text-center">
                <ShieldAlert size={48} className="text-red-500 mb-4" />
                <h4 className="text-white font-bold text-xl mb-2">철통 방어</h4>
                <p className="text-neutral-500 text-sm">무력화 성공률 99.9%</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col items-center text-center mt-8">
                <Eye size={48} className="text-red-500 mb-4" />
                <h4 className="text-white font-bold text-xl mb-2">사전 감지</h4>
                <p className="text-neutral-500 text-sm">24/7 위협 스캐닝</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col items-center text-center -mt-8">
                <Users size={48} className="text-red-500 mb-4" />
                <h4 className="text-white font-bold text-xl mb-2">정예 요원</h4>
                <p className="text-neutral-500 text-sm">특수 훈련 이수자</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col items-center text-center">
                <LockKeyhole size={48} className="text-red-500 mb-4" />
                <h4 className="text-white font-bold text-xl mb-2">기밀 유지</h4>
                <p className="text-neutral-500 text-sm">VIP 프라이버시 엄수</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section id="teams" className="py-32 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-sans font-light text-white mb-6 tracking-tighter">최정예 전술팀</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-light tracking-wide">
              상황과 목적에 최적화된 두 개의 최정예 팀이 당신을 보호합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden group hover:border-red-500/50 transition-colors"
            >
              <div className="p-10">
                <h3 className="text-4xl font-sans font-light text-white mb-2 tracking-tight">{TEAM_NACHAL.name}</h3>
                <p className="text-red-500 font-mono tracking-widest text-xs mb-6 uppercase">{TEAM_NACHAL.subtitle}</p>
                <p className="text-neutral-400 leading-relaxed font-light">
                  {TEAM_NACHAL.description}
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden group hover:border-blue-500/50 transition-colors"
            >
              <div className="p-10">
                <h3 className="text-4xl font-sans font-light text-white mb-2 tracking-tight">{TEAM_YACHA.name}</h3>
                <p className="text-blue-500 font-mono tracking-widest text-xs mb-6 uppercase">{TEAM_YACHA.subtitle}</p>
                <p className="text-neutral-400 leading-relaxed font-light">
                  {TEAM_YACHA.description}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HQ Infrastructure Section */}
      <section id="infrastructure" className="py-32 bg-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute right-[-10%] top-[20%] w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
               <h2 className="text-4xl md:text-5xl font-sans font-light text-white mb-6 flex items-center gap-4 tracking-tighter">
                <Building2 className="text-red-600 shrink-0" size={40} />
                <span className="mt-1">천무(天武) 타워</span>
              </h2>
              <p className="text-neutral-400 text-lg mb-8">
                서울특별시에 위치한 검은 유리 외벽의 고층 건물. 그 안에는 어떠한 공격도 견뎌낼 수 있는 최첨단 보안 및 훈련 시설이 갖춰져 있습니다.
              </p>
              
              <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl mb-8">
                <div className="flex items-center gap-3 text-white mb-4">
                  <MapPin className="text-red-500" size={20} />
                  <span className="font-bold">LOCATION</span>
                </div>
                <p className="text-neutral-400">대한민국 서울특별시 천무타워 본사</p>
                <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center gap-3">
                   <Fingerprint className="text-neutral-500" size={20} />
                   <span className="text-xs text-neutral-500 font-mono">BIOMETRIC SECURITY ENABLED REGION</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-950 border border-neutral-800 rounded-2xl p-2 md:p-8 relative"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Building2 size={120} />
              </div>
              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest pl-4">Directory / 층별 안내</h3>
              <div className="space-y-2 relative z-10">
                {BUILDING_FLOORS.map((floor, i) => (
                  <div 
                    key={i} 
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 p-4 rounded-lg hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-16 font-mono font-bold text-red-500 text-lg">{floor.floor}</div>
                    <div className="flex-1 text-neutral-300 font-medium">{floor.name}</div>
                    <div className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-[1px] w-12 bg-neutral-700"></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Personnel Section */}
      <section id="personnel" className="py-32 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-sans font-light text-white mb-6 tracking-tighter">핵심 인력 조회</h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto font-light tracking-wide">
              천무보안을 이끄는 주요 요원들의 프로필입니다.<br/>
              <span className="text-red-500 text-xs mt-4 block font-mono tracking-widest">WARNING: LEVEL 4 CLEARANCE REQUIRED FOR CLASSIFIED INFO</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERSONNEL.map((person, index) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-red-600 py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {/* subtle pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-sans font-light text-white mb-8 tracking-tighter leading-tight">안전을 타협하지 마십시오.</h2>
          <p className="text-red-100 text-xl font-light tracking-wide mb-12">
            천무보안의 전문 요원이 당신의 호출을 대기하고 있습니다.
          </p>
          <a 
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-black hover:bg-neutral-900 text-white px-10 py-5 rounded-sm text-xl font-bold transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] transform hover:-translate-y-1"
          >
            <ShieldAlert size={24} />
            경호 의뢰 접수하기
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-neutral-500" size={24} />
            <span className="text-neutral-500 font-sans font-light tracking-tighter text-lg">천무(天武)보안</span>
          </div>
          <div className="text-neutral-600 text-sm font-mono tracking-widest">
            © 2026 CHEONMU SECURITY. ALL RIGHTS RESERVED. [FICTIONAL CORP]
          </div>
        </div>
      </footer>
    </div>
  );
}

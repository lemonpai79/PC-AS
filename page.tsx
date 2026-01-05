import React from 'react';
import { Monitor, Speaker, Network, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans">
      {/* Header */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tighter">TECH & AUDIO LAB</h1>
          <div className="space-x-8 text-sm font-medium text-slate-400 hidden md:flex">
            <a href="#services" className="hover:text-white transition">서비스</a>
            <a href="#process" className="hover:text-white transition">진행절차</a>
            <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-500 transition">컨설팅 신청</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          당신의 공간에 완벽한<br/>인프라를 설계합니다.
        </h2>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          가정용 네트워크 최적화부터 하이엔드 PC-Fi 시스템 구성까지,<br/>
          15년 경력 엔지니어의 맞춤형 솔루션을 경험하세요.
        </p>
      </header>

      {/* Services Section */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500 transition group">
            <Network className="w-12 h-12 text-blue-500 mb-6" />
            <h3 className="text-2xl font-bold mb-4">가정용 네트워크 인프라</h3>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 단자함 허브/라우터 최적화</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 전 구역 기가비트 와이파이(Mesh)</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 월패드/IoT 기기 보안 연결</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition group">
            <Speaker className="w-12 h-12 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold mb-4">하이엔드 PC-Fi 구축</h3>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 데스크탑 노이즈(Ground Loop) 제거</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 공간 음향 최적화 및 스피커 배치</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500"/> 네트워크 플레이어 및 DAC 연동</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="bg-slate-900/50 py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">컨설팅 접수</h2>
            <p className="text-slate-400">현재 환경을 알려주시면 검토 후 연락드립니다.</p>
          </div>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">성함</label>
                <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="홍길동" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">연락처</label>
                <input type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="010-0000-0000" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">신청 서비스</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none">
                <option>가정용 네트워크 최적화</option>
                <option>PC-Fi 시스템 구성</option>
                <option>전체 통합 컨설팅</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">현재 환경 및 고민 사항</label>
              <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="예: 거실에서 와이파이가 끊겨요 / 스피커에서 찌익 하는 소음이 납니다"></textarea>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition shadow-lg shadow-blue-900/20">
              컨설팅 신청하기
            </button>
          </form>
        </div>
      </section>
      
      <footer className="py-10 text-center text-slate-500 text-sm">
        © 2024 TECH & AUDIO LAB. All rights reserved.
      </footer>
    </div>
  );
}

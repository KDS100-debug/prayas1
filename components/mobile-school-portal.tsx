'use client';

import { useMemo, useState } from 'react';
import { Bell, BookOpen, ChevronRight, CreditCard, Grid2X2, Home, Image as ImageIcon, MapPin, Search, Star, Trophy } from 'lucide-react';

const schools = ['Bokakhat Jatiya Bidyalay', 'Brahmaputra Jatiya Bidyalay', 'Mohuramukh Jatiya Bidyalay'];
const quickLinks = [
  { label: 'Updates', icon: Bell, href: '#updates' }, { label: 'Admissions', icon: Star, href: '#home' },
  { label: 'Gallery', icon: ImageIcon, href: '#gallery' }, { label: 'Payments', icon: CreditCard, href: '#fee' },
  { label: 'Results', icon: Trophy, href: '#rankers' }, { label: 'About', icon: BookOpen, href: '#about' },
];
const featuredLinks: Array<[string, typeof Grid2X2, string]> = [
  ['Schools', Grid2X2, '#schools'], ['Fee help', CreditCard, '#fee'], ['Rankers', Trophy, '#rankers'], ['Gallery', ImageIcon, '#gallery'],
];

export function MobileSchoolPortal() {
  const [selectedSchool, setSelectedSchool] = useState('');
  const [search, setSearch] = useState('');
  const visibleSchools = useMemo(() => schools.filter((school) => school.toLowerCase().includes(search.toLowerCase())), [search]);

  return <div className="portal-shell">
    <main className="portal-main">
      <nav className="service-grid" aria-label="Primary services">
        <a className="service-tile active" href="#home"><Home /><strong>Home</strong></a><a className="service-tile" href="#schools"><Grid2X2 /><strong>Schools</strong></a><a className="service-tile" href="#fee"><CreditCard /><strong>Fees</strong></a><a className="service-tile" href="#rankers"><Trophy /><strong>Rankers</strong></a>
      </nav>
      <div className="portal-context"><span><MapPin size={14} /> PRAYAS schools - 2026-27</span><b>3<small>schools</small></b></div>
      <label className="portal-search"><Search size={19} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search school, fee or ranker" aria-label="Search school, fee or ranker" /></label>
      <nav className="category-rail" aria-label="School portal categories">{quickLinks.map(({ label, icon: Icon, href }, index) => <a className={index === 0 ? 'selected' : ''} href={href} key={label}><Icon /><small>{label}</small></a>)}</nav>
      <section className="campaign" id="home"><div className="campaign-copy"><span className="campaign-kicker">Admissions open</span><h1>Begin your child&apos;s learning journey with PRAYAS</h1><p>Our schools provide caring, community-focused education with strong academic guidance, cultural learning, and opportunities for every student to grow.</p><a className="campaign-cta" href="https://docs.google.com/forms/d/e/1FAIpQLSd5OvFQ-Ko49PBHMI0Sf-m0Sv8ZVJ01fKBeVw2T116blA3Rpg/viewform?usp=publish-editor" target="_blank" rel="noreferrer">Admission form</a></div><div className="featured-grid">{featuredLinks.map(([label, Icon, href]) => <a href={href} key={label}><span><Icon size={22} /></span><strong>{label}</strong></a>)}</div></section>
      <section className="portal-card" id="updates"><div className="card-heading"><div><span className="eyebrow-small">School notices</span><h2>Choose a school</h2></div><ChevronRight /></div><select value={selectedSchool} onChange={(event) => setSelectedSchool(event.target.value)} aria-label="Choose school"><option value="">-- Select School --</option>{visibleSchools.map((school) => <option key={school}>{school}</option>)}</select><p className="empty-state">{selectedSchool ? `Showing notifications for ${selectedSchool}.` : 'Select a school to view notifications.'}</p></section>
      <section className="highlight-row" id="schools"><a href="#fee"><strong>Fee support</strong><span>Find payment help</span></a><a href="#rankers"><strong>Student results</strong><span>View rankers</span></a></section>
      <section className="portal-card" id="fee"><span className="eyebrow-small">Quick access</span><h2>Fee payment</h2><p>Choose a school above, then continue to the payment workflow.</p><a className="text-link" href="https://docs.google.com/forms/d/e/1FAIpQLSdgu-ufGQ3jgq5I7TIt_EyXFg5zE6TIB_k-BOTvU6ExYX3ERw/viewform?usp=header" target="_blank" rel="noreferrer">Open payment form <ChevronRight size={16} /></a></section>
      <section className="portal-card" id="rankers"><span className="eyebrow-small">Results</span><h2>Rankers</h2><p>Celebrate students who are growing through dedication and learning.</p></section><section className="portal-card" id="gallery"><span className="eyebrow-small">Explore</span><h2>Image gallery</h2><p>Stories from PRAYAS schools and community initiatives.</p></section><section className="portal-card" id="about"><span className="eyebrow-small">About PRAYAS</span><h2>Education, culture, community</h2><p>PRAYAS supports school education, books, arts, music, and cultural learning.</p></section>
    </main><nav className="bottom-nav" aria-label="Mobile navigation"><a className="active" href="#home"><Home /><small>Home</small></a><a href="#schools"><Grid2X2 /><small>Schools</small></a><a href="#fee"><CreditCard /><small>Fees</small></a><a href="#rankers"><Trophy /><small>Rankers</small></a></nav>
  </div>;
}

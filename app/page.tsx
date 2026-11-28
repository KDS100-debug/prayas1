import { ArrowRight, BookOpen, GraduationCap, Music2, Palette } from 'lucide-react';
import Link from 'next/link';

const initiatives = [
  ['School Portal', 'Admissions, fee support, notices, and rankers.', GraduationCap, '/school'],
  ['Chitrakala Bidyalay', 'Art learning and creative expression for students.', Palette, '/pages/bokakhat-chitrakala-bidyalay/chitrakala.html'],
  ['Book Rally', 'Books, reading, and community learning resources.', BookOpen, '/pages/book-rally/bookrally.html'],
  ['Sangeet Kala Academy', 'Music and cultural learning for every learner.', Music2, '/pages/sangeet-kala-academy/sangeet.html'],
] as const;

export default function HomePage() {
  return <div className="shell">
    <header className="desktop-header"><div className="desktop-header-inner">
      <Link className="brand" href="/"><img src="/assets/images/Prayas/logo.jpg" alt="PRAYAS" /><span>PRAYAS ADHYAYAN CHAKRA</span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation"><Link href="#about">About</Link><Link href="#initiatives">Initiatives</Link><Link href="/school">School Portal</Link></nav>
    </div></header>
    <main>
      <section className="hero"><div className="hero-inner">
        <div className="eyebrow">Education · Culture · Community</div>
        <h1>Learning that grows with every child.</h1>
        <p>PRAYAS connects caring school education, books, arts, music, and community learning so every student has room to discover and grow.</p>
        <div className="button-row"><Link className="button primary" href="/school">Open school portal <ArrowRight size={17} /></Link><Link className="button" href="#initiatives">Explore initiatives</Link></div>
      </div></section>
      <section className="section" id="initiatives"><h2 className="section-heading">Explore PRAYAS</h2><p className="section-lede">Start with the service that matches what you need today.</p><div className="initiative-grid">
        {initiatives.map(([title, description, Icon, href]) => <Link className="initiative-card" href={href} key={title}><Icon size={24} /><h3>{title}</h3><p>{description}</p></Link>)}
      </div></section>
      <section className="section" id="about"><h2 className="section-heading">About PRAYAS</h2><p className="section-lede">Education, culture, and community learning through connected initiatives for students and the wider community.</p></section>
    </main>
    <footer className="footer"><div className="footer-inner"><span>© 2026 PRAYAS ADHYAYAN CHAKRA</span><span>Learning with purpose.</span></div></footer>
  </div>;
}

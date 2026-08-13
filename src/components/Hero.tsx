import { ArrowDown, Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--left" />
      <div className="hero__glow hero__glow--right" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Hello, I&apos;m</p>
          <h1 className="hero__title">{personalInfo.name}</h1>
          <h2 className="hero__subtitle">{personalInfo.title}</h2>
          <p className="hero__tagline">{personalInfo.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get In Touch
            </a>
          </div>

          <div className="hero__social">
            <a href={personalInfo.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon size={20} />
            </a>
            <a
              href={personalInfo.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={20} />
            </a>
            <a href={`tel:${personalInfo.phone}`} aria-label="Phone">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div className="hero__image-wrap">
          <div className="hero__image-ring" />
          <img
            src={personalInfo.profileImage}
            alt={personalInfo.name}
            className="hero__image"
          />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}

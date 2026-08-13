import { Code, Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { personalInfo } from '../data/portfolio';

const contactLinks = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'biraj-roy-068254324',
    href: personalInfo.links.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: 'GitHub',
    value: 'Biraj005',
    href: personalInfo.links.github,
    icon: GitHubIcon,
  },
  {
    label: 'LeetCode',
    value: 'dy_dx_biraj',
    href: personalInfo.links.leetcode,
    icon: Code,
  },
  {
    label: 'Codeforces',
    value: 'roybiraj179',
    href: personalInfo.links.codeforces,
    icon: Code,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to internships, collaborations, and interesting project opportunities."
        />

        <div className="contact__grid">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              className="card contact-card"
            >
              <Icon size={22} className="contact-card__icon" />
              <div>
                <span className="contact-card__label">{label}</span>
                <span className="contact-card__value">{value}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

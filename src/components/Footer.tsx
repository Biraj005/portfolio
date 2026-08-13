import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {year} {personalInfo.name}. Built with React & TypeScript.
        </p>
        <a href="#home" className="footer__top">
          Back to top
        </a>
      </div>
    </footer>
  );
}

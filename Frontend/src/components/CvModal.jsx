import React from 'react';
import { 
  X, 
  FileDown, 
  Mail, 
  Github, 
  Linkedin, 
  Briefcase, 
  GraduationCap, 
  Code, 
  CheckCircle, 
  Clock, 
  Layers, 
  Sparkles 
} from 'lucide-react';
import { PROFILE_DATA, PROJECTS_DATA } from '../data/worldData';

export default function CvModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container cv-fullscreen-card" onClick={(e) => e.stopPropagation()}>
        {/* Header CV */}
        <div className="modal-header cv-header">
          <div className="cv-header-info">
            <div className="cv-avatar-badge">J</div>
            <div>
              <span className="cv-tagline">{PROFILE_DATA.identity.status}</span>
              <h2 className="modal-title">{PROFILE_DATA.identity.name} — {PROFILE_DATA.identity.title}</h2>
              <p className="cv-punchline">{PROFILE_DATA.identity.punchline}</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} title="Fermer la vue CV">
            <X size={18} />
          </button>
        </div>

        {/* Corps CV */}
        <div className="modal-body cv-body-scroll">
          {/* Synthèse */}
          <section className="cv-section-block">
            <h3 className="cv-sec-title">
              <Briefcase size={15} /> Synthèse Professionnelle & Conviction
            </h3>
            <p className="cv-text-p">{PROFILE_DATA.about}</p>
          </section>

          {/* Domaines d'intervention */}
          <section className="cv-section-block">
            <h3 className="cv-sec-title">
              <Layers size={15} /> Domaines d'Intervention
            </h3>
            <div className="cv-domains-grid">
              {PROFILE_DATA.domains.map((dom, i) => (
                <div key={i} className="cv-domain-box">
                  <h4>{dom.title}</h4>
                  <p>{dom.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Grille des compétences techniques */}
          <section className="cv-section-block">
            <h3 className="cv-sec-title">
              <Code size={15} /> Compétences Techniques (Maîtrisées vs En Approfondissement)
            </h3>
            <div className="cv-table-wrapper">
              <table className="cv-skills-table">
                <thead>
                  <tr>
                    <th>Domaine</th>
                    <th><CheckCircle size={12} color="#10b981" /> Technologies Maîtrisées</th>
                    <th><Clock size={12} color="#f59e0b" /> En Cours d'Approfondissement</th>
                  </tr>
                </thead>
                <tbody>
                  {PROFILE_DATA.skills.map((s, idx) => (
                    <tr key={idx}>
                      <td className="cv-domain-col">{s.domain}</td>
                      <td>
                        <div className="cv-tags-cluster">
                          {s.mastered.map((item, i) => (
                            <span key={i} className="cv-tag-mastered">{item}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="cv-tags-cluster">
                          {s.learning.length > 0 ? (
                            s.learning.map((item, i) => (
                              <span key={i} className="cv-tag-learning">{item}</span>
                            ))
                          ) : (
                            <span className="cv-tag-none">—</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Projets clés */}
          <section className="cv-section-block">
            <h3 className="cv-sec-title">
              <Sparkles size={15} /> Projets Représentatifs du Parcours
            </h3>
            <div className="cv-projects-list">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="cv-project-card">
                  <div className="cv-proj-top">
                    <h4>{proj.name} — <span className="cv-proj-cat">{proj.category}</span></h4>
                    <span className="cv-proj-status">{proj.status}</span>
                  </div>
                  <p className="cv-proj-sum">{proj.summary}</p>
                  <div className="cv-proj-techs">
                    {proj.technologies.map((t, i) => (
                      <span key={i} className="cv-tech-mini">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Parcours académique */}
          <section className="cv-section-block">
            <h3 className="cv-sec-title">
              <GraduationCap size={15} /> Parcours Académique
            </h3>
            <div className="cv-timeline-list">
              {PROFILE_DATA.timeline.map((step, idx) => (
                <div key={idx} className="cv-timeline-item">
                  <span className="cv-timeline-year">{step.period}</span>
                  <div className="cv-timeline-details">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="modal-footer cv-footer">
          <div className="cv-social-links">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="cv-social-link">
              <Github size={15} /> GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="cv-social-link">
              <Linkedin size={15} /> LinkedIn
            </a>
            <span className="cv-email-span">
              <Mail size={14} /> {PROFILE_DATA.identity.email}
            </span>
          </div>

          <button 
            className="btn-primary" 
            onClick={() => alert('Téléchargement du CV au format PDF en cours...')}
          >
            <FileDown size={15} />
            <span>Télécharger le CV PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

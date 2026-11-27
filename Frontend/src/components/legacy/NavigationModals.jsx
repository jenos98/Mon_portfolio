import React, { useState } from 'react';
import { 
  X, 
  FileDown, 
  Briefcase, 
  Code, 
  Cpu, 
  Layers, 
  CheckCircle, 
  Clock, 
  Github, 
  Linkedin, 
  Send, 
  Mail, 
  CheckCircle2, 
  GraduationCap, 
  Sparkles, 
  Rocket, 
  Compass, 
  Calendar,
  ExternalLink
} from 'lucide-react';
import { PROFILE_DATA } from '../data/worldData';
import { sound } from '../utils/audio';

export default function NavigationModals({ activeSection, onClose }) {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  if (!activeSection || activeSection === 'home' || activeSection === 'projects') {
    return null;
  }

  const handleContactSubmit = (e) => {
    e.preventDefault();
    sound.playUiClick();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container nav-section-modal" onClick={(e) => e.stopPropagation()}>
        {/* HEADER DYNAMIQUE SELON LA SECTION */}
        <div className="modal-header">
          <div>
            <span className="modal-category">
              {activeSection === 'about' && "Présentation Personnelle"}
              {activeSection === 'skills' && "Organisation Technique"}
              {activeSection === 'timeline' && "Formation & Évolution"}
              {activeSection === 'contact' && "Relations & Échanges"}
              {activeSection === 'cv' && "Curriculum Vitae"}
            </span>
            <h2 className="modal-title">
              {activeSection === 'about' && "À Propos de Moi & Vision"}
              {activeSection === 'skills' && "Compétences Techniques"}
              {activeSection === 'timeline' && "Parcours Académique & Projets"}
              {activeSection === 'contact' && "Me Contacter"}
              {activeSection === 'cv' && "Curriculum Vitae — Jenos"}
            </h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* CORPS DE LA SECTION */}
        <div className="modal-body nav-modal-body">
          {/* 1. SECTION À PROPOS */}
          {activeSection === 'about' && (
            <div className="about-flow-content">
              <div className="quote-badge-card">
                <Sparkles size={18} color="#38bdf8" />
                <p>{PROFILE_DATA.identity.punchline}</p>
              </div>

              <section className="modal-section-group">
                <h3 className="section-title">
                  <GraduationCap size={16} /> Profil & Conviction
                </h3>
                <div className="paragraphs-flow">
                  {PROFILE_DATA.about.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="modal-section-group">
                <h3 className="section-title">
                  <Rocket size={16} color="#f59e0b" /> Vision & Ambitions d'Ingénierie
                </h3>
                <div className="paragraphs-flow vision-flow">
                  {PROFILE_DATA.vision.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <div className="tagline-banner">
                  « {PROFILE_DATA.identity.tagline} »
                </div>
              </section>
            </div>
          )}

          {/* 2. SECTION COMPÉTENCES */}
          {activeSection === 'skills' && (
            <div className="skills-flow-content">
              <p className="skills-intro-text">
                Organisation transparente des compétences techniques : distinction rigoureuse entre les technologies réellement maîtrisées et celles en cours d'approfondissement actif.
              </p>

              <div className="skills-table-container">
                <table className="skills-table">
                  <thead>
                    <tr>
                      <th>Domaine</th>
                      <th><CheckCircle size={13} color="#10b981" /> Technologies Maîtrisées</th>
                      <th><Clock size={13} color="#f59e0b" /> En Cours d'Approfondissement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROFILE_DATA.skills.map((s, idx) => (
                      <tr key={idx}>
                        <td className="skill-domain-col">{s.domain}</td>
                        <td>
                          <div className="skill-tags-group">
                            {s.mastered.map((item, i) => (
                              <span key={i} className="badge-mastered">{item}</span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <div className="skill-tags-group">
                            {s.learning.length > 0 ? (
                              s.learning.map((item, i) => (
                                <span key={i} className="badge-learning">{item}</span>
                              ))
                            ) : (
                              <span className="badge-none">—</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="domains-overview-cards">
                <h3 className="section-title">
                  <Briefcase size={16} /> Domaines d'Intervention
                </h3>
                <div className="domains-grid">
                  {PROFILE_DATA.domains.map((dom, i) => (
                    <div key={i} className="domain-card">
                      <h4>{dom.title}</h4>
                      <p>{dom.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. SECTION PARCOURS */}
          {activeSection === 'timeline' && (
            <div className="timeline-flow-content">
              <p className="timeline-intro-text">
                Étapes clés de ma formation en Génie Informatique et progression vers l'ingénierie logicielle et les systèmes intelligents.
              </p>

              <div className="academic-timeline">
                {PROFILE_DATA.timeline.map((step, idx) => (
                  <div key={idx} className="timeline-step-item">
                    <div className="timeline-marker">
                      <Calendar size={14} />
                    </div>
                    <div className="timeline-content">
                      <span className="timeline-period">{step.period}</span>
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SECTION CONTACT */}
          {activeSection === 'contact' && (
            <div className="contact-flow-content">
              <p className="contact-intro-text">
                Vous avez un projet innovant, une opportunité de stage ou souhaitez échanger sur l'ingénierie logicielle et l'intelligence artificielle ? N'hésitez pas à me contacter directement.
              </p>

              <div className="contact-section">
                <div className="contact-box">
                  {contactSent ? (
                    <div className="contact-success">
                      <CheckCircle2 size={36} color="#10b981" />
                      <h4>Message transmis avec succès !</h4>
                      <p>Merci pour votre prise de contact, je vous répondrai dans les plus brefs délais.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="contact-form">
                      <div className="form-group">
                        <label>Votre Nom ou Organisation :</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Ex: Entreprise Tech / Recruteur"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Votre Adresse Email :</label>
                        <input 
                          type="email" 
                          required 
                          placeholder="nom@organisation.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Votre Message ou Sujet :</label>
                        <textarea 
                          rows={4} 
                          required 
                          placeholder="Décrivez votre projet, mission ou opportunité..."
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        />
                      </div>
                      <button type="submit" className="btn-send-message">
                        <Send size={15} />
                        <span>Transmettre le message</span>
                      </button>
                    </form>
                  )}
                </div>

                <div className="contact-direct-links">
                  <div className="direct-link-card">
                    <Mail size={18} color="#38bdf8" />
                    <div>
                      <strong>Email direct :</strong>
                      <p>{PROFILE_DATA.identity.email}</p>
                    </div>
                  </div>
                  <div className="social-links-grid">
                    {PROFILE_DATA.identity.socials.map((s, idx) => (
                      <a 
                        key={idx} 
                        href={s.url} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="social-btn"
                      >
                        {s.name === 'GitHub' ? <Github size={16} /> : <Linkedin size={16} />}
                        <span>{s.name}</span>
                        <ExternalLink size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. SECTION CV COMPLET */}
          {activeSection === 'cv' && (
            <div className="cv-flow-content">
              <div className="cv-overview-header">
                <div>
                  <h3>Jenos — Curriculum Vitae</h3>
                  <p className="cv-subtitle">{PROFILE_DATA.identity.title}</p>
                </div>
                <button 
                  className="btn-primary" 
                  onClick={() => alert('Téléchargement du CV au format PDF en cours...')}
                >
                  <FileDown size={15} />
                  <span>Télécharger le CV PDF</span>
                </button>
              </div>

              <div className="cv-document-sheet">
                <section className="cv-sheet-section">
                  <h4>Profil & Formation</h4>
                  <p>{PROFILE_DATA.about}</p>
                </section>

                <section className="cv-sheet-section">
                  <h4>Domaines d'Intervention</h4>
                  <div className="cv-domains-compact">
                    {PROFILE_DATA.domains.map((dom, i) => (
                      <div key={i} className="cv-compact-item">
                        <strong>{dom.title} :</strong> <span>{dom.desc}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cv-sheet-section">
                  <h4>Compétences Clés</h4>
                  <div className="cv-skills-compact">
                    {PROFILE_DATA.skills.map((s, idx) => (
                      <div key={idx} className="cv-skill-line">
                        <span className="skill-line-domain">{s.domain} :</span>
                        <span className="skill-line-values">{s.mastered.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Fermer et retourner au monde 3D
          </button>
        </div>
      </div>
    </div>
  );
}

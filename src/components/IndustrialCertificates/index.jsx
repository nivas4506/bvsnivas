import { useRef } from 'react';
import styles from './IndustrialCertificates.module.scss';
import { portfolio } from '../../data/portfolio';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const IndustrialCertificates = () => {
  const containerRef = useRef(null);
  const industrialCerts = portfolio.industrialCertificates || [];

  useGSAP(() => {
    gsap.fromTo(
      `.${styles.card}`,
      {
        y: 40,
        scale: 0.94,
        opacity: 0,
      },
      {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power3.out',
      }
    );
  }, { scope: containerRef });

  if (industrialCerts.length === 0) return null;

  return (
    <section id="industrial-certificates" className={styles.industrial} ref={containerRef}>
      <h2 className={`section-title ${styles.sectionTitle}`}>
        <span>05.</span> Industrial Certificates
      </h2>

      <div className={styles.grid}>
        {industrialCerts.map((cert, index) => (
          <div key={index} className={styles.card}>
            <div>
              <div className={styles.topRow}>
                <span className={styles.badge}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  {cert.badge}
                </span>
                <span className={styles.issuerDate}>{cert.date}</span>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.titleRow}>
                  <div className={styles.iconWrapper}>
                    <img
                      src={
                        cert.icon.startsWith('simple-icons:')
                          ? `https://cdn.simpleicons.org/${cert.icon.split(':')[1]}/00d4ff`
                          : cert.icon.includes(':')
                            ? `https://api.iconify.design/${cert.icon.replace(':', '/')}.svg`
                            : `https://cdn.simpleicons.org/${cert.icon}/00d4ff`
                      }
                      alt={cert.title}
                      width="24"
                      height="24"
                    />
                  </div>
                  <div className={styles.cardHeader}>
                    <h3>{cert.title}</h3>
                    <div className={styles.issuerName}>
                      <img
                        src="https://api.iconify.design/logos/microsoft-icon.svg"
                        alt="Microsoft"
                        width="14"
                        height="14"
                      />
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                </div>

                <p className={styles.description}>{cert.description}</p>

                <div className={styles.metaGrid}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Credential ID</span>
                    <span className={styles.metaValue}>{cert.credentialId}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Cert. Number</span>
                    <span className={styles.metaValue}>{cert.certNumber}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyBtn}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>Verify Online</span>
                </a>
              )}

              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.viewBtn}
              >
                <span>View PDF</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IndustrialCertificates;

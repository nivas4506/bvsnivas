import { useState, useEffect, useRef } from 'react';
import styles from './Memories.module.scss';
import { portfolio } from '../../data/portfolio';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Memories = () => {
  const containerRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const memories = portfolio.memories || [];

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
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      }
    );
  }, { scope: containerRef });

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % memories.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + memories.length) % memories.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, memories.length]);

  if (memories.length === 0) return null;

  const activeMemory = selectedIndex !== null ? memories[selectedIndex] : null;

  return (
    <section id="memories" className={styles.memories} ref={containerRef}>
      <h2 className={`section-title ${styles.sectionTitle}`}>
        <span>07.</span> Memories
      </h2>

      <div className={styles.grid}>
        {memories.map((item, index) => (
          <button
            type="button"
            key={index}
            className={`${styles.card} ${index === 0 ? styles.featured : ''}`}
            onClick={() => setSelectedIndex(index)}
            aria-label={`View ${item.title}`}
          >
            <div className={styles.imageWrap}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className={styles.overlay} />
            </div>

            <div className={styles.info}>
              <div className={styles.metaRow}>
                <span className={styles.location}>{item.location}</span>
                <span className={styles.date}>{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {activeMemory && (
        <div
          className={styles.lightbox}
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.title}
        >
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setSelectedIndex(null)}
              aria-label="Close memory viewer"
            >
              ✕
            </button>

            <button
              type="button"
              className={`${styles.navBtn} ${styles.prevBtn}`}
              onClick={() =>
                setSelectedIndex((prev) => (prev - 1 + memories.length) % memories.length)
              }
              aria-label="Previous memory"
            >
              ‹
            </button>

            <img
              src={activeMemory.image}
              alt={activeMemory.title}
              className={styles.lightboxImg}
            />

            <button
              type="button"
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={() => setSelectedIndex((prev) => (prev + 1) % memories.length)}
              aria-label="Next memory"
            >
              ›
            </button>

            <div className={styles.lightboxCaption}>
              <div className={styles.metaRow}>
                <span className={styles.location}>{activeMemory.location}</span>
                <span className={styles.date}>{activeMemory.date}</span>
              </div>
              <h3>{activeMemory.title}</h3>
              <p>{activeMemory.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Memories;

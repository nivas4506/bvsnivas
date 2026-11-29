import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Cursor.module.scss';

const INTERACTIVE_SELECTOR = 'a, button, select, input, textarea, [role="button"]';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

const Cursor = () => {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [isEnabled, setIsEnabled] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
    const handleChange = (e) => {
      setIsEnabled(e.matches);
      if (!e.matches) {
        setIsVisible(false);
        setIsHovered(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isEnabled || !outerRef.current || !innerRef.current) {
      document.body.classList.remove('custom-cursor-active', 'hovered');
      return;
    }

    const outer = outerRef.current;
    const inner = innerRef.current;

    gsap.set([outer, inner], { xPercent: -50, yPercent: -50 });

    const xToOuter = gsap.quickTo(outer, 'x', { duration: 0.35, ease: 'power3.out' });
    const yToOuter = gsap.quickTo(outer, 'y', { duration: 0.35, ease: 'power3.out' });

    let hasMoved = false;

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;

      if (!hasMoved) {
        hasMoved = true;
        gsap.set(outer, { x: clientX, y: clientY });
        gsap.set(inner, { x: clientX, y: clientY });
        setIsHovered(Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR)));
        setIsVisible(true);
      } else {
        xToOuter(clientX);
        yToOuter(clientY);
        gsap.set(inner, { x: clientX, y: clientY });
      }
    };

    const onMouseOver = (e) => {
      setIsHovered(Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR)));
    };

    const onMouseLeave = () => {
      hasMoved = false;
      setIsVisible(false);
      setIsHovered(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
      document.body.classList.remove('custom-cursor-active', 'hovered');
    };
  }, [isEnabled]);

  useEffect(() => {
    document.body.classList.toggle('custom-cursor-active', isEnabled && isVisible);
  }, [isEnabled, isVisible]);

  useEffect(() => {
    document.body.classList.toggle('hovered', isEnabled && isVisible && isHovered);
  }, [isEnabled, isVisible, isHovered]);

  if (!isEnabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        className={`${styles.cursorOuter} ${isVisible ? styles.visible : ''}`}
      />
      <div
        ref={innerRef}
        className={`${styles.cursorInner} ${isVisible ? styles.visible : ''}`}
      />
    </>
  );
};

export default Cursor;

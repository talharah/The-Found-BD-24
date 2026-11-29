import { useEffect, useRef } from 'react';

/**
 * Modal khola thakle phone-er back button/gesture dile modal bondho hobe
 * (site theke ber hoye jabe na).
 */
export function useModalBack(isOpen: boolean, onClose: () => void) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    window.history.pushState({ modal: true }, '');
    let closedByBack = false;

    const onPop = () => {
      closedByBack = true;
      closeRef.current();
    };
    window.addEventListener('popstate', onPop);

    return () => {
      window.removeEventListener('popstate', onPop);
      // X button / submit diye bondho hole extra history entry shoriye felo
      if (!closedByBack && window.history.state?.modal) {
        window.history.back();
      }
    };
  }, [isOpen]);
}
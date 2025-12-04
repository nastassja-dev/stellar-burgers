import styles from './modal-overlay.module.css';

export const ModalOverlayUI = ({ onClick }: { onClick: () => void }) => (
  <div
    className={styles.overlay}
    data-testid='modal-overlay' // для e2e-тестов оверлей модалки
    onClick={onClick}
  />
);

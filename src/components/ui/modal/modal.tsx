import { FC, memo } from 'react';

import styles from './modal.module.css';

import { CloseIcon } from '@zlden/react-developer-burger-ui-components';
import { TModalUIProps } from './type';
import { ModalOverlayUI } from '@ui';

export const ModalUI: FC<TModalUIProps> = memo(
  ({ title, onClose, children, ...rest }) => (
    <>
      <div
        className={styles.modal}
        data-testid={rest['data-testid'] ?? 'modal'} // для e2e-тестов само модальное окно в том числе для ингредиента
        {...rest}
      >
        <div className={styles.header}>
          <h3 className={`${styles.title} text text_type_main-large`}>
            {title}
          </h3>
          <button
            className={styles.button}
            type='button'
            data-testid={
              rest['data-testid']
                ? `${rest['data-testid']}-close`
                : 'modal-close'
            } // для e2e-тестов кнопка закрытия модалки
          >
            <CloseIcon type='primary' onClick={onClose} />
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
      <ModalOverlayUI onClick={onClose} />
    </>
  )
);

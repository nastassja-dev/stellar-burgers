import { ReactNode } from 'react';

export type TModalUIProps = {
  title: string;
  onClose: () => void;
  children?: ReactNode;
} & React.HTMLAttributes<HTMLDivElement> & {
    ['data-testid']?: string;
  };

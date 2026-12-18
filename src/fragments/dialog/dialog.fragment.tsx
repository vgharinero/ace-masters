'use client';

import { Button } from '@components/button';
import { Typography } from '@components/typography';
import type { DialogProps } from './dialog.types';

/** Confirmation card centered on screen. Render it as the content of a full-screen `WithModal`. */
export const Dialog = ({ title, description, confirmLabel, cancelLabel = 'Cancelar', onConfirm, onCancel }: DialogProps) => (
  <div className="w-dvw h-dvh flex items-center justify-center px-layout-05 py-layout-08" onClick={onCancel}>
    <div
      role="dialog"
      aria-modal="true"
      className="w-full max-w-[600px] flex flex-col gap-layout-04 p-layout-05 bg-background-base rounded-l"
      onClick={(event) => event.stopPropagation()}
    >
      <Typography variant="title" size="S">
        {title}
      </Typography>
      <Typography variant="body" size="M">
        {description}
      </Typography>
      <footer className="flex justify-end gap-layout-02">
        <Button variant="secondary" label={cancelLabel} onClick={onCancel} />
        <Button label={confirmLabel} onClick={onConfirm} />
      </footer>
    </div>
  </div>
);

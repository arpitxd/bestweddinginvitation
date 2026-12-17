'use client';

import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { AlertBannerProps, AlertTone } from './types';

const ICONS: Record<AlertTone, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  error: AlertCircle,
};

export function AlertBanner({ tone, title, message }: AlertBannerProps) {
  const Icon = ICONS[tone];
  const role = tone === 'error' ? 'alert' : 'status';

  return (
    <motion.div
      role={role}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`ui-alert ui-alert--${tone}`}
    >
      <Icon className="ui-alert__icon h-4 w-4" aria-hidden="true" />
      <div>
        {title && <p className="ui-alert__title">{title}</p>}
        <p>{message}</p>
      </div>
    </motion.div>
  );
}

'use client';

import type { InputProps } from './types';

export function Input({
  id,
  label,
  error,
  helperText,
  leftIcon,
  className = '',
  ...rest
}: InputProps) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  const inputClasses = [
    'ui-input-group__input',
    leftIcon ? 'ui-input-group__input--with-icon' : '',
    error ? 'ui-input-group__input--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="ui-input-group">
      <label htmlFor={id} className="ui-input-group__label">
        {label}
      </label>

      <div className="ui-input-group__field-wrap">
        {leftIcon && (
          <span className="ui-input-group__icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={inputClasses}
          {...rest}
        />
      </div>

      {error ? (
        <p id={errorId} role="alert" className="ui-input-group__error">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="ui-input-group__helper">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

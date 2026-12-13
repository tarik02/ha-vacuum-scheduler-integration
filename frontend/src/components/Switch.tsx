import { Switch as BaseSwitch } from '@base-ui/react/switch';
import * as React from 'react';

interface SwitchProps {
  readonly ariaLabel: string;
  readonly checked: boolean;
  readonly className?: string;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}

const Switch = (props: Readonly<SwitchProps>) => {
  const { ariaLabel, checked, className, disabled = false, onChange } = props;
  const rootClassName = ['ha-vacuum-scheduler-toggle-switch', className].filter(Boolean).join(' ');

  return (
    <BaseSwitch.Root
      aria-label={ariaLabel}
      checked={checked}
      className={rootClassName}
      disabled={disabled}
      onCheckedChange={onChange}
    />
  );
};

export default Switch;

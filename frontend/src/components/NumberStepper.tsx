import { NumberField } from '@base-ui/react/number-field';
import * as React from 'react';
import { useCallback, useState } from 'preact/hooks';

import Tooltip from './Tooltip';

interface NumberStepperProps {
  readonly ariaLabel: string;
  readonly className?: string;
  readonly decrementLabel: string;
  readonly disabled?: boolean;
  readonly incrementLabel: string;
  readonly max?: number;
  readonly min?: number;
  readonly onChange: (value: number) => void;
  readonly step?: number;
  readonly value: number;
}

const NumberStepper = (props: Readonly<NumberStepperProps>) => {
  const {
    ariaLabel,
    className,
    decrementLabel,
    disabled = false,
    incrementLabel,
    max,
    min,
    onChange,
    step = 1,
    value,
  } = props;
  const [draft, setDraft] = useState<number | null | undefined>();
  const handleValueChange = useCallback(
    (nextValue: number | null) => {
      setDraft(undefined);
      if (nextValue === null || nextValue === value) return;
      onChange(nextValue);
    },
    [onChange, value],
  );

  return (
    <NumberField.Root
      className="ha-vacuum-scheduler-number-stepper-root"
      disabled={disabled}
      max={max}
      min={min}
      step={step}
      value={draft === undefined ? value : draft}
      onValueChange={setDraft}
      onValueCommitted={handleValueChange}
    >
      <NumberField.Group className={className}>
        <Tooltip content={decrementLabel}>
          <NumberField.Decrement aria-label={decrementLabel}>
            <ha-icon icon="mdi:minus"></ha-icon>
          </NumberField.Decrement>
        </Tooltip>
        <NumberField.Input aria-label={ariaLabel} />
        <Tooltip content={incrementLabel}>
          <NumberField.Increment aria-label={incrementLabel}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </NumberField.Increment>
        </Tooltip>
      </NumberField.Group>
    </NumberField.Root>
  );
};

export default NumberStepper;

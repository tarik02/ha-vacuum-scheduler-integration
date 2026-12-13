import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import * as React from 'react';
import { useCallback } from 'preact/hooks';

export interface SegmentedControlOption<Value extends string> {
  readonly content: React.ReactNode;
  readonly title?: string;
  readonly value: Value;
}

interface SegmentedControlProps<Value extends string> {
  readonly ariaLabel: string;
  readonly className?: string;
  readonly disabled?: boolean;
  readonly multiple?: boolean;
  readonly onChange: (value: Value | Value[]) => void;
  readonly options: ReadonlyArray<SegmentedControlOption<Value>>;
  readonly value: Value | readonly Value[];
}

const SegmentedControl = <Value extends string>(props: Readonly<SegmentedControlProps<Value>>) => {
  const {
    ariaLabel,
    className,
    disabled = false,
    multiple = false,
    onChange,
    options,
    value,
  } = props;
  const groupValue = Array.isArray(value) ? value : [value];
  const groupClassName = ['ha-vacuum-scheduler-segment-group', className].filter(Boolean).join(' ');
  const handleValueChange = useCallback(
    (nextValue: Value[]) => {
      if (multiple) {
        onChange(nextValue);
        return;
      }
      const [selectedValue] = nextValue;
      if (selectedValue !== undefined) {
        onChange(selectedValue);
      }
    },
    [multiple, onChange],
  );

  return (
    <ToggleGroup
      aria-label={ariaLabel}
      className={groupClassName}
      disabled={disabled}
      multiple={multiple}
      value={groupValue}
      onValueChange={handleValueChange}
    >
      {options.map((option) => (
        <Toggle key={option.value} title={option.title} value={option.value}>
          {option.content}
        </Toggle>
      ))}
    </ToggleGroup>
  );
};

export default SegmentedControl;

import { Select as BaseSelect } from '@base-ui/react/select';
import * as React from 'react';
import { useCallback } from 'preact/hooks';

export interface SelectOption<Value extends string> {
  readonly label: string;
  readonly value: Value;
}

interface SelectProps<Value extends string> {
  readonly className?: string;
  readonly disabled?: boolean;
  readonly label: string;
  readonly onChange: (value: Value) => void;
  readonly options: ReadonlyArray<SelectOption<Value>>;
  readonly value: Value;
}

const SelectItems = <Value extends string>(
  props: Readonly<{
    options: ReadonlyArray<SelectOption<Value>>;
  }>,
) => {
  const { options } = props;

  return (
    <>
      {options.map((option) => (
        <BaseSelect.Item
          key={option.value}
          className="ha-vacuum-scheduler-ui-select-item"
          label={option.label}
          value={option.value}
        >
          <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
        </BaseSelect.Item>
      ))}
    </>
  );
};

const Select = <Value extends string>(props: Readonly<SelectProps<Value>>) => {
  const { className, disabled = false, label, onChange, options, value } = props;
  const handleValueChange = useCallback(
    (nextValue: Value | null) => {
      if (nextValue === null) return;
      onChange(nextValue);
    },
    [onChange],
  );
  const fieldClassName = ['ha-vacuum-scheduler-ui-select-field', className]
    .filter(Boolean)
    .join(' ');

  return (
    <BaseSelect.Root<Value>
      disabled={disabled}
      items={options}
      value={value}
      onValueChange={handleValueChange}
    >
      <div className={fieldClassName}>
        <BaseSelect.Label className="ha-vacuum-scheduler-ui-select-label">{label}</BaseSelect.Label>
        <div className="ha-vacuum-scheduler-ui-select">
          <BaseSelect.Trigger className="ha-vacuum-scheduler-ui-select-trigger">
            <BaseSelect.Value />
            <BaseSelect.Icon className="ha-vacuum-scheduler-ui-select-icon">
              <span aria-hidden="true" className="ha-vacuum-scheduler-ui-select-chevron"></span>
            </BaseSelect.Icon>
          </BaseSelect.Trigger>
          <BaseSelect.Positioner
            align="start"
            alignItemWithTrigger={false}
            className="ha-vacuum-scheduler-ui-select-positioner"
            sideOffset={4}
          >
            <BaseSelect.Popup className="ha-vacuum-scheduler-ui-select-menu">
              <BaseSelect.List className="ha-vacuum-scheduler-ui-select-list">
                <SelectItems options={options} />
              </BaseSelect.List>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </div>
      </div>
    </BaseSelect.Root>
  );
};

export default Select;

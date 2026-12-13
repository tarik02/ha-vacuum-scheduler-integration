import { Input as BaseInput } from '@base-ui/react/input';
import * as React from 'react';
import { useCallback } from 'preact/hooks';

interface TextInputProps {
  readonly className?: string;
  readonly disabled?: boolean;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly value: string;
}

const TextInput = (props: Readonly<TextInputProps>) => {
  const { className, disabled = false, onChange, placeholder, value } = props;
  const inputClassName = ['ha-vacuum-scheduler-ui-text-input', className].filter(Boolean).join(' ');
  const handleChange = useCallback(
    (nextValue: string) => {
      onChange(nextValue);
    },
    [onChange],
  );

  return (
    <BaseInput
      className={inputClassName}
      disabled={disabled}
      placeholder={placeholder}
      type="text"
      value={value}
      onValueChange={handleChange}
    />
  );
};

export default TextInput;

import { createContext, useContext } from 'react';
import type { HomeAssistantWithConnection } from './ha-client';
import messages from './messages.json';
import uk from './uk.json';

export const Language = createContext('en');
export const cardLanguage = (hass?: HomeAssistantWithConnection) =>
  hass?.locale?.language ?? hass?.language ?? 'en';

const labels = new Map(Object.entries(messages));
const translations = new Map(Object.entries(uk));
export type Translate = (message: string, values?: Record<string, string | number>) => string;

function translator(ukrainian: boolean): Translate {
  return (message, values) => {
    message = labels.get(message) ?? message;
    const text = ukrainian ? (translations.get(message) ?? message) : message;
    return values
      ? text.replace(/\{(\w+)\}/g, (key, name: string) => String(values[name] ?? key))
      : text;
  };
}

const english = translator(false);
const ukrainian = translator(true);

export function useTranslate() {
  return useContext(Language).split('-')[0] === 'uk' ? ukrainian : english;
}

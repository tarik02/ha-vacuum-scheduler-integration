import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { createContext, useContext, type ReactElement } from 'react';

export const TooltipContainer = createContext<HTMLElement | null>(null);
interface TooltipProps {
  readonly children: ReactElement;
  readonly content: string;
}

const Tooltip = ({ children, content }: TooltipProps) => (
  <BaseTooltip.Root>
    <BaseTooltip.Trigger render={children} />

    <BaseTooltip.Portal container={useContext(TooltipContainer)}>
      <BaseTooltip.Positioner className="ha-vacuum-scheduler-ui-tooltip-positioner" sideOffset={6}>
        <BaseTooltip.Popup className="ha-vacuum-scheduler-ui-tooltip">{content}</BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  </BaseTooltip.Root>
);

export default Tooltip;

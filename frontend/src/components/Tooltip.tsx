import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import * as React from 'react';

export const TooltipContainer = React.createContext<HTMLElement | null>(null);
interface TooltipProps {
  readonly children: React.ReactElement;
  readonly content: string;
}

const Tooltip = ({ children, content }: TooltipProps) => (
  <BaseTooltip.Root>
    <BaseTooltip.Trigger render={children} />

    <BaseTooltip.Portal container={React.useContext(TooltipContainer)}>
      <BaseTooltip.Positioner className="ha-vacuum-scheduler-ui-tooltip-positioner" sideOffset={6}>
        <BaseTooltip.Popup className="ha-vacuum-scheduler-ui-tooltip">{content}</BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  </BaseTooltip.Root>
);

export default Tooltip;

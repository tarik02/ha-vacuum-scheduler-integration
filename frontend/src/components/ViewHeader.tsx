import type { ReactNode } from 'react';

interface ViewHeaderProps {
  readonly actions?: ReactNode;
  readonly onBack: () => void;
  readonly subtitle?: string;
  readonly title: string;
}

const ViewHeader = ({ actions, onBack, subtitle, title }: ViewHeaderProps) => (
  <div className="ha-vacuum-scheduler-view-head">
    <button
      aria-label="Back"
      className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
      type="button"
      onClick={onBack}
    >
      <ha-icon icon="mdi:arrow-left"></ha-icon>
    </button>
    <div className="ha-vacuum-scheduler-view-head-copy">
      <h3>{title}</h3>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
    {actions ? <div className="ha-vacuum-scheduler-view-head-actions">{actions}</div> : null}
  </div>
);

export default ViewHeader;

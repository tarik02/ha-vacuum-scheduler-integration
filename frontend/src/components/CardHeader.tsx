import { useTranslate } from '../i18n';
interface CardHeaderProps {
  readonly onOpenSettings: () => void;
  readonly onOpenStatus: () => void;
  readonly subtitle?: string;
  readonly title: string;
}

const CardHeader = ({ onOpenSettings, onOpenStatus, subtitle, title }: CardHeaderProps) => {
  const t = useTranslate();
  return (
    <header className="ha-vacuum-scheduler-card-header" data-layout-id="header">
      <div className="ha-vacuum-scheduler-card-header-copy">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      <div className="ha-vacuum-scheduler-card-header-actions">
        <button
          aria-label={t('Open vacuum status')}
          className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
          type="button"
          onClick={onOpenStatus}
        >
          <ha-icon icon="mdi:robot-vacuum"></ha-icon>
        </button>
        <button
          aria-label={t('Open settings')}
          className="ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button"
          type="button"
          onClick={onOpenSettings}
        >
          <ha-icon icon="mdi:cog-outline"></ha-icon>
        </button>
      </div>
    </header>
  );
};

export default CardHeader;

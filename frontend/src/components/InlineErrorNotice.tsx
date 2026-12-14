import { useTranslate } from '../i18n';
interface InlineErrorNoticeProps {
  readonly active: boolean;
  readonly message: string;
  readonly onDismiss: () => void;
  readonly onResume?: () => void;
  readonly onSendHome?: () => void;
  readonly title: string;
}

const InlineErrorNotice = ({
  active,
  message,
  onDismiss,
  onResume,
  onSendHome,
  title,
}: InlineErrorNoticeProps) => {
  const t = useTranslate();
  return (
    <div className="ha-vacuum-scheduler-inline-error" role="alert">
      <div className="ha-vacuum-scheduler-inline-error-copy">
        <ha-icon icon="mdi:alert-circle"></ha-icon>
        <div>
          <strong>{title}</strong>
          <span>{message}</span>
        </div>
      </div>
      <div className="ha-vacuum-scheduler-inline-error-actions">
        <button className="ha-vacuum-scheduler-action-button" type="button" onClick={onDismiss}>
          {t('Dismiss')}
        </button>
        {active && onSendHome ? (
          <button className="ha-vacuum-scheduler-action-button" type="button" onClick={onSendHome}>
            {t('Send home')}
          </button>
        ) : null}
        {active && onResume ? (
          <button
            className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
            type="button"
            onClick={onResume}
          >
            {t('Resume')}
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default InlineErrorNotice;

import { useTranslate } from '../i18n';
import { vacuumStatusEntries } from '../vacuum-scheduler-card-view-helpers';
import { useVacuumSchedulerCardStoreSelector } from '../state/vacuum-scheduler-store';

const statusIcons: Record<string, string> = {
  Battery: 'mdi:battery',
  Dock: 'mdi:ev-station',
  Fan: 'mdi:fan',
  Flag: 'mdi:flag',
  Mode: 'mdi:robot-vacuum',
  'Mop pad': 'mdi:water-check',
  State: 'mdi:information-outline',
  Water: 'mdi:water',
  Error: 'mdi:alert-circle',
};

interface VacuumStatusSectionProps {
  readonly showHeading?: boolean;
}

const VacuumStatusSection = ({ showHeading = true }: VacuumStatusSectionProps) => {
  const t = useTranslate();
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const entries = vacuumStatusEntries(schedulerState);

  return (
    <section>
      {showHeading ? (
        <div className="ha-vacuum-scheduler-section-head">
          <h3>{t('Vacuum status')}</h3>
        </div>
      ) : null}
      <div className="ha-vacuum-scheduler-vacuum-status-grid">
        {entries.map(([label, value]) => (
          <div key={label} className="ha-vacuum-scheduler-status-chip">
            <div className="ha-vacuum-scheduler-status-chip-label">
              <ha-icon icon={statusIcons[label] ?? 'mdi:circle-small'}></ha-icon>
              <strong>{t(label)}</strong>
            </div>
            <span>{t(value)}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VacuumStatusSection;

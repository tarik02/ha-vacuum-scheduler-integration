import { useTranslate } from '../i18n';
import type { ReactNode } from 'react';
import SegmentedControl from '../components/SegmentedControl';
import ViewHeader from '../components/ViewHeader';
import type { VacuumSchedulerPlanStep } from '../domain';
import {
  REPEAT_OPTIONS,
  SUCTION_OPTIONS,
  WATER_OPTIONS,
} from '../vacuum-scheduler-card-view-helpers';
interface TaskSettingsViewProps {
  readonly alternative?: VacuumSchedulerPlanStep;
  readonly draft: VacuumSchedulerPlanStep;
  readonly notice?: ReactNode;
  readonly onApply: () => void;
  readonly onBack: () => void;
  readonly onChange: (step: VacuumSchedulerPlanStep) => void;
  readonly roomName: string;
}

export const TaskSettingsView = ({
  alternative,
  draft,
  notice,
  onApply,
  onBack,
  onChange,
  roomName,
}: TaskSettingsViewProps) => {
  const t = useTranslate();
  return (
    <div className="ha-vacuum-scheduler-view-frame">
      <ViewHeader
        onBack={onBack}
        title={`${roomName} · ${draft.kind === 'vacuum' ? t('Vacuum') : t('Mop pass')}`}
      />
      <div className="ha-vacuum-scheduler-view-scroll">
        {notice}
        <div className="ha-vacuum-scheduler-plan-editor">
          {alternative && (
            <div className="ha-vacuum-scheduler-compact-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Mode')}</span>
              <SegmentedControl
                ariaLabel={t('Cleaning mode')}
                value={draft.kind}
                options={[
                  { content: t('Dry'), value: 'vacuum' },
                  { content: t('Wet'), value: 'mop' },
                ]}
                onChange={(value) => {
                  if (value === alternative.kind) onChange(alternative);
                }}
              />
            </div>
          )}
          {draft.kind === 'vacuum' ? (
            <>
              <div className="ha-vacuum-scheduler-compact-field">
                <span className="ha-vacuum-scheduler-control-label">{t('Repeat')}</span>
                <SegmentedControl<string>
                  ariaLabel={t('Vacuum repeat count')}
                  className="ha-vacuum-scheduler-touch-segments"
                  options={REPEAT_OPTIONS.map((value) => ({
                    content: value,
                    value: String(value),
                  }))}
                  value={String(draft.iterations)}
                  onChange={(value) => {
                    if (!Array.isArray(value)) {
                      onChange({ ...draft, iterations: Number(value) });
                    }
                  }}
                />
              </div>
              <div className="ha-vacuum-scheduler-compact-field">
                <span className="ha-vacuum-scheduler-control-label">{t('Suction')}</span>
                <SegmentedControl<string>
                  ariaLabel={t('Vacuum suction')}
                  className="ha-vacuum-scheduler-touch-segments"
                  options={SUCTION_OPTIONS.map((option) => ({
                    content: option.value,
                    title: t(option.label),
                    value: String(option.value),
                  }))}
                  value={String(draft.suction_level)}
                  onChange={(value) => {
                    if (!Array.isArray(value)) {
                      onChange({ ...draft, suction_level: Number(value) });
                    }
                  }}
                />
              </div>
            </>
          ) : (
            <div className="ha-vacuum-scheduler-compact-field">
              <span className="ha-vacuum-scheduler-control-label">{t('Water')}</span>
              <SegmentedControl<string>
                ariaLabel={t('Mop water')}
                className="ha-vacuum-scheduler-touch-segments"
                options={WATER_OPTIONS.map((option) => ({
                  content: option.value,
                  title: t(option.label),
                  value: String(option.value),
                }))}
                value={String(draft.water_volume)}
                onChange={(value) => {
                  if (!Array.isArray(value)) {
                    onChange({ ...draft, water_volume: Number(value) });
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
      <div className="ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions">
        <button
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
          type="button"
          onClick={onApply}
        >
          {t('Apply')}
        </button>
      </div>
    </div>
  );
};

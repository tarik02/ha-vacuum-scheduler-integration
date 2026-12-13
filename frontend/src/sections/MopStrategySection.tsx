import * as React from 'react';
import { useCallback } from 'preact/hooks';

import Select, { type SelectOption } from '../components/Select';
import { MOP_AFTER_VACUUM_STRATEGY_OPTIONS } from '../vacuum-scheduler-card-view-helpers';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import type { VacuumSchedulerState } from '../domain';

type MopStrategy = VacuumSchedulerState['mop_after_vacuum_strategy'];

interface MopStrategySelectProps {
  disabled: boolean;
  onChange: (value: MopStrategy) => void;
  value: MopStrategy;
}

const MOP_STRATEGY_OPTIONS: ReadonlyArray<SelectOption<MopStrategy>> =
  MOP_AFTER_VACUUM_STRATEGY_OPTIONS;

const MopStrategySelect = (props: Readonly<MopStrategySelectProps>) => {
  const { disabled, onChange, value } = props;

  return (
    <Select
      className="ha-vacuum-scheduler-strategy-field"
      disabled={disabled}
      label="Execution"
      options={MOP_STRATEGY_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
};

interface MopStrategySectionProps {
  readonly showHeading?: boolean;
}

const MopStrategySection = ({ showHeading = true }: MopStrategySectionProps) => {
  const { actions } = useVacuumSchedulerCardStore();
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading);
  const strategy = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.mop_after_vacuum_strategy ?? 'per_room',
  );

  const onChange = useCallback(
    (nextStrategy: MopStrategy) => {
      void actions.updateMopAfterVacuumStrategy(nextStrategy);
    },
    [actions],
  );

  return (
    <section data-layout-id="mop-strategy-section">
      {showHeading ? (
        <div className="ha-vacuum-scheduler-section-head">
          <h3>Preferences</h3>
        </div>
      ) : null}
      <MopStrategySelect disabled={loading} value={strategy} onChange={onChange} />
    </section>
  );
};

export default MopStrategySection;

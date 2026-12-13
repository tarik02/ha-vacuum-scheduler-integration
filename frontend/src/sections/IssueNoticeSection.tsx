import { useVacuumSchedulerCardStoreSelector } from '../state/vacuum-scheduler-store';

const IssueNoticeSection = () => {
  const message = useVacuumSchedulerCardStoreSelector(
    (state) => state.schedulerState?.last_error ?? state.schedulerState?.last_skip_reason ?? '',
  );

  if (!message) {
    return null;
  }

  return (
    <div className="ha-vacuum-scheduler-notice ha-vacuum-scheduler-issue" data-layout-id="notice-issue">
      <strong>Last issue</strong>
      <span>{message}</span>
    </div>
  );
};

export default IssueNoticeSection;

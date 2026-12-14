import type { ReactNode } from 'react';
import { useState, useRef } from 'preact/hooks';
import { useTranslate } from '../i18n';
import { roomStep } from '../cleaning-plan';
import type { CleaningFavorite, VacuumSchedulerPlanStep, VacuumSchedulerRoom } from '../domain';
import {
  useVacuumSchedulerCardStore,
  useVacuumSchedulerCardStoreSelector,
} from '../state/vacuum-scheduler-store';
import ConfirmationDialog from '../components/ConfirmationDialog';
import { PlanReviewView, type CleaningPlanDraftEntry } from './PlanReviewView';
import { RoomPickerView } from './RoomPickerView';
import { TaskSettingsView } from './TaskSettingsView';

interface FavoriteDraft {
  name: string;
  previous?: CleaningFavorite;
}

type PlanKind = 'append' | 'custom' | FavoriteDraft;
type RoomPickerIntent = 'append' | 'plan-add';

type CleaningPlanView =
  | { readonly intent: RoomPickerIntent; readonly kind: 'room-picker' }
  | { readonly kind: 'plan' }
  | {
      readonly draft: VacuumSchedulerPlanStep;
      readonly otherMode?: VacuumSchedulerPlanStep;
      readonly draftId: string;
      readonly kind: 'task-settings';
    };

export type PlanEditorRequest =
  | { kind: 'append' }
  | { kind: 'custom'; steps: VacuumSchedulerPlanStep[] }
  | {
      kind: 'favorite';
      steps: VacuumSchedulerPlanStep[];
      original?: CleaningFavorite;
      fromSettings?: boolean;
    };

interface PlanEditorProps {
  request: PlanEditorRequest;
  orderedRooms: VacuumSchedulerRoom[];
  notice: ReactNode;
  card: HTMLDivElement | null;
  onClose: () => void;
}

export function PlanEditor({
  request,
  orderedRooms,
  notice,
  card,
  onClose: closePlan,
}: PlanEditorProps) {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const schedulerState = useVacuumSchedulerCardStoreSelector((state) => state.schedulerState);
  const activeRun = schedulerState?.active_run;
  const loading = useVacuumSchedulerCardStoreSelector((state) => state.loading || state.connecting);
  const draftIdRef = useRef(0);
  const [view, setView] = useState<CleaningPlanView>(
    request.kind === 'append' ? { kind: 'room-picker', intent: 'append' } : { kind: 'plan' },
  );
  const [planKind, setPlanKind] = useState<PlanKind>(
    request.kind === 'favorite'
      ? { name: request.original?.name ?? '', previous: request.original }
      : request.kind,
  );
  const createDraftEntries = (steps: readonly VacuumSchedulerPlanStep[]) =>
    steps.map((step) => {
      draftIdRef.current += 1;
      return { draftId: `plan-step-${draftIdRef.current}`, step };
    });

  const [planEntries, setPlanEntries] = useState<CleaningPlanDraftEntry[]>(() =>
    request.kind === 'append' ? [] : createDraftEntries(request.steps),
  );
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);
  const [deletingFavorite, setDeletingFavorite] = useState(false);
  const planRoomIds = [...new Set(planEntries.map((entry) => entry.step.room_id))];
  const reviewSelectedRooms = async (intent: RoomPickerIntent) => {
    const steps = await actions.previewPlan([...selectedRoomIds]);
    if (steps.length === 0) {
      return;
    }
    const nextEntries = createDraftEntries(steps);
    if (intent === 'plan-add') {
      setPlanEntries((current) => [...current, ...nextEntries]);
    } else {
      setPlanKind(intent);
      setPlanEntries(nextEntries);
    }
    setSelectedRoomIds([]);
    setView({ kind: 'plan' });
  };

  const addMopPass = (draftId: string) => {
    setPlanEntries((current) => {
      const entryIndex = current.findIndex((entry) => entry.draftId === draftId);
      if (entryIndex === -1) {
        return current;
      }
      const entry = current[entryIndex];
      const mopPassCount = current.filter(
        (candidate) =>
          candidate.step.kind === 'mop' && candidate.step.room_id === entry.step.room_id,
      ).length;
      if (mopPassCount >= 2) {
        return current;
      }
      const room = orderedRooms.find((candidate) => candidate.id === entry.step.room_id);
      if (!room) {
        return current;
      }
      draftIdRef.current += 1;
      const next = [...current];
      next.splice(entryIndex + 1, 0, {
        draftId: `plan-step-${draftIdRef.current}`,
        step: {
          kind: 'mop',
          room_id: entry.step.room_id,
          water_volume: entry.step.kind === 'mop' ? entry.step.water_volume : room.water_volume,
        },
      });
      return next;
    });
  };

  const favorite = planKind === 'custom' || planKind === 'append' ? undefined : planKind;
  const previous = favorite?.previous;
  const favoriteError =
    favorite &&
    schedulerState?.favorites?.some(
      (item) =>
        item.id !== previous?.id && item.name.toLowerCase() === favorite.name.trim().toLowerCase(),
    )
      ? t('Favorite already exists')
      : favorite &&
          planEntries.some((entry) => !orderedRooms.some((room) => room.id === entry.step.room_id))
        ? t('Remove unavailable rooms before saving.')
        : undefined;

  const submitPlan = async () => {
    const steps = planEntries.map((entry) => entry.step);
    if (loading || !steps.length) return;
    if (favorite) {
      const name = favorite.name.trim();
      if (!name || favoriteError) return;
      const result = await actions.saveFavorite({
        name,
        steps,
        ...(previous && { previous: { id: previous.id, revision: previous.revision } }),
      });
      if (result) closePlan();
      return;
    }
    const result =
      planKind === 'append'
        ? await actions.appendSteps(steps)
        : await actions.startPlan('custom', steps);
    if (result) closePlan();
  };

  const renderView = () => {
    if (view.kind === 'room-picker') {
      const activeRoomIds = activeRun?.steps.map((step) => step.room_id) ?? [];
      const excludedRoomIds =
        view.intent === 'plan-add'
          ? [...new Set([...planRoomIds, ...(planKind === 'append' ? activeRoomIds : [])])]
          : activeRoomIds;
      return (
        <RoomPickerView
          busy={loading}
          excludedRoomIds={excludedRoomIds}
          notice={notice}
          rooms={orderedRooms}
          selectedRoomIds={selectedRoomIds}
          title={view.intent === 'append' ? t('Add rooms to queue') : t('Add rooms to plan')}
          onBack={() => {
            setSelectedRoomIds([]);
            if (view.intent === 'plan-add') setView({ kind: 'plan' });
            else closePlan();
          }}
          onReview={() => void reviewSelectedRooms(view.intent)}
          onSelectedRoomIdsChange={setSelectedRoomIds}
        />
      );
    }
    if (view.kind === 'task-settings') {
      const room = orderedRooms.find((item) => item.id === view.draft.room_id);
      const roomName = room?.name ?? t('Room unavailable');

      const alternateKind = view.draft.kind === 'vacuum' ? 'mop' : 'vacuum';
      const otherPasses = planEntries.filter(
        (item) =>
          item.draftId !== view.draftId &&
          item.step.room_id === view.draft.room_id &&
          item.step.kind === alternateKind,
      );
      let alternative: VacuumSchedulerPlanStep | undefined;
      if (room && otherPasses.length < (alternateKind === 'mop' ? 2 : 1)) {
        alternative = view.otherMode ?? roomStep(room, alternateKind);
      }
      return (
        <TaskSettingsView
          alternative={alternative}
          draft={view.draft}
          notice={notice}
          roomName={roomName}
          onApply={() => {
            setPlanEntries((current) =>
              current.map((entry) =>
                entry.draftId === view.draftId ? { ...entry, step: view.draft } : entry,
              ),
            );
            setView({ kind: 'plan' });
          }}
          onBack={() => setView({ kind: 'plan' })}
          onChange={(draft) =>
            setView({
              ...view,
              draft,
              otherMode: draft.kind === view.draft.kind ? view.otherMode : view.draft,
            })
          }
        />
      );
    }
    if (view.kind === 'plan') {
      return (
        <PlanReviewView
          busy={loading}
          entries={planEntries}
          notice={notice}
          rooms={orderedRooms}
          favorite={
            favorite && {
              name: favorite.name,
              error: favoriteError,
              onChange: (name) => setPlanKind({ ...favorite, name }),
              onDelete: previous ? () => setDeletingFavorite(true) : undefined,
            }
          }
          submitLabel={
            favorite ? t('Save') : planKind === 'append' ? t('Add to queue') : t('Start cleaning')
          }
          title={
            favorite
              ? previous
                ? t('Edit favorite')
                : t('New favorite')
              : planKind === 'append'
                ? t('Add to queue')
                : t('Cleaning plan')
          }
          onAddMopPass={addMopPass}
          onAddRooms={() => {
            setSelectedRoomIds([]);
            setView({ intent: 'plan-add', kind: 'room-picker' });
          }}
          onBack={() => {
            if (planKind !== 'append') {
              closePlan();
              return;
            }
            setSelectedRoomIds(planRoomIds);
            setView({ intent: planKind, kind: 'room-picker' });
          }}
          onEdit={(entry) =>
            setView({ draft: entry.step, draftId: entry.draftId, kind: 'task-settings' })
          }
          onRemove={(draftId) =>
            setPlanEntries((current) => current.filter((entry) => entry.draftId !== draftId))
          }
          onReorder={(draftIds) => {
            const entriesById = new Map(planEntries.map((entry) => [entry.draftId, entry]));
            setPlanEntries(
              draftIds.flatMap((draftId) => {
                const entry = entriesById.get(draftId);
                return entry ? [entry] : [];
              }),
            );
          }}
          onSubmit={() => void submitPlan()}
        />
      );
    }
    return null;
  };

  return (
    <>
      {renderView()}
      {previous && (
        <ConfirmationDialog
          busy={loading}
          cancelLabel={t('Keep')}
          confirmLabel={t('Remove')}
          title={t('Delete favorite?')}
          description={t('“{name}” will be removed for everyone.', { name: previous.name })}
          container={card}
          open={deletingFavorite}
          onOpenChange={setDeletingFavorite}
          onConfirm={async () => {
            const result = await actions.deleteFavorite(previous);
            setDeletingFavorite(false);
            if (result) closePlan();
          }}
        />
      )}
    </>
  );
}

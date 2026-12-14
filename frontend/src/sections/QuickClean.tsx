import { useState } from 'preact/hooks';
import { createVacuumSchedulerPlan } from '../cleaning-plan';
import type {
  CleaningFavorite,
  VacuumSchedulerPlanStep,
  VacuumSchedulerRoom,
  VacuumSchedulerState,
} from '../domain';
import { useTranslate } from '../i18n';
import { useVacuumSchedulerCardStore } from '../state/vacuum-scheduler-store';

const modes = [
  ['default', 'Default', 'mdi:tune-variant'],
  ['vacuum', 'Dry', 'mdi:robot-vacuum'],
  ['mop', 'Wet', 'mdi:water-outline'],
  ['vacuum_mop', 'Both', 'mdi:robot-vacuum-variant'],
] as const;
export type QuickMode = (typeof modes)[number][0];

interface QuickCleanProps {
  state: VacuumSchedulerState;
  rooms: VacuumSchedulerRoom[];
  dueRooms: VacuumSchedulerRoom[];
  selected: string[];
  mode: QuickMode;
  busy: boolean;
  onSelect: (ids: string[]) => void;
  onMode: (mode: QuickMode) => void;
  onFavorite: (steps: VacuumSchedulerPlanStep[], previous?: CleaningFavorite) => void;
  onEdit: (steps: VacuumSchedulerPlanStep[]) => void;
}

const QuickClean = ({
  state,
  rooms,
  dueRooms,
  selected,
  mode,
  busy,
  onSelect,
  onMode,
  onFavorite,
  onEdit,
}: QuickCleanProps) => {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const [editing, setEditing] = useState(false);
  const favorites = state.favorites ?? [];
  const roomIds = rooms.filter((room) => selected.includes(room.id)).map((room) => room.id);
  const steps = createVacuumSchedulerPlan(
    mode === 'default'
      ? state
      : { ...state, rooms: rooms.map((room) => ({ ...room, cleaning_mode: mode })) },
    roomIds,
  );
  const missingRoom = roomIds.length !== selected.length;
  const disabled = busy || steps.length === 0 || missingRoom;
  return (
    <section className="ha-vacuum-scheduler-quick">
      {favorites.length > 0 && (
        <div>
          <div className="quick-heading">
            <h3>{t('Favorites')}</h3>
            <button type="button" aria-pressed={editing} onClick={() => setEditing(!editing)}>
              {editing ? t('Done') : t('Edit')}
            </button>
          </div>
          <div className="quick-favorites">
            {favorites.map((favorite) => {
              const unavailable = favorite.steps.some(
                (step) => !rooms.some((room) => room.id === step.room_id),
              );
              return (
                <button
                  type="button"
                  key={favorite.name}
                  disabled={busy || (!editing && unavailable)}
                  aria-label={
                    editing
                      ? t('Edit {name}', { name: favorite.name })
                      : unavailable
                        ? undefined
                        : t('Start {name}', { name: favorite.name })
                  }
                  onClick={() => {
                    if (editing) onFavorite(favorite.steps, favorite);
                    else void actions.startPlan('custom', favorite.steps);
                  }}
                >
                  <ha-icon icon={editing ? 'mdi:pencil-outline' : 'mdi:play-circle'}></ha-icon>
                  <span>
                    {favorite.name}
                    {unavailable && <small>{t('Room unavailable')}</small>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div>
        <div className="quick-heading">
          <h3>{t('Where to clean?')}</h3>
          {selected.length > 0 ? (
            <button type="button" onClick={() => onSelect([])}>
              {t('Clear')}
            </button>
          ) : (
            dueRooms.length > 0 && (
              <button type="button" onClick={() => onSelect(dueRooms.map((room) => room.id))}>
                {t('Select due')}
              </button>
            )
          )}
        </div>
        {rooms.length === 0 && <p>{t('No rooms configured')}</p>}
        {missingRoom && <p role="alert">{t('Room unavailable')}</p>}
        <div className="quick-rooms">
          {rooms.map((room) => {
            const checked = selected.includes(room.id);
            const due = dueRooms.includes(room);
            const kind = mode === 'default' ? room.cleaning_mode : mode;
            return (
              <button
                type="button"
                key={room.id}
                aria-pressed={checked}
                onClick={() =>
                  onSelect(
                    checked ? selected.filter((id) => id !== room.id) : [...selected, room.id],
                  )
                }
              >
                <span>
                  {room.name}
                  <small>
                    {t(kind === 'vacuum' ? 'Dry' : kind === 'mop' ? 'Wet' : 'Dry + wet')}
                    {due && ' · '}
                    {due && t('Due')}
                  </small>
                </span>
                <ha-icon icon={checked ? 'mdi:check-circle' : 'mdi:circle-outline'}></ha-icon>
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <h3>{t('How to clean?')}</h3>
        <div className="quick-modes" role="group" aria-label={t('Cleaning mode')}>
          {modes.map(([value, label, icon]) => (
            <button
              type="button"
              key={value}
              aria-pressed={mode === value}
              onClick={() => onMode(value)}
            >
              <ha-icon aria-hidden="true" icon={icon}></ha-icon>
              {t(label)}
            </button>
          ))}
        </div>
      </div>
      <div>
        <button
          type="button"
          className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action"
          disabled={disabled}
          onClick={() => void actions.startPlan('custom', steps)}
        >
          <ha-icon icon="mdi:play"></ha-icon>
          {roomIds.length
            ? t('Start cleaning ({count})', { count: roomIds.length })
            : t('Select rooms')}
        </button>
        {roomIds.length > 0 && (
          <div className="quick-tools">
            <button type="button" disabled={disabled} onClick={() => onEdit(steps)}>
              <ha-icon icon="mdi:tune"></ha-icon>
              {t('Advanced')}
            </button>
            <button type="button" disabled={disabled} onClick={() => onFavorite(steps)}>
              <ha-icon icon="mdi:star-outline"></ha-icon>
              {t('Save favorite')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
export default QuickClean;

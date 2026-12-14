import { useState } from 'preact/hooks';
import { createVacuumSchedulerPlan } from '../cleaning-plan';
import type { VacuumSchedulerPlanStep, VacuumSchedulerRoom, VacuumSchedulerState } from '../domain';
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
  onEdit,
}: QuickCleanProps) => {
  const t = useTranslate();
  const { actions } = useVacuumSchedulerCardStore();
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');
  const favorites = state.favorites ?? [];
  const duplicate = favorites.some((item) => item.name.toLowerCase() === name.trim().toLowerCase());
  const roomIds = rooms.filter((room) => selected.includes(room.id)).map((room) => room.id);
  const steps = createVacuumSchedulerPlan(
    mode === 'default'
      ? state
      : { ...state, rooms: rooms.map((room) => ({ ...room, cleaning_mode: mode })) },
    roomIds,
  );
  const missingRoom = roomIds.length !== selected.length;
  const disabled = busy || steps.length === 0 || missingRoom;
  const save = async () => {
    if (disabled || duplicate || !name.trim()) return;
    if (await actions.updateGlobal({ save_favorite: { name: name.trim(), steps } })) {
      setName('');
      setNaming(false);
    }
  };

  return (
    <section className="ha-vacuum-scheduler-quick">
      {favorites.length > 0 && (
        <div>
          <h3>{t('Favorites')}</h3>
          <div className="quick-favorites">
            {favorites.map((favorite) => {
              const unavailable = favorite.steps.some(
                (step) => !rooms.some((room) => room.id === step.room_id),
              );
              return (
                <button
                  type="button"
                  key={favorite.name}
                  disabled={busy || unavailable}
                  aria-label={unavailable ? undefined : t('Start {name}', { name: favorite.name })}
                  onClick={() => void actions.startPlan('custom', favorite.steps)}
                >
                  <ha-icon icon="mdi:play-circle"></ha-icon>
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
            <button
              type="button"
              disabled={disabled}
              aria-expanded={naming}
              onClick={() => setNaming(!naming)}
            >
              <ha-icon icon="mdi:star-outline"></ha-icon>
              {t('Save favorite')}
            </button>
          </div>
        )}
        {naming && roomIds.length > 0 && (
          <>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void save();
              }}
            >
              <input
                aria-label={t('Favorite name')}
                placeholder={t('Favorite name')}
                maxLength={60}
                value={name}
                onInput={(event) => setName(event.currentTarget.value)}
              />
              <button type="submit" disabled={disabled || duplicate || !name.trim()}>
                {t('Save')}
              </button>
            </form>
            {duplicate && <p role="alert">{t('Favorite already exists')}</p>}
          </>
        )}
      </div>
    </section>
  );
};
export default QuickClean;

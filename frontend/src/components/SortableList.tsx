import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { hasSortableData, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import type { ReactNode } from 'react';
import { useTranslate } from '../i18n';

export function SortableList({
  children,
  onDragEnd,
}: {
  children: ReactNode;
  onDragEnd: (event: DragEndEvent) => void;
}) {
  const t = useTranslate();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
      accessibility={{
        screenReaderInstructions: {
          draggable: t(
            'Press Space to pick up, arrows to move, Space to drop or Escape to cancel.',
          ),
        },
        announcements: {
          onDragStart: () => t('Item picked up'),
          onDragOver: ({ over }) =>
            over && hasSortableData(over)
              ? t('Position {position}', { position: over.data.current.sortable.index + 1 })
              : t('Outside list'),
          onDragEnd: ({ over }) =>
            over && hasSortableData(over)
              ? t('Moved to position {position}', {
                  position: over.data.current.sortable.index + 1,
                })
              : t('Move cancelled'),
          onDragCancel: () => t('Move cancelled'),
        },
      }}
    >
      {children}
    </DndContext>
  );
}

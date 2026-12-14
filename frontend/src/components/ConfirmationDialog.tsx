import { AlertDialog } from '@base-ui/react/alert-dialog';

interface ConfirmationDialogProps {
  readonly busy?: boolean;
  readonly cancelLabel: string;
  readonly confirmLabel: string;
  readonly container: HTMLElement | null;
  readonly description: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly onOpenChange: (open: boolean) => void;
  readonly open: boolean;
  readonly title: string;
}

const ConfirmationDialog = ({
  busy = false,
  cancelLabel,
  confirmLabel,
  container,
  description,
  onConfirm,
  onOpenChange,
  open,
  title,
}: ConfirmationDialogProps) => {
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!busy) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <AlertDialog.Portal container={container}>
        <AlertDialog.Backdrop className="ha-vacuum-scheduler-confirmation-backdrop" />
        <AlertDialog.Viewport className="ha-vacuum-scheduler-confirmation-viewport">
          <AlertDialog.Popup className="ha-vacuum-scheduler-confirmation-dialog">
            <ha-icon icon="mdi:alert-outline"></ha-icon>
            <div className="ha-vacuum-scheduler-confirmation-copy">
              <AlertDialog.Title className="ha-vacuum-scheduler-confirmation-title">
                {title}
              </AlertDialog.Title>
              <AlertDialog.Description className="ha-vacuum-scheduler-confirmation-description">
                {description}
              </AlertDialog.Description>
            </div>
            <div className="ha-vacuum-scheduler-confirmation-actions">
              <AlertDialog.Close
                autoFocus
                className="ha-vacuum-scheduler-action-button"
                disabled={busy}
              >
                {cancelLabel}
              </AlertDialog.Close>
              <button
                className="ha-vacuum-scheduler-action-button ha-vacuum-scheduler-confirm-action"
                disabled={busy}
                type="button"
                onClick={() => void onConfirm()}
              >
                {confirmLabel}
              </button>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default ConfirmationDialog;

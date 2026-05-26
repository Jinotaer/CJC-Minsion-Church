import Modal from '@/Components/Modal';

export default function ConfirmationDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'destructive',
  onConfirm,
}) {
  const confirmStyles =
    confirmVariant === 'destructive'
      ? 'bg-red-600 text-white hover:bg-red-700'
      : 'bg-[#12097f] text-white hover:bg-[#0d0664]';

  const handleClose = () => {
    onOpenChange?.(false);
  };

  const handleConfirm = () => {
    onConfirm?.();
  };

  return (
    <Modal show={open} maxWidth="md" onClose={handleClose}>
      <div className="border-b border-zinc-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
        {description ? <p className="mt-2 text-sm text-zinc-600">{description}</p> : null}
      </div>

      {children ? <div className="px-6 py-4 text-sm text-zinc-600">{children}</div> : null}

      <div className="flex justify-end gap-2 px-6 py-4">
        <button
          type="button"
          onClick={handleClose}
          className="rounded-lg border border-zinc-200 px-4 py-2 text-sm text-zinc-700 transition hover:bg-zinc-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className={`rounded-lg px-4 py-2 text-sm transition ${confirmStyles}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

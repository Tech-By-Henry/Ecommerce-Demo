import Button from '../../components/common/Button'

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-cocoa-950/45 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[2rem] border border-white/65 bg-white p-6 shadow-[0_36px_90px_-48px_rgba(42,29,21,0.35)]">
        <h2 className="font-display text-[2rem] text-ink-900">{title}</h2>
        <p className="mt-3 text-[0.98rem] leading-7 text-ink-700">{description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button onClick={onCancel} variant="secondary">
            {cancelLabel}
          </Button>
          <Button className="!bg-rose-600 hover:!bg-rose-700" onClick={onConfirm} variant="primary">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog

import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';
import { ReactNode } from 'react';

interface CustomDialogProps {
  // Required props
  children: ReactNode;
  title: string;

  // Optional props
  trigger?: ReactNode;
  description?: string;
  onSave?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  className?: string;
  contentClassName?: string;
  overlayClassName?: string;
}

const CustomDialog = ({
  children,
  title,
  trigger,
  description,
  onSave,
  open,
  onOpenChange,
  onClose,
  className = '',
  contentClassName = '',
  overlayClassName = '',
}: CustomDialogProps) => {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(newOpen) => {
        onOpenChange?.(newOpen);
        if (!newOpen) onClose?.();
      }}
    >
      {/* Only render Dialog.Trigger if a trigger is provided */}
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}

      <Dialog.Portal>
        <Dialog.Overlay
          className={`animate-fade-in fixed inset-0 bg-black/50 backdrop-blur-sm ${overlayClassName}`}
        />
        <Dialog.Content
          className={`animate-scale-in fixed left-[50%] top-[50%] w-[90vw] max-w-md translate-x-[-50%] translate-y-[-50%] rounded-lg bg-black/95 p-6 shadow-lg ${contentClassName}`}
        >
          <Dialog.Title className="mb-4 text-xl font-bold">{title}</Dialog.Title>

          {description && (
            <Dialog.Description className="mb-6 text-gray-600">{description}</Dialog.Description>
          )}

          <div className="mb-6">{children}</div>

          <div className="flex justify-end gap-4">
            <Dialog.Close asChild>
              <button
                className="px-4 py-2 text-gray-500 hover:text-gray-700"
                onClick={() => onClose?.()}
              >
                Cancel
              </button>
            </Dialog.Close>
            {onSave && (
              <button
                onClick={onSave}
                className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              >
                Save changes
              </button>
            )}
          </div>

          <Dialog.Close asChild>
            <button
              className="absolute right-4 top-4 rounded-full p-1 hover:bg-red-700"
              aria-label="Close"
              onClick={() => onClose?.()}
            >
              <Cross2Icon />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { CustomDialog };

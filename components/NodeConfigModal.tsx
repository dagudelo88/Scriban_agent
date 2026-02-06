'use client'

import * as Dialog from '@radix-ui/react-dialog'

interface NodeConfigModalProps {
  isOpen: boolean
  onClose: () => void
}

export function NodeConfigModal({ isOpen, onClose }: NodeConfigModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 w-96 max-w-[90vw]">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Configure Node
          </Dialog.Title>
          <div className="mb-4">
            {/* TODO: Add node configuration form */}
            <p className="text-gray-600">Node configuration interface will be implemented here.</p>
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Save
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
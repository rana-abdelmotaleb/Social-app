import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from '@heroui/react';
import React from 'react'

export default function ModalComponent({isOpen, onOpenChange,deleteFunction ,isDeleting,title}) {
  return (
    <>
       <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        motionProps={{
          variants: {
            enter: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -20 },
          },
          transition: { duration: 0.25, ease: "easeOut" },
        }}
      >
        <ModalContent className="rounded-2xl shadow-xl">
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col text-center gap-2">
                <span className="text-red-600 text-2xl font-bold flex items-center gap-2 justify-center">
                  <i className="fa-solid fa-triangle-exclamation text-red-600"></i>
                  Delete {title}
                </span>
              </ModalHeader>

              <ModalBody className="py-3">
                <div className="flex flex-col items-center gap-3 text-center">
                  <i className="fa-solid fa-trash text-red-500 text-5xl animate-bounce"></i>

                  <p className="text-gray-600 text-sm dark:text-white/75">
                    Are you sure you want to delete this {title}? <br />
                    <span className="font-semibold text-red-500">
                      This action cannot be undone.
                    </span>
                  </p>
                </div>
              </ModalBody>

              <ModalFooter className="mt-3">
                <Button
                  color="primary"
                  variant="light"
                  onPress={onClose}
                  className="rounded-xl"
                >
                  Cancel
                </Button>

                <Button
                  color="danger"
                  className="rounded-xl shadow-md hover:scale-[1.03] transition flex items-center gap-2"
                  onPress={() => {
                    deleteFunction(onClose);
                  }}
                  isDisabled={isDeleting}
                >
                  {isDeleting ? (
                    <i className="fa-solid fa-spinner fa-spin text-white"></i>
                  ) : (
                    "Delete"
                  )}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}

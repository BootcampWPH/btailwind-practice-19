import { Dialog } from "radix-ui";


export default function RadixDialog() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">3. Radix UI Dialog</h2>

      <div className="rounded-lg border p-6">
        <Dialog.Root>
          <Dialog.Trigger className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Open Dialog</Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg">
              <Dialog.Title className="text-lg font-bold">Hello ges, henry disini</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-gray-600">ini dialog dari radix ui</Dialog.Description>

              <div className="mt-6 flex justify-end">
                <Dialog.Close className="rounded-md border px-4 py-2 hover:bg-red-600">
                  Close Dialog
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  );
}

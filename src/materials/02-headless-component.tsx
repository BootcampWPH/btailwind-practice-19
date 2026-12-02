import { Collapsible } from "radix-ui";
import { useState } from "react"



export default function HeadlessComponent() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Headless Component</h2>
      </div>

      {/* component biasa */}
      <div className="rounded-lg border p-4">
        <h3>Behavior buatan sendiri</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="mt-2 rounded-md border px-4 py-2"
        >
          {isOpen ? 'Tutup Panel' : 'Buka Panel'}
        </button>
        {isOpen && (
          <div className="mt-2 rounded-md bg-gray-300 border p-4">
            Isi panel dari buatan sendiri
          </div>
        )}
      </div>

      {/* component radix ui */}
      <div className="rounded-lg border p-4">
        <h3>Behavior dari Radix UI</h3>
        <Collapsible.Root>
          <Collapsible.Trigger className="mt-2 rounded-md border px-4 py-2">
            Buka/Tutup Panel
          </Collapsible.Trigger>
          <Collapsible.Content className="mt-2 rounded-md bg-gray-300 border p-4">
            Isi panel dari Radix UI
          </Collapsible.Content>
        </Collapsible.Root>
      </div>

      <div className="rounded-lg border border-dashed p-4">
        <h3 className="font-semibold">Mini Practice</h3>
        <p className="mt-1 text-sm text-gray-600">
          {'Ubah warna Collapsible.Trigger. Apakah behavior-nya ikut berubah?'}
        </p>
      </div>
    </div>
  );
}

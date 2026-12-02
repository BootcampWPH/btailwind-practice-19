import { DropdownMenu } from "radix-ui";
import { useState } from "react";

export default function RadixDropdown() {
  const [lastAction, setLastAction] = useState("Belum ada")

  const itemClass =
    'cursor-pointer rounded-sm px-3 py-2 text-sm outline-none data-[highlighted]:bg-blue-600 data-[highlighted]:text-white';

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">4. Radix UI DropdownMenu</h2>

      <div className="rounded-lg border border-dashed p-4">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger className="rounded-md border px-4 py-2 hover:bg-gray-100">My Account</DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="start"
              sideOffset={4}
              className="min-w-44 rounded-md border bg-white p-1 shadow-md"
            >
              <DropdownMenu.Item className={itemClass} onSelect={() => setLastAction('Profile')}>
                Profile
              </DropdownMenu.Item>

              <DropdownMenu.Item className={itemClass} onSelect={() => setLastAction('Settings')}>
                Settings
              </DropdownMenu.Item>

              <DropdownMenu.Item className={itemClass} onSelect={() => setLastAction('Logout')}>
                Logout
              </DropdownMenu.Item>

              <DropdownMenu.Separator />
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        <p className="mt-4 text-sm"> Aksi terakhir: {lastAction}</p>
      </div>
    </div>
  );
}

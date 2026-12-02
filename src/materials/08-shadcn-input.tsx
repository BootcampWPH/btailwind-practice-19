import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function ShadcnInput() {

  const [name, setName] = useState<string>("")
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">8. shadcn/ui Input</h2>


      <div className="max-w-sm space-y-2 rounded-lg border p-4">
          <label htmlFor="name" className="text-sm font-medium">Name</label>

          <Input
           id="name"
           value={name}
           onChange={(event) => setName(event.target.value)}
           placeholder="Enter Your Name"
           />
          <p>Hello, {name}</p>
      </div>
    </div>
  )
}

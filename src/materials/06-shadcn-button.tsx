import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function ShadcnButton() {
  const [count, setCount] = useState(0)

  function handleClick(){
    console.log("Clicked")
    setCount(count+1)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">6. shadcn/ui Button</h2>


      <div className="rounded-lg border p-4">
       <h3 className="mb-3 font-semibold">Variant</h3>
       <div className="flex flex-wrap gap-2">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Delete</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
       </div>
      </div>

      <div className="rounded-lg border p-4">
        <h3 className="mb-3 font-semibold">Event Onclick</h3>
        <Button onClick={handleClick}>Click me</Button>
        <p className="mt-2 text-sm">{count}</p>
      </div>
    </div>
  )
}

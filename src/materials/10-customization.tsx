import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Customization() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">10. Customization</h2>


      <div className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
          <Button>Default button dari shadcn</Button>

          <Button className="rounded-full bg-blue-600 px-8 text-white hover:bg-blue-700">Custom button dari shadcn</Button>


          <Card className="max-w-sm border border-blue-400 bg-blue-50 py-8 ring-0">
            <CardContent>Custom Card</CardContent>
          </Card>
      </div>
    </div>
  )
}

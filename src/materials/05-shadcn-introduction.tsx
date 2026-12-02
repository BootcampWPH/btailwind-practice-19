import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function ShadcnIntroduction() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">5. Pengenalan shadcn/ui</h2>


      <div className="rounded-lg border border-dashed p-4">
       <Card>
          <CardHeader>
            <CardTitle>Preview Hasil Instalasi</CardTitle>
          </CardHeader>
          <CardContent>
            <Input placeholder="Ketik sesuatu..." aria-label="Contoh Input"/>
            <Button variant="destructive">Button shadcn Ui</Button>
          </CardContent>
       </Card>
      </div>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"




interface ProductCardProps {
  name:string
  description:string
  price:number
}


function ProductCard({price,description,name}:ProductCardProps){
  return(
      <Card>
        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>

        <CardContent>
            <p className="text-lg font-bold">Rp{price.toLocaleString("id-ID")}</p>
        </CardContent>


        <CardFooter>
          <Button onClick={() => alert(`Kamu memilih ${name}`)}>Buy Now</Button>
        </CardFooter>
      </Card>
  )
}




export default function ShadcnCard() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">7. shadcn/ui Card</h2>


      <div className="grid gap-4 sm:grid-cols-2">
       <ProductCard name="Mechanical Keyboard" description="Keyboard untuk gamer" price={500000}/>
       <ProductCard name="Razer mouse" description="mouse gaming" price={700000}/>
      </div>
    </div>
  )
}

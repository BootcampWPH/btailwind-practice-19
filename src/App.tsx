import { useState, type ComponentType } from "react"

import TailwindReview from "@/materials/01-tailwind-review"
import HeadlessComponent from "@/materials/02-headless-component"
import RadixDialog from "@/materials/03-radix-dialog"
import RadixDropdown from "@/materials/04-radix-dropdown"
import ShadcnIntroduction from "@/materials/05-shadcn-introduction"
import ShadcnButton from "@/materials/06-shadcn-button"
import ShadcnCard from "@/materials/07-shadcn-card"
import ShadcnInput from "@/materials/08-shadcn-input"
import ShadcnDialog from "@/materials/09-shadcn-dialog"
import Customization from "@/materials/10-customization"
import CnUtility from "@/materials/11-cn-utility"
import { cn } from "@/lib/utils"

interface Material {
  title: string
  duration?: number
  Component: ComponentType
}

const materials: Material[] = [
  { title: "Tailwind CSS Review", Component: TailwindReview },
  { title: "Headless Component", Component: HeadlessComponent },
  { title: "Radix UI Dialog", Component: RadixDialog },
  { title: "Radix UI DropdownMenu", Component: RadixDropdown },
  { title: "Pengenalan shadcn/ui", Component: ShadcnIntroduction },
  { title: "shadcn/ui Button", Component: ShadcnButton },
  { title: "shadcn/ui Card", Component: ShadcnCard },
  { title: "shadcn/ui Input", Component: ShadcnInput },
  { title: "shadcn/ui Dialog", Component: ShadcnDialog },
  { title: "Customization", Component: Customization },
  { title: "cn() Utility", Component: CnUtility },
]

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeMaterial = materials[activeIndex]
  const ActiveComponent = activeMaterial.Component

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <header className="border-b pb-4">
        <h1 className="text-2xl font-bold">Meet 19 — Radix UI + shadcn/ui</h1>
        <p className="text-sm text-gray-600">Mentor: Henry Rivardo - Software Engineer</p>
      </header>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <nav aria-label="Daftar materi" className="md:w-60 md:shrink-0">
          <ul className="flex flex-wrap gap-1 md:flex-col">
            {materials.map((material, index) => (
              <li key={material.title}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? "page" : undefined}
                  className={cn(
                    "w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100",
                    index === activeIndex && "bg-gray-900 text-white hover:bg-gray-900",
                  )}
                >
                  {index + 1}. {material.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 flex-1">
          <ActiveComponent />
        </main>
      </div>
    </div>
  )
}

import { useState } from "react"
import { SidebarLayout } from "@/components/templates/SidebarLayout"
import { ColorPalette } from "@/components/organisms/ColorPalette"
import { TypographyScale } from "@/components/organisms/TypographyScale"
import { ButtonShowcase } from "@/components/organisms/ButtonShowcase"
import { FormShowcase } from "@/components/organisms/FormShowcase"
import { Navbar } from "@/components/organisms/Navbar"
import { Card } from "@/components/molecules/Card"
import { allPalettes } from "@/tokens/colors"

function ColorsSection() {
  return (
    <section>
      <h2 className="title-3xl text-neutral-900 mb-2">Colors</h2>
      <p className="body-md text-neutral-500 mb-8">
        Color tokens extracted from the ClearedConnect Figma design library. Each swatch shows its WCAG contrast rating.
      </p>
      <Card>
        {allPalettes.map((family) => (
          <ColorPalette key={family.key} family={family} />
        ))}
      </Card>
    </section>
  )
}

function TypographySection() {
  return (
    <section>
      <h2 className="title-3xl text-neutral-900 mb-2">Typography</h2>
      <p className="body-md text-neutral-500 mb-8">
        Two font families: Montserrat for titles and headings, Inter for body and UI text.
      </p>
      <Card>
        <TypographyScale />
      </Card>
    </section>
  )
}

function ButtonsSection() {
  return (
    <section>
      <h2 className="title-3xl text-neutral-900 mb-2">Buttons</h2>
      <p className="body-md text-neutral-500 mb-8">
        ShadCN-based button system with consistent variants, sizes, and states. Built with CVA for type-safe variants.
      </p>
      <Card>
        <ButtonShowcase />
      </Card>
    </section>
  )
}

function FormsSection() {
  return (
    <section>
      <h2 className="title-3xl text-neutral-900 mb-2">Form Elements</h2>
      <p className="body-md text-neutral-500 mb-8">
        Accessible form components with proper labeling, error states, and keyboard navigation.
      </p>
      <Card>
        <FormShowcase />
      </Card>
    </section>
  )
}

function NavbarSection() {
  return (
    <section>
      <h2 className="title-3xl text-neutral-900 mb-2">Navigation</h2>
      <p className="body-md text-neutral-500 mb-8">
        Example navigation bar demonstrating button usage in a real layout context.
      </p>
      <Card title="Navbar Example">
        <Navbar />
      </Card>
    </section>
  )
}

const sections: Record<string, () => JSX.Element> = {
  colors: ColorsSection,
  typography: TypographySection,
  buttons: ButtonsSection,
  forms: FormsSection,
  navbar: NavbarSection,
}

export default function DesignSystem() {
  const [activeSection, setActiveSection] = useState("colors")
  const SectionComponent = sections[activeSection] ?? ColorsSection

  return (
    <SidebarLayout activeSection={activeSection} onSectionChange={setActiveSection}>
      <SectionComponent />
    </SidebarLayout>
  )
}

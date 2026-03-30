import { TypeSample } from "@/components/molecules/TypeSample"

const titleScale = [
  { token: "5xlarge", cssClass: "title-5xl", font: "Montserrat", size: "52px", lineHeight: "52px", weight: "Regular" },
  { token: "4xlarge", cssClass: "title-4xl", font: "Montserrat", size: "48px", lineHeight: "48px", weight: "Regular" },
  { token: "3xlarge", cssClass: "title-3xl", font: "Montserrat", size: "40px", lineHeight: "40px", weight: "Regular" },
  { token: "2xlarge", cssClass: "title-2xl", font: "Montserrat", size: "32px", lineHeight: "48px", weight: "Regular" },
  { token: "xlarge",  cssClass: "title-xl",  font: "Montserrat", size: "24px", lineHeight: "40px", weight: "Regular" },
  { token: "large",   cssClass: "title-lg",  font: "Montserrat", size: "20px", lineHeight: "32px", weight: "Bold" },
  { token: "medium",  cssClass: "title-md",  font: "Montserrat", size: "18px", lineHeight: "24px", weight: "Bold" },
  { token: "base",    cssClass: "title-base",font: "Montserrat", size: "16px", lineHeight: "24px", weight: "Bold" },
  { token: "small",   cssClass: "title-sm",  font: "Montserrat", size: "14px", lineHeight: "auto", weight: "Bold" },
]

const bodyScale = [
  { token: "xlarge",  cssClass: "body-xl",     font: "Inter", size: "32px", lineHeight: "auto", weight: "Regular" },
  { token: "large",   cssClass: "body-lg",     font: "Inter", size: "20px", lineHeight: "auto", weight: "Regular" },
  { token: "medium",  cssClass: "body-md",     font: "Inter", size: "18px", lineHeight: "28px", weight: "Regular" },
  { token: "base",    cssClass: "body-base",   font: "Inter", size: "16px", lineHeight: "24px", weight: "Regular" },
  { token: "small",   cssClass: "body-sm",     font: "Inter", size: "14px", lineHeight: "auto", weight: "Regular" },
  { token: "caption", cssClass: "body-caption",font: "Inter", size: "12px", lineHeight: "18px", weight: "Regular" },
]

export function TypographyScale() {
  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-primary-500">
          <h3 className="title-lg text-neutral-900">Title &mdash; Montserrat</h3>
        </div>
        <div>
          {titleScale.map((t) => (
            <TypeSample key={t.token + "-title"} {...t} />
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-secondary-500">
          <h3 className="title-lg text-neutral-900">Body &mdash; Inter</h3>
        </div>
        <div>
          {bodyScale.map((t) => (
            <TypeSample key={t.token + "-body"} {...t} />
          ))}
        </div>
      </div>
    </div>
  )
}

import { type ReactNode } from "react"
import { Label } from "@/components/atoms/Label"

interface FormFieldProps {
  label: string
  htmlFor?: string
  required?: boolean
  children: ReactNode
}

export function FormField({ label, htmlFor, required, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-danger-500 ml-0.5">*</span>}
      </Label>
      {children}
    </div>
  )
}

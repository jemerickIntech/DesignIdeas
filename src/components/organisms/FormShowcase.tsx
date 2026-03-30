import { Input } from "@/components/atoms/Input"
import { Select } from "@/components/atoms/Select"
import { Checkbox } from "@/components/atoms/Checkbox"
import { Label } from "@/components/atoms/Label"
import { Button } from "@/components/atoms/Button"
import { FormField } from "@/components/molecules/FormField"
import { Badge } from "@/components/atoms/Badge"

export function FormShowcase() {
  return (
    <div className="space-y-10">
      {/* Input States */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Input States</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="Default" htmlFor="default">
            <Input id="default" placeholder="Enter text..." />
          </FormField>
          <FormField label="With Value" htmlFor="value">
            <Input id="value" defaultValue="John Doe" />
          </FormField>
          <FormField label="Error State" htmlFor="error">
            <Input id="error" error placeholder="Required field" />
          </FormField>
          <FormField label="Disabled" htmlFor="disabled">
            <Input id="disabled" disabled placeholder="Disabled input" />
          </FormField>
          <FormField label="Select" htmlFor="select">
            <Select id="select">
              <option>Job Seeker</option>
              <option>Company Hiring</option>
              <option>Recruiter</option>
            </Select>
          </FormField>
        </div>
      </div>

      {/* Checkbox */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Checkbox</h4>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id="check1" defaultChecked />
            <Label htmlFor="check1">I agree to the terms and conditions</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="check2" />
            <Label htmlFor="check2">Subscribe to newsletter</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="check3" disabled />
            <Label htmlFor="check3" className="opacity-50">Disabled checkbox</Label>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Badges</h4>
        <div className="flex flex-wrap gap-3">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutral</Badge>
        </div>
      </div>

      {/* Example Form */}
      <div>
        <h4 className="title-md text-neutral-900 mb-4">Example Form</h4>
        <form className="max-w-md space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="First Name" htmlFor="fn" required>
              <Input id="fn" placeholder="Enter first name" />
            </FormField>
            <FormField label="Last Name" htmlFor="ln" required>
              <Input id="ln" placeholder="Enter last name" />
            </FormField>
          </div>
          <FormField label="Email" htmlFor="email" required>
            <Input id="email" type="email" placeholder="you@example.com" />
          </FormField>
          <FormField label="Role" htmlFor="role">
            <Select id="role">
              <option>Job Seeker</option>
              <option>Company Hiring</option>
              <option>Recruiter</option>
            </Select>
          </FormField>
          <div className="flex items-center gap-2">
            <Checkbox id="agree" />
            <Label htmlFor="agree">I agree to the verification process</Label>
          </div>
          <Button type="submit">Submit Application</Button>
        </form>
      </div>
    </div>
  )
}

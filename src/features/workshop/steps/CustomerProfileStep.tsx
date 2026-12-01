import { Building2, Target, UserRound } from 'lucide-react';
import type { CustomerProfile } from '../../../types';
import { Card, Field, Select, TextArea, TextInput } from '../../../components/ui';
import { COMPANY_SIZES, CURRENT_AI_USAGE, INDUSTRIES, M365_LICENSING } from '../../../data/reference';
import type { StepProps } from './types';

export function CustomerProfileStep({ workshop, update }: StepProps) {
  const c = workshop.customer;
  const set = (key: keyof CustomerProfile) => (e: { target: { value: string } }) =>
    update((w) => ({ ...w, customer: { ...w.customer, [key]: e.target.value } }));

  return (
    <div className="space-y-6">
      <Card title="Organisation" description="Basic information about the customer." icon={<Building2 className="h-5 w-5" />}>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Company name *">
            <TextInput autoFocus value={c.companyName} onChange={set('companyName')} placeholder="Customer organisation name" />
          </Field>
          <Field label="Industry">
            <Select options={INDUSTRIES} value={c.industry} onChange={set('industry')} />
          </Field>
          <Field label="Country / region">
            <TextInput value={c.country} onChange={set('country')} placeholder="Country or region" />
          </Field>
          <Field label="Number of employees">
            <Select options={COMPANY_SIZES} value={c.employees} onChange={set('employees')} />
          </Field>
          <Field label="Website">
            <TextInput value={c.website} onChange={set('website')} placeholder="https://" />
          </Field>
        </div>
      </Card>

      <Card title="Workshop & contacts" description="Who is attending and who is running the session." icon={<UserRound className="h-5 w-5" />}>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Workshop date">
            <TextInput type="date" value={c.workshopDate} onChange={set('workshopDate')} />
          </Field>
          <Field label="Uni Systems consultant">
            <TextInput value={c.consultant} onChange={set('consultant')} placeholder="Solution Architect / Presales" />
          </Field>
          <Field label="Primary customer contact">
            <TextInput value={c.contactName} onChange={set('contactName')} />
          </Field>
          <Field label="Contact role">
            <TextInput value={c.contactRole} onChange={set('contactRole')} placeholder="Job title / role" />
          </Field>
          <Field label="Contact email">
            <TextInput type="email" value={c.contactEmail} onChange={set('contactEmail')} />
          </Field>
          <Field label="Attendees" className="md:col-span-2 xl:col-span-3">
            <TextArea rows={2} value={c.attendees} onChange={set('attendees')} placeholder="Names and roles of workshop participants" />
          </Field>
        </div>
      </Card>

      <Card title="Microsoft 365 & AI context" description="Current landscape and the customer's goals for AI." icon={<Target className="h-5 w-5" />}>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Microsoft 365 licensing">
            <Select options={M365_LICENSING} value={c.m365Licensing} onChange={set('m365Licensing')} />
          </Field>
          <Field label="Current AI usage">
            <Select options={CURRENT_AI_USAGE} value={c.currentAiUsage} onChange={set('currentAiUsage')} />
          </Field>
          <Field label="Business objectives & expected outcomes" className="md:col-span-2">
            <TextArea
              rows={4}
              value={c.objectives}
              onChange={set('objectives')}
              placeholder="Key business goals and expected outcomes for Copilot adoption"
            />
          </Field>
        </div>
      </Card>
    </div>
  );
}

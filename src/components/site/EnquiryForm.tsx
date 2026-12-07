import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { budgetOptions, enquirySchema, services, responseWindow } from '../../../supabase/functions/_shared/enquiry-schema';

const EnquiryForm = () => {
  const [budgetType, setBudgetType] = useState<'once-off' | 'monthly'>('once-off');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const raw = Object.fromEntries(form.entries());
    // The honeypot is not part of the enquiry record.
    delete raw.website;
    const details = { ...raw, budget_type: budgetType, consent: form.get('consent') === 'on' };
    const validated = enquirySchema.safeParse(details);
    if (!validated.success) {
      setErrors(Object.fromEntries(validated.error.issues.map(issue => [String(issue.path[0]), issue.message])));
      return;
    }
    setErrors({}); setFailure(''); setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke('submit-enquiry', { body: { ...validated.data, website: form.get('website') ?? '' } });
      if (error || !data?.success) throw new Error('submission failed');
      setSent(true);
    } catch { setFailure('We couldn’t send your enquiry. Please try again, or use WhatsApp or email below.'); }
    finally { setBusy(false); }
  }
  const error = (field: string) => errors[field] ? <span className="enquiry-error" id={`${field}-error`}>{errors[field]}</span> : null;
  const input = (field: string, label: string, type = 'text', maxLength = 80, required = true) => <label className="enquiry-field">{label}<input name={field} type={type} maxLength={maxLength} required={required} autoComplete={field === 'first_name' ? 'given-name' : field === 'surname' ? 'family-name' : field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'organization'} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `${field}-error` : undefined}/>{error(field)}</label>;
  if (sent) return <div className="enquiry-card enquiry-success" role="status"><CheckCircle2 aria-hidden="true"/><h3>Enquiry received.</h3><p>Thank you. We’ll get in touch within {responseWindow.minMinutes} minutes to {responseWindow.maxHours} hours, depending on how busy we are.</p></div>;
  return <form className="enquiry-card" onSubmit={submit} noValidate>
    <div className="enquiry-grid">
      {input('first_name', 'Name')}{input('surname', 'Surname')}
      {input('business_name', 'Business name (optional)', 'text', 160, false)}
      <label className="enquiry-field">What are you looking for?<select name="service" defaultValue="" required aria-invalid={!!errors.service}><option value="" disabled>Select a service</option>{services.map(s => <option key={s}>{s}</option>)}</select>{error('service')}</label>
      {input('email', 'Email', 'email', 255)}{input('phone', 'Phone number', 'tel', 30)}
      <label className="enquiry-field">Payment preference<select name="budget_type" value={budgetType} onChange={e => setBudgetType(e.target.value === 'monthly' ? 'monthly' : 'once-off')}><option value="once-off">Once-off</option><option value="monthly">Monthly</option></select></label>
      <label className="enquiry-field">Ideal budget<select name="budget" key={budgetType} defaultValue="" required aria-invalid={!!errors.budget}><option value="" disabled>Select your budget</option>{budgetOptions[budgetType].map(b => <option key={b}>{b}</option>)}</select>{error('budget')}</label>
      <label className="enquiry-field enquiry-wide">What would you like to solve? (optional)<textarea name="problem" maxLength={2000} rows={4}/>{error('problem')}</label>
    </div>
    <div className="enquiry-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <label className="enquiry-consent"><input type="checkbox" name="consent" required/><span>I agree that Solusite Media may contact me by email or phone about this enquiry. My details will be used to respond to my request.</span></label>{error('consent')}
    <p className="enquiry-note">We’ll get in touch within {responseWindow.minMinutes} minutes to {responseWindow.maxHours} hours, depending on how busy we are.</p>
    {failure && <p className="enquiry-error" role="alert">{failure}</p>}
    <Button type="submit" disabled={busy} className="btn btn-primary enquiry-submit">{busy ? <><Loader2 className="animate-spin"/>Sending</> : <>Send enquiry<ArrowRight/></>}</Button>
  </form>;
};
export default EnquiryForm;

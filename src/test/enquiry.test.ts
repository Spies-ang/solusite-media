import { describe, expect, it } from 'vitest';
import { enquirySchema, responseWindow } from '../../supabase/functions/_shared/enquiry-schema';
const valid = { first_name: 'Alex', surname: 'Example', business_name: '', problem: '', service: 'Website', budget_type: 'once-off', budget: 'R2,500–R5,000', email: 'test@example.com', phone: '+27 66 123 4567', consent: true };
describe('Enquiry rules', () => {
  it('accepts no business name for an individual', () => expect(enquirySchema.safeParse(valid).success).toBe(true));
  it('accepts an optional problem statement', () => expect(enquirySchema.safeParse({ ...valid, problem: undefined }).success).toBe(true));
  it('requires name and surname', () => { expect(enquirySchema.safeParse({ ...valid, first_name: '' }).success).toBe(false); expect(enquirySchema.safeParse({ ...valid, surname: '' }).success).toBe(false); });
  it('requires valid contact details', () => { expect(enquirySchema.safeParse({ ...valid, email: 'invalid' }).success).toBe(false); expect(enquirySchema.safeParse({ ...valid, phone: 'abc' }).success).toBe(false); });
  it('supports monthly budgets separately from once-off', () => { expect(enquirySchema.safeParse({ ...valid, budget_type: 'monthly', budget: 'R750–R2,500/month' }).success).toBe(true); expect(enquirySchema.safeParse({ ...valid, budget_type: 'monthly' }).success).toBe(false); });
  it('requires permission to contact', () => expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it('uses the requested 30-minute minimum', () => expect(responseWindow.minMinutes).toBe(30));
  it('uses the requested 24-hour maximum', () => expect(responseWindow.maxHours).toBe(24));
  it('rejects oversized problem statements', () => expect(enquirySchema.safeParse({ ...valid, problem: 'a'.repeat(2001) }).success).toBe(false));
});

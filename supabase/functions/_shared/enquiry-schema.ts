import { z } from 'zod';

export const budgetOptions = {
  'once-off': ['Under R2,500', 'R2,500–R5,000', 'R5,001–R8,500', 'R8,501–R15,000', 'R15,000+', 'Please advise'],
  monthly: ['Under R750/month', 'R750–R2,500/month', 'R2,501–R5,500/month', 'R5,501–R12,800/month', 'R12,800+/month', 'Please advise'],
};
export const services = ['Website', 'Social media', 'SEO', 'Website and marketing', 'Not sure yet'] as const;
export const responseWindow = { minMinutes: 30, maxHours: 24 };
export const enquirySchema = z.object({
  first_name: z.string().trim().min(1, 'Enter your name.').max(80),
  surname: z.string().trim().min(1, 'Enter your surname.').max(80),
  business_name: z.string().trim().max(160).default(''),
  problem: z.string().trim().max(2000).default(''),
  service: z.enum(services),
  budget_type: z.enum(['once-off', 'monthly']),
  budget: z.string().max(80),
  email: z.string().trim().email('Enter a valid email address.').max(255),
  phone: z.string().trim().min(7, 'Enter a valid phone number.').max(30).regex(/^\+?[\d\s()-]+$/, 'Use numbers, spaces and an optional +.'),
  consent: z.literal(true, { error: 'Please agree so we can contact you.' }),
}).strict().superRefine((data, ctx) => {
  if (!budgetOptions[data.budget_type].includes(data.budget)) ctx.addIssue({ code: 'custom', path: ['budget'], message: 'Choose a budget for this payment type.' });
});

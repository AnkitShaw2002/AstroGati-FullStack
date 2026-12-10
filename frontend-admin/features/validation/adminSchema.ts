import { z } from "zod";

const optionalText = z.string().trim().optional().or(z.literal(""));
export const categorySchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters"),
  slug: z.string().trim().min(2, "Enter a URL slug").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
  description: optionalText,
});
export const astrologerSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(8, "Enter a valid phone number"),
  category: z.string().min(1, "Select a category"),
  experience: z.coerce.number().min(0, "Experience cannot be negative"),
  specialization: z.string().trim().min(1, "Enter at least one specialization").transform((value) => value.split(",").map((item) => item.trim()).filter(Boolean)),
  languages: z.string().optional().transform((value) => (value ?? "").split(",").map((item) => item.trim()).filter(Boolean)),
  pricePerMinute: z.coerce.number().min(0, "Price cannot be negative"),
  profileImage: optionalText,
  bio: optionalText,
});
const optionalWeight = z.string().optional()
  .transform((value) => value?.trim() ? Number(value) : undefined)
  .pipe(z.number().min(0, "Weight cannot be negative").optional());
const commaSeparatedList = z.string().optional()
  .transform((value) => (value ?? "").split(/[\n,]/).map((item) => item.trim()).filter(Boolean));

export const gemstoneSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  slug: z.string().trim().optional().or(z.literal("")).transform((value) => value || undefined),
  hindiName: optionalText,
  planet: z.string().trim().min(2, "Planet is required"),
  category: z.string().trim().min(1, "Select or enter a category"),
  description: optionalText,
  benefits: commaSeparatedList,
  weightMin: optionalWeight,
  weightMax: optionalWeight,
  weightUnit: optionalText,
  metal: commaSeparatedList,
  suitableFor: commaSeparatedList,
  price: z.coerce.number().min(0, "Price cannot be negative"),
  wearingFinger: optionalText,
  wearingDay: optionalText,
  wearingMantra: optionalText,
  status: z.enum(["active", "inactive"], "Choose a valid status"),
}).transform(({ weightMin, weightMax, weightUnit, ...values }) => {
  const weight = {
    ...(weightMin !== undefined ? { min: weightMin } : {}),
    ...(weightMax !== undefined ? { max: weightMax } : {}),
    ...(weightUnit ? { unit: weightUnit } : {}),
  };
  return Object.keys(weight).length ? { ...values, weight } : values;
});

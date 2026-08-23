import { z } from "zod";

// Password complexity regex: at least 8 chars, 1 uppercase, 1 lowercase, 1 digit
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(100, "Password cannot exceed 100 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number");

// User Registration Schema
export const RegisterInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name cannot exceed 60 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address format")
    .max(100, "Email cannot exceed 100 characters")
    .toLowerCase(),
  password: passwordSchema,
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+ \-()]{10,20}$/, "Invalid phone number format")
    .optional()
    .nullable(),
});

// User Login Schema
export const LoginInputSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Invalid email address format")
    .toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

// OTP Request Schema
export const OtpSendInputSchema = z.object({
  action: z.literal("send"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
});

// OTP Verification Schema
export const OtpVerifyInputSchema = z.object({
  action: z.literal("verify"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Phone number must be exactly 10 digits"),
  otp: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "OTP must be a 6-digit numeric code"),
});

// Order Line Item Schema
export const OrderItemSchema = z.object({
  product: z.object({
    id: z.string().min(1).max(50),
    title: z.string().min(1).max(150),
    price: z.number().positive(),
    image: z.string().max(300).optional(),
  }),
  quantity: z
    .number()
    .int("Quantity must be an integer")
    .min(1, "Quantity must be at least 1")
    .max(50, "Quantity cannot exceed 50 per item"),
  selectedWeight: z.string().max(50).default("250g"),
});

// Create Order Request Schema
export const CreateOrderInputSchema = z.object({
  items: z
    .array(OrderItemSchema)
    .min(1, "Order must contain at least 1 item")
    .max(25, "Order cannot contain more than 25 items"),
  shippingName: z
    .string()
    .trim()
    .min(2, "Shipping name must be at least 2 characters")
    .max(100, "Shipping name cannot exceed 100 characters"),
  shippingEmail: z
    .string()
    .trim()
    .email("Invalid shipping email format")
    .toLowerCase(),
  shippingPhone: z
    .string()
    .trim()
    .regex(/^[0-9+ \-()]{10,20}$/, "Invalid phone number format"),
  shippingAddress: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(250, "Address cannot exceed 250 characters"),
  shippingCity: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters")
    .max(60, "City cannot exceed 60 characters"),
  shippingPincode: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "Pincode must be a 6-digit number"),
  paymentMethod: z
    .enum(["COD", "UPI", "CARD"])
    .default("COD"),
  promoCode: z
    .string()
    .trim()
    .max(20)
    .optional()
    .nullable(),
});

// Wishlist Action Schema
export const WishlistInputSchema = z.object({
  productId: z
    .string()
    .trim()
    .min(1, "Product ID required")
    .max(60, "Product ID invalid"),
});

// Bulk Wishlist Sync Schema
export const WishlistSyncInputSchema = z.object({
  productIds: z
    .array(z.string().trim().min(1).max(60))
    .max(100, "Cannot sync more than 100 items at once"),
});

export function registrationBody(name: string, email: string, password: string, phone?: string) {
  return JSON.stringify({ name, email, password, phone: phone?.trim() || undefined });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidMalId(id: number | string): boolean {
  const num = Number(id)
  return !isNaN(num) && num > 0
}

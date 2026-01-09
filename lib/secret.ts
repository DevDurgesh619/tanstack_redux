
export const secretKey = new TextEncoder().encode(
  process.env.JWT_SECRET as string
)
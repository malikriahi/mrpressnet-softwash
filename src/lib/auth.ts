export function checkCredentials(
  email: string,
  password: string
): "admin" | "ouvrier" | null {
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    return "admin";
  }

  if (
    email === process.env.OUVRIER_EMAIL &&
    password === process.env.OUVRIER_PASSWORD
  ) {
    return "ouvrier";
  }

  return null;
}

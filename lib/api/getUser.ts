// lib/getUser.ts
import { cookies } from "next/headers";
import { User } from "@/types/user";

export async function getUser(): Promise<User | null> {
  // Отримуємо cookie (ЦЕ МОЖНА РОБИТИ ТІЛЬКИ НА СЕРВЕРІ)
  const cookieStore = cookies();

  // Отримуємо токен з cookie (якщо є)
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  // Симуляція отримання користувача — сюди можна вставити API-запит
  return {
    id: 1,
    name: "John Doe",
  };
}

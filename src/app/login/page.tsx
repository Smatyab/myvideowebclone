import LoginPage from '@/app/login/LoginPage'
import { redirect } from 'next/navigation';
import { getUserId } from '@/services/domain-checker-server';

export default async function page() {
  const userId: string | undefined = await getUserId();
  if (userId) {
    redirect("/");
  }
  return <LoginPage />
}
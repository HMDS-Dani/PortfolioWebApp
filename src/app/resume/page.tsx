import { getProfile } from '@/lib/firebase/services';
import { isValidResume } from '@/lib/utils';
import { redirect } from 'next/navigation';

export const revalidate = 60;

export default async function ResumePage() {
  const profile = await getProfile();
  const resumeUrl = profile?.resumeUrl ?? '';
  const hasResume = isValidResume(resumeUrl);

  if (!hasResume) {
    redirect('/');
  }

  redirect(resumeUrl);
}


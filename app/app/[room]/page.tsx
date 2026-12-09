// app/app/[room]/page.tsx

import Home from '@/components/app/home';
import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'edge';

export default async function Page({ params }: { params: Promise<{ room: string }> }) {
  const { room } = await params;
  const { userId } = auth();

  if (!userId) {
    if (room === '0') {
      return <Home demoMode={true} />;
    }
    redirect('/app/0');
  }

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error } = await supabaseAdmin
    .from('assessments')
    .select('id')
    .eq('id', room)
    .eq('user_id', userId)
    .single();

  if (error) {
    redirect('/app');
  }

  return <Home />;
}
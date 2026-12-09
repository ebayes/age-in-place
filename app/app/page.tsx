// app/app/page.tsx

import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs';
import { createClient } from '@supabase/supabase-js';

export default async function Page() {
  const { userId } = auth();

  if (!userId) {
    // User is not logged in, redirect to demo room
    redirect('/app/0');
    return;
  }

  // Create a Supabase client using a service role key (from environment variables)
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! // Use service role key for server-side operations
  );

  const { data: room, error } = await supabaseAdmin
    .from('assessments')
    .select('id')
    .eq('user_id', userId)
    .order('id')
    .limit(1)
    .maybeSingle();

  if (error) {
    redirect('/app/0');
    return;
  }

  if (room) {
    redirect(`/app/${room.id}`);
  } else {
    redirect('/app/new');
  }
}
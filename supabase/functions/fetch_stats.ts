/**
 * Conceptual Edge Function for Supabase
 * This would be deployed to Supabase Edge Functions
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

declare const Deno: any;

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
)

interface FetchEvent {
  rank: 'A' | 'B' | 'C'
}

// Mock external API call
async function fetchExternalSongData(externalSongId: string) {
  // In production, this calls the actual Music API
  return {
    likes: Math.floor(Math.random() * 10000),
    favorites: Math.floor(Math.random() * 5000),
    comments: Math.floor(Math.random() * 1000)
  }
}

export async function serve(req: Request) {
  const { rank } = await req.json() as FetchEvent;
  
  // 1. Get songs by rank
  const { data: songs, error } = await supabase
    .from('songs')
    .select('id, song_id')
    .eq('rank', rank);

  if (error) return new Response(JSON.stringify({ error }), { status: 500 });

  const results = [];

  // 2. Iterate and fetch (should be batched in production)
  for (const song of songs) {
    try {
      const stats = await fetchExternalSongData(song.song_id);
      
      // 3. Insert into song_stats
      const { error: insertError } = await supabase
        .from('song_stats')
        .insert({
          song_id: song.id,
          likes: stats.likes,
          favorites: stats.favorites,
          comments: stats.comments,
          fetched_at: new Date().toISOString()
        });
        
      if (!insertError) results.push({ id: song.id, status: 'ok' });
      
    } catch (e) {
      console.error(`Failed for ${song.id}`, e);
      results.push({ id: song.id, status: 'error' });
    }
  }

  return new Response(JSON.stringify({ results }), {
    headers: { "Content-Type": "application/json" },
  });
}
import { createClient } from '@supabase/supabase-js';

export async function refreshGitHubData() {
  const res = await fetch(process.env.N8N_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: "Tanwyhang" }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error(`Failed to fetch data: ${res.status} ${res.statusText} - ${errorText}`);
    throw new Error(`Failed to fetch data: ${res.status} ${res.statusText}`);
  }

  const fetchedData = await res.json();
  const fetchedCommits = fetchedData.slice(0, -1);
  const fetchedLanguages = fetchedData[fetchedData.length - 1];

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // Clear existing data
  await supabaseAdmin.from('commits').delete().neq('id', -1); // delete all
  await supabaseAdmin.from('languages').delete().neq('id', -1); // delete all


  const { error: commitsInsertError } = await supabaseAdmin.from('commits').insert(fetchedCommits.map((commit: any) => ({
    date: commit.date,
    message: commit.message,
  })));

  if (commitsInsertError) {
    console.error('Error inserting commits to Supabase:', commitsInsertError);
  }

  const languagesToInsert = Object.keys(fetchedLanguages).map(lang => ({
    language: lang,
    bytes: fetchedLanguages[lang],
  }));

  const { error: languagesInsertError } = await supabaseAdmin.from('languages').insert(languagesToInsert);

  if (languagesInsertError) {
    console.error('Error inserting languages to Supabase:', languagesInsertError);
  }

  return fetchedData;
}

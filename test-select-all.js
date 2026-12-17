const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://ubracvqzdjblgkfijubc.supabase.co',
  'sb_publishable_HvT3SJafO8lTCOd4B7NK0Q_2cOubcg6' // anon key
);

async function testSelectAll() {
  const [mRes, cRes, eRes] = await Promise.all([
    supabase.from('managers').select('*'),
    supabase.from('candidates').select('*'),
    supabase.from('email_log').select('*')
  ]);
  console.log('Managers Error:', mRes.error);
  console.log('Candidates Error:', cRes.error);
  console.log('EmailLog Error:', eRes.error);
}

testSelectAll();

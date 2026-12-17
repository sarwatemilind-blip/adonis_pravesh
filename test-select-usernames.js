const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://ubracvqzdjblgkfijubc.supabase.co',
  'sb_publishable_HvT3SJafO8lTCOd4B7NK0Q_2cOubcg6' // anon key
);

async function testSelect() {
  const { data, error } = await supabase.from('managers').select('username');
  console.log('Select Error:', error);
  console.log('Usernames in DB:', data.map(d => d.username));
}

testSelect();

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://ubracvqzdjblgkfijubc.supabase.co',
  'sb_publishable_HvT3SJafO8lTCOd4B7NK0Q_2cOubcg6' // anon key
);

async function cleanDB() {
  const { data, error } = await supabase.from('managers').delete().neq('username', 'testmgr');
  console.log('Delete Error:', error);
  console.log('Deleted rows:', data);
}

cleanDB();

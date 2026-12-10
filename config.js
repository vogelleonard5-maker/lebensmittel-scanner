// Zugangsdaten für Login und Profil-Speicher (Supabase).
// Leer lassen = Profil wird nur lokal auf dem Gerät gespeichert.
// Der "anon public" Schlüssel darf öffentlich sein; geschützt wird über Row Level Security (siehe supabase/schema.sql).
window.APP_CONFIG = {
  supabaseUrl: '',   // z. B. 'https://abcdefgh.supabase.co'
  supabaseKey: ''    // Project Settings → API → "anon public" bzw. "publishable" key
};

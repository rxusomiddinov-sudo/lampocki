// Supabase client initialization
(function () {
  const url = window.ENV && window.ENV.SUPABASE_URL;
  const key = window.ENV && window.ENV.SUPABASE_ANON_KEY;
  if (window.supabase && url && key) {
    window.supabaseClient = window.supabase.createClient(url, key);
  }
})();

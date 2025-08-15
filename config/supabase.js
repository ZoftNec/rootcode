// Supabase Configuration
// Copy this file and fill in your actual credentials
// Then import it in lib/supabase.ts

export const supabaseConfig = {
  // Your Supabase project URL (from Settings → API)
  url: 'https://your-project-id.supabase.co',
  
  // Your Supabase anon key (from Settings → API)
  anonKey: 'your-anon-key',
  
  // Optional: Service role key for admin operations (keep secret!)
  // serviceKey: 'your-service-role-key'
};

// To use this configuration:
// 1. Copy this file to config/supabase.js
// 2. Replace the placeholder values with your actual credentials
// 3. Update lib/supabase.ts to import from this file
// 4. Add config/supabase.js to .gitignore to keep credentials secure

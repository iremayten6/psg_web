import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uutkulivqlcsxquxmlok.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1dGt1bGl2cWxjc3hxdXhtbG9rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NjY3NjcsImV4cCI6MjA5NDQ0Mjc2N30.u83-E-LRUbHGnq_hYYLXvxqng3wcODtdLKtQu5Yaw4g";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
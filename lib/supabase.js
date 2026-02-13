import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  "https://krbqolkmbxdyvtjrldbl.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtyYnFvbGttYnhkeXZ0anJsZGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5NzMyNjIsImV4cCI6MjA4NjU0OTI2Mn0.DeeT425SdiWdzUlEbO4aeL_s0-Z5pVP1UXGnyMERbIA"
)

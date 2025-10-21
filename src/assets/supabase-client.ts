import { createClient } from "@supabase/supabase-js";



export const supabase = createClient(
    "https://lnrgbyegrkdrngdpbqot.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxucmdieWVncmtkcm5nZHBicW90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwMDgzMTYsImV4cCI6MjA3NjU4NDMxNn0.VMQRRrtVojgrABIl8dGP1TaT1aC-1Dy8_KoDU2JNJMU"
)
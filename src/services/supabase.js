import { createClient } from "@supabase/supabase-js";

// export const supabaseUrl = "https://dclaevazetcjjkrzczpc.supabase.co";
// const supabaseKey =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRjbGFldmF6ZXRjamprcnpjenBjIiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODMyOTIzNDQsImV4cCI6MTk5ODg2ODM0NH0.LGg0M-taoHgKtxCzr9owrb09epnPaO_Yfz6xVE54sIY";
// const supabase = createClient(supabaseUrl, supabaseKey);


export const supabaseUrl = 'https://dbekjgaigjnrfhvymhvu.supabase.co'
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRiZWtqZ2FpZ2pucmZodnltaHZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyODY0MDgsImV4cCI6MjA4MDg2MjQwOH0.rbdgCFCapwT-WmQNqoyo3yvWB5BrS0VMbfLtIRsb_y4"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;



// import { createClient } from '@supabase/supabase-js'
// const supabaseUrl = 'https://dbekjgaigjnrfhvymhvu.supabase.co'
// const supabaseKey = sb_publishable_QJqyGCqdRgwIW6xvJ7Td6w_q6vJxZ9I
// const supabaseKey = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRiZWtqZ2FpZ2pucmZodnltaHZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyODY0MDgsImV4cCI6MjA4MDg2MjQwOH0.rbdgCFCapwT-WmQNqoyo3yvWB5BrS0VMbfLtIRsb_y4
// const supabase = createClient(supabaseUrl, supabaseKey)
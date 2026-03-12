import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://muywbdqsgefammxomtar.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im11eXdiZHFzZ2VmYW1teG9tdGFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg3NjMwMzMsImV4cCI6MjA2NDMzOTAzM30.rWRJ4b49b2Zu23WU8V7KNzXU1v7xMtK5kgp-BJMiDA'
export const supabase = createClient(supabaseUrl, supabaseKey)
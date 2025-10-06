import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    console.log('=== Testing enquiry system ===')
    
    // Check environment variables
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    const envStatus = {
      SUPABASE_URL: supabaseUrl ? 'Present' : 'Missing',
      SUPABASE_SERVICE_ROLE_KEY: supabaseKey ? 'Present' : 'Missing',
      RESEND_API_KEY: resendApiKey ? 'Present' : 'Missing'
    }
    
    console.log('Environment variables:', envStatus)
    
    if (!supabaseUrl || !supabaseKey || !resendApiKey) {
      throw new Error('Missing required environment variables')
    }

    // Test database connection
    const supabaseClient = createClient(supabaseUrl, supabaseKey)
    
    console.log('Testing database connection...')
    const { data: testQuery, error: dbError } = await supabaseClient
      .from('enquiries')
      .select('count(*)')
      .single()

    if (dbError) {
      console.error('Database test failed:', dbError)
      throw new Error(`Database connection failed: ${dbError.message}`)
    }
    
    console.log('Database connection successful')

    // Test Resend API
    console.log('Testing Resend API...')
    const testEmailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'enquiries@rockpaperscissorseducation.org.uk',
        to: ['james@rockpaperscissorseducation.org.uk'],
        subject: 'Test Email - System Check',
        html: '<p>This is a test email to verify the system is working correctly.</p>',
      }),
    })

    const resendStatus = testEmailResponse.ok ? 'Working' : 'Failed'
    console.log('Resend API status:', resendStatus)
    
    if (!testEmailResponse.ok) {
      const errorData = await testEmailResponse.text()
      console.error('Resend API error:', errorData)
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        environment: envStatus,
        database: 'Connected',
        resend: resendStatus,
        message: 'System test completed'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('Test failed:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        message: 'System test failed'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})
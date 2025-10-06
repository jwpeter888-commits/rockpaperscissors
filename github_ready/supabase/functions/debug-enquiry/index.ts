import { serve } from "https://deno.land/std@0.190.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    console.log('=== Debug Function Started ===')
    
    // Check all environment variables
    const envVars = {
      SUPABASE_URL: Deno.env.get('SUPABASE_URL') ? 'SET' : 'MISSING',
      SUPABASE_SERVICE_ROLE_KEY: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ? 'SET' : 'MISSING',
      RESEND_API_KEY: Deno.env.get('RESEND_API_KEY') ? 'SET' : 'MISSING',
    }
    
    console.log('Environment variables:', envVars)
    
    // Test simple fetch to Resend
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY is not set')
    }
    
    console.log('Testing Resend API with simple request...')
    
    const testResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev',
        to: ['james@rockpaperscissorseducation.org.uk'],
        subject: 'Test Email - Debug Function',
        html: '<p>This is a test email from the debug function.</p>',
      }),
    })
    
    console.log('Resend API response status:', testResponse.status)
    
    if (!testResponse.ok) {
      const errorText = await testResponse.text()
      console.error('Resend API error:', errorText)
      return new Response(
        JSON.stringify({ 
          success: false,
          env: envVars,
          resend_error: errorText,
          resend_status: testResponse.status
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        },
      )
    }
    
    const emailResult = await testResponse.json()
    console.log('Email sent successfully:', emailResult)
    
    return new Response(
      JSON.stringify({ 
        success: true,
        env: envVars,
        email_result: emailResult,
        message: 'Debug test completed successfully'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )

  } catch (error) {
    console.error('Debug function error:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        error_type: error.name
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      },
    )
  }
})
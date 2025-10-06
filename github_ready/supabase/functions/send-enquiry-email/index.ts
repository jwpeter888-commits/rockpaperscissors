import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  console.log('Function called with method:', req.method)
  
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Parse request body
    const requestBody = await req.json()
    console.log('Request received:', Object.keys(requestBody))
    
    const { name, email, school, phoneNumber, requestingPhoneCall, isFirstTimeSchool, selectedProgrammes, potentialDates, yearLevelStudents, additionalNotes } = requestBody

    // Validate required fields
    if (!name || !email || !school) {
      console.error('Missing required fields')
      return new Response(
        JSON.stringify({ success: false, error: 'Missing required fields: name, email, or school' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Check environment variables
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const resendApiKey = Deno.env.get('RESEND_API_KEY')
    
    console.log('Environment variables status:', {
      SUPABASE_URL: supabaseUrl ? 'OK' : 'MISSING',
      SUPABASE_SERVICE_ROLE_KEY: supabaseKey ? 'OK' : 'MISSING',
      RESEND_API_KEY: resendApiKey ? 'OK' : 'MISSING'
    })
    
    if (!supabaseUrl || !supabaseKey || !resendApiKey) {
      console.error('Missing environment variables')
      return new Response(
        JSON.stringify({ success: false, error: 'Server configuration error - missing environment variables' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }

    // Initialize Supabase client and save to database
    const supabase = createClient(supabaseUrl, supabaseKey)
    
    console.log('Saving to database...')
    const { data: enquiry, error: dbError } = await supabase
      .from('enquiries')
      .insert({
        name,
        email,
        school,
        phone_number: phoneNumber || null,
        requesting_phone_call: requestingPhoneCall || false,
        is_first_time_school: isFirstTimeSchool || false,
        selected_programmes: selectedProgrammes || null,
        potential_dates: potentialDates || null,
        year_level_students: yearLevelStudents || null,
        additional_notes: additionalNotes || null,
      })
      .select()
      .single()

    if (dbError) {
      console.error('Database error:', dbError)
      return new Response(
        JSON.stringify({ success: false, error: 'Database error: ' + dbError.message }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }
    
    console.log('Database save successful, enquiry ID:', enquiry.id)

    // Send email using Resend API
    console.log('Sending email...')
    
    const emailPayload = {
      from: 'onboarding@resend.dev',
      to: ['james@rockpaperscissorseducation.org.uk'],
      subject: `New Enquiry from ${name} at ${school}`,
      html: `
        <h2>New Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>School:</strong> ${school}</p>
        ${phoneNumber ? `<p><strong>Phone:</strong> ${phoneNumber}</p>` : ''}
        <p><strong>Requesting Phone Call:</strong> ${requestingPhoneCall ? 'Yes' : 'No'}</p>
        <p><strong>First Time School:</strong> ${isFirstTimeSchool ? 'Yes' : 'No'}</p>
        ${selectedProgrammes && selectedProgrammes.length > 0 ? `<p><strong>Programmes:</strong> ${selectedProgrammes.join(', ')}</p>` : ''}
        ${potentialDates ? `<p><strong>Potential Dates:</strong> ${potentialDates}</p>` : ''}
        ${yearLevelStudents ? `<p><strong>Year Level & Students:</strong> ${yearLevelStudents}</p>` : ''}
        ${additionalNotes ? `<p><strong>Additional Notes:</strong> ${additionalNotes}</p>` : ''}
      `,
      reply_to: email,
    }
    
    console.log('Email payload prepared')

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    })

    console.log('Email API response status:', emailResponse.status)

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text()
      console.error('Email API error:', errorText)
      console.error('API Key first 10 chars:', resendApiKey.substring(0, 10))
      
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Email sending failed: ' + errorText,
          status: emailResponse.status 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      )
    }

    const emailResult = await emailResponse.json()
    console.log('Email sent successfully to James:', emailResult.id)

    // Send confirmation email to the enquirer
    console.log('Sending confirmation email to enquirer...')
    
    const confirmationPayload = {
      from: 'onboarding@resend.dev',
      to: [email],
      subject: 'Your enquiry has been received - Rock Paper Scissors Education',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
            Thank You for Your Enquiry
          </h2>
          
          <p>Dear ${name},</p>
          
          <p>Thank you for your enquiry with Rock Paper Scissors Education. Your enquiry has been received and we will respond within 48 hours.</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #2563eb;">What happens next?</h3>
            <ul>
              <li>James will review your enquiry within 48 hours</li>
              <li>${requestingPhoneCall ? 'He will call you to discuss your needs in detail' : 'He will email you with more information'}</li>
              <li>We'll work together to create a programme that fits your school's needs</li>
            </ul>
          </div>

          <div style="background-color: #f0f9ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #2563eb;">Your Enquiry Details:</h4>
            <p><strong>School:</strong> ${school}</p>
            ${selectedProgrammes && selectedProgrammes.length > 0 ? `<p><strong>Programmes of Interest:</strong> ${selectedProgrammes.join(', ')}</p>` : ''}
            ${potentialDates ? `<p><strong>Potential Dates:</strong> ${potentialDates}</p>` : ''}
          </div>

          <p>If you have any urgent questions, please don't hesitate to contact us directly at james@rockpaperscissorseducation.org.uk</p>
          
          <p>Best regards,<br>
          <strong>James & The Rock Paper Scissors Education Team</strong></p>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px;">
              Rock Paper Scissors Education<br>
              Empowering young minds through engaging educational programmes
            </p>
          </div>
        </div>
      `,
      reply_to: 'james@rockpaperscissorseducation.org.uk',
    }

    const confirmationResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(confirmationPayload),
    })

    if (confirmationResponse.ok) {
      const confirmationResult = await confirmationResponse.json()
      console.log('Confirmation email sent successfully:', confirmationResult.id)
    } else {
      const confirmationError = await confirmationResponse.text()
      console.error('Confirmation email failed (non-critical):', confirmationError)
      // Don't fail the whole process if confirmation email fails
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Enquiry submitted successfully - confirmation email sent',
        enquiry_id: enquiry.id,
        email_id: emailResult.id
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )

  } catch (error) {
    console.error('Function error:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Internal error: ' + error.message 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})
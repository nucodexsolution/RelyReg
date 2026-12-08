// Supabase Edge Function: submit-enquiry
// Validates public consultation/contact form submissions, enforces anti-spam honeypot,
// and inserts into `enquiries` + `enquiry_activities` using the service role key.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();

    // Anti-spam honeypot
    if (body.website && String(body.website).trim().length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const fullName = String(body.fullName ?? '').trim();
    const companyName = String(body.companyName ?? '').trim();
    const businessEmail = String(body.businessEmail ?? '').trim();
    const contactNumber = String(body.contactNumber ?? '').trim();
    const country = String(body.country ?? '').trim();
    const companyType = String(body.companyType ?? '').trim();
    const serviceRequired = String(body.serviceRequired ?? '').trim();
    const productType = String(body.productType ?? '').trim();
    const message = String(body.message ?? '').trim();
    const source = String(body.source ?? 'Consultation Form').trim();

    if (
      !fullName ||
      !companyName ||
      !businessEmail ||
      !contactNumber ||
      !country ||
      !serviceRequired ||
      message.length < 10
    ) {
      return new Response(
        JSON.stringify({ error: 'Please complete all required fields.' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(businessEmail)) {
      return new Response(
        JSON.stringify({ error: 'Invalid business email address.' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { data: enquiry, error: insertError } = await supabase
      .from('enquiries')
      .insert({
        full_name: fullName,
        company_name: companyName,
        business_email: businessEmail,
        phone_number: contactNumber,
        country,
        company_type: companyType || null,
        service_required: serviceRequired,
        product_type: productType || null,
        message,
        source,
        status: 'New',
        priority: 'Medium',
      })
      .select('id, reference_code')
      .single();

    if (insertError) {
      return new Response(JSON.stringify({ error: insertError.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase.from('enquiry_activities').insert({
      enquiry_id: enquiry.id,
      action: 'Enquiry Submitted',
      details: { source, service_required: serviceRequired },
    });

    return new Response(
      JSON.stringify({
        ok: true,
        referenceCode: enquiry.reference_code,
      }),
      {
        status: 201,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

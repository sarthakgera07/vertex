// Vertex Website – Supabase Integration
// Project: vertex-website | Region: ap-south-1

const SUPABASE_URL = "https://rbvilenljebmmayhuewt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJidmlsZW5samVibW1heWh1ZXd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1NjA0MzAsImV4cCI6MjExMDEzNjQzMH0.iv8fuGNVbC3Kz-ziNpJ-6KdHfn37PhzGHcdUKD_jB2o";

/**
 * Submit an inquiry to Supabase.
 * @param {Object} data - Form data
 * @param {string} source - Page/form identifier (e.g. 'homepage', 'get-quote')
 */
async function submitInquiry(data, source) {
  const payload = {
    source: source,
    name: data.name || "",
    phone: data.phone || "",
    email: data.email || "",
    company: data.company || "",
    service: data.service || "",
    budget: data.budget || "",
    message: data.message || "",
    status: "new"
  };

  const response = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Supabase error: ${err}`);
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'form_submission_success'
  });

  return true;
}

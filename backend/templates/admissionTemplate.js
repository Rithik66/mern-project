module.exports = function admissionTemplate(data = {}) {
  const {
    name = '',
    gender = '',
    phoneNo = '',
    city = '',
    schoolName = '',
    email = '',
    tenthPercent = '',
    twelfthMark = '',
    twelfthPercent = ''
  } = data;

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <title>New Admission</title>
      <style>
        body { font-family: Arial, sans-serif; background:#f7f7f7; padding:20px; }
        .card { max-width:700px; margin:0 auto; background:#fff; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.08); padding:20px; }
        h2 { text-align:center; color:#333; margin-top:0; }
        table { width:100%; border-collapse:collapse; margin-top:16px; }
        td { padding:10px; border:1px solid #e6e6e6; vertical-align:top; }
        td.label { width:30%; background:#fafafa; font-weight:700; color:#444; }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>New Admission Form Submitted</h2>
        <table>
          <tr><td class="label">Name</td><td>${name}</td></tr>
          <tr><td class="label">Gender</td><td>${gender}</td></tr>
          <tr><td class="label">Phone</td><td>${phoneNo}</td></tr>
          <tr><td class="label">Email</td><td>${email}</td></tr>
          <tr><td class="label">City</td><td>${city}</td></tr>
          <tr><td class="label">School</td><td>${schoolName}</td></tr>
          <tr><td class="label">10th %</td><td>${tenthPercent}</td></tr>
          <tr><td class="label">12th Mark</td><td>${twelfthMark}</td></tr>
          <tr><td class="label">12th %</td><td>${twelfthPercent}</td></tr>
        </table>
        <p style="font-size:12px;color:#666;margin-top:14px;">This email was auto-generated from the admission form.</p>
      </div>
    </body>
  </html>
  `;
};

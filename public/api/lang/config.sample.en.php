<?php
/**
 * SAMPLE CONTACT FORM CONFIG. DO NOT put a real password in this file.
 *
 * How to use it (choose ONE):
 *  A. RECOMMENDED, outside public_html:
 *     copy this file to  /home/CPANEL_USERNAME/contact-config.php
 *     (one level ABOVE the public_html folder), then fill in the values.
 *  B. Alternative: copy it to  public_html/api/config.php
 *     (public access is already blocked by api/.htaccess).
 *
 * Your real config file is NOT part of the out/ folder, so it is never
 * overwritten when you upload a new build.
 */
return [
    // 'smtp' = send real email | 'log' = only save to api/storage/mail.log (testing)
    'driver'      => 'smtp',

    // SMTP details from cPanel > Email Accounts > Connect Devices
    'smtp_host'   => 'mail.yourdomain.example',   // REPLACE
    'smtp_port'   => 465,                         // 465 (SSL) or 587 (TLS)
    'smtp_secure' => 'ssl',                       // 'ssl' for 465, 'tls' for 587
    'smtp_user'   => 'website@yourdomain.example',// REPLACE: full email account
    'smtp_pass'   => 'EMAIL_PASSWORD',            // REPLACE

    // The sender must match smtp_user, otherwise messages may land in spam
    'from_email'  => 'website@yourdomain.example',// REPLACE
    'from_name'   => 'Tidewell Laundry Website',   // REPLACE

    // Who receives the form messages
    'to_email'    => 'hello@yourdomain.example',  // REPLACE: RECIPIENT EMAIL
    'to_name'     => 'Tidewell Laundry',           // REPLACE

    'subject_prefix' => '[Website]',

    // Time zone for the time shown in emails
    'timezone' => 'America/Los_Angeles',        // REPLACE if needed

    // Leave empty for automatic (only accepts requests from the same domain)
    'allowed_origins' => [],                      // e.g. ['https://tidewell.example']

    // Max. 5 messages per IP per hour, at least 20 seconds apart
    'rate_limit' => ['max' => 5, 'window' => 3600, 'min_interval' => 20],

    // Set to 'HTTP_CF_CONNECTING_IP' ONLY if the domain is proxied by Cloudflare (orange cloud),
    // so the limit is counted per visitor instead of per Cloudflare IP. Otherwise leave empty.
    'ip_header' => '',
];

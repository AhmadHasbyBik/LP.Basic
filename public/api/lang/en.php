<?php
/**
 * Form replies and email text: English.
 * scripts/select-lang.mjs copies the selected language to api/lang.php in out/.
 * The keys must match id.php.
 */
return [
    'phone_rule'    => 'intl',                  // 'intl' = international numbers | 'id' = Indonesian mobile numbers
    'timezone'      => 'America/Los_Angeles',
    'date_format'   => 'M j, Y, g:i A T',
    'mailer_lang'   => 'en',

    'method'        => 'Method not allowed.',
    'no_config'     => 'This form is not set up yet. Please call or email us instead.',
    'forbidden'     => 'Request denied.',
    'bot_ok'        => 'Thank you!',
    'name_length'   => 'Please enter your name (2 to 80 characters).',
    'name_invalid'  => 'Names can only contain letters, numbers, and basic punctuation.',
    'phone_invalid' => 'That phone number does not look right. Example: +1 503 555 0142.',
    'message_length' => 'Messages must be between 10 and 1,500 characters.',
    'check_fields'  => 'Please check the highlighted fields.',
    'rate_limited'  => 'Too many attempts. Please try again shortly, or give us a call.',
    'log_sent'      => 'Message sent (log mode).',
    'log_failed'    => 'The message could not be saved.',
    'mail_failed'   => 'Our mail server is having trouble. Please try again later, or give us a call.',
    'sent'          => 'Message sent. Thank you!',

    'subject'       => 'New message from',
    'text_intro'    => 'New message from the website form',
    'html_title'    => 'New website message',
    'label_name'    => 'Name',
    'label_phone'   => 'Phone',
    'label_reply'   => 'Call back',
    'label_time'    => 'Time',
    'label_message' => 'Message',
    'reply_button'  => 'Call back',

    // Notes for the hosting error_log
    'err_config'    => 'config not found. Looked in: ',
    'err_storage'   => 'storage_dir is not writable (rate limit disabled): ',
    'err_mail'      => 'sending email failed: ',
];

<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to EstateSync</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f9fafb; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f9fafb; padding: 40px 20px;">
        <tr>
            <td align="center">
                
                <table width="100%" id="email-body" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                    
                    <tr>
                        <td style="padding: 32px 40px 20px 40px; background-color: #ffffff; border-bottom: 1px solid #f3f4f6;">
                            <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #111827; letter-spacing: -0.025em;">
                                Estate<span style="color: #4b5563;">Sync</span>
                            </h1>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 40px 40px 20px 40px;">
                            <h2 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 700; color: #111827;">
                                Hello, {{ $user->first_name }}!
                            </h2>
                            <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 24px; color: #4b5563;">
                                An administrator has created an account for you on the **EstateSync** property management portal. You can now log in to manage your profile, view payments, and track active requests.
                            </p>

                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f3f4f6; border-radius: 12px; margin-bottom: 32px;">
                                <tr>
                                    <td style="padding: 20px 24px;">
                                        <p style="margin: 0 0 12px 0; font-size: 14px; font-weight: 700; color: #111827; text-transform: uppercase; letter-spacing: 0.05em;">
                                            Your Secure Credentials
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 14px; color: #374151;">
                                            <strong style="color: #6b7280; font-weight: 500;">Email Address:</strong> <span style="font-weight: 600; color: #111827;">{{ $user->email }}</span>
                                        </p>
                                        <p style="margin: 0; font-size: 14px; color: #374151;">
                                            <strong style="color: #6b7280; font-weight: 500;">Temporary Password:</strong> 
                                            <code style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; background-color: #ffffff; padding: 4px 8px; border: 1px solid #e5e7eb; border-radius: 6px; font-weight: 600; color: #111827; font-size: 13px;">{{ $temporaryPassword }}</code>
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 32px;">
                                <tr>
                                    <td align="left">
                                        <a href="http://127.0.0.1:8000/login" target="_blank" style="display: inline-block; background-color: #111827; color: #ffffff; font-size: 14px; font-weight: 600; line-height: 1; padding: 14px 28px; text-decoration: none; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                            Log In to Your Dashboard
</a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 0 0 40px 0; font-size: 14px; line-height: 22px; color: #6b7280;">
                                <strong>Security Notice:</strong> For your security, this temporary password is encrypted in our database. Please update your password immediately after logging in for the first time.
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 0 40px 40px 40px; border-top: 1px solid #f3f4f6; padding-top: 24px;">
                            <p style="margin: 0; font-size: 12px; line-height: 18px; color: #9ca3af;">
                                This is an automated system notification from EstateSync. If you did not request this account, please contact system administration.
                            </p>
                        </td>
                    </tr>

                </table>
                
            </td>
        </tr>
    </table>

</body>
</html>
// Netlify Function to handle Brevo newsletter subscriptions
const https = require('https');

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        // Parse the request body
        const { email } = JSON.parse(event.body);

        // Validate email
        if (!email || !email.includes('@')) {
            return {
                statusCode: 400,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ error: 'Valid email is required' })
            };
        }

        // Brevo API configuration
        const BREVO_API_KEY = process.env.BREVO_API_KEY;

        const postData = JSON.stringify({
            email: email,
            listIds: [2], // Default list ID - update this in Brevo if needed
            updateEnabled: true, // Update contact if already exists
            attributes: {
                SOURCE: 'Website',
                SIGNUP_DATE: new Date().toISOString()
            }
        });

        // Make HTTPS request to Brevo API
        const result = await new Promise((resolve, reject) => {
            const options = {
                hostname: 'api.brevo.com',
                port: 443,
                path: '/v3/contacts',
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'api-key': BREVO_API_KEY,
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    let parsedData = {};
                    try {
                        parsedData = data ? JSON.parse(data) : {};
                    } catch (parseError) {
                        console.error('JSON parse error:', parseError);
                        parsedData = {};
                    }
                    resolve({
                        statusCode: res.statusCode,
                        data: parsedData
                    });
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            req.write(postData);
            req.end();
        });

        // Handle Brevo response
        if (result.statusCode === 201 || result.statusCode === 204) {
            return {
                statusCode: 200,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    success: true,
                    message: 'Successfully subscribed!'
                })
            };
        } else if (result.data.code === 'duplicate_parameter') {
            // Email already exists - still success
            return {
                statusCode: 200,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    success: true,
                    message: 'You are already subscribed!'
                })
            };
        } else {
            console.error('Brevo API error:', result.data);
            return {
                statusCode: 500,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    error: 'Failed to subscribe. Please try again.'
                })
            };
        }

    } catch (error) {
        console.error('Function error:', error);
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                error: 'An error occurred. Please try again later.'
            })
        };
    }
};

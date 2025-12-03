/**
 * Authentication Helper Scripts
 * Common patterns for handling authentication in Postman
 */

// ===========================================
// TOKEN MANAGEMENT
// ===========================================

/**
 * Check if token is expired
 * @param {string} expiryKey - Collection variable name for token expiry
 * @returns {boolean} true if token is expired or missing
 */
function isTokenExpired(expiryKey = 'tokenExpiry') {
    const expiry = pm.collectionVariables.get(expiryKey);
    if (!expiry) return true;
    return Date.now() > parseInt(expiry);
}

/**
 * Store authentication token and expiry
 * @param {string} token - The authentication token
 * @param {number} expiresInSeconds - Token lifetime in seconds
 */
function storeToken(token, expiresInSeconds = 3600) {
    pm.collectionVariables.set('authToken', token);
    pm.collectionVariables.set('tokenExpiry', Date.now() + (expiresInSeconds * 1000));
    console.log('Token stored, expires in', expiresInSeconds, 'seconds');
}

/**
 * Clear authentication data
 */
function clearAuth() {
    pm.collectionVariables.unset('authToken');
    pm.collectionVariables.unset('tokenExpiry');
    pm.collectionVariables.unset('refreshToken');
    console.log('Authentication cleared');
}

// ===========================================
// PRE-REQUEST SCRIPT: Auto Token Refresh
// ===========================================

/**
 * Pre-request script to check and refresh token
 * Copy this to your collection's pre-request script
 */
const autoTokenRefresh = `
const tokenExpiry = pm.collectionVariables.get('tokenExpiry');
const now = Date.now();

if (!tokenExpiry || now > parseInt(tokenExpiry)) {
    console.log('Token expired or missing, skipping auth check');
    // In a real scenario, you would:
    // 1. Call the token refresh endpoint
    // 2. Update the token in variables
    // Example:
    // pm.sendRequest({
    //     url: pm.environment.get('baseUrl') + '/auth/refresh',
    //     method: 'POST',
    //     header: {
    //         'Content-Type': 'application/json'
    //     },
    //     body: {
    //         mode: 'raw',
    //         raw: JSON.stringify({
    //             refreshToken: pm.collectionVariables.get('refreshToken')
    //         })
    //     }
    // }, function(err, res) {
    //     if (!err && res.code === 200) {
    //         const data = res.json();
    //         pm.collectionVariables.set('authToken', data.token);
    //         pm.collectionVariables.set('tokenExpiry', Date.now() + 3600000);
    //     }
    // });
} else {
    console.log('Token valid for', Math.round((parseInt(tokenExpiry) - now) / 1000), 'more seconds');
}
`;

// ===========================================
// TEST SCRIPT: Login Response Handler
// ===========================================

/**
 * Test script for handling login response
 * Copy this to your login request's test script
 */
const loginResponseHandler = `
pm.test('Login successful', function() {
    pm.response.to.have.status(200);
});

pm.test('Response contains token', function() {
    const response = pm.response.json();
    pm.expect(response).to.have.property('token');
    pm.expect(response).to.have.property('expiresIn');
    
    // Store token for subsequent requests
    pm.collectionVariables.set('authToken', response.token);
    
    // Calculate and store expiry time
    const expiresInMs = response.expiresIn * 1000;
    pm.collectionVariables.set('tokenExpiry', Date.now() + expiresInMs);
    
    // Store refresh token if available
    if (response.refreshToken) {
        pm.collectionVariables.set('refreshToken', response.refreshToken);
    }
    
    console.log('Authentication successful, token expires in', response.expiresIn, 'seconds');
});
`;

// ===========================================
// BASIC AUTH HEADER GENERATOR
// ===========================================

/**
 * Generate Basic Auth header value
 * @param {string} username 
 * @param {string} password 
 * @returns {string} Base64 encoded auth header value
 */
function generateBasicAuth(username, password) {
    const credentials = `${username}:${password}`;
    const encoded = btoa(credentials);
    return `Basic ${encoded}`;
}

// ===========================================
// JWT DECODER (for debugging)
// ===========================================

/**
 * Decode JWT payload (does not verify signature)
 * @param {string} token - JWT token
 * @returns {Object} Decoded payload
 */
function decodeJWT(token) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) {
            throw new Error('Invalid JWT format');
        }
        const payload = JSON.parse(atob(parts[1]));
        return payload;
    } catch (e) {
        console.error('Failed to decode JWT:', e.message);
        return null;
    }
}

// Usage in Postman:
// const payload = decodeJWT(pm.collectionVariables.get('authToken'));
// console.log('Token expires:', new Date(payload.exp * 1000));

console.log("Authentication Helpers loaded!");


/**
 * Response Validator Library
 * Common validation functions for API testing
 * 
 * Usage: Copy these functions to your Postman pre-request or test scripts
 */

// ===========================================
// STATUS CODE VALIDATORS
// ===========================================

/**
 * Validates response is a success (2xx)
 */
function validateSuccess() {
    pm.test("Response is successful (2xx)", function() {
        pm.expect(pm.response.code).to.be.within(200, 299);
    });
}

/**
 * Validates specific status code
 * @param {number} expectedCode - Expected status code
 */
function validateStatusCode(expectedCode) {
    pm.test(`Status code is ${expectedCode}`, function() {
        pm.response.to.have.status(expectedCode);
    });
}

/**
 * Validates status code is one of expected values
 * @param {number[]} acceptableCodes - Array of acceptable status codes
 */
function validateStatusCodeOneOf(acceptableCodes) {
    pm.test(`Status code is one of [${acceptableCodes.join(', ')}]`, function() {
        pm.expect(pm.response.code).to.be.oneOf(acceptableCodes);
    });
}

// ===========================================
// RESPONSE BODY VALIDATORS
// ===========================================

/**
 * Validates JSON response has required properties
 * @param {string[]} properties - Array of required property names
 */
function validateRequiredProperties(properties) {
    const response = pm.response.json();
    properties.forEach(prop => {
        pm.test(`Response has property: ${prop}`, function() {
            pm.expect(response).to.have.property(prop);
        });
    });
}

/**
 * Validates response is a non-empty array
 * @param {number} minLength - Minimum array length (default: 1)
 */
function validateArrayResponse(minLength = 1) {
    const response = pm.response.json();
    pm.test("Response is an array", function() {
        pm.expect(response).to.be.an('array');
    });
    pm.test(`Array has at least ${minLength} item(s)`, function() {
        pm.expect(response.length).to.be.at.least(minLength);
    });
}

/**
 * Validates all items in array have required properties
 * @param {string[]} properties - Array of required property names
 */
function validateArrayItemsHaveProperties(properties) {
    const items = pm.response.json();
    pm.test("All items have required properties", function() {
        items.forEach((item, index) => {
            properties.forEach(prop => {
                pm.expect(item, `Item ${index} missing ${prop}`).to.have.property(prop);
            });
        });
    });
}

// ===========================================
// PERFORMANCE VALIDATORS
// ===========================================

/**
 * Validates response time is below threshold
 * @param {number} maxMs - Maximum response time in milliseconds
 */
function validateResponseTime(maxMs) {
    pm.test(`Response time is below ${maxMs}ms`, function() {
        pm.expect(pm.response.responseTime).to.be.below(maxMs);
    });
}

/**
 * Validates response size is below threshold
 * @param {number} maxBytes - Maximum response size in bytes
 */
function validateResponseSize(maxBytes) {
    pm.test(`Response size is below ${maxBytes} bytes`, function() {
        pm.expect(pm.response.responseSize).to.be.below(maxBytes);
    });
}

// ===========================================
// HEADER VALIDATORS
// ===========================================

/**
 * Validates Content-Type header is JSON
 */
function validateJsonContentType() {
    pm.test("Content-Type is JSON", function() {
        pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
    });
}

/**
 * Validates required headers exist
 * @param {string[]} headers - Array of required header names
 */
function validateRequiredHeaders(headers) {
    headers.forEach(header => {
        pm.test(`Has header: ${header}`, function() {
            pm.response.to.have.header(header);
        });
    });
}

// ===========================================
// DATA TYPE VALIDATORS
// ===========================================

/**
 * Validates property types in response
 * @param {Object} schema - Object with property names and expected types
 * Example: { id: 'number', name: 'string', active: 'boolean' }
 */
function validatePropertyTypes(schema) {
    const response = pm.response.json();
    Object.entries(schema).forEach(([prop, type]) => {
        pm.test(`${prop} is a ${type}`, function() {
            pm.expect(response[prop]).to.be.a(type);
        });
    });
}

// ===========================================
// EXPORT FOR USE
// ===========================================

// Copy these functions to your Postman scripts
// Then call them like:
//   validateSuccess();
//   validateRequiredProperties(['id', 'name', 'email']);
//   validateResponseTime(500);

console.log("Response Validator Library loaded!");


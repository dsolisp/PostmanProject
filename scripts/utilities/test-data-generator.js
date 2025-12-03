/**
 * Test Data Generator
 * Utility functions for generating test data in Postman
 */

// ===========================================
// RANDOM DATA GENERATORS
// ===========================================

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string}
 */
function randomString(length = 10) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Generate random email
 * @returns {string}
 */
function randomEmail() {
    return `test_${randomString(8)}@example.com`;
}

/**
 * Generate random integer
 * @param {number} min 
 * @param {number} max 
 * @returns {number}
 */
function randomInt(min = 1, max = 1000) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate UUID v4
 * @returns {string}
 */
function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * Generate random phone number
 * @returns {string}
 */
function randomPhone() {
    return `+1${randomInt(200, 999)}${randomInt(200, 999)}${randomInt(1000, 9999)}`;
}

/**
 * Generate random date within range
 * @param {Date} start 
 * @param {Date} end 
 * @returns {string} ISO date string
 */
function randomDate(start = new Date(2020, 0, 1), end = new Date()) {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString();
}

// ===========================================
// TEST USER GENERATOR
// ===========================================

/**
 * Generate a test user object
 * @returns {Object}
 */
function generateTestUser() {
    const firstName = ['John', 'Jane', 'Bob', 'Alice', 'Charlie'][randomInt(0, 4)];
    const lastName = ['Doe', 'Smith', 'Johnson', 'Williams', 'Brown'][randomInt(0, 4)];
    
    return {
        firstName: firstName,
        lastName: lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}_${randomInt(1, 999)}@test.com`,
        phone: randomPhone(),
        username: `${firstName.toLowerCase()}${randomInt(1, 999)}`,
        createdAt: new Date().toISOString()
    };
}

/**
 * Generate a test product object
 * @returns {Object}
 */
function generateTestProduct() {
    const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];
    
    return {
        name: `Test Product ${randomString(5)}`,
        description: `This is a test product description ${randomString(20)}`,
        price: randomInt(10, 1000) + 0.99,
        category: categories[randomInt(0, 4)],
        sku: `SKU-${randomString(8).toUpperCase()}`,
        inStock: Math.random() > 0.3
    };
}

// ===========================================
// ARRAY GENERATORS
// ===========================================

/**
 * Generate array of test items
 * @param {Function} generator - Generator function
 * @param {number} count - Number of items
 * @returns {Array}
 */
function generateArray(generator, count = 5) {
    return Array.from({ length: count }, () => generator());
}

// ===========================================
// POSTMAN USAGE EXAMPLES
// ===========================================

/**
 * Pre-request script example:
 * 
 * // Generate and store test data
 * const testUser = generateTestUser();
 * pm.collectionVariables.set('testUserEmail', testUser.email);
 * pm.collectionVariables.set('testUserData', JSON.stringify(testUser));
 * 
 * // Use in request body:
 * // {{testUserData}}
 */

/**
 * Generate timestamp-based unique identifier
 * @returns {string}
 */
function uniqueId() {
    return `${Date.now()}_${randomString(6)}`;
}

// Log functions available
console.log("Test Data Generator loaded!");
console.log("Available functions:");
console.log("- randomString(length)");
console.log("- randomEmail()");
console.log("- randomInt(min, max)");
console.log("- uuid()");
console.log("- randomPhone()");
console.log("- randomDate(start, end)");
console.log("- generateTestUser()");
console.log("- generateTestProduct()");
console.log("- generateArray(generator, count)");
console.log("- uniqueId()");


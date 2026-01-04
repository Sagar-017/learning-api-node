const { test, expect } = require('@playwright/test');

// We define the Base URL here so we don't have to type it every time
const BASE_URL = 'http://localhost:3000';

test.describe('Man Utd API Tests', () => {

    // Test 1: Can we fetch the players? (The "READ" test)
    test('GET /players - should return a list of players', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/players`);
        
        // Assert: Status code should be 200 (OK)
        expect(response.status()).toBe(200);
        
        // Assert: Check if data is correct
        const body = await response.json();
        console.log('GET Response:', body); // Print to console for debugging
        expect(body.length).toBeGreaterThan(0); // List shouldn't be empty
        expect(body[0].name).toContain('Bruno'); // Bruno should be there
    });

    // Test 2: Can we add a player? (The "CREATE" test)
    test('POST /players - should create a new player', async ({ request }) => {
        const newPlayer = {
            name: "Ruud van Nistelrooy",
            position: "Coach"
        };

        const response = await request.post(`${BASE_URL}/players`, {
            data: newPlayer
        });

        // Assert: Status should be 201 (Created)
        expect(response.status()).toBe(201);

        // Assert: Response should contain the new ID
        const body = await response.json();
        expect(body.name).toBe("Ruud van Nistelrooy");
        expect(body.id).toBeDefined();
    });

    // Test 3: Does the "Bouncer" work? (The "Negative" test)
    test('POST /players - should block invalid data', async ({ request }) => {
        // Sending empty data
        const response = await request.post(`${BASE_URL}/players`, {
            data: {} 
        });

        // Assert: Status should be 400 (Bad Request)
        expect(response.status()).toBe(400);
        
        // Assert: Error message text
        const text = await response.text();
        expect(text).toBe("Name and Position are required");
    });

});
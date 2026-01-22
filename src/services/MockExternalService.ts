/**
 * MockExternalService
 * Simulates an external API or upstream database that provides raw data.
 */
export class MockExternalService {
    /**
     * Simulates a fetch from an external provider
     */
    public async fetchData() {
        // Simulating network latency
        await new Promise(resolve => setTimeout(resolve, 500));

        return [
            {
                id: `ORD-EXT-${Math.floor(Math.random() * 1000)}`,
                location: 'Downtown Hub',
                amount: 89.99,
                details: { type: 'Dine-in', promo: 'WELCOME10' }
            },
            {
                id: `ORD-EXT-${Math.floor(Math.random() * 1000)}`,
                location: 'Airport Express',
                amount: 45.00,
                details: { type: 'Takeout', promo: null }
            }
        ];
    }
}

export const externalService = new MockExternalService();

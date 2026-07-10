const handler = require('../../actions/search-products/index.js');

describe('search_products handler', () => {
    test('returns content block shape', async () => {
        const out = await handler({});
        expect(out).toHaveProperty('content');
        expect(Array.isArray(out.content)).toBe(true);
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) });
    });

    test('"Show me some adidas running shoes" returns matching products', async () => {
        const out = await handler({ query: 'running' });
        expect(out.structuredContent.products.length).toBeGreaterThan(0);
        expect(out.content[0].text.length).toBeGreaterThan(0);
    });

    test('no args returns the full catalog', async () => {
        const out = await handler({});
        expect(out.structuredContent.products.length).toBe(7);
    });

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({});
        expect(typeof out.structuredContent).toBe('object');
        expect(Array.isArray(out.structuredContent)).toBe(false);
        expect(Array.isArray(out.structuredContent.products)).toBe(true);
    });

    test('filters by category', async () => {
        const out = await handler({ category: 'Running Shoes' });
        const products = out.structuredContent.products;
        expect(products.length).toBeGreaterThan(0);
        expect(products.every((p) => p.category.toLowerCase().includes('running shoes'))).toBe(true);
    });

    test('filters by max_price', async () => {
        const out = await handler({ max_price: 200 });
        const products = out.structuredContent.products;
        expect(products.length).toBeGreaterThan(0);
        expect(products.every((p) => Number(p.price.replace(/[^0-9.]/g, '')) <= 200)).toBe(true);
    });

    test('query with no matches returns empty list and a no-results message', async () => {
        const out = await handler({ query: 'zzzznotarealproduct' });
        expect(out.structuredContent.products).toEqual([]);
        expect(out.content[0].text).toMatch(/no adidas products/i);
    });
});

const handler = require('../../actions/get-current-deals/index.js')

describe('get_current_deals handler', () => {
    test('returns content block shape on happy path', async () => {
        const out = await handler({})
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"What adidas shoes are on sale right now?" returns deals', async () => {
        const out = await handler({})
        expect(out.structuredContent.deals.length).toBeGreaterThan(0)
        expect(out.content[0].text.length).toBeGreaterThan(0)
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({})
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
        expect(Array.isArray(out.structuredContent.deals)).toBe(true)
    })

    test('filters deals by category', async () => {
        const out = await handler({ category: 'Running' })
        const deals = out.structuredContent.deals
        expect(deals.length).toBeGreaterThan(0)
        expect(deals.every((d) => d.category.toLowerCase().includes('running'))).toBe(true)
    })

    test('returns no deals for an unmatched category', async () => {
        const out = await handler({ category: 'Nonexistent Category' })
        expect(out.structuredContent.deals).toHaveLength(0)
        expect(out.content[0].text).toMatch(/no current deals/i)
    })

    test('handles being called with no args object', async () => {
        const out = await handler()
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.structuredContent.deals.length).toBeGreaterThan(0)
    })
})

const handler = require('../../actions/get-product-details/index.js')

describe('get_product_details handler', () => {
    test('returns content block shape on happy path', async () => {
        const out = await handler({ product_name: 'Samba OG Shoes' })
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"Tell me more about the adidas Samba OG" returns product details', async () => {
        const out = await handler({ product_name: 'Samba OG' })
        expect(out.content[0].text.length).toBeGreaterThan(0)
        expect(out.structuredContent.name).toBe('Samba OG Shoes')
        expect(out.structuredContent.price).toBe('$180')
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ product_name: 'Samba OG Shoes' })
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
    })

    test('structuredContent is flat — fields at top level, no wrapper key', async () => {
        const out = await handler({ product_name: 'Gazelle Indoor Shoes' })
        expect(out.structuredContent).toHaveProperty('name')
        expect(out.structuredContent).toHaveProperty('price')
        expect(out.structuredContent).toHaveProperty('category')
        expect(out.structuredContent.product).toBeUndefined()
        expect(out.structuredContent.item).toBeUndefined()
    })

    test('returns error message when required arg is missing', async () => {
        const out = await handler({})
        expect(out.content[0].text).toMatch(/product_name|provide/i)
        expect(out.structuredContent).toBeUndefined()
    })

    test('unknown product name returns not-found with no structuredContent', async () => {
        const out = await handler({ product_name: 'Nonexistent Rocket Boots' })
        expect(out.content[0].text).toMatch(/no product found|not found/i)
        expect(out.structuredContent).toBeUndefined()
    })
})

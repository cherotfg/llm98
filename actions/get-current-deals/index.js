// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'Samba OG Shoes',
        description: 'Iconic low-profile leather sneaker with a gum sole.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/9b983d5bc09a4d4aba39a8bf011869ba_9366/Samba_OG_Shoes_White_B75806_00_plp_standard.jpg',
        price: '$180',
        category: 'Originals / Shoes'
    },
    {
        name: 'Adizero Adios Pro 4 Shoes',
        description: 'Elite carbon-plated racing shoe built for marathon speed.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/7a6e3393a96e41e69faf8313fb271d1b_9366/Adizero_Adios_Pro_4_Shoes_White_KJ7036_00_plp_standard.jpg',
        price: '$360',
        category: 'Running Shoes'
    },
    {
        name: 'F50 Hyperfast Elite Firm Ground Football Boots',
        description: 'Lightweight firm-ground football boots engineered for explosive pace.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/874a34f72a8f466fbf1643e6cd24940e_9366/F50_Hyperfast_Elite_Firm_Ground_Football_Boots_Pink_JR5386_HM1.jpg',
        price: '$350',
        category: 'Football Boots'
    },
    {
        name: 'Gazelle Indoor Shoes',
        description: 'Retro indoor-inspired suede sneaker with a slim silhouette.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/ed07eaa2dcb94162b59a47fe8099b160_9366/Gazelle_Indoor_Shoes_Black_JI2060_00_plp_standard.jpg',
        price: '$200',
        category: 'Originals / Shoes'
    },
    {
        name: 'ADISTAR XLG 2.0 Shoes',
        description: 'Cushioned lifestyle running shoe with an oversized midsole.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/ba23844cafc745528a2912cb3af9dafa_9366/ADISTAR_XLG_2.0_SHOES_White_KK2900_00_plp_standard.jpg',
        price: '$220',
        category: 'Lifestyle Shoes'
    },
    {
        name: 'Terrex Skychaser AX5 GORE-TEX Hiking Shoes',
        description: 'Waterproof GORE-TEX hiking shoe with grippy outsole for the trail.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/b4a4076243de41f3a2880a4c168bf6df_9366/Terrex_Skychaser_AX5_GORE-TEX_Hiking_Shoes_Blue_KJ8938_00_plp_standard.jpg',
        price: '$200',
        category: 'Outdoor / Hiking Shoes'
    },
    {
        name: 'Dropset 4 Training Shoes',
        description: 'Stable, supportive training shoe designed for lifting and gym work.',
        image_url: 'https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/96dca2b88abc4c0e8b0f0d571a532d83_9366/Dropset_4_Training_Shoes_Black_JR4673_HM1.jpg',
        price: '$200',
        category: 'Training Shoes'
    }
]

module.exports = async ({ category = '', gender = '' } = {}) => {
    const categoryFilter = typeof category === 'string' ? category.trim().toLowerCase() : ''
    const genderFilter = typeof gender === 'string' ? gender.trim().toLowerCase() : ''

    const deals = MOCK_DATA.filter((item) => {
        if (categoryFilter && !String(item.category || '').toLowerCase().includes(categoryFilter)) {
            return false
        }
        if (genderFilter && item.gender && String(item.gender).toLowerCase() !== genderFilter) {
            return false
        }
        return true
    })

    const parts = []
    if (categoryFilter) parts.push(`in "${category.trim()}"`)
    if (genderFilter) parts.push(`for ${gender.trim()}`)
    const scope = parts.length ? ` ${parts.join(' ')}` : ''

    const summary = deals.length
        ? `Found ${deals.length} adidas ${deals.length === 1 ? 'item' : 'items'} on sale${scope}: ${deals.map((d) => `${d.name} (${d.price})`).join(', ')}.`
        : `No current deals found${scope}.`

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent.deals — bare array outputSchema; key derived from actionName "get_current_deals"
        structuredContent: { deals }
    }
}

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/sale?category=${category}&gender=${gender}
 *
 * Environment variables to configure:
 *   API_BASE_URL   Base URL of the website's API
 *   API_KEY        API key if required (add to .env and app.config.yaml)
 *
 * Authentication: check the website's developer docs or network requests
 *   captured during browsing for the correct auth header pattern.
 *
 * Example fetch:
 *   const res = await fetch(
 *     `${process.env.API_BASE_URL}/sale?category=${encodeURIComponent(category)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */

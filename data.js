// Sample data for the prototype
const sampleData = {
    districts: [
        {
            id: 1,
            name: "Varanasi",
            state: "Uttar Pradesh",
            region: "North",
            description: "Varanasi, one of the world's oldest living cities, is renowned for its spiritual significance and rich cultural heritage. The city is famous for its silk weaving tradition, classical music, and ancient temples along the Ganges River.",
            products: [1, 2, 3]
        },
        {
            id: 2,
            name: "Jaipur",
            state: "Rajasthan",
            region: "North",
            description: "Jaipur, the Pink City, is celebrated for its magnificent palaces, forts, and vibrant handicrafts. The city is a hub for traditional block printing, blue pottery, and gemstone cutting.",
            products: [4, 5]
        },
        {
            id: 3,
            name: "Mysuru",
            state: "Karnataka",
            region: "South",
            description: "Mysuru is known for its royal heritage, sandalwood products, and silk sarees. The city maintains strong traditions in classical arts, yoga, and incense making.",
            products: [6, 7, 8]
        },
        {
            id: 4,
            name: "Kutch",
            state: "Gujarat",
            region: "West",
            description: "Kutch is famous for its distinctive handicrafts, including intricate embroidery, mirror work, and traditional textiles. The region's artisans have preserved centuries-old craft techniques.",
            products: [9, 10]
        },
        {
            id: 5,
            name: "Thanjavur",
            state: "Tamil Nadu",
            region: "South",
            description: "Thanjavur is renowned for its classical art forms, bronze sculptures, and traditional paintings. The district has a rich legacy in Carnatic music and temple architecture.",
            products: [11, 12]
        },
        {
            id: 6,
            name: "Kolkata",
            state: "West Bengal",
            region: "East",
            description: "Kolkata is celebrated for its terracotta crafts, handloom textiles, and traditional sweets. The city is a cultural melting pot with strong traditions in literature and performing arts.",
            products: [13]
        }
    ],
    
    artisans: [
        // Varanasi Artisans
        { id: 1, name: "Ramesh Kumar", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 25, phone: "+91 98765 43210" },
        { id: 2, name: "Sunita Devi", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 18, phone: "+91 98765 43211" },
        { id: 3, name: "Rajesh Sharma", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 30, phone: "+91 98765 43212" },
        { id: 4, name: "Meena Kumari", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 15, phone: "+91 98765 43213" },
        { id: 5, name: "Vijay Singh", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 22, phone: "+91 98765 43214" },
        { id: 6, name: "Anita Verma", districtId: 1, skillType: "Banarasi Silk Weaving", experience: 20, phone: "+91 98765 43215" },
        
        { id: 7, name: "Mohan Lal", districtId: 1, skillType: "Tabla Making", experience: 28, phone: "+91 98765 43216" },
        { id: 8, name: "Prakash Yadav", districtId: 1, skillType: "Tabla Making", experience: 35, phone: "+91 98765 43217" },
        { id: 9, name: "Suresh Kumar", districtId: 1, skillType: "Tabla Making", experience: 20, phone: "+91 98765 43218" },
        { id: 10, name: "Deepak Singh", districtId: 1, skillType: "Tabla Making", experience: 16, phone: "+91 98765 43219" },
        { id: 11, name: "Ravi Shankar", districtId: 1, skillType: "Tabla Making", experience: 24, phone: "+91 98765 43220" },
        
        { id: 12, name: "Gopal Das", districtId: 1, skillType: "Brass Work", experience: 32, phone: "+91 98765 43221" },
        { id: 13, name: "Shyam Lal", districtId: 1, skillType: "Brass Work", experience: 27, phone: "+91 98765 43222" },
        { id: 14, name: "Krishna Murthy", districtId: 1, skillType: "Brass Work", experience: 19, phone: "+91 98765 43223" },
        { id: 15, name: "Hari Prasad", districtId: 1, skillType: "Brass Work", experience: 23, phone: "+91 98765 43224" },
        { id: 16, name: "Lakshmi Devi", districtId: 1, skillType: "Brass Work", experience: 15, phone: "+91 98765 43225" },
        
        // Jaipur Artisans
        { id: 17, name: "Mahesh Chand", districtId: 2, skillType: "Block Printing", experience: 26, phone: "+91 98765 43226" },
        { id: 18, name: "Radha Sharma", districtId: 2, skillType: "Block Printing", experience: 21, phone: "+91 98765 43227" },
        { id: 19, name: "Dinesh Kumar", districtId: 2, skillType: "Block Printing", experience: 29, phone: "+91 98765 43228" },
        { id: 20, name: "Pooja Devi", districtId: 2, skillType: "Block Printing", experience: 17, phone: "+91 98765 43229" },
        { id: 21, name: "Anil Joshi", districtId: 2, skillType: "Block Printing", experience: 24, phone: "+91 98765 43230" },
        { id: 22, name: "Kavita Meena", districtId: 2, skillType: "Block Printing", experience: 19, phone: "+91 98765 43231" },
        
        { id: 23, name: "Kripal Singh", districtId: 2, skillType: "Blue Pottery", experience: 31, phone: "+91 98765 43232" },
        { id: 24, name: "Geeta Devi", districtId: 2, skillType: "Blue Pottery", experience: 22, phone: "+91 98765 43233" },
        { id: 25, name: "Mukesh Sharma", districtId: 2, skillType: "Blue Pottery", experience: 27, phone: "+91 98765 43234" },
        { id: 26, name: "Suman Kumari", districtId: 2, skillType: "Blue Pottery", experience: 18, phone: "+91 98765 43235" },
        { id: 27, name: "Ramesh Jangid", districtId: 2, skillType: "Blue Pottery", experience: 25, phone: "+91 98765 43236" },
        
        // Mysuru Artisans
        { id: 28, name: "Nagaraj Rao", districtId: 3, skillType: "Silk Weaving", experience: 28, phone: "+91 98765 43237" },
        { id: 29, name: "Lakshmi Amma", districtId: 3, skillType: "Silk Weaving", experience: 23, phone: "+91 98765 43238" },
        { id: 30, name: "Venkatesh Murthy", districtId: 3, skillType: "Silk Weaving", experience: 30, phone: "+91 98765 43239" },
        { id: 31, name: "Savitri Devi", districtId: 3, skillType: "Silk Weaving", experience: 20, phone: "+91 98765 43240" },
        { id: 32, name: "Suresh Babu", districtId: 3, skillType: "Silk Weaving", experience: 26, phone: "+91 98765 43241" },
        { id: 33, name: "Manjula Rao", districtId: 3, skillType: "Silk Weaving", experience: 19, phone: "+91 98765 43242" }
    ],
    
    products: [
        {
            id: 1,
            name: "Banarasi Silk Saree",
            districtId: 1,
            description: "Banarasi silk sarees are among India's finest textiles, woven with intricate gold and silver brocade patterns. Each saree takes weeks to months to complete, depending on the complexity of the design.",
            culturalContext: "Dating back to the Mughal era, Banarasi silk weaving represents a 400-year-old tradition. These sarees are considered auspicious and are traditionally worn during weddings and religious ceremonies.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
            artisanIds: [1, 2, 3, 4, 5, 6]
        },
        {
            id: 2,
            name: "Tabla Drums",
            districtId: 1,
            description: "Handcrafted tabla drums are precision instruments made from wood and goat skin. The tuning and tonal quality depend on the artisan's expertise in stretching and treating the leather.",
            culturalContext: "Varanasi has been a center for tabla making for centuries, with families passing down the craft through generations. The city's musical heritage makes it the perfect home for this art.",
            image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400",
            artisanIds: [7, 8, 9, 10, 11]
        },
        {
            id: 3,
            name: "Brass Lamps",
            districtId: 1,
            description: "Traditional brass lamps (diyas) are handcrafted using ancient metalworking techniques. Each lamp is individually shaped, polished, and decorated with intricate patterns.",
            culturalContext: "These lamps have been used in Hindu rituals for thousands of years. Varanasi's brass artisans maintain techniques that have remained unchanged for centuries.",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
            artisanIds: [12, 13, 14, 15, 16]
        },
        {
            id: 4,
            name: "Block Printed Textiles",
            districtId: 2,
            description: "Hand block printing involves carving intricate designs into wooden blocks and stamping them onto fabric with natural dyes. Each piece is unique with slight variations that add to its charm.",
            culturalContext: "Jaipur's block printing tradition dates back over 400 years. The craft was patronized by Rajput royalty and continues to thrive in the city's traditional printing communities.",
            image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400",
            artisanIds: [17, 18, 19, 20, 21, 22]
        },
        {
            id: 5,
            name: "Blue Pottery",
            districtId: 2,
            description: "Jaipur's distinctive blue pottery uses a unique technique with no clay, instead using quartz stone powder, glass, and gum. The vibrant blue color comes from copper oxide.",
            culturalContext: "Introduced to Jaipur in the 14th century, blue pottery was revived in the 20th century and has become synonymous with the city's artistic identity.",
            image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400",
            artisanIds: [23, 24, 25, 26, 27]
        },
        {
            id: 6,
            name: "Mysore Silk Saree",
            districtId: 3,
            description: "Mysore silk sarees are known for their soft texture, rich colors, and elegant gold zari borders. The silk is produced using traditional sericulture methods.",
            culturalContext: "Mysore silk has been a symbol of Karnataka's royal heritage since the reign of Tipu Sultan. The sarees are prized for their quality and are often worn during festivals.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
            artisanIds: [28, 29, 30, 31, 32, 33]
        },
        {
            id: 7,
            name: "Sandalwood Carvings",
            districtId: 3,
            description: "Intricate carvings made from fragrant sandalwood showcase the skill of Mysuru's artisans. Items range from small figurines to elaborate decorative pieces.",
            culturalContext: "Sandalwood carving in Mysuru has royal patronage dating back centuries. The craft combines artistic skill with the region's abundant sandalwood resources.",
            image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400",
            artisanIds: [28, 29, 30, 31, 32]
        },
        {
            id: 8,
            name: "Mysore Agarbatti (Incense)",
            districtId: 3,
            description: "Traditional incense sticks made using natural ingredients including sandalwood powder, herbs, and essential oils. Each stick is hand-rolled using time-honored methods.",
            culturalContext: "Mysuru's incense-making tradition is deeply connected to the city's spiritual practices and temple culture. The craft supports many local families.",
            image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400",
            artisanIds: [28, 29, 30, 31, 32]
        },
        {
            id: 9,
            name: "Kutch Embroidery",
            districtId: 4,
            description: "Vibrant embroidery featuring mirror work, intricate stitching, and bold colors. Each piece tells a story through its patterns and motifs.",
            culturalContext: "Kutch embroidery represents the artistic traditions of various communities in the region. The craft has been passed down through generations of women artisans.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
            artisanIds: [17, 18, 19, 20, 21]
        },
        {
            id: 10,
            name: "Bandhani Textiles",
            districtId: 4,
            description: "Tie-dye textiles created by tying thousands of tiny knots in fabric before dyeing. The resulting patterns are intricate and colorful.",
            culturalContext: "Bandhani has been practiced in Kutch for over 5000 years. The technique requires exceptional skill and patience, with some pieces taking months to complete.",
            image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400",
            artisanIds: [17, 18, 19, 20, 21]
        },
        {
            id: 11,
            name: "Tanjore Paintings",
            districtId: 5,
            description: "Classical South Indian paintings characterized by rich colors, gold foil work, and depictions of Hindu deities. Each painting is created on wooden panels.",
            culturalContext: "Tanjore painting flourished under the patronage of the Chola dynasty. The art form is considered sacred and is often used in temple worship.",
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400",
            artisanIds: [28, 29, 30, 31, 32]
        },
        {
            id: 12,
            name: "Bronze Sculptures",
            districtId: 5,
            description: "Traditional bronze sculptures created using the lost-wax casting method. The pieces often depict Hindu deities and are prized for their artistic and spiritual value.",
            culturalContext: "Thanjavur's bronze casting tradition dates back over 1000 years to the Chola period. The sculptures are considered masterpieces of Indian art.",
            image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400",
            artisanIds: [28, 29, 30, 31, 32]
        },
        {
            id: 13,
            name: "Terracotta Crafts",
            districtId: 6,
            description: "Hand-molded clay figurines and decorative items featuring traditional Bengali motifs. Each piece is individually crafted and fired in traditional kilns.",
            culturalContext: "Bengal's terracotta tradition is ancient, with examples found in temple architecture throughout the region. The craft continues to thrive in rural communities.",
            image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400",
            artisanIds: [1, 2, 3, 4, 5]
        }
    ]
};

// Helper functions
function getDistrictById(id) {
    return sampleData.districts.find(d => d.id === parseInt(id));
}

function getProductById(id) {
    return sampleData.products.find(p => p.id === parseInt(id));
}

function getProductsByDistrictId(districtId) {
    return sampleData.products.filter(p => p.districtId === parseInt(districtId));
}

function getArtisansByIds(artisanIds) {
    return sampleData.artisans.filter(a => artisanIds.includes(a.id));
}

function getArtisanById(id) {
    return sampleData.artisans.find(a => a.id === parseInt(id));
}

function searchContent(query) {
    const lowerQuery = query.toLowerCase();
    const results = {
        districts: [],
        products: []
    };
    
    // Search districts
    sampleData.districts.forEach(district => {
        if (district.name.toLowerCase().includes(lowerQuery) || 
            district.state.toLowerCase().includes(lowerQuery)) {
            results.districts.push(district);
        }
    });
    
    // Search products
    sampleData.products.forEach(product => {
        if (product.name.toLowerCase().includes(lowerQuery) || 
            product.description.toLowerCase().includes(lowerQuery)) {
            const district = getDistrictById(product.districtId);
            results.products.push({
                ...product,
                districtName: district.name
            });
        }
    });
    
    return results;
}

export interface Product {
    id: string;
    nameAr: string;
    nameEn: string;
    descriptionAr: string;
    descriptionEn: string;
    price: number;
    gender: 'men' | 'women' | 'unisex';
    category: string;
    scentType: string;
    rating: number;
    isBestSeller: boolean;
    isNew: boolean;
    image: string;
    video?: string;
    audio?: string;
    notes: {
        topEn: string;
        middleEn: string;
        baseEn: string;
        topAr: string;
        middleAr: string;
        baseAr: string;
    };
}

export const products: Product[] = [
    {
        id: "p1",
        nameAr: "العود الملكي",
        nameEn: "Royal Oud",
        descriptionAr: "عطر شرقي فاخر يجمع بين الأصالة والحداثة، بنفحات العود النادرة.",
        descriptionEn: "A luxurious oriental perfume combining tradition and modernity with rare oud notes.",
        price: 250,
        gender: "men",
        category: "oriental",
        scentType: "woody",
        rating: 4.9,
        isBestSeller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Saffron, Cardamom", middleEn: "Rose, Leather", baseEn: "Oud, Amber",
            topAr: "زعفران، هيل", middleAr: "ورد، جلد", baseAr: "عود، عنبر"
        }
    },
    {
        id: "p2",
        nameAr: "ورد الصحراء",
        nameEn: "Desert Rose",
        descriptionAr: "مزيج ساحر من الورود الدمشقية والمسك، لعطر يليق بالمرأة العصرية.",
        descriptionEn: "A charming blend of Damask roses and musk, a fragrance for the modern woman.",
        price: 180,
        gender: "women",
        category: "french",
        scentType: "floral",
        rating: 4.7,
        isBestSeller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Bergamot, Lychee", middleEn: "Damask Rose, Peony", baseEn: "White Musk, Vanilla",
            topAr: "برغموت، ليتشي", middleAr: "ورد دمشقي، فاوانيا", baseAr: "مسك أبيض، فانيليا"
        }
    },
    {
        id: "p3",
        nameAr: "ليالي العنبر",
        nameEn: "Amber Nights",
        descriptionAr: "دفء العنبر مع لمسات من الفانيليا الدافئة، عطر يناسب الجميع.",
        descriptionEn: "The warmth of amber with touches of warm vanilla, a fragrance suitable for everyone.",
        price: 210,
        gender: "unisex",
        category: "oriental",
        scentType: "vanilla",
        rating: 4.8,
        isBestSeller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Pink Pepper", middleEn: "Amber, Cinnamon", baseEn: "Vanilla, Patchouli",
            topAr: "فلفل وردي", middleAr: "عنبر، قرفة", baseAr: "فانيليا، باتشولي"
        }
    },
    {
        id: "p4",
        nameAr: "سحر الحمضيات",
        nameEn: "Citrus Magic",
        descriptionAr: "انتعاش الحمضيات في زجاجة، لبداية يوم مليئة بالطاقة والحيوية.",
        descriptionEn: "Citrus freshness in a bottle, for an energetic start to your day.",
        price: 150,
        gender: "unisex",
        category: "french",
        scentType: "citrus",
        rating: 4.5,
        isBestSeller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Lemon, Mandarin", middleEn: "Grapefruit, Mint", baseEn: "Cedarwood",
            topAr: "ليمون، يوسفي", middleAr: "جريب فروت، نعناع", baseAr: "خشب الأرز"
        }
    },
    {
        id: "p5",
        nameAr: "بلاك ليدر",
        nameEn: "Black Leather",
        descriptionAr: "عطر رجالي قوي وجريء يعبر عن الثقة المستوحاة من الجلد الفاخر.",
        descriptionEn: "A strong, bold men's fragrance expressing confidence inspired by fine leather.",
        price: 280,
        gender: "men",
        category: "oriental",
        scentType: "leather",
        rating: 4.9,
        isBestSeller: true,
        isNew: true,
        image: "https://images.unsplash.com/photo-1629198728070-5b5840d238cb?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Thyme, Raspberry", middleEn: "Jasmine, Leather", baseEn: "Suede, Amber",
            topAr: "زعتر، توت العليق", middleAr: "ياسمين، جلد", baseAr: "شامواه، عنبر"
        }
    },
    {
        id: "p6",
        nameAr: "زنبق الوادي",
        nameEn: "Lily of the Valley",
        descriptionAr: "عطر رقيق وناعم للنساء، يحمل في طياته رونق الزهور البيضاء.",
        descriptionEn: "A delicate, soft fragrance for women, carrying the elegance of white flowers.",
        price: 190,
        gender: "women",
        category: "french",
        scentType: "floral",
        rating: 4.6,
        isBestSeller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1615592389070-bcc97e0504d3?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Green Leaves", middleEn: "Lily of the Valley", baseEn: "Musk",
            topAr: "أوراق خضراء", middleAr: "زنبق الوادي", baseAr: "مسك"
        }
    },
    {
        id: "p7",
        nameAr: "عود إمبيريال",
        nameEn: "Imperial Oud",
        descriptionAr: "الإمبراطورية العطرية في ذروتها، مزيج مهيب من العود والدخان.",
        descriptionEn: "The olfactory empire at its peak, a majestic blend of oud and smoke.",
        price: 320,
        gender: "unisex",
        category: "oriental",
        scentType: "woody",
        rating: 5.0,
        isBestSeller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1622618991746-afe883658eb3?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Incense", middleEn: "Oud, Vetiver", baseEn: "Sandalwood, Smoke",
            topAr: "بخور", middleAr: "عود، فيتيفير", baseAr: "خشب الصندل، دخان"
        }
    },
    {
        id: "p8",
        nameAr: "همس الليل",
        nameEn: "Night Whisper",
        descriptionAr: "عطر نسائي غامض وجذاب، يجمع بين الفواكه الداكنة والأزهار الليلية.",
        descriptionEn: "A mysterious, attractive women's fragrance, combining dark fruits and night flowers.",
        price: 220,
        gender: "women",
        category: "french",
        scentType: "sweet",
        rating: 4.7,
        isBestSeller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1595535373192-fc89fea49c89?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Blackberry", middleEn: "Night Blooming Jasmine", baseEn: "Patchouli",
            topAr: "توت أسود", middleAr: "ياسمين يزهر ليلاً", baseAr: "باتشولي"
        }
    },
    {
        id: "p9",
        nameAr: "أكوا مارين",
        nameEn: "Aqua Marine",
        descriptionAr: "انتعاش المحيطات وعمقها، عطر رجالي صيفي مناسب لكل يوم.",
        descriptionEn: "Oceanic freshness and depth, a summer men's fragrance for every day.",
        price: 160,
        gender: "men",
        category: "french",
        scentType: "aquatic",
        rating: 4.5,
        isBestSeller: false,
        isNew: false,
        image: "https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Sea salt, Bergamot", middleEn: "Rosemary", baseEn: "Driftwood",
            topAr: "ملح البحر، برغموت", middleAr: "إكليل الجبل", baseAr: "أخشاب طافية"
        }
    },
    {
        id: "p10",
        nameAr: "فانيلا جورماند",
        nameEn: "Vanilla Gourmand",
        descriptionAr: "حلاوة الفانيليا مع الكراميل، عطر لذيذ ودافئ للجنسين.",
        descriptionEn: "Vanilla sweetness with caramel, a delicious, warm unisex fragrance.",
        price: 200,
        gender: "unisex",
        category: "oriental",
        scentType: "vanilla",
        rating: 4.8,
        isBestSeller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Caramel", middleEn: "Bourbon Vanilla", baseEn: "Tonka Bean",
            topAr: "كراميل", middleAr: "فانيليا بوربون", baseAr: "تونكا"
        }
    },
    {
        id: "p11",
        nameAr: "خشب الأرز الأبيض",
        nameEn: "White Cedarwood",
        descriptionAr: "عطر يجسد نقاء الخشب الأبيض مع لمسة من الحمضيات الناعمة.",
        descriptionEn: "A fragrance embodying the purity of white wood with a soft citrus touch.",
        price: 175,
        gender: "men",
        category: "french",
        scentType: "woody",
        rating: 4.4,
        isBestSeller: false,
        isNew: true,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Lemon", middleEn: "White Cedar", baseEn: "White Musk",
            topAr: "ليمون", middleAr: "خشب أرز أبيض", baseAr: "مسك أبيض"
        }
    },
    {
        id: "p12",
        nameAr: "توليب الياسمين",
        nameEn: "Jasmine Tulip",
        descriptionAr: "حديقة غناء من زهور التوليب والياسمين لامرأة مفعمة بالأنوثة.",
        descriptionEn: "A blooming garden of tulips and jasmine for a feminine woman.",
        price: 230,
        gender: "women",
        category: "french",
        scentType: "floral",
        rating: 4.9,
        isBestSeller: true,
        isNew: false,
        image: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?q=80&w=600&auto=format&fit=crop",
        video: "",
        audio: "",
        notes: {
            topEn: "Tulip, Freesia", middleEn: "Jasmine, Ylang-Ylang", baseEn: "Sandalwood",
            topAr: "توليب، فريزيا", middleAr: "ياسمين، إيلنغ", baseAr: "خشب الصندل"
        }
    }
];

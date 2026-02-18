import axios from 'axios';

const api = axios.create({
    baseURL: 'https://www.thecocktaildb.com/api/json/v1/1',
    timeout: 10000,
});

// High-quality spirit bottle images from Unsplash - 10 per category
const spiritImages = {
    Whisky: [
        'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1608885898957-a559228e8749?w=800&q=80',
        'https://images.unsplash.com/photo-1598644027127-59da0a8ea3e1?w=800&q=80',
        'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&q=80'
    ],
    Vodka: [
        'https://images.unsplash.com/photo-1614313511387-1436a4480ebb?w=800&q=80',
        'https://images.unsplash.com/photo-1607622750671-6cd9a99eabd1?w=800&q=80',
        'https://images.unsplash.com/photo-1613063257428-14f1b13c3c00?w=800&q=80',
        'https://images.unsplash.com/photo-1605989251086-52a9027ebb39?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80'
    ],
    Rum: [
        'https://images.unsplash.com/photo-1598644027127-59da0a8ea3e1?w=800&q=80',
        'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&q=80',
        'https://images.unsplash.com/photo-1614313511387-1436a4480ebb?w=800&q=80',
        'https://images.unsplash.com/photo-1608885898957-a559228e8749?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80'
    ],
    Gin: [
        'https://images.unsplash.com/photo-1551538597-40c213898288?w=800&q=80',
        'https://images.unsplash.com/photo-1571066811602-716837d681de?w=800&q=80',
        'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?w=800&q=80',
        'https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80'
    ],
    Tequila: [
        'https://images.unsplash.com/photo-1516535794938-6063878f08cc?w=800&q=80',
        'https://images.unsplash.com/photo-1585956089326-ae174f0846fa?w=800&q=80',
        'https://images.unsplash.com/photo-1617422252420-41a674b0e01f?w=800&q=80',
        'https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80'
    ],
    Cognac: [
        'https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=800&q=80',
        'https://images.unsplash.com/photo-1621873495914-be8deea9e26a?w=800&q=80',
        'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80',
        'https://images.unsplash.com/photo-1619451334482-cbc8e8a156b5?w=800&q=80',
        'https://images.unsplash.com/photo-1574023278981-d19c24bfa7c7?w=800&q=80',
        'https://images.unsplash.com/photo-1602528495420-4ecc81fa34c4?w=800&q=80',
        'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
        'https://images.unsplash.com/photo-1608885898957-a559228e8749?w=800&q=80',
        'https://images.unsplash.com/photo-1598644027127-59da0a8ea3e1?w=800&q=80',
        'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=800&q=80'
    ],
    Wine: [
        'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
        'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80',
        'https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=800&q=80',
        'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=800&q=80',
        'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&q=80',
        'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
        'https://images.unsplash.com/photo-1558001731-0085d0f95ae3?w=800&q=80',
        'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80',
        'https://images.unsplash.com/photo-1516594915307-8f71bcaed832?w=800&q=80',
        'https://images.unsplash.com/photo-1560148218-1a83060f7b32?w=800&q=80'
    ],
    Champagne: [
        'https://images.unsplash.com/photo-1594460753070-432011f07d3f?w=800&q=80',
        'https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=800&q=80',
        'https://images.unsplash.com/photo-1592483648228-b35146a4330c?w=800&q=80',
        'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800&q=80',
        'https://images.unsplash.com/photo-1549918864-48ac978761a4?w=800&q=80',
        'https://images.unsplash.com/photo-1575650772416-279eba687f9a?w=800&q=80',
        'https://images.unsplash.com/photo-1558001731-0085d0f95ae3?w=800&q=80',
        'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80',
        'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
        'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80'
    ]
};

// Spirit categories with 10 premium brands each
const spiritCategories = [
    {
        category: 'Whisky',
        spirits: ['Macallan 18 Year Old', 'Glenfiddich 21', 'Johnnie Walker Blue Label', 'Hibiki 21', 'Yamazaki 18', 'Lagavulin 16', 'Glenlivet 25', 'Balvenie 21', 'Talisker 18', 'Oban 14']
    },
    {
        category: 'Vodka',
        spirits: ['Beluga Gold Line', 'Grey Goose VX', 'Stolichnaya Elit', 'Crystal Head Aurora', 'Absolut Elyx', 'Ketel One', 'Ciroc Ultra Premium', 'Belvedere Unfiltered', 'Russian Standard Gold', 'Chopin Family Reserve']
    },
    {
        category: 'Rum',
        spirits: ['Diplomático Reserva', 'Zacapa XO', 'Mount Gay XO', 'Appleton Estate 21', 'Ron Barceló Imperial', 'Havana Club 15', 'El Dorado 21', 'Plantation XO', 'Flor de Caña 25', 'Kraken Black Spiced']
    },
    {
        category: 'Gin',
        spirits: ['Monkey 47', 'Hendricks Orbium', 'Tanqueray No. Ten', 'The Botanist', 'Bombay Sapphire East', 'Sipsmith London Dry', 'Aviation American', 'Plymouth Original', 'Nolets Silver', 'Ki No Bi Kyoto']
    },
    {
        category: 'Tequila',
        spirits: ['Clase Azul Reposado', 'Don Julio 1942', 'Patrón Gran Piedra', 'Casa Dragones Joven', 'Fortaleza Añejo', 'Casamigos Reposado', 'Herradura Selección', 'El Tesoro Paradiso', 'Avión Reserva 44', 'G4 Tequila Añejo']
    },
    {
        category: 'Cognac',
        spirits: ['Rémy Martin Louis XIII', 'Hennessy X.O', 'Martell Cordon Bleu', 'Courvoisier XO', 'Camus XO Elegance', 'Hine Antique XO', 'Pierre Ferrand Abel', 'Delamain Pale & Dry', 'Frapin Chateau', 'Hardy Noces de Diamant']
    },
    {
        category: 'Wine',
        spirits: ['Château Margaux 2015', 'Opus One 2019', 'Penfolds Grange', 'Dom Pérignon Vintage', 'Château Lafite Rothschild', 'Screaming Eagle', 'Petrus Pomerol', 'Sassicaia 2018', 'Vega Sicilia Único', 'Château Mouton Rothschild']
    },
    {
        category: 'Champagne',
        spirits: ['Krug Grande Cuvée', 'Louis Roederer Cristal', 'Moët & Chandon Grand', 'Veuve Clicquot La Grande', 'Dom Pérignon Rosé', 'Bollinger R.D.', 'Perrier-Jouët Belle Epoque', 'Taittinger Comtes', 'Pol Roger Winston Churchill', 'Ruinart Dom Blanc']
    }
];

export const getProducts = async () => {
    try {
        // Fetch drinks from multiple spirit categories using axios API
        const spiritQueries = ['whisky', 'vodka', 'rum', 'gin', 'tequila', 'brandy', 'wine', 'champagne'];
        const allSpirits = [];
        let id = 1;

        // Fetch from TheCocktailDB API for each spirit type
        for (let i = 0; i < spiritCategories.length; i++) {
            const cat = spiritCategories[i];
            const query = spiritQueries[i];

            try {
                // Use axios to search for drinks
                const response = await api.get(`/search.php?s=${query}`);
                const drinks = response.data.drinks || [];

                // Take up to 10 drinks from API response
                const drinkSlice = drinks.slice(0, 10);
                const categoryImages = spiritImages[cat.category] || spiritImages.Whisky;

                drinkSlice.forEach((drink, spiritIndex) => {
                    const isPremium = spiritIndex < 2; // First 2 are premium

                    allSpirits.push({
                        id: id++,
                        name: drink.strDrink || cat.spirits[spiritIndex],
                        image: categoryImages[spiritIndex % categoryImages.length],
                        category: cat.category,
                        price: isPremium
                            ? Math.floor(Math.random() * (3000 - 800 + 1)) + 800
                            : Math.floor(Math.random() * (500 - 50 + 1)) + 50,
                        description: isPremium
                            ? `A rare and exceptional ${cat.category.toLowerCase()} from our exclusive reserve. Expertly crafted and aged to perfection.`
                            : `A premium ${cat.category.toLowerCase()} known for its exceptional quality and refined taste.`,
                        isPremium: isPremium
                    });
                });

                // If API didn't return enough, add from our predefined list
                if (drinkSlice.length < 10) {
                    for (let j = drinkSlice.length; j < 10; j++) {
                        const isPremium = j < 2;
                        allSpirits.push({
                            id: id++,
                            name: cat.spirits[j] || `Premium ${cat.category} ${j + 1}`,
                            image: categoryImages[j % categoryImages.length],
                            category: cat.category,
                            price: isPremium
                                ? Math.floor(Math.random() * (3000 - 800 + 1)) + 800
                                : Math.floor(Math.random() * (500 - 50 + 1)) + 50,
                            description: `A premium ${cat.category.toLowerCase()} known for its exceptional quality and refined taste.`,
                            isPremium: isPremium
                        });
                    }
                }
            } catch (err) {
                // If API fails for this category, use predefined data with all 10 spirits
                const categoryImages = spiritImages[cat.category] || spiritImages.Whisky;
                cat.spirits.forEach((spirit, spiritIndex) => {
                    const isPremium = spiritIndex < 2;
                    allSpirits.push({
                        id: id++,
                        name: spirit,
                        image: categoryImages[spiritIndex % categoryImages.length],
                        category: cat.category,
                        price: isPremium
                            ? Math.floor(Math.random() * (3000 - 800 + 1)) + 800
                            : Math.floor(Math.random() * (500 - 50 + 1)) + 50,
                        description: isPremium
                            ? `A rare and exceptional ${cat.category.toLowerCase()} from our exclusive reserve.`
                            : `A premium ${cat.category.toLowerCase()} with refined taste.`,
                        isPremium: isPremium
                    });
                });
            }
        }

        return allSpirits;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

export default api;

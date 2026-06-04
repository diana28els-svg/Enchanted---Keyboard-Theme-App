import { create } from 'zustand'

const CATEGORIES = [
  {
    name: 'Neon',
    icon: '⚡',
    description: 'Vibrant electric neon glows',
    class: 'neon',
    isPremium: false,
    themes: [
      'Cyan Dream', 'Pink Pulse', 'Magenta Rush', 'Electric Blue', 'Neon Green',
      'Purple Storm', 'Yellow Flash', 'Orange Glow', 'Red Alert', 'Neon Mix',
      'Acid Trip', 'Neon Lights', 'City Nights', 'Glow Up', 'Rave Mode',
      'Neon Grid', 'Retro Neon', 'Tech Vibes', 'Cyber Punk', 'Neon Rain',
      'Neon Sunset', 'Neon Dawn', 'Neon Wave', 'Neon Fire', 'Neon Ice',
      'Neon Forest', 'Neon Ocean', 'Neon Galaxy'
    ].map((name, i) => ({ id: `neon-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Glitter Beach',
    icon: '✨',
    description: 'Sparkling beach & moonlit glitter',
    class: 'glitter',
    isPremium: false,
    themes: [
      'Golden Sand', 'Moonlit Water', 'Beach Sparkle', 'Ocean Glitter', 'Sunrise Shimmer',
      'Sunset Glow', 'Starlight', 'Diamond Dust', 'Crystal Clear', 'Shimmer Effect',
      'Sparkle Bomb', 'Glitter Rush', 'Rainbow Sparkle', 'Silver Dream', 'Gold Rush',
      'Platinum Shine', 'Pearl Essence', 'Glitter Party', 'Glitter Fest', 'Glitter Pop',
      'Magical Sparkle', 'Fairy Dust', 'Glitter Storm', 'Glitter Wave', 'Glitter Rain',
      'Glitter Fire', 'Glitter Ice', 'Glitter Galaxy'
    ].map((name, i) => ({ id: `glitter-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Marble',
    icon: '🪨',
    description: 'Elegant marble textures',
    class: 'marble',
    isPremium: false,
    themes: [
      'White Marble', 'Black Marble', 'Gray Marble', 'Pink Marble', 'Blue Marble',
      'Green Marble', 'Gold Marble', 'Rose Marble', 'Sage Marble', 'Charcoal Marble',
      'Ivory Marble', 'Slate Marble', 'Veined Marble', 'Polished Stone', 'Marble Art',
      'Marble Dream', 'Marble Luxury', 'Marble Elegance', 'Marble Bliss', 'Marble Zen',
      'Marble Flow', 'Marble Swirl', 'Marble Essence', 'Marble Supreme', 'Marble Classic',
      'Marble Modern', 'Marble Vintage', 'Marble Forever'
    ].map((name, i) => ({ id: `marble-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Halloween',
    icon: '🎃',
    description: 'Jason Voorhees & Michael Myers',
    class: 'halloween',
    isPremium: true,
    themes: [
      'Jason Voorhees', 'Michael Myers', 'Spooky Night', 'Ghost Vibes', 'Zombie Mode',
      'Vampire Kiss', 'Werewolf', 'Mummy Curse', 'Skeleton Crew', 'Haunted House',
      'Witches Brew', 'Black Magic', 'Dark Forest', 'Cemetery Walk', 'Pumpkin Patch',
      'Trick or Treat', 'Haunted Mansion', 'Creepy Crawly', 'Spooky Season', 'Monster Mash',
      'Freaky Chic', 'Halloween Night', 'Costume Party', 'Fright Fest', 'Boo Mode',
      'Spooky Scary', 'Halloween Vibes', 'Eerie', 'Creep It Real'
    ].slice(0, 28).map((name, i) => ({ id: `halloween-${i}`, name, isPremium: true }))
  },
  {
    name: 'Holidays',
    icon: '🎄',
    description: 'Festive holiday celebrations',
    class: 'holidays',
    isPremium: false,
    themes: [
      'Christmas Magic', 'Winter Wonder', 'Snowy Day', 'Santa Mode', 'New Year',
      'Valentine Love', 'Easter Eggs', 'Summer Vibes', 'Thanksgiving', 'Hanukkah',
      'Diwali Lights', 'Ramadan', 'Chinese New Year', 'Lunar Festival', 'Holiday Cheer',
      'Festive Lights', 'Merry & Bright', 'Jingle Bells', 'Noel Spirit', 'Holly Jolly',
      'Frosty Flake', 'Yuletide', 'Winter Wonderland', 'Holiday Glow', 'Celebrations',
      'Party Mode', 'Festival Fun', 'Happy Holidays'
    ].map((name, i) => ({ id: `holidays-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'South Africa',
    icon: '🇿🇦',
    description: 'Iconic SA quotes & vibes',
    class: 'south-africa',
    isPremium: false,
    themes: [
      'Ons gaan nou braai!', 'Lekker bru!', 'Aweh!', 'Ubuntu', 'Amandla!',
      'Howzit?', 'Just Now', 'Shebeen Queen', 'Mandela Spirit', 'Rainbow Nation',
      'Springbok Pride', 'SA Forever', 'Township Vibes', 'Safari Soul', 'Kruger Magic',
      'Cape Town Vibes', 'Durban Beats', 'Joburg Energy', 'Garden Route', 'Wild Coast',
      'Southern Cross', 'Apartheid Overcome', 'Freedom', 'Unity', 'Heritage Day',
      'African Pride', 'Ubuntu Love', 'SA Strength'
    ].map((name, i) => ({ id: `sa-${i}`, name, isPremium: Math.random() > 0.7 }))
  },
  {
    name: '4K Ultra HD',
    icon: '📺',
    description: 'Crystal clear 4K resolution',
    class: '4k',
    isPremium: true,
    themes: [
      '4K Paradise', 'Ultra Vision', 'Crystal Clear', '4K Dreams', 'Premium Quality',
      '4K Nature', '4K City', '4K Sunset', '4K Ocean', '4K Sky',
      '4K Forest', '4K Mountain', '4K Desert', '4K Arctic', '4K Tropical',
      '4K Urban', '4K Rural', '4K Abstract', '4K Geometric', '4K Minimalist',
      '4K Maximalist', '4K Cinematic', '4K Stunning', '4K Breathtaking', '4K Gorgeous',
      '4K Magnificent', '4K Spectacular', '4K Supreme'
    ].map((name, i) => ({ id: `4k-${i}`, name, isPremium: true }))
  },
  {
    name: '3D & CGI',
    icon: '🎮',
    description: 'Stunning 3D rendered art',
    class: '3d',
    isPremium: true,
    themes: [
      '3D Paradise', 'CGI Worlds', 'Digital Art', '3D Dreams', 'Render Magic',
      '3D Space', '3D Abstract', '3D Geometry', '3D Morphing', '3D Wave',
      '3D Particle', '3D Liquid', '3D Fire', '3D Ice', '3D Earth',
      '3D Mars', '3D Moon', '3D Stars', '3D Nebula', '3D Portal',
      '3D Matrix', '3D Metaverse', '3D Future', '3D Cyber', '3D Digital',
      '3D Fantasy', '3D Reality', '3D Vision'
    ].map((name, i) => ({ id: `3d-${i}`, name, isPremium: true }))
  },
  {
    name: 'Cottagecore',
    icon: '🌻',
    description: 'Rustic countryside vibes',
    class: 'cottagecore',
    isPremium: false,
    themes: [
      'Cottage Vibes', 'Wildflower', 'Forest Path', 'Garden Gate', 'Barn Doors',
      'Sunflower Field', 'Honey Bee', 'Picnic Time', 'Country Roads', 'Farm Fresh',
      'Harvest Moon', 'Hay Bale', 'Wildwood', 'Nature Walk', 'Cottage Chic',
      'Rustic Charm', 'Country Living', 'Farmyard', 'Vineyard', 'Orchard Bliss',
      'Garden Bloom', 'Forest Romance', 'Countryside Love', 'Cottage Dreams', 'Rural Peace',
      'Nature\'s Gift', 'Pastoral', 'Countryside'
    ].map((name, i) => ({ id: `cottage-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Dark Academia',
    icon: '📚',
    description: 'Moody scholarly elegance',
    class: 'dark-academia',
    isPremium: false,
    themes: [
      'Library Vibes', 'Ancient Texts', 'Scholarly', 'Gothic Academy', 'Book Lover',
      'Ink & Paper', 'Vintage Books', 'Academic Mode', 'Wisdom Seeker', 'Literary Genius',
      'Philosopher', 'Detective Mode', 'Mystery Solved', 'Secret Society', 'Midnight Study',
      'Candle Lit', 'Velvet Robes', 'Gold Trim', 'Dark Halls', 'Academia Life',
      'Intellectual', 'Deep Thoughts', 'Knowledge Power', 'Scholarly Bliss', 'Dark Aesthetic',
      'Moody Vibes', 'Academic Excellence', 'The Scholars'
    ].map((name, i) => ({ id: `academia-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Y2K',
    icon: '📱',
    description: 'Early 2000s nostalgia',
    class: 'y2k',
    isPremium: false,
    themes: [
      'Y2K Baby', 'Flip Phone Era', 'Low-Rise', 'Bedazzled', 'Butterfly Clips',
      'Hot Pink', 'Crimped Hair', 'Baby Tee', 'Velour Vibes', 'Paris Hilton',
      'Trucker Hats', 'Frosted Tips', 'Cyber Goth', 'Bling Bling', 'Tech Chic',
      'Retro Futurism', 'Digital Love', 'Pixel Dreams', 'AIM Away', 'MySpace Vibe',
      'Ringtone Mode', 'Limewire Energy', 'iPod Era', 'Screen Phone', 'Early Internet',
      'Throwback', 'Nostalgic', 'Y2K Forever'
    ].map((name, i) => ({ id: `y2k-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Space & Galaxy',
    icon: '🌌',
    description: 'Cosmic celestial wonders',
    class: 'space',
    isPremium: true,
    themes: [
      'Galaxy Quest', 'Starfield', 'Black Hole', 'Supernova', 'Nebula Cloud',
      'Asteroid Field', 'Moon Base', 'Mars Colony', 'Venus Glow', 'Jupiter Storm',
      'Saturn Rings', 'Comet Trail', 'Solar Flare', 'Cosmic Ray', 'UFO Mode',
      'Alien World', 'Space Station', 'Void', 'Cosmic Love', 'Star Dust',
      'Celestial', 'Zodiac', 'Constellation', 'Milky Way', 'Universe',
      'Outer Space', 'Cosmic Energy', 'Interstellar'
    ].map((name, i) => ({ id: `space-${i}`, name, isPremium: true }))
  },
  {
    name: 'Pastel Dreams',
    icon: '🌸',
    description: 'Soft dreamy pastels',
    class: 'pastel',
    isPremium: false,
    themes: [
      'Soft Pink', 'Baby Blue', 'Mint Green', 'Lavender', 'Peach',
      'Blush', 'Cloud White', 'Dreamy', 'Soft Glow', 'Pastel Sky',
      'Candy Sweet', 'Cotton Candy', 'Ice Cream', 'Macaron', 'Sugar Rush',
      'Sweet Dreams', 'Soft Vibes', 'Gentle Soul', 'Calm Spirit', 'Peace',
      'Serenity', 'Harmony', 'Bliss', 'Soft Focus', 'Pastel Paradise',
      'Romantic', 'Soft Essence', 'Dreamy Vibes'
    ].map((name, i) => ({ id: `pastel-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Beach Vibes',
    icon: '🏖️',
    description: 'Tropical coastal paradise',
    class: 'beach',
    isPremium: false,
    themes: [
      'Sandy Shore', 'Ocean Waves', 'Sunrise Beach', 'Sunset Beach', 'Tropical Paradise',
      'Coconut Tree', 'Palm Breeze', 'Surfing Mode', 'Beach Bar', 'Tiki Time',
      'Luau Party', 'Island Life', 'Vacation Vibes', 'Sun & Sand', 'Water Sports',
      'Beach Ball', 'Flip Flop', 'Sunscreen', 'Beach Tan', 'Coastal Love',
      'Seaside', 'Beachfront', 'Ocean Dreams', 'Summer Heat', 'Wave Rider',
      'Beach Bum', 'Coastal Bliss', 'Paradise Found'
    ].map((name, i) => ({ id: `beach-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Butterfly Magic',
    icon: '🦋',
    description: 'Elegant butterfly gardens',
    class: 'butterfly',
    isPremium: false,
    themes: [
      'Monarch Wings', 'Swallowtail', 'Painted Lady', 'Blue Morpho', 'Butterfly Garden',
      'Transformation', 'Flutter Motion', 'Wing Patterns', 'Chrysalis', 'Metamorphosis',
      'Flight Path', 'Garden Wings', 'Flower Dance', 'Butterfly Kiss', 'Delicate Beauty',
      'Nature\'s Art', 'Wing Colors', 'Butterfly Swarm', 'Garden Magic', 'Butterfly Love',
      'Flutter Fest', 'Winged Wonder', 'Graceful Flight', 'Butterfly Bliss', 'Enchanted Garden',
      'Butterfly Dreams', 'Elegant Wings', 'Butterfly Spirit'
    ].map((name, i) => ({ id: `butterfly-${i}`, name, isPremium: Math.random() > 0.8 }))
  },
  {
    name: 'Luxury Gold',
    icon: '💎',
    description: 'Premium golden elegance',
    class: 'luxury',
    isPremium: true,
    themes: [
      'Gold Rush', 'Golden Hour', 'Luxury Life', 'Diamond Shine', 'Platinum',
      'Pearl Essence', 'Rose Gold', 'Champagne', 'Crystal Clear', 'VIP Mode',
      'Premium Class', 'Exclusive', 'Sophisticated', 'Elegant', 'Lavish',
      'Opulent', 'Prestige', 'First Class', 'Top Tier', 'Elite',
      'Royal', 'Majestic', 'Regal', 'Supreme', 'Wealth',
      'Prosperity', 'Luxury Vibes', 'Golden Paradise'
    ].map((name, i) => ({ id: `luxury-${i}`, name, isPremium: true }))
  }
]

export const useThemeStore = create((set) => ({
  categories: [],
  selectedTheme: null,
  
  initializeThemes: () => {
    set({ categories: CATEGORIES })
  },
  
  selectTheme: (theme) => {
    set({ selectedTheme: theme })
  },
  
  getTotalThemeCount: () => {
    return CATEGORIES.reduce((acc, cat) => acc + cat.themes.length, 0)
  }
}))

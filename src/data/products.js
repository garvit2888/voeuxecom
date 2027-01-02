export const CATEGORIES = [
  { id: 'android-players', name: 'Android Players', icon: 'Tv', count: 4, description: '', image: '/images/android_player_1.png' },
  { id: 'speakers-soundbars', name: 'Speakers & Soundbars', icon: 'Speaker', count: 1, description: '', image: '/images/soundbar_1.png' },
  { id: 'car-speakers', name: 'Car Speakers', icon: 'Volume2', count: 2, description: '', image: '/images/voeux_svx001_coaxial_speakers.png' },
  { id: 'amplifiers', name: 'Car Amplifiers', icon: 'Zap', count: 1, description: '', image: '/images/voeux_amp_board.jpg' },
  { id: 'subwoofers', name: 'Subwoofers', icon: 'Speaker', count: 1, description: 'Deep, powerful bass for every car.', image: '/images/voeux_subwoofer_und001_hero.jpg',
    subcategories: [
      { id: 'underseat-subwoofer', name: 'Underseat Subwoofer' }
    ]
  },
  { id: 'bundles', name: 'Combo Bundles', icon: 'Package', count: 3, description: 'Complete car audio packages at unbeatable prices.', image: '/images/bundle_x80.png' },
];

const RAW_PRODUCTS = [
  {
    id: 'voeux-x80-dual-knob',
    name: 'Voeux X80 Diamond Premium Android Car Stereo (4GB+64GB)',
    category: 'android-players',
    price: 8899,
    originalPrice: 39999,
    flipkartUrl: 'https://www.flipkart.com/voeux-premium-x80-series-dual-knob-10-1-android-stereo-ahd-camera-4gb-64gb-car/p/itmac82d9bb03bba?pid=CDPHJTY3R9RNTTGT&lid=LSTCDPHJTY3R9RNTTGTBOXXMT&marketplace=FLIPKART&q=voeux+x80+car+android+&store=1mt%2Feoe%2Fwmk&srno=s_1_3&otracker=search&otracker1=search&fm=Search&iid=2aaf1827-5f94-4422-ba51-05a289f2cd6f.CDPHJTY3R9RNTTGT.SEARCH&ppt=sp&ppn=sp&ssid=mbc2lmau3k0000001785990213559&qH=e7e33053e446ca94&ov_redirect=true&ov_redirect=true',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_x80_stereo.jpg',
    featuresBannerImage: '/images/x80_product_features.jpg',
    gallery: [
      '/images/voeux_x80_stereo.jpg',
      '/images/voeux_x80_gallery_1.jpg',
      '/images/voeux_x80_gallery_2.jpg',
      '/images/voeux_x80_gallery_3.jpg'
    ],
    unboxingVideo: '/videos/voeux_x80_dual_knob_unboxing.mp4',
    shortSpecs: [
      '10.1" IPS Touchscreen Display',
      '4GB RAM + 64GB Storage',
      'Dual Knob Premium Design',
      'AHD Camera Not Included',
      'Built-in Bluetooth, Wi-Fi & GPS'
    ],
    fullSpecs: {
      'Display Size': '10.1 Inch IPS High-Definition Touchscreen',
      'RAM & Storage': '4GB RAM + 64GB Storage',
      'Design': 'Dual Knob Premium Design',
      'Preset Tuner': '3Bands * 6Stations',
      'FM Frequency Range': '87.5-108.0 MHz',
      'AM Frequency Range': '530-1710 kHz',
      'Number of FM Channels': '18',
      'Number of AM Channels': '12',
      'Steering Wheel Controls': 'Yes',
      'Mounting Frame': 'No',
      'In The Box': '1 Voeux Android Car Media Player Unit, 1 Power Cable Harness, 1 GPS Antenna (AHD Camera Not Included)',
      'Connectivity': 'Built-in Bluetooth, Wi-Fi & GPS, USB, AUX',
      'Fitment': 'Double DIN Universal Fit',
      'Warranty Summary': '1 Year Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email the customer support. The product will be repaired or replaced at the nearest service center or picked up for service.'
    },
    compatibility: ['Hyundai Creta', 'Maruti Swift', 'Tata Nexon', 'Kia Seltos', 'Mahindra Thar', 'Honda City', 'Universal Double DIN Fit'],
    description: 'Voeux X80 Diamond Premium Android Car Stereo (4GB+64GB). Upgrade your driving experience with the Voeux X80 Diamond, a premium 10.1-inch Android car multimedia system designed for performance, clarity, and seamless connectivity. Powered by a fast and stable Android platform with 4GB RAM and 64GB internal storage, this system ensures smooth multitasking, lag-free navigation, and ample space for apps, music, and videos. Featuring a high-resolution IPS touchscreen display, the X80 Diamond delivers vibrant visuals, sharp contrast, and excellent visibility in all lighting conditions. The stylish dual-knob design adds a premium feel while providing precise control for volume and media settings. Supports reverse parking cameras (AHD camera not included). Enjoy built-in Bluetooth for hands-free calling and music streaming, Wi-Fi support for online apps, GPS navigation for real-time directions, and USB connectivity for external media. Designed as a Double DIN unit, the X80 Diamond is compatible with most cars and offers a sleek, modern dashboard upgrade. Whether you are commuting or on a long drive, this advanced Android car stereo brings entertainment, safety, and convenience together in one powerful package.',
    features: [
      '10.1-inch IPS Touchscreen Display',
      'Android System with 4GB RAM + 64GB Storage',
      'Dual Knob Premium Design',
      'AHD Camera Not Included',
      'Built-in Bluetooth, Wi-Fi & GPS',
      'Double DIN Universal Fit'
    ],
    reviews: [],
    launchDate: '2026-08-01',
    stock: 30
  },
  {
    id: 'voeux-160w-separable-soundbar',
    name: 'VOEUX® 160W 2-in-1 Separable Bluetooth Soundbar with Subwoofer',
    category: 'speakers-soundbars',
    price: 5149,
    originalPrice: 14999,
    flipkartUrl: 'https://www.flipkart.com/voeux-soundbar-subwoofer-160w-2-1-ch-separable-sound-bars-tv-bluetooth-160-w/p/itm4294462c83a41?pid=ACCHPUQGNGPGWXYW&lid=LSTACCHPUQGNGPGWXYWCRCL40&marketplace=FLIPKART&q=voeux+soundbar&store=0pm%2F0o7&srno=s_1_2&otracker=search&otracker1=search&fm=Search&iid=cef8a751-169c-4bb9-9ebe-de31bdff0e3e.ACCHPUQGNGPGWXYW.SEARCH&ppt=sp&ppn=sp&ssid=fuo1nr9shc0000001786092907106&qH=d13a7ab8b9861c45&ov_redirect=true&ov_redirect=true',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_soundbar_main.jpg',
    gallery: [
      '/images/voeux_soundbar_main.jpg',
      '/images/voeux_soundbar_gallery_1.jpg',
      '/images/voeux_soundbar_gallery_2.png',
      '/images/voeux_soundbar_gallery_3.png',
      '/images/voeux_soundbar_gallery_4.png'
    ],
    shortSpecs: ['160W Peak Power', '2-in-1 Separable Design', '2.1 CH Subwoofer', 'Bluetooth 5.0 & HDMI ARC'],
    fullSpecs: {
      'Power Output': '160 Watts RMS Sound Pressure',
      'Design': '2-in-1 Convertible Dual Tower & Horizontal Bar',
      'Audio System': '2.1 Channel with External Bass Subwoofer',
      'Connectivity': 'Bluetooth 5.0, HDMI ARC, Optical, Aux 3.5mm, Coaxial, USB',
      'Sound Modes': '3D Surround Sound, 10 Sound Effects Presets',
      'Warranty': '1 Year VOEUX Warranty'
    },
    compatibility: ['Smart TVs, Home Theater & Car 12V/220V Audio Systems'],
    description: 'The ultimate versatile 160W soundbar. Features a 2-in-1 separable design that transforms from a single sleek horizontal soundbar into twin vertical tower speakers with a powerful dedicated subwoofer.',
    features: [
      '2-in-1 convertible design: Use as horizontal soundbar or dual tower speakers',
      'Dedicated external subwoofer for punchy deep bass',
      'Bluetooth 5.0, HDMI ARC, Optical, and AUX input support',
      '3D Surround sound engine with 10 equalizer sound effect presets'
    ],
    reviews: [],
    launchDate: '2026-07-28',
    stock: 25
  },
  {
    id: 'voeux-150w-amp-board',
    name: 'VOEUX® AMP Board 150W Mono Class AB Car Amplifier',
    category: 'amplifiers',
    price: 1299,
    originalPrice: 3999,
    flipkartUrl: 'https://www.flipkart.com/voeux-amp-board-150w-mono-class-ab-car-amplifier-basstube-speakers/p/itmebeda47843344?pid=CREHH5Z4QNUBCBYY&lid=LSTCREHH5Z4QNUBCBYYVWXX3I&marketplace=FLIPKART&q=voeux+amp&store=search.flipkart.com&srno=s_1_3&otracker=search&otracker1=search&fm=Search&iid=952cf111-113b-4923-b85b-0dddc068340d.CREHH5Z4QNUBCBYY.SEARCH&ppt=sp&ppn=sp&ssid=41o15klz8w0000001786093003243&qH=0e7be7efc0526a5b&ov_redirect=true&ov_redirect=true',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_amp_board.jpg',
    gallery: [
      '/images/voeux_amp_board.jpg',
      '/images/voeux_amp_gallery_1.jpg',
      '/images/voeux_amp_gallery_2.jpg'
    ],
    shortSpecs: ['150W RMS Mono Output', 'Class AB Analog Circuit', 'Bass Crossover Control', '12V 25A Fuse Protected'],
    fullSpecs: {
      'Power Output': '150 Watts RMS Max Sound Pressure',
      'Circuit Architecture': 'High-Efficiency Mono Class AB Analog Amplifier Board',
      'Frequency Control': 'Variable Crossover (40Hz - 200Hz) & Volume Gain Knobs',
      'Input Modes': 'RCA Audio In/Out, High Level Input, 3.5mm MP3 Aux',
      'Protection': '25A Heavy Duty Blade Fuse, Heat-sink Thermal Protection',
      'Warranty': '1 Year VOEUX Warranty'
    },
    compatibility: ['Car Basstubes, Subwoofers & High-Output Door Speakers (12V System)'],
    description: 'High-performance 150W Mono Class AB car amplifier board. Designed for driving basstubes and subwoofers with deep punchy bass, featuring built-in crossover controls, gain adjustment, and 25A fuse safety.',
    features: [
      'High-efficiency Class AB mono circuit for clean, low-distortion bass response',
      'Variable crossover frequency control (40Hz - 200Hz)',
      'Multiple inputs: RCA, High-level speaker input, and 3.5mm Aux',
      'Built-in 25A fuse and aluminum heatsink chassis for cool operation'
    ],
    reviews: [],
    launchDate: '2026-08-02',
    stock: 40
  },
  {
    id: 'voeux-hyperdrive-lite-9',
    name: 'Voeux Android 10.1" Dual Knob Piano Buttons (4GB/64GB) Android Car Multimedia Player Car Stereo (Double Din) with Apple CarPlay & Android Auto',
    category: 'android-players',
    price: 8999,
    originalPrice: 39999,
    flipkartUrl: 'https://www.flipkart.com/voeux-android-10-1-dual-knob-piano-buttons-4gb-64gb-car-multimedia-player-stereo/p/itm4f6bce63370ea?pid=CDPHJ9ARWNKNAHCJ&lid=LSTCDPHJ9ARWNKNAHCJITYXYO&marketplace=FLIPKART&q=voeux+piano+dual+knob+&store=search.flipkart.com&srno=s_1_3&otracker=search&otracker1=search&fm=Search&iid=5363074a-e955-46d7-b64f-d87734da1a22.CDPHJ9ARWNKNAHCJ.SEARCH&ppt=sp&ppn=sp&ssid=bx1j33hn280000001786093465039&qH=8c13c5ea026e2c9a&ov_redirect=true&ov_redirect=true',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_dual_knob_piano_hero.jpg',
    featuresBannerImage: '/images/dual_knob_piano_features.jpg',
    gallery: [
      '/images/voeux_dual_knob_piano_hero.jpg',
      '/images/voeux_x80_gallery_2.jpg',
      '/images/voeux_x80_gallery_3.jpg'
    ],
    unboxingVideo: '/videos/voeux_dual_knob_piano_unboxing.mp4',
    shortSpecs: [
      '10.1 Inch QLED Touchscreen Display',
      'Dual Knob & Piano Buttons Design',
      '4GB RAM + 64GB Storage',
      'AHD Rear View Camera Included',
      'Apple CarPlay & Android Auto',
      'Double DIN Universal Fit'
    ],
    fullSpecs: {
      'Brand & Model': 'Voeux - Android 10.1" Dual Knob Piano Buttons (4GB/64GB)',
      'Type & Fitment': 'Audio & Video, Double DIN Universal For Car',
      'Display Features': '10.1 Inch QLED Touchscreen Display (Full Colour, ID3 Tag Display, Display Off)',
      'Storage Features': '4GB RAM + 64GB Built-in Memory',
      'Preset Tuner': '3Bands * 6Stations',
      'FM Frequency Range': '87.5-108.0 MHz (18 FM Channels)',
      'AM Frequency Range': '530-1710 kHz (12 AM Channels)',
      'Steering Wheel Controls': 'Yes',
      'Mounting Frame': 'No',
      'In the Box': '1 Voeux Android Car Media Player Unit, 1 Power Cable Harness, 1 GPS Antenna, 1 AHD Camera',
      'Audio & Power': 'MOSFET 50W x 4 (240W Max Output Power, 12V DC Requirement)',
      'Built-in Equaliser': 'Normal, Pop, Jazz, Classical, Flat, User (Balance Control, Bass Boost, Treble, Loudness)',
      'RCA Outputs': '4V RCA (Front, Rear, Subwoofer), 4V Sub-woofer Pre-amp (Digital Optical Out: No)',
      'Supported Formats': 'Audio: AAC, MP3, iTunes, WAV, WMA | Video: MP4, AVI, MKV, MOV, WMV, FLV | Picture: JPEG, JPG, GIF, PNG, BMP',
      'GUI & Convenience': '3D Graphical User Interface, Android Auto, Apple CarPlay, GPS Navigation, MirrorLink, iOS Connectivity, HD Radio, Touchscreen, Siri Eyes Free Control',
      'Connectivity': 'Bluetooth 5.0, AUX, Wi-Fi, USB',
      'Dimensions': 'Width: 32 cm | Height: 40 cm | Depth: 7 cm | Weight: 2 kg',
      'Warranty Summary': '1 Year Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email the customer support. The product will be repaired or replaced at the nearest service center or picked up for service.'
    },
    compatibility: ['Universal Double DIN Fit For All Car Models'],
    description: 'Voeux Android 10.1" Dual Knob Piano Buttons (4GB/64GB) Android Car Multimedia Player Car Stereo (Double Din) with Apple CarPlay & Android Auto. Features 10.1 Inch QLED Touchscreen Display, Dual Knob & Piano Buttons design, included AHD camera, Bluetooth 5.0, Wi-Fi, GPS navigation, and 240W max output power.',
    features: [
      '10.1 Inch QLED Touchscreen Display',
      'Dual knob & Piano Buttons design',
      'AHD Camera included',
      'Android Auto & Apple CarPlay support',
      '4GB RAM + 64GB Built-in Memory',
      'Bluetooth 5.0, AUX, Wi-Fi & USB Connectivity',
      'Double DIN Universal Fitment'
    ],
    reviews: [],
    launchDate: '2026-08-05',
    stock: 30
  },
  {
    id: 'voeux-carbon-black-ts7-4-64',
    name: 'Voeux Android 4+64GB, 6th Gen, 4 Core Car Stereo with Apple CarPlay & Android Auto',
    category: 'android-players',
    price: 7999,
    originalPrice: 24999,
    flipkartUrl: 'https://www.flipkart.com/search?q=VOEUX+car+electronics',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_ts7_9inch_hero.jpg',
    featuresBannerImage: '/images/ts7_product_features.jpg',
    gallery: [
      '/images/voeux_ts7_9inch_hero.jpg',
      '/images/voeux_carbon_black_ts7.jpg',
      '/images/voeux_ts7_9inch_features.jpg',
      '/images/voeux_ts7_9inch_themes.jpg',
      '/images/voeux_ts7_9inch_warranty.jpg',
      '/images/voeux_ts7_9inch_in_the_box.jpg'
    ],
    unboxingVideo: '/videos/voeux_ts7_9inch_unboxing.mp4',
    shortSpecs: [
      '9 Inch QLED Touchscreen Display',
      '4GB RAM + 64GB Storage (TS7 4-Core)',
      'Wireless Apple CarPlay & Android Auto',
      'AHD Reverse Camera Included',
      'Preset Tuner (FM 87.5-108MHz, AM 530-1710kHz)',
      'Universal Double DIN Fit'
    ],
    fullSpecs: {
      'Brand': 'Voeux',
      'Model Number': 'CARBON BLACK Series Android TS7 4+64GB*, 6th Gen, 4 Core',
      'Type': 'Audio & Video Double DIN',
      'Display Features': '9 Inch QLED Touchscreen Display (Full Colour, ID3 Tag Display, Display Off)',
      'Storage Features': '4GB RAM + 64GB Storage (32GB Built-in Memory)',
      'Technology Used': 'TS7 6th Gen 4-Core Processor',
      'Connectivity Features': 'Bluetooth 5, AUX, Wi-Fi, USB, GPS Navigation',
      'Convenience Features': 'Android Auto, Apple CarPlay, GPS Navigation, MirrorLink, iOS Connectivity, HD Radio, Touchscreen, Siri Eyes Free Control',
      'Tuner Features': 'Preset Tuner 3Bands * 6Stations (FM: 87.5-108.0 MHz, AM: 530-1710 kHz, 18 FM & 12 AM Channels)',
      'Body & Design Features': 'Steering Wheel Controls: Yes | Mounting Frame: No',
      'In the Box': '1 car media player with 1 Remote, AHD Rear Camera, GPS Antenna & Wiring Harness',
      'Power Features': 'MOSFET Output Power 50W x 4 (200 W Maximum Output Power, 12V DC)',
      'Audio Features': 'AAC, MP3, iTunes, WAV, WMA | Built-in Equaliser: Normal, Pop, Jazz, Classical, Flat, User (Balance Control, Bass Boost, Treble Control, Loudness Control)',
      'Video Features': 'Supported Video: MP4, AVI, MKV, MOV, WMV, FLV | Picture: JPEG, JPG, GIF, PNG, BMP (3D GUI Type)',
      'Dimensions': 'Width: 25.5 cm | Height: 13.5 cm | Depth: 6.5 cm | Weight: 1 kg',
      'RCA Output': '4 V RCA Output (Front, Rear, Subwoofer), 4 V Sub-woofer Pre-amp (Digital Optical Out: No)',
      'Vehicle Compatibility': 'Universal For Car (Double DIN)',
      'Warranty Summary': '1 Year Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email customer support. Product will be repaired or replaced.'
    },
    compatibility: ['Universal For Car (Double DIN)'],
    description: 'VOEUX® CARBON BLACK Series Android TS7 4+64GB*, 6th Gen, 4 Core Car Stereo with Apple CarPlay & Android Auto. Features a crystal-clear 9-inch QLED Touchscreen Display with 3D Graphical User Interface, fast 4-Core processor with 4GB RAM and 64GB storage. Comes complete with AHD Reverse Camera, Preset Radio Tuner (FM/AM), MOSFET 200W max power output, built-in equalizer, steering wheel controls compatibility, Bluetooth 5, Wi-Fi, and GPS navigation.',
    features: [
      '9 Inch QLED Touchscreen Display with 3D Graphical User Interface',
      '4GB RAM + 64GB Storage powered by 6th Gen 4-Core TS7 Processor',
      'Wireless Apple CarPlay & Android Auto with Siri Eyes Free Control',
      '1 car media player with 1 Remote & AHD Night-Vision Camera included',
      'Preset Tuner: 3Bands * 6Stations (FM: 87.5-108.0 MHz, AM: 530-1710 kHz)',
      'MOSFET 50W x 4 (200 W Max Output) with Bass Boost, Treble & Equalizer Presets',
      'Steering Wheel Controls compatible & Double DIN Universal Fitment'
    ],
    reviews: [],
    launchDate: '2026-08-10',
    stock: 40
  },
  {
    id: 'voeux-single-knob-piano-4-64',
    name: 'Voeux Single Knob Piano Series Android Stereo (4GB+64GB)',
    category: 'android-players',
    price: 8699,
    originalPrice: 38999,
    flipkartUrl: 'https://www.flipkart.com/voeux-android-stereo-64gb-carplay-single-knob-car/p/itmf738d9d0915a1?pid=CDPHNADEHPSJ3GRT',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_single_knob_piano_stereo.png',
    gallery: [
      '/images/voeux_single_knob_piano_stereo.png',
      '/images/voeux_single_knob_piano_dashboard_v2.jpg',
      '/images/voeux_single_knob_piano_carplay_androidauto_v2.jpg',
      '/images/voeux_single_knob_piano_gemstone_front_v2.jpg',
      '/images/voeux_single_knob_piano_rear_v2.jpg'
    ],
    unboxingVideo: '/videos/voeux_single_knob_piano_unboxing.mp4',
    shortSpecs: [
      'Single Knob & Physical Piano Buttons Design',
      '4GB RAM + 64GB Storage',
      'Wireless Apple CarPlay & Android Auto',
      'Preset Tuner (3Bands * 6Stations FM/AM)',
      'MOSFET 50W x 4 (240W Max Output)',
      'Bluetooth 5.1 & Wi-Fi Connectivity'
    ],
    fullSpecs: {
      'Brand & Model': 'Voeux - Android Stereo 64GB, CarPlay, Single Knob Piano Series',
      'Type & Fitment': 'Audio & Video, Double DIN Universal For Car',
      'RAM & Storage': '4 GB RAM + 64 GB Built-in Memory',
      'Preset Tuner': '3Bands * 6Stations (FM: 87.5-108.0 MHz, AM: 530-1710 kHz, 18 FM & 12 AM Channels)',
      'Steering Wheel Controls': 'Yes',
      'Button Color': 'Black/Grey',
      'Mounting Frame': 'No',
      'In the Box': '1 car media player',
      'Video Features': 'Supported Video Formats: AVI, M4V, MP4, MOV, MKV | Supported Picture Formats: GIF, HDRi, JPEG, JPG, PNG | 3D Graphical User Interface',
      'Dimensions & Weight': 'Width: 32 cm | Height: 40 cm | Depth: 6 cm | Weight: 1.3 kg',
      'Display Features': 'ID3 Tag Display: Yes | Dimmer: Yes | Display Off: Yes',
      'Power Features': 'MOSFET Output Power: 50W x 4 | Power Consumption: 240 W (Maximum Output Power: 240 W)',
      'Audio Features': 'Supported Audio Formats: AAC, M4A, MP3, MPEG, USB, WMA, WAV, iTunes',
      'Convenience Features': 'Android Auto, Android Connectivity, GPS Navigation, HD Radio, Microphone, MirrorLink, Rear View Camera Compatible, Satellite Radio, Siri Eyes Free Control, Split Screen, Touchscreen, iOS Connectivity, iPod Compatible',
      'Connectivity Features': 'Bluetooth 5.1, Wi-Fi | Sub-woofer Pre-amp: 4 V | RCA Output: 4 V',
      'Warranty Summary': '1 Year Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email the customer support. The product will be repaired or replaced at the nearest service center or picked up for service.'
    },
    compatibility: ['Universal For Car (Double DIN)'],
    description: 'Voeux Single Knob Piano Series Android Stereo (4GB+64GB) with Apple CarPlay & Android Auto. Features single rotary knob and physical piano buttons for precise tactile control while driving. Built with 4GB RAM, 64GB storage, 3D Graphical Interface, Bluetooth 5.1, Wi-Fi, MOSFET 240W max output, and 4V RCA outputs.',
    features: [
      'Single Rotary Knob with Physical Piano Buttons Design',
      '4GB RAM + 64GB Internal Storage with 3D GUI Interface',
      'Wireless Apple CarPlay & Android Auto support with Siri Eyes Free Control',
      'Preset Tuner (3Bands * 6Stations, 18 FM & 12 AM Channels)',
      'MOSFET 50W x 4 (240W Max Output Power)',
      'Bluetooth 5.1, Wi-Fi, GPS Navigation & Steering Wheel Control support',
      'Double DIN Universal Fitment for all car models'
    ],
    reviews: [],
    launchDate: '2026-08-26',
    stock: 35
  },
  {
    id: 'voeux-svx001-6inch-speakers',
    name: 'Voeux 6" 2-Way Coaxial Car Speakers, 380W High Bass (VE-CS606)',
    category: 'car-speakers',
    price: 2299,
    originalPrice: 6999,
    flipkartUrl: 'https://www.flipkart.com/voeux-6-2-way-coaxial-car-speakers-380w-high-bass-dual-voice-coil-svx-001-speaker/p/itm7087e632dd585?pid=CSRHJH5U8F6K5ZGZ&lid=LSTCSRHJH5U8F6K5ZGZRGTNGR&marketplace=FLIPKART&q=voeux+car+speakers+6+inch+voeux&store=1mt%2Feoe%2Fvuu&srno=s_1_7&otracker=search&otracker1=search&fm=Search&iid=82f9d953-0ba0-4f9d-9275-9a85cd625be5.CSRHJH5U8F6K5ZGZ.SEARCH&ppt=sp&ppn=sp&ssid=p3ufvsi1kg0000001787733204787&qH=e54c53e1aaaf45da&ov_redirect=true&ov_redirect=true',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_svx001_coaxial_speakers.png',
    featuresBannerImage: '/images/speaker_6inch_features.jpg',
    gallery: [
      '/images/voeux_svx001_coaxial_speakers.png',
      '/images/voeux_svx001_front.png',
      '/images/voeux_svx001_side.png',
      '/images/voeux_svx001_back.png',
      '/images/voeux_svx001_box.png'
    ],
    aPlusContent: [
      { image: '/images/voeux_svx001_front.png', title: 'Premium Front Face & Tweeter', description: 'Crystal-clear high frequencies delivered by the precision-engineered central tweeter, housed within an ultra-durable injection-molded polypropylene cone.' },
      { image: '/images/voeux_svx001_side.png', title: 'Slim Profile Design', description: 'The VE-CS606 features a slim and universal form factor that easily installs into most vehicle door panels without requiring extra modifications or bulky spacers.' },
      { image: '/images/voeux_svx001_back.png', title: 'Heavy-Duty Magnet Construction', description: 'Powered by a high-density, oversized magnet structure and dual voice coils designed to push powerful, deep bass without distortion even at peak volumes.' }
    ],
    shortSpecs: [
      '1 Pair of 6-Inch (16 cm) Coaxial Speakers',
      '380W Peak Power Output (High Bass)',
      'Dual Voice Coil Technology (91 dB)',
      'Polypropylene Cone with Rubber Surround',
      '30 Hz – 25,000 Hz Wide Frequency Response',
      'Universal Door Mount Fitment (Pack of 2)'
    ],
    fullSpecs: {
      'Brand & Model': 'Voeux 6" 2-Way Coaxial Car Speakers (VE-CS606)',
      'Type & Shape': 'Coaxial 2-Way, Round',
      'Peak Power Handling': '380 W (Nominal Impedance: 4 ohm, Dynamic Power: 380 W)',
      'Sensitivity & Response': '91 dB High Sensitivity, 30 Hz – 25,000 Hz Frequency Response',
      'Technology Used': 'Dual Voice Coil Technology, 2-Way Coaxial Speaker Design, Polypropylene Cone with Rubber Surround, Ferrite Magnet Structure, Heat-Resistant Voice Coil',
      'Mount Type & Placement': 'Door Mount, Door Mounted (Universal For Car)',
      'Materials & Finish': 'Polypropylene Enclosure, Ferrite Magnet, Metal Mesh Grill, Matte Black Finish',
      'Dimensions & Weight': 'Width: 16 cm | Height: 16 cm | Depth: 6.5 cm | Diameter: 16 cm | Weight: 1 kg',
      'In the Box': '1 Pair of Premium 6-Inch Speakers (Pack of 2)',
      'Performance Features': 'High Sensitivity 91 dB for loud/clear sound at lower volumes, Low Distortion Output, Bass-Heavy Playback Optimization, Wide Sound Dispersion, Enhanced Heat Dissipation',
      'Installation Instructions': 'Ensure car battery is disconnected. Remove factory grilles or door panels. Unplug existing speakers. Position new VOEUX VE-CS606 speakers into mounting slots. Connect speaker wires paying attention to polarity (+ to +, - to -). Fasten securely with hardware. Reconnect battery and test audio output.',
      'Warranty Summary': '1 Year Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email customer support. Product will be repaired or replaced.'
    },
    compatibility: ['Universal Door Mount Fit For All Car Models'],
    description: 'The VOEUX VE-CS606 6-Inch (16 cm) 2-Way Coaxial Car Speakers deliver a massive 380W Peak Output for high-bass performance, featuring a specialized Dual Voice Coil design that maximizes volume and clarity. With a wide 30 Hz – 25,000 Hz frequency response, these speakers capture everything from deep lows to crisp highs, while the durable polypropylene enclosure and matte black finish ensure long-lasting use and a premium interior look. Pack of 2 speakers built for universal door mount installation.',
    features: [
      '6-Inch (16 cm) 2-Way Coaxial Speaker Design',
      '380W Peak Power Output with Dual Voice Coil Technology',
      'High Sensitivity (91 dB) for loud & clear sound at lower volumes',
      '30 Hz – 25,000 Hz Wide Frequency Response',
      'Polypropylene Cone with Rubber Surround & Ferrite Magnet',
      'Metal Mesh Protective Grill & Matte Black Finish',
      'Universal Door Mount Fitment (1 Pair / Pack of 2)'
    ],
    reviews: [],
    launchDate: '2026-08-26',
    stock: 0,
    outOfStock: true
  },
  {
    id: 'voeux-svx005-6-5inch-speakers',
    name: 'Voeux Premium 2 Way 6.5" 75W RMS Coaxial Speaker (460W) (VE-CS606PT2)',
    category: 'car-speakers',
    price: 3500,
    originalPrice: 8500,
    flipkartUrl: '',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/voeux_cs606pt2_main.png',
    featuresBannerImage: '/images/speaker_6_5inch_features.jpg',
    gallery: [
      '/images/voeux_cs606pt2_main.png',
      '/images/voeux_cs606pt2_front.png',
      '/images/voeux_cs606pt2_side.png',
      '/images/voeux_cs606pt2_back.png',
      '/images/voeux_cs606pt2_box.png'
    ],
    aPlusContent: [
      { image: '/images/voeux_cs606pt2_front.png', title: 'Premium Front Face & Tweeter', description: 'Crystal-clear high frequencies delivered by the precision-engineered central tweeter, housed within an ultra-durable injection-molded polypropylene cone.' },
      { image: '/images/voeux_cs606pt2_side.png', title: 'Slim Profile Design', description: 'The VE-CS606PT2 features a slim and universal form factor that easily installs into most vehicle door panels without requiring extra modifications or bulky spacers.' },
      { image: '/images/voeux_cs606pt2_back.png', title: 'Heavy-Duty Magnet Construction', description: 'Powered by a high-density, oversized magnet structure and dual voice coils designed to push powerful, deep bass without distortion even at peak volumes.' }
    ],
    shortSpecs: [
      '1 Pair of 6.5-Inch (16.51 cm) Coaxial Speakers',
      '460W Peak Power Output / 75W RMS',
      'Dual Voice Coil Technology (93 dB)',
      'Polypropylene Cone with Rubber Surround',
      '20 Hz – 20,000 Hz Wide Frequency Response',
      'Universal Door Mount Fitment (Pack of 2)'
    ],
    fullSpecs: {
      'Brand & Model': 'Voeux Premium 2 Way 6.5inch Coaxial Speaker (VE-CS606PT2)',
      'Type & Shape': 'Coaxial 2-Way, Round',
      'Peak Power Handling': '460 W (Dynamic Power: 460 W, Rated: 75W RMS)',
      'Sensitivity & Response': '93 dB High Sensitivity, 20 Hz – 20,000 Hz +/- 3db Frequency Response',
      'Technology Used': 'Dual Voice Coil Technology, 2-Way Coaxial Speaker Design, Polypropylene Cone with Rubber Surround, Ferrite Magnet Structure, Metal Mesh Grill for Protection, Wide Frequency Response Tuning, Heat-Resistant Voice Coil Construction',
      'Mount Type & Placement': 'Door Mount, Door Mounted (Universal For Car)',
      'Materials & Finish': 'Carbon Mica, Kevlar, Polypropylene, Paper, Rubber, Ferrite Magnet, Metal Mesh Grill, Matte Grey Aesthetics',
      'Dimensions & Weight': 'Width: 16 cm | Height: 16 cm | Depth: 7.5 cm | Diameter: 16.51 cm | Weight: 1 kg',
      'In the Box': '1 Pair of our Premium 6.5-Inch Speakers',
      'Performance Features': 'High Sensitivity: 91 dB for loud and clear sound even at lower volumes, Low Distortion Output for Crisp and Accurate Sound Reproduction, Optimized for Bass-Heavy Music Playback, Wide Sound Dispersion for Balanced In-Car Audio, Enhanced Heat Dissipation for Long-Lasting Performance',
      'Installation Instructions': 'Prior to beginning, ensure the car battery is disconnected for safety. Begin by removing the factory speaker grilles or interior door panels with the correct removal tools. If you are upgrading, carefully unplug the existing speakers from the vehicle\'s wiring harness. Position your new VOEUX VE-CS606PT2 speakers into the mounting slots, ensuring they are perfectly aligned. Link the speaker wires to the terminals, paying close attention to correct polarity (+ to +, - to -). Firmly fasten the speakers into place using the included hardware or original screws. Replace the door panels or covers securely. Finally, reconnect the battery, power on your system to test the audio output, and fine-tune your head unit settings to experience the full range of your new speakers.',
      'Warranty Summary': '12 Months Domestic Warranty on Manufacturing Defects',
      'Covered in Warranty': 'Warranty covers manufacturing defects in the hardware components of the product.',
      'Not Covered in Warranty': 'Warranty does not cover physical damage, water damage, burnt units, unauthorized modifications, accessories, or issues arising from improper installation.',
      'Warranty Service Type': 'Customer needs to call or email the customer support. The product will be repaired or replaced at the nearest service center or picked up for service.'
    },
    compatibility: ['Universal Door Mount Fit For All Car Models'],
    description: 'Elevate your driving experience with the VE-CS606PT2 6.5-Inch Coaxial Car Speakers, engineered to deliver crystal-clear highs, punchy mids, and deep, powerful bass. These 460W high-performance speakers feature a dual voice coil design and a precision-tuned sound profile that ensures high-volume output without distortion, bringing your favorite music to life with professional clarity. Boasting a sleek, premium finish to enhance your car’s interior, the VE-CS606PT2 is designed for easy door-mount installation and is universally compatible with most factory and aftermarket audio systems. Whether you are upgrading your stock setup or customizing your vehicle’s sound, these lightweight yet durable speakers are built to provide a superior acoustic experience on every journey.',
    features: [
      '6.5-Inch (16.51 cm) 2-Way Coaxial Speaker Design',
      '460W Peak Output / 75W RMS Power',
      'High-Sensitivity 93 dB Sound Output',
      'Polypropylene Cone with Rubber Surround',
      'Wide Frequency Response Tuning (20Hz-20kHz)',
      'Heat-Resistant Dual Voice Coil Technology'
    ],
    reviews: [],
    launchDate: '2026-10-10',
    stock: 50
  },
  {
    id: 'bundle-x80-4-speakers-frame',
    name: 'Voeux X80 Android Player + 4 Speakers + Frame Combo',
    category: 'bundles',
    isBundle: true,
    price: 16399,
    originalPrice: 57999,
    flipkartUrl: '',
    isNew: true,
    isTrending: true,
    isBestseller: true,
    image: '/images/bundle_x80.png',
    gallery: ['/images/bundle_x80.png'],
    bundleConfig: {
      player: 'voeux-x80-dual-knob',
      hasFrame: true,
      speakersMode: 'selectable'
    },
    shortSpecs: ['Voeux X80 Android Stereo', '4 x High-Bass Speakers', 'Custom Fitting Frame'],
    fullSpecs: {},
    compatibility: ['Universal Double DIN Fit'],
    description: 'Complete audio upgrade bundle featuring the Voeux X80 Android Stereo, 4 high-performance Voeux speakers, and a custom dashboard fitting frame. No coupon codes applicable.',
    features: ['Voeux X80 Diamond 4GB+64GB Android Stereo', '4 x High-Bass Coaxial Speakers', 'Custom Double DIN Fitting Frame'],
    reviews: [],
    launchDate: '2026-10-10',
    stock: 20
  },
  {
    id: 'bundle-ts7-4-speakers-frame',
    name: 'Voeux 9" TS7 Android Player + 4 Speakers + Frame Combo',
    category: 'bundles',
    isBundle: true,
    price: 12199,
    originalPrice: 42999,
    flipkartUrl: '',
    isNew: true,
    isTrending: false,
    isBestseller: false,
    image: '/images/bundle_ts7.png',
    gallery: ['/images/bundle_ts7.png'],
    bundleConfig: {
      player: 'voeux-carbon-black-ts7-4-64',
      hasFrame: true,
      speakersMode: 'selectable'
    },
    shortSpecs: ['9" TS7 Android Stereo', '4 x High-Bass Speakers', 'Custom Fitting Frame'],
    fullSpecs: {},
    compatibility: ['Universal Double DIN Fit'],
    description: 'Complete audio upgrade bundle featuring the Voeux 9" TS7 Android Stereo, 4 high-performance Voeux speakers, and a custom dashboard fitting frame. No coupon codes applicable.',
    features: ['Voeux 9" TS7 Android Stereo', '4 x High-Bass Coaxial Speakers', 'Custom Double DIN Fitting Frame'],
    reviews: [],
    launchDate: '2026-10-10',
    stock: 20
  },
  {
    id: 'bundle-single-knob-4-speakers-frame',
    name: 'Voeux Single Knob Android Player + 4 Speakers + Frame Combo',
    category: 'bundles',
    isBundle: true,
    price: 16399,
    originalPrice: 56999,
    flipkartUrl: '',
    isNew: true,
    isTrending: false,
    isBestseller: false,
    image: '/images/bundle_single_knob.png',
    gallery: ['/images/bundle_single_knob.png'],
    bundleConfig: {
      player: 'voeux-single-knob-piano-4-64',
      hasFrame: true,
      speakersMode: 'selectable'
    },
    shortSpecs: ['Single Knob Android Stereo', '4 x High-Bass Speakers', 'Custom Fitting Frame'],
    fullSpecs: {},
    compatibility: ['Universal Double DIN Fit'],
    description: 'Complete audio upgrade bundle featuring the Voeux Single Knob Piano Series Android Stereo, 4 high-performance Voeux speakers, and a custom dashboard fitting frame. No coupon codes applicable.',
    features: ['Voeux Single Knob Piano Series Android Stereo', '4 x High-Bass Coaxial Speakers', 'Custom Double DIN Fitting Frame'],
    reviews: [],
    launchDate: '2026-10-10',
    stock: 20
  },
  {
    id: 'voeux-svx-und001-underseat-subwoofer',
    name: 'Voeux SVX-UND001 10-Inch Underseat Powerful Subwoofer(Powered,RMS Power 120) Subwoofer (Powered , RMS Power: 120 W)',
    category: 'subwoofers',
    subcategory: 'underseat-subwoofer',
    price: 8999,
    originalPrice: 18799,
    flipkartUrl: '',
    isNew: true,
    isTrending: true,
    isBestseller: false,
    image: '/images/voeux_subwoofer_und001_hero.jpg',
    featuresBannerImage: '/images/subwoofer_und001_features.jpg',
    gallery: [
      '/images/voeux_subwoofer_und001_hero.jpg',
      '/images/voeux_subwoofer_und001_box_accessories.jpg',
      '/images/voeux_subwoofer_und001_panel.jpg',
      '/images/voeux_subwoofer_und001_remote.jpg'
    ],
    shortSpecs: [
      '10-Inch Underseat Powered Subwoofer',
      'Peak Power Handling: 900W',
      'RMS Power: 120W',
      '50 Hz – 150 Hz Frequency Response',
      'Dual Voice Coil (4 Ohm)',
      'Ultra-Slim 6.8 cm Depth'
    ],
    fullSpecs: {
      'Brand': 'Voeux',
      'Model Number': 'SVX-UND001',
      'Model Name': '10-Inch Underseat Powerful Subwoofer(Powered,RMS Power 120)',
      'Type': 'Powered Subwoofer',
      'Frequency': '50-150Hz',
      'Peak Power Handling': '900 W',
      'RMS Power': '120 W',
      'Brand Color': 'Black',
      'Sensitivity': '4 ohms',
      'Nominal Impedance': '4',
      'Dual Voice Coil': 'Yes',
      'Depth': '6.8 cm',
      'Diameter': '25.4 cm',
      'Sales Package': '1 x Under seat subwoofer, 1 x Bass volume remote control(with cable), 1 x Wiring harness, 4 x Screws and Small metal plate',
      'Warranty Summary': '1 year domestic warranty on manufacturing defects only'
    },
    compatibility: ['Universal Underseat Fit For Most Car Models'],
    description: 'Voeux SVX-UND001 10-Inch Underseat Powerful Subwoofer (Powered, RMS Power: 120 W). Add deep, punchy bass to your car without giving up boot space. This powered underseat subwoofer has a built-in amplifier, 120W RMS (900W peak) output, a 50–150 Hz frequency range and a dual voice coil design. At just 6.8 cm deep, it fits neatly under most car seats. It comes with a wired bass volume remote, so you can adjust the bass from the driver\'s seat.',
    features: [
      '10-Inch (25.4 cm) Powered Underseat Subwoofer',
      'Peak Power Handling: 900W (120W RMS)',
      '50 Hz – 150 Hz Frequency Response',
      'Dual Voice Coil, 4 Ohm Impedance',
      'Ultra-Slim 6.8 cm Depth – Fits Under Most Seats',
      'Wired Bass Volume Remote Control Included',
      '1 Year Domestic Warranty on Manufacturing Defects'
    ],
    reviews: [],
    launchDate: '2026-10-17',
    stock: 30
  }
];

export const UPCOMING_PRODUCTS = [
  {
    id: 'voeux-hyperdrive-ultra-4k',
    name: 'VOEUX® HyperDrive Ultra 12.3" Dual-Screen Android Player',
    category: 'Android Players',
    expectedRelease: 'Release in 5 Days',
    countdownTarget: '2026-08-10T00:00:00',
    priceEstimate: '₹29,999',
    teaserImage: '/images/hero_banner.png',
    tag: 'Next-Gen Drop',
    specs: ['12.3" Dual Screen', '8GB RAM + 256GB Storage', 'HDMI Out', '5G eSIM Built-in']
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'Top 5 Reasons to Upgrade Your Factory Stereo to a HD QLED Android Player',
    category: 'Infotainment Tech',
    date: 'Aug 02, 2026',
    author: 'VOEUX Tech Team',
    summary: 'Discover how DSP audio tuning, wireless CarPlay, and QLED screen clarity elevate your daily driving experience.',
    image: '/images/android_player_1.png'
  }
];

export const DEALERS = [
  {
    id: 1,
    name: 'VOEUX Studio & Fitment Center - Connaught Place',
    city: 'New Delhi',
    pin: '110001',
    address: 'Block C, Inner Circle, Connaught Place, New Delhi',
    phone: '+91 98765 43210',
    rating: 4.9,
    timings: '10:00 AM - 8:00 PM (Open 7 Days)'
  },
  {
    id: 2,
    name: 'VOEUX Certified Installer - BKC Tech Park',
    city: 'Mumbai',
    pin: '400051',
    address: 'Plot 14, G-Block, Bandra Kurla Complex, Mumbai',
    phone: '+91 98765 43211',
    rating: 4.8,
    timings: '10:30 AM - 7:30 PM (Sun Closed)'
  },
  {
    id: 3,
    name: 'VOEUX Audio Hub - Indiranagar',
    city: 'Bengaluru',
    pin: '560038',
    address: '100 Feet Road, 12th Main, Indiranagar, Bengaluru',
    phone: '+91 98765 43212',
    rating: 4.9,
    timings: '10:00 AM - 8:00 PM (Open 7 Days)'
  }
];

export const CAR_MODELS = [
  { make: 'Hyundai', models: ['Creta', 'Venue', 'i20', 'Verna', 'Tucson', 'Exster', 'Alcatraz'] },
  { make: 'Maruti Suzuki', models: ['Swift', 'Baleno', 'Brezza', 'Fronx', 'Grand Vitara', 'Ertiga', 'Jimny'] },
  { make: 'Tata Motors', models: ['Nexon', 'Punch', 'Harrier', 'Safari', 'Altroz', 'Tiago', 'Curvv'] },
  { make: 'Kia', models: ['Seltos', 'Sonet', 'Carens', 'EV6'] },
  { make: 'Mahindra', models: ['Thar', 'XUV700', 'Scorpio-N', 'XUV300', 'Scorpio Classic'] },
  { make: 'Honda', models: ['City', 'Elevate', 'Amaze', 'Civic'] },
  { make: 'Toyota', models: ['Fortuner', 'Innova Hycross', 'Urban Cruiser Taisor', 'Glanza', 'Hilux'] }
];

// Automatically increase Android Player prices by ₹1000 after Oct 11, 2026, 12:00 AM IST
export const PRODUCTS = RAW_PRODUCTS.map(p => {
  if (p.category === 'android-players' && Date.now() >= new Date('2026-10-11T00:00:00+05:30').getTime()) {
    return { ...p, price: p.price + 1000, originalPrice: p.originalPrice + 1000 };
  }
  return p;
});

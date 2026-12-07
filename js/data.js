// 植物照片圖鑑；僅依照片可見特徵辨識，無法確認者保留待查。
const treesData = [
    {
        id: 'rose',
        name: '月季（園藝玫瑰）',
        scientific: 'Rosa × hybrida',
        category: '薔薇科灌木',
        locationName: '情人道西北側、兩座宮燈教室之間',
        locationDesc: '依使用者標記，玫瑰位於情人道西北側、兩座宮燈教室之間的草地上；地圖標記為約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.174316,121.449132',
        mapLocation: { lat: 25.174316, lon: 121.449132, color: '#E11D48', icon: '🌹' },
        summary: '紅色重瓣花朵與具鋸齒的小葉，是園藝玫瑰常見特徵。',
        image: '照片/20261203_3750.JPG',
        autumn: {
            image: '照片/20261203_3750.JPG',
            short: '在合適環境下仍可開花',
            leafColor: '葉片多為綠色，依品種與氣候而異',
            phenology: '部分品種可於秋季再度開花',
            desc: '月季類園藝玫瑰在溫暖、日照充足且照顧適當時，可能於秋季持續或再次開花；照片中的紅花為重瓣花。'
        },
        winter: {
            image: '照片/20261203_3750.JPG',
            short: '生長與開花通常較緩',
            leafColor: '常綠或半落葉，受品種及氣候影響',
            phenology: '低溫時生長較慢，花量可能減少',
            desc: '台灣冬季較溫暖，玫瑰可能仍保有葉片或零星開花；實際狀態會受品種、修剪與當地氣候影響。'
        }
    },
    {
        id: 'azalea',
        name: '杜鵑',
        scientific: 'Rhododendron spp.',
        category: '常綠灌木',
        locationName: '宮燈大道',
        locationDesc: '杜鵑分布於淡江大學宮燈大道；地圖標記為沿道約略位置，非單株精確定位。確切品種尚未確認。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=淡江大學宮燈大道',
        mapLocation: { lat: 25.17425, lon: 121.44871, color: '#BE185D', icon: '🌺' },
        summary: '修剪成綠籬的杜鵑；杜鵑品種繁多，照片無法確認確切品種。',
        image: '照片/20261203_3767.JPG',
        autumn: {
            image: '照片/20261203_3767.JPG',
            short: '常綠葉片修剪成綠籬',
            leafColor: '照片中以綠色葉片為主',
            phenology: '杜鵑花期依種類與環境而異',
            desc: '這張照片中的植株為修剪成綠籬的杜鵑。照片沒有清楚呈現花朵，因此無法確認確切品種或當下花期。'
        },
        winter: {
            image: '照片/20261203_3767.JPG',
            short: '常綠葉片維持綠籬外觀',
            leafColor: '照片中以綠色葉片為主',
            phenology: '常綠灌木，低溫時生長較慢',
            desc: '杜鵑多為常綠灌木，冬季仍可保有葉片；實際生長狀態與開花時間會因品種及環境而異。'
        }
    },
    {
        id: 'norfolk-island-pine',
        name: '南洋杉',
        scientific: 'Araucaria heterophylla',
        category: '常綠針葉喬木',
        locationName: '灌苑東側草地（陽光草坪西側）',
        locationDesc: '依使用者標記，南洋杉位於灌苑東側、陽光草坪西側的草地上；地圖標記為約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.173845,121.449514',
        mapLocation: { lat: 25.173845, lon: 121.449514, color: '#0F766E', icon: '🌲' },
        summary: '高聳筆直的樹幹與層層輪生枝條，使南洋杉容易從遠處辨認。',
        image: '照片/20261203_3776.JPG',
        autumn: {
            image: '照片/20261203_3776.JPG',
            short: '常綠枝葉維持層狀輪生',
            leafColor: '全年大致保持綠色',
            phenology: '常綠針葉樹，季節色變不明顯',
            desc: '南洋杉為常綠喬木，枝條呈層狀輪生；秋季通常不會像落葉樹那樣整片轉色。'
        },
        winter: {
            image: '照片/20261203_3776.JPG',
            short: '常綠樹冠仍清晰可見',
            leafColor: '全年大致保持綠色',
            phenology: '不因冬季而大量落葉',
            desc: '南洋杉冬季仍保有綠色枝葉，照片中規則分層的枝條輪廓，是辨識樹形的重要線索。'
        }
    },
    {
        id: 'bauhinia',
        name: '白花洋紫荊',
        scientific: 'Bauhinia variegata var. candida',
        category: '豆科喬木或灌木',
        locationName: '化學館旁草地（九重葛北側）',
        locationDesc: '依使用者提供的位置，白花洋紫荊位於九重葛北側、化學館旁的草地上；地圖標記為約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.174932,121.448579',
        mapLocation: { lat: 25.174932, lon: 121.448579, color: '#65A30D', icon: '🌼' },
        summary: '白色花朵與頂端分裂成兩瓣的葉片，是白花洋紫荊的醒目特徵。',
        image: '照片/20261203_3779.JPG',
        autumn: {
            image: '照片/20261203_3779.JPG',
            short: '可觀察雙裂葉與花朵',
            leafColor: '綠葉；秋季變化依種類而異',
            phenology: '花期因種類與環境而異',
            desc: '白花洋紫荊的葉片頂端分裂成兩瓣，形似羊蹄；照片中可同時看到白花與這項葉形特徵。'
        },
        winter: {
            image: '照片/20261203_3779.JPG',
            short: '觀察落葉與枝梢狀態',
            leafColor: '常綠或落葉依種類而異',
            phenology: '冬季表現依種類及氣候而異',
            desc: '白花洋紫荊的落葉與開花狀態會受氣候與植株狀況影響；可觀察冬季葉片是否稀疏，以及枝梢是否有花芽。'
        }
    },
    {
        id: 'bougainvillea',
        name: '九重葛（三角梅）',
        scientific: 'Bougainvillea spp.',
        category: '常綠攀緣灌木',
        locationName: '杜鵑北側的校車停車場',
        locationDesc: '依使用者提供的位置，九重葛位於宮燈大道杜鵑北側的校車停車場；地圖標記為停車場附近的約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.174655,121.448724',
        mapLocation: { lat: 25.174655, lon: 121.448724, color: '#C026D3', icon: '🌸' },
        summary: '鮮豔的粉色部分是苞片，中央細小的白色部分才是真正的花。',
        image: '照片/20261203_3756.JPG',
        autumn: {
            image: '照片/20261203_3756.JPG',
            short: '苞片可呈現鮮明色彩',
            leafColor: '綠葉搭配彩色苞片',
            phenology: '環境合適時可持續開花',
            desc: '九重葛醒目的粉色、紫色或紅色部分其實是苞片，真正的花很小，位於苞片中央。日照會影響開花表現。'
        },
        winter: {
            image: '照片/20261203_3756.JPG',
            short: '低溫時生長可能減緩',
            leafColor: '多為綠色，低溫時可能落葉',
            phenology: '開花量受溫度與日照影響',
            desc: '九重葛喜溫暖與充足日照。冬季低溫可能使生長減慢或落葉，是否開花則依品種及環境條件而異。'
        }
    },
    {
        id: 'taiwan-golden-rain-tree',
        name: '台灣欒樹',
        scientific: 'Koelreuteria elegans',
        category: '落葉喬木',
        locationName: '操場（學府路字樣正上方）',
        locationDesc: '依使用者補充，台灣欒樹位於操場範圍內、學府路字樣正上方；地圖標記為約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.173262,121.446159',
        mapLocation: { lat: 25.173262, lon: 121.446159, color: '#D97706', icon: '🍂' },
        summary: '羽狀複葉與成串的氣囊狀蒴果，呈現台灣欒樹典型的秋冬景象。',
        image: '照片/20261203_3784.JPG',
        autumn: {
            image: '照片/20261203_3784.JPG',
            short: '蒴果由紅褐色逐漸轉褐',
            leafColor: '綠葉間可見紅褐色蒴果',
            phenology: '蒴果成熟期',
            desc: '台灣欒樹的三瓣氣囊狀蒴果常在秋季呈紅色或紅褐色，成熟後逐漸乾燥轉褐；照片呈現果實轉褐的階段。'
        },
        winter: {
            image: '照片/20261203_3784.JPG',
            short: '蒴果乾褐，葉片逐漸稀疏',
            leafColor: '部分落葉，枝頭可留乾褐蒴果',
            phenology: '蒴果乾燥，部分裂開散出種子',
            desc: '冬季台灣欒樹葉片逐漸稀疏，蒴果乾燥轉褐，成熟後會裂開並露出種子。'
        }
    },
    {
        id: 'blackboard-tree',
        name: '黑板樹',
        scientific: 'Alstonia scholaris',
        category: '夾竹桃科常綠喬木',
        locationName: '淡大運動場北側路旁',
        locationDesc: '依使用者最新截圖，黑板樹位於淡大運動場北側道路旁；地圖標記對準紅點附近的約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.174092,121.446622',
        mapLocation: { lat: 25.174092, lon: 121.446622, color: '#047857', icon: '🌳' },
        summary: '黑板樹是常綠遮蔭喬木，枝端常可見輪生葉片。',
        image: '照片/20261203_3790.JPG',
        autumn: {
            image: '照片/20261203_3790.JPG',
            short: '常綠樹冠與枝端輪生葉',
            leafColor: '照片中樹冠以綠色為主',
            phenology: '常綠，枝端可觀察輪生葉',
            desc: '黑板樹為常綠喬木，葉片常在枝條頂端呈輪生排列。秋季可觀察葉片與樹冠狀態，開花結果時間會受氣候與環境影響。'
        },
        winter: {
            image: '照片/20261203_3790.JPG',
            short: '常綠樹冠維持遮蔭',
            leafColor: '全年大致保持綠色',
            phenology: '常綠，冬季通常不會大量落葉',
            desc: '黑板樹是常綠喬木，冬季通常仍保有葉片；可留意枝端輪生葉及細長果實等特徵。'
        }
    },
    {
        id: 'flame-tree',
        name: '鳳凰木（鳳凰花）',
        scientific: 'Delonix regia',
        category: '豆科落葉或半落葉喬木',
        locationName: '校園北側（紅點正上方）',
        locationDesc: '依使用者標記，鳳凰木位於截圖紅點正上方；地圖標記為偏北的約略位置。',
        gmapUrl: 'https://www.google.com/maps/search/?api=1&query=25.17702,121.449346',
        mapLocation: { lat: 25.17702, lon: 121.449346, color: '#DC2626', icon: '🌺' },
        summary: '羽狀複葉與長形莢果，是辨認鳳凰木的線索。',
        image: '照片/20261203_3793.JPG',
        autumn: {
            image: '照片/20261203_3793.JPG',
            short: '羽狀複葉與長莢果醒目',
            leafColor: '綠色二回羽狀複葉',
            phenology: '枝上可見長形莢果',
            desc: '鳳凰木具有二回羽狀複葉，成熟後會形成長而扁平的莢果。照片中的羽狀葉與長莢果是辨識線索。'
        },
        winter: {
            image: '照片/20261203_3793.JPG',
            short: '葉片可能稀疏，莢果逐漸乾熟',
            leafColor: '低溫時可能部分落葉',
            phenology: '莢果成熟後轉深褐色',
            desc: '鳳凰木在較冷的季節可能落葉或變得稀疏，長形莢果會逐漸成熟、乾燥轉褐；實際變化依氣候而異。'
        }
    }
];

// 依照片中可見的辨識特徵設計；樹種未確認的題目不要求猜測種類。
const quizQuestions = [
    {
        treeIndex: 0,
        question: '照片中的園藝玫瑰，哪個特徵最明顯？',
        options: ['紅色重瓣花與鋸齒葉', '白色穗狀花序', '針狀葉與球果', '三瓣氣囊狀蒴果'],
        correct: 0,
        explanation: '重瓣花與具鋸齒的小葉，符合園藝玫瑰的外觀。'
    },
    {
        treeIndex: 1,
        question: '淡江大學校花「宮燈杜鵑」在秋冬季（尚未到春季盛花期前）主要的生態變化為何？',
        options: [
            '葉片全部掉光只剩枯枝',
            '果實成熟掉落滿地',
            '葉片維持濃綠，並於枝條頂端進行花芽分化與孕蕾',
            '整株植物會枯萎並於隔年重新發芽'
        ],
        correct: 2,
        explanation: '正確解析：杜鵑是常綠灌木，秋季時葉片維持深綠並儲備養分進行花芽分化，冬季枝頭頂端會結出飽滿花苞，暖冬時偶爾可見零星早花。'
    },
    {
        treeIndex: 2,
        question: '照片中的南洋杉，哪一項樹形特徵最具辨識度？',
        options: ['枝條分層輪生、水平伸展', '樹冠呈傘形並垂掛長莢果', '枝上開滿粉色苞片', '葉片頂端分裂成兩瓣'],
        correct: 0,
        explanation: '南洋杉常有筆直主幹與層狀輪生的枝條，遠看形成規則的塔形樹冠。'
    },
    {
        treeIndex: 3,
        question: '白花洋紫荊的葉片常有什麼形狀？',
        options: ['頂端分裂成兩瓣，像羊蹄', '細長針狀', '掌狀裂成五至七片', '羽毛狀小葉排列在葉軸兩側'],
        correct: 0,
        explanation: '白花洋紫荊葉片的頂端常分裂成兩瓣，是相當醒目的辨識特徵。'
    },
    {
        treeIndex: 4,
        question: '九重葛照片中的鮮粉色部分主要是什麼？',
        options: ['苞片', '真正的花瓣', '果實', '新生葉片'],
        correct: 0,
        explanation: '九重葛鮮豔的部分是苞片，真正的花小而呈白色，位於苞片中央。'
    },
    {
        treeIndex: 5,
        question: '台灣欒樹秋冬枝頭常見、由三片構造組成的是什麼？',
        options: ['氣囊狀蒴果', '松果', '花瓣', '根瘤'],
        correct: 0,
        explanation: '台灣欒樹具有三瓣氣囊狀蒴果，成熟後會乾燥轉褐並裂開。'
    },
    {
        treeIndex: 6,
        question: '黑板樹的葉片常以什麼方式排列在枝條上？',
        options: ['枝端輪生', '單片葉互生且分裂成兩瓣', '成簇長在地下莖', '完全沒有葉片'],
        correct: 0,
        explanation: '黑板樹的葉片常在枝條頂端呈輪生排列，是觀察辨認時可留意的特徵。'
    },
    {
        treeIndex: 7,
        question: '鳳凰木枝上垂掛的長形構造是什麼？',
        options: ['莢果', '針葉', '花苞', '氣根'],
        correct: 0,
        explanation: '鳳凰木屬豆科，會形成長而扁平的莢果；照片中也可見細密的二回羽狀複葉。'
    }
];

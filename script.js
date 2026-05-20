// 全局变量
let currentModule = 'guide-words';
let currentGuideIndex = 0;
let currentSentenceIndex = 0;
let audio = null;
let isPlaying = false;
let speed = 1;
let singleLoop = false;
let fullLoop = false;
let hideChinese = false;
let hideEnglish = false;

// 导航栏切换功能
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const modules = document.querySelectorAll('.module');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.dataset.target;
            
            // 更新导航栏状态
            navItems.forEach(navItem => navItem.classList.remove('active'));
            item.classList.add('active');
            
            // 更新模块显示
            modules.forEach(module => module.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            
            currentModule = target;
        });
    });
}

// 导游词数据
const guideWords = [
    {
        title: '岳麓山',
        sentences: [
            { chinese: '欢迎各位来到岳麓山，这里是长沙的标志性景点。', english: 'Welcome to Yuelu Mountain, the iconic scenic spot of Changsha.' },
            { chinese: '岳麓山位于长沙市西部，海拔300.8米。', english: 'Yuelu Mountain is located in the western part of Changsha, with an altitude of three hundred point eight meters.' },
            { chinese: '山上有著名的岳麓书院，是中国古代四大书院之一。', english: 'On the mountain, there is the famous Yuelu Academy, one of the four major academies in ancient China.' },
            { chinese: '岳麓书院创建于北宋开宝九年，即公元976年。', english: 'Yuelu Academy was founded in the ninth year of Kaibao in the Northern Song Dynasty, which is nine hundred and seventy-six AD.' },
            { chinese: '山上还有爱晚亭，因杜牧的诗句"停车坐爱枫林晚"而得名。', english: 'There is also Aiwan Pavilion on the mountain, named after Du Mu\'s poem "Stopping by the Maple Grove at Night".' },
            { chinese: '岳麓山是国家5A级旅游景区，每年吸引大量游客前来观光。', english: 'Yuelu Mountain is a national five-A-level tourist attraction, attracting a large number of tourists every year.' },
            { chinese: '山上的树木葱茏，空气清新，是长沙市民休闲健身的好去处。', english: 'The mountain is covered with lush trees and fresh air, making it an ideal place for Changsha residents to relax and exercise.' },
            { chinese: '从山顶可以俯瞰整个长沙城，景色非常壮观。', english: 'From the mountaintop, you can overlook the entire city of Changsha, with a truly spectacular view.' },
            { chinese: '岳麓山不仅是自然景观，也是文化名山，有着深厚的历史文化底蕴。', english: 'Yuelu Mountain is not only a natural landscape but also a cultural mountain with profound historical and cultural heritage.' },
            { chinese: '希望各位在岳麓山度过愉快的时光！', english: 'I hope you have a pleasant time at Yuelu Mountain!' }
        ]
    },
    {
        title: '橘子洲',
        sentences: [
            { chinese: '欢迎来到橘子洲，这里是长沙的地标性景点。', english: 'Welcome to Orange Island, the landmark scenic spot of Changsha.' },
            { chinese: '橘子洲位于湘江中央，是一个长约5公里的江心洲。', english: 'Orange Island is located in the middle of the Xiangjiang River, a river island about five kilometers long.' },
            { chinese: '橘子洲因盛产橘子而得名，已有1700多年的历史。', english: 'Orange Island is named for its abundant orange production, with a history of more than one thousand seven hundred years.' },
            { chinese: '岛上有毛泽东青年艺术雕塑，高32米，是橘子洲的标志性建筑。', english: 'There is a young Mao Zedong art sculpture on the island, thirty-two meters high, which is the iconic landmark of Orange Island.' },
            { chinese: '雕塑描绘了青年毛泽东在橘子洲头指点江山的场景。', english: 'The sculpture depicts the scene of young Mao Zedong pointing out the direction of the country at the head of Orange Island.' },
            { chinese: '橘子洲是国家5A级旅游景区，也是长沙市民休闲娱乐的好去处。', english: 'Orange Island is a national five-A-level tourist attraction and a popular leisure spot for Changsha residents.' },
            { chinese: '岛上种植了大量的橘子树，每到秋天，橘子成熟，香气四溢。', english: 'A large number of orange trees are planted on the island. Every autumn, when the oranges ripen, the air is filled with their fragrance.' },
            { chinese: '橘子洲还是每年长沙国际马拉松比赛的起点。', english: 'Orange Island is also the starting point of the annual Changsha International Marathon.' },
            { chinese: '夜晚的橘子洲灯光璀璨，是长沙夜景的重要组成部分。', english: 'Orange Island at night is brilliantly lit, an important part of Changsha\'s nightscape.' },
            { chinese: '希望各位在橘子洲度过美好的时光！', english: 'I hope you have a wonderful time at Orange Island!' }
        ]
    },
    {
        title: '韶山',
        sentences: [
            { chinese: '欢迎来到韶山，这里是伟大领袖毛泽东的故乡。', english: 'Welcome to Shaoshan, the hometown of the great leader Mao Zedong.' },
            { chinese: '韶山位于湖南省湘潭市，距离长沙约100公里。', english: 'Shaoshan is located in Xiangtan City, Hunan Province, about one hundred kilometers from Changsha.' },
            { chinese: '韶山是国家5A级旅游景区，也是全国爱国主义教育基地。', english: 'Shaoshan is a national five-A-level tourist attraction and a national patriotism education base.' },
            { chinese: '毛泽东同志于1893年12月26日出生在韶山冲。', english: 'Comrade Mao Zedong was born in Shaoshan Chong on December twenty-sixth, eighteen ninety-three.' },
            { chinese: '韶山冲有毛泽东同志的故居，是一座典型的南方农家住宅。', english: 'Shaoshan Chong is home to the former residence of Comrade Mao Zedong, a typical southern rural house.' },
            { chinese: '故居内保存了毛泽东同志青少年时期的生活物品和照片。', english: 'The former residence preserves daily items and photos of Comrade Mao Zedong during his youth.' },
            { chinese: '韶山还有毛泽东同志纪念馆，展示了他的生平事迹和革命历程。', english: 'Shaoshan also has the Mao Zedong Memorial Hall, which showcases his life story and revolutionary journey.' },
            { chinese: '每年有大量游客前来韶山参观，缅怀伟大领袖。', english: 'Every year, a large number of tourists come to Shaoshan to visit and pay tribute to the great leader.' },
            { chinese: '韶山的自然风光也很优美，山清水秀，人杰地灵。', english: 'Shaoshan also boasts beautiful natural scenery, with green mountains, clear waters, and remarkable people.' },
            { chinese: '希望各位在韶山度过有意义的时光！', english: 'I hope you have a meaningful time in Shaoshan!' }
        ]
    },
    {
        title: '岳阳楼',
        sentences: [
            { chinese: '欢迎来到岳阳楼，这里是中国四大名楼之一。', english: 'Welcome to Yueyang Tower, one of the four famous towers in China.' },
            { chinese: '岳阳楼位于湖南省岳阳市，坐落在洞庭湖东岸。', english: 'Yueyang Tower is located in Yueyang City, Hunan Province, on the eastern bank of Dongting Lake.' },
            { chinese: '岳阳楼始建于东汉末年，已有1800多年的历史。', english: 'Yueyang Tower was built in the late Eastern Han Dynasty, with a history of more than one thousand eight hundred years.' },
            { chinese: '唐代诗人范仲淹的《岳阳楼记》使岳阳楼名扬天下。', english: 'The "Notes on Yueyang Tower" by the Tang Dynasty poet Fan Zhongyan made Yueyang Tower famous throughout the world.' },
            { chinese: '岳阳楼高三层，气势雄伟，飞檐翘角，造型优美。', english: 'Yueyang Tower has three floors, with a majestic presence, overhanging eaves, and an elegant design.' },
            { chinese: '站在岳阳楼上，可以俯瞰洞庭湖的壮丽景色。', english: 'Standing on Yueyang Tower, you can overlook the magnificent scenery of Dongting Lake.' },
            { chinese: '洞庭湖是中国第二大淡水湖，烟波浩渺，景色迷人。', english: 'Dongting Lake is the second largest freshwater lake in China, with vast misty waters and charming scenery.' },
            { chinese: '岳阳楼是国家5A级旅游景区，每年吸引大量游客前来参观。', english: 'Yueyang Tower is a national five-A-level tourist attraction, attracting a large number of tourists every year.' },
            { chinese: '岳阳楼不仅是历史建筑，也是中国传统文化的重要象征。', english: 'Yueyang Tower is not only a historical building but also an important symbol of Chinese traditional culture.' },
            { chinese: '希望各位在岳阳楼度过愉快的时光！', english: 'I hope you have a pleasant time at Yueyang Tower!' }
        ]
    },
    {
        title: '张家界国家森林公园',
        sentences: [
            { chinese: '欢迎来到张家界国家森林公园，这里是世界自然遗产。', english: 'Welcome to Zhangjiajie National Forest Park, a world natural heritage site.' },
            { chinese: '张家界国家森林公园位于湖南省张家界市，成立于1982年。', english: 'Zhangjiajie National Forest Park is located in Zhangjiajie City, Hunan Province, established in nineteen eighty-two.' },
            { chinese: '公园内有3000多座石峰，形态各异，宛如仙境。', english: 'There are more than three thousand stone peaks in the park, each with a unique shape, creating a fairyland-like scenery.' },
            { chinese: '著名的"哈利路亚山"就位于这里，因电影《阿凡达》而闻名。', english: 'The famous "Hallelujah Mountain" is located here, made famous by the movie "Avatar".' },
            { chinese: '公园内的金鞭溪，溪水清澈，两岸峰林如画。', english: 'The Golden Whip Stream in the park has crystal-clear water, with picturesque peaks lining both banks.' },
            { chinese: '张家界国家森林公园是国家5A级旅游景区，也是世界地质公园。', english: 'Zhangjiajie National Forest Park is a national five-A-level tourist attraction and a world geopark.' },
            { chinese: '公园内的天门山索道是世界上最长的高山客运索道。', english: 'The Tianmen Mountain Cableway in the park is the longest alpine passenger cableway in the world.' },
            { chinese: '张家界的自然风光独特，被誉为"扩大的盆景，缩小的仙境"。', english: 'Zhangjiajie\'s natural scenery is unique, known as "an enlarged bonsai, a miniature fairyland".' },
            { chinese: '每年有大量国内外游客前来张家界观光旅游。', english: 'Every year, a large number of domestic and foreign tourists come to Zhangjiajie for sightseeing.' },
            { chinese: '希望各位在张家界国家森林公园度过难忘的时光！', english: 'I hope you have an unforgettable time at Zhangjiajie National Forest Park!' }
        ]
    },
    {
        title: '天门山',
        sentences: [
            { chinese: '欢迎来到天门山，这里是张家界的标志性景点。', english: 'Welcome to Tianmen Mountain, the iconic scenic spot of Zhangjiajie.' },
            { chinese: '天门山位于张家界市南部，海拔1518.6米。', english: 'Tianmen Mountain is located in the southern part of Zhangjiajie City, with an altitude of one thousand five hundred and eighteen point six meters.' },
            { chinese: '天门山因山顶有一个天然形成的天门洞而得名。', english: 'Tianmen Mountain is named for the naturally formed Tianmen Cave at its summit.' },
            { chinese: '天门洞高131.5米，宽57米，深60米，是世界上最高的天然穿山溶洞。', english: 'Tianmen Cave is one hundred and thirty-one point five meters high, fifty-seven meters wide, and sixty meters deep, making it the highest natural cave in the world.' },
            { chinese: '天门山索道是世界上最长的高山客运索道，全长7455米。', english: 'Tianmen Mountain Cableway is the longest alpine passenger cableway in the world, with a total length of seven thousand four hundred and fifty-five meters.' },
            { chinese: '山上有999级天梯，象征着天长地久。', english: 'There are nine hundred and ninety-nine steps on the mountain, symbolizing everlasting love.' },
            { chinese: '天门山的玻璃栈道是世界上最长的悬挑玻璃栈道。', english: 'The glass plank road on Tianmen Mountain is the longest cantilevered glass plank road in the world.' },
            { chinese: '站在玻璃栈道上，可以俯瞰张家界的壮丽景色。', english: 'Standing on the glass plank road, you can overlook the magnificent scenery of Zhangjiajie.' },
            { chinese: '天门山是国家5A级旅游景区，每年吸引大量游客前来挑战。', english: 'Tianmen Mountain is a national five-A-level tourist attraction, attracting a large number of tourists every year who come to challenge themselves.' },
            { chinese: '希望各位在天门山度过刺激而难忘的时光！', english: 'I hope you have an exciting and unforgettable time at Tianmen Mountain!' }
        ]
    },
    {
        title: '凤凰古城',
        sentences: [
            { chinese: '欢迎来到凤凰古城，这里是中国最美的小城之一。', english: 'Welcome to Fenghuang Ancient Town, one of the most beautiful small towns in China.' },
            { chinese: '凤凰古城位于湖南省湘西土家族苗族自治州，已有1300多年的历史。', english: 'Fenghuang Ancient Town is located in Xiangxi Tujia and Miao Autonomous Prefecture, Hunan Province, with a history of more than one thousand three hundred years.' },
            { chinese: '古城依山傍水，沱江穿城而过，景色优美。', english: 'The ancient town is surrounded by mountains and water, with the Tuo River flowing through it, creating beautiful scenery.' },
            { chinese: '古城内保存了大量明清时期的建筑，吊脚楼是其特色。', english: 'The ancient town preserves a large number of buildings from the Ming and Qing dynasties, with stilted buildings as its distinctive feature.' },
            { chinese: '凤凰古城是国家4A级旅游景区，也是中国历史文化名城。', english: 'Fenghuang Ancient Town is a national four-A-level tourist attraction and a famous historical and cultural city in China.' },
            { chinese: '古城内的虹桥、万名塔、夺翠楼等景点值得一游。', english: 'Scenic spots such as Hongqiao Bridge, Wannming Pagoda, and Duocui Tower in the ancient town are well worth visiting.' },
            { chinese: '凤凰古城是著名作家沈从文的故乡，他的《边城》就是以凤凰为背景。', english: 'Fenghuang Ancient Town is the hometown of the famous writer Shen Congwen, whose novel "Border Town" is set here.' },
            { chinese: '夜晚的凤凰古城灯火辉煌，沱江两岸的吊脚楼倒影在水中，美不胜收。', english: 'Fenghuang Ancient Town at night is brilliantly lit, with the stilted buildings on both sides of the Tuo River reflected in the water, creating a breathtaking scene.' },
            { chinese: '古城内的苗族和土家族文化浓厚，游客可以欣赏到传统的民族表演。', english: 'The Miao and Tujia cultures are rich in the ancient town, and tourists can enjoy traditional ethnic performances.' },
            { chinese: '希望各位在凤凰古城度过美好的时光！', english: 'I hope you have a wonderful time in Fenghuang Ancient Town!' }
        ]
    },
    {
        title: '南岳衡山',
        sentences: [
            { chinese: '欢迎来到南岳衡山，这里是中国五岳之一。', english: 'Welcome to Mount Heng, one of the Five Great Mountains in China.' },
            { chinese: '衡山位于湖南省衡阳市，海拔1300.2米。', english: 'Mount Heng is located in Hengyang City, Hunan Province, with an altitude of one thousand three hundred point two meters.' },
            { chinese: '衡山是中国著名的道教和佛教圣地，有"南岳独秀"的美誉。', english: 'Mount Heng is a famous Taoist and Buddhist sacred site in China, known as "the unique beauty of the southern mountain".' },
            { chinese: '衡山有72峰，其中祝融峰是最高峰。', english: 'Mount Heng has seventy-two peaks, among which Zhurong Peak is the highest.' },
            { chinese: '山上有南岳大庙、祝融殿、藏经殿等著名建筑。', english: 'There are famous buildings such as Nanyue Temple, Zhurong Hall, and Tripitaka Hall on the mountain.' },
            { chinese: '南岳大庙是中国南方最大的古建筑群之一，占地面积98000平方米。', english: 'Nanyue Temple is one of the largest ancient architectural complexes in southern China, covering an area of ninety-eight thousand square meters.' },
            { chinese: '衡山是国家5A级旅游景区，也是国家级自然保护区。', english: 'Mount Heng is a national five-A-level tourist attraction and a national nature reserve.' },
            { chinese: '衡山的云海、日出、雾凇等自然景观非常壮观。', english: 'The natural landscapes of Mount Heng, such as sea of clouds, sunrise, and rime, are truly spectacular.' },
            { chinese: '每年的农历八月十五，衡山会举办盛大的庙会活动。', english: 'Every year on the fifteenth day of the eighth lunar month, a grand temple fair is held on Mount Heng.' },
            { chinese: '希望各位在南岳衡山度过愉快的时光！', english: 'I hope you have a pleasant time at Mount Heng!' }
        ]
    },
    {
        title: '炎帝陵',
        sentences: [
            { chinese: '欢迎来到炎帝陵，这里是中华民族的始祖炎帝的陵寝。', english: 'Welcome to Yan Emperor Mausoleum, the mausoleum of Yan Emperor, the ancestor of the Chinese nation.' },
            { chinese: '炎帝陵位于湖南省株洲市炎陵县，是国家5A级旅游景区。', english: 'Yan Emperor Mausoleum is located in Yanling County, Zhuzhou City, Hunan Province, a national five-A-level tourist attraction.' },
            { chinese: '炎帝是中国古代传说中的部落首领，被尊为中华民族的始祖之一。', english: 'Yan Emperor was a tribal leader in ancient Chinese legends, revered as one of the ancestors of the Chinese nation.' },
            { chinese: '炎帝陵始建于西汉时期，已有2000多年的历史。', english: 'Yan Emperor Mausoleum was built during the Western Han Dynasty, with a history of more than two thousand years.' },
            { chinese: '陵内有炎帝殿、神农殿、御碑园等建筑。', english: 'There are buildings such as Yan Emperor Hall, Shennong Hall, and Imperial Stele Garden within the mausoleum complex.' },
            { chinese: '每年的农历四月二十六日，这里会举办盛大的炎帝祭祀大典。', english: 'Every year on the twenty-sixth day of the fourth lunar month, a grand Yan Emperor sacrifice ceremony is held here.' },
            { chinese: '炎帝陵是全国重点文物保护单位，也是爱国主义教育基地。', english: 'Yan Emperor Mausoleum is a national key cultural relics protection unit and a patriotism education base.' },
            { chinese: '炎帝陵的建筑风格古朴典雅，体现了中国传统建筑的特色。', english: 'The architectural style of Yan Emperor Mausoleum is simple and elegant, reflecting the characteristics of traditional Chinese architecture.' },
            { chinese: '炎帝陵周围的自然风光优美，山水环绕，环境清幽。', english: 'The natural scenery around Yan Emperor Mausoleum is beautiful, with mountains and water surrounding it, creating a peaceful environment.' },
            { chinese: '希望各位在炎帝陵度过有意义的时光！', english: 'I hope you have a meaningful time at Yan Emperor Mausoleum!' }
        ]
    },
    {
        title: '东江湖',
        sentences: [
            { chinese: '欢迎来到东江湖，这里是湖南省最大的人工湖。', english: 'Welcome to Dongjiang Lake, the largest artificial lake in Hunan Province.' },
            { chinese: '东江湖位于湖南省郴州市资兴市，总面积160平方公里。', english: 'Dongjiang Lake is located in Zixing City, Chenzhou City, Hunan Province, with a total area of one hundred and sixty square kilometers.' },
            { chinese: '东江湖是国家5A级旅游景区，也是国家级风景名胜区。', english: 'Dongjiang Lake is a national five-A-level tourist attraction and a national scenic spot.' },
            { chinese: '东江湖的水质清澈，达到国家一级饮用水标准。', english: 'The water quality of Dongjiang Lake is crystal clear, meeting the national first-class drinking water standard.' },
            { chinese: '东江湖的雾漫小东江是其著名的景观，每天清晨和傍晚，江面会出现层层白雾。', english: 'The misty Xiaodong River section of Dongjiang Lake is its famous scenic spot. Every morning and evening, layers of white mist appear on the water surface.' },
            { chinese: '东江湖周边有东江大坝、龙景峡谷、兜率岛等景点。', english: 'There are scenic spots such as Dongjiang Dam, Longjing Gorge, and Doushuai Island around Dongjiang Lake.' },
            { chinese: '东江湖是一个集山水观光、休闲度假、水上运动于一体的旅游胜地。', english: 'Dongjiang Lake is a tourist destination that combines mountain and water sightseeing, leisure vacations, and water sports.' },
            { chinese: '每年的4月至10月是东江湖的最佳旅游季节，此时气候宜人，景色优美。', english: 'April to October every year is the best tourist season for Dongjiang Lake, when the climate is pleasant and the scenery is beautiful.' },
            { chinese: '东江湖的鱼类资源丰富，游客可以品尝到新鲜的东江鱼。', english: 'Dongjiang Lake is rich in fish resources, and tourists can taste fresh Dongjiang fish.' },
            { chinese: '希望各位在东江湖度过愉快的时光！', english: 'I hope you have a pleasant time at Dongjiang Lake!' }
        ]
    }
];

// 面试问答数据
const interviewQuestions = [
    {
        category: 'scenic',
        question: 'How would you introduce Zhangjiajie National Forest Park to foreign tourists?',
        answer: '张家界国家森林公园是世界自然遗产，以其独特的石英砂岩峰林地貌闻名。公园内有3000多座石峰，形态各异，宛如仙境。著名的"哈利路亚山"就位于这里，因电影《阿凡达》而闻名。公园内的金鞭溪，溪水清澈，两岸峰林如画。张家界国家森林公园是国家5A级旅游景区，也是世界地质公园。'
    },
    {
        category: 'scenic',
        question: 'What are the main attractions in Fenghuang Ancient Town?',
        answer: '凤凰古城的主要景点包括虹桥、万名塔、夺翠楼等。古城依山傍水，沱江穿城而过，景色优美。古城内保存了大量明清时期的建筑，吊脚楼是其特色。凤凰古城是著名作家沈从文的故乡，他的《边城》就是以凤凰为背景。'
    },
    {
        category: 'scenic',
        question: 'How would you explain the cultural significance of Yuelu Academy?',
        answer: '岳麓书院是中国古代四大书院之一，创建于北宋开宝九年（公元976年）。它是中国古代教育的重要象征，培养了许多杰出人才。岳麓书院的建筑风格体现了中国传统建筑的特色，具有重要的历史和文化价值。'
    },
    {
        category: 'scenic',
        question: 'What makes Tianmen Mountain special?',
        answer: '天门山因山顶有一个天然形成的天门洞而得名。天门洞高131.5米，宽57米，深60米，是世界上最高的天然穿山溶洞。天门山索道是世界上最长的高山客运索道，全长7455米。山上有999级天梯，象征着天长地久。天门山的玻璃栈道是世界上最长的悬挑玻璃栈道。'
    },
    {
        category: 'scenic',
        question: 'How would you describe the beauty of Dongjiang Lake?',
        answer: '东江湖是湖南省最大的人工湖，总面积160平方公里。东江湖的水质清澈，达到国家一级饮用水标准。东江湖的雾漫小东江是其著名的景观，每天清晨和傍晚，江面会出现层层白雾，宛如仙境。东江湖周边有东江大坝、龙景峡谷、兜率岛等景点。'
    },
    {
        category: 'scenic',
        question: 'What is the historical significance of Shaoshan?',
        answer: '韶山是伟大领袖毛泽东的故乡。毛泽东同志于1893年12月26日出生在韶山冲。韶山冲有毛泽东同志的故居，是一座典型的南方农家住宅。韶山还有毛泽东同志纪念馆，展示了他的生平事迹和革命历程。韶山是国家5A级旅游景区，也是全国爱国主义教育基地。'
    },
    {
        category: 'scenic',
        question: 'How would you introduce Yueyang Tower to tourists?',
        answer: '岳阳楼是中国四大名楼之一，位于湖南省岳阳市，坐落在洞庭湖东岸。岳阳楼始建于东汉末年，已有1800多年的历史。唐代诗人范仲淹的《岳阳楼记》使岳阳楼名扬天下。岳阳楼高三层，气势雄伟，飞檐翘角，造型优美。站在岳阳楼上，可以俯瞰洞庭湖的壮丽景色。'
    },
    {
        category: 'scenic',
        question: 'What are the main features of Mount Heng?',
        answer: '衡山是中国五岳之一，位于湖南省衡阳市，海拔1300.2米。衡山是中国著名的道教和佛教圣地，有"南岳独秀"的美誉。衡山有72峰，其中祝融峰是最高峰。山上有南岳大庙、祝融殿、藏经殿等著名建筑。衡山的云海、日出、雾凇等自然景观非常壮观。'
    },
    {
        category: 'scenic',
        question: 'How would you explain the importance of Yan Emperor Mausoleum?',
        answer: '炎帝陵是中华民族的始祖炎帝的陵寝，位于湖南省株洲市炎陵县。炎帝是中国古代传说中的部落首领，被尊为中华民族的始祖之一。炎帝陵始建于西汉时期，已有2000多年的历史。每年的农历四月二十六日，这里会举办盛大的炎帝祭祀大典。炎帝陵是全国重点文物保护单位，也是爱国主义教育基地。'
    },
    {
        category: 'scenic',
        question: 'What makes Orange Island a popular tourist destination?',
        answer: '橘子洲位于湘江中央，是一个长约5公里的江心洲。橘子洲因盛产橘子而得名，已有1700多年的历史。岛上有毛泽东青年艺术雕塑，高32米，是橘子洲的标志性建筑。橘子洲是国家5A级旅游景区，也是长沙市民休闲娱乐的好去处。夜晚的橘子洲灯光璀璨，是长沙夜景的重要组成部分。'
    },
    {
        category: 'emergency',
        question: 'What would you do if a tourist gets lost in the scenic area?',
        answer: '如果游客在景区迷路，我会首先保持冷静，安抚游客的情绪。然后询问游客最后看到的标志性建筑或景点，确定大致位置。同时，联系景区工作人员，利用景区监控系统寻找游客的踪迹。如果游客有手机，我会让他保持手机畅通，以便定位。如果情况严重，我会报警求助。'
    },
    {
        category: 'emergency',
        question: 'How would you handle a medical emergency during the tour?',
        answer: '如果在旅游过程中遇到医疗紧急情况，我会首先拨打当地的急救电话（120）。然后根据游客的症状进行初步的急救处理，如心肺复苏、止血等。同时，联系景区工作人员，请求协助。在等待急救车的过程中，我会安抚其他游客的情绪，确保旅游团的秩序。'
    },
    {
        category: 'emergency',
        question: 'What would you do if there is a sudden change in weather?',
        answer: '如果遇到天气突然变化，如暴雨、雷电等，我会首先确保游客的安全。将游客转移到安全的地方，如室内场馆或避雨棚。同时，联系景区工作人员，了解天气情况和景区的应急预案。如果天气情况严重，我会调整旅游行程，确保游客的安全。'
    },
    {
        category: 'emergency',
        question: 'How would you handle a tourist who loses their passport?',
        answer: '如果游客丢失护照，我会首先安抚游客的情绪，让他不要着急。然后帮助游客回忆最后一次看到护照的地方，协助寻找。如果找不到，我会联系当地的公安机关，报案并开具证明。同时，联系游客所在国家的驻华使馆或领事馆，协助游客办理临时护照或旅行证。'
    },
    {
        category: 'emergency',
        question: 'What would you do if a tourist has a conflict with a local vendor?',
        answer: '如果游客与当地商贩发生冲突，我会首先上前调解，了解事情的经过。然后根据情况进行处理，如协调双方沟通，解决纠纷。如果情况严重，我会联系景区工作人员或当地公安机关，请求协助。同时，我会安抚游客的情绪，确保旅游行程的顺利进行。'
    },
    {
        category: 'emergency',
        question: 'How would you handle a transportation delay?',
        answer: '如果遇到交通延误，我会首先向游客说明情况，安抚游客的情绪。然后联系相关部门，了解延误的原因和预计恢复时间。根据情况调整旅游行程，如安排其他活动或景点。同时，为游客提供必要的服务，如餐饮、休息等。'
    },
    {
        category: 'emergency',
        question: 'What would you do if a tourist falls ill during the tour?',
        answer: '如果游客在旅游过程中生病，我会首先询问游客的症状，判断病情的严重程度。如果病情较轻，我会建议游客休息，并提供必要的药物。如果病情较重，我会立即拨打急救电话，送游客去医院治疗。同时，联系游客的家属，告知情况。'
    },
    {
        category: 'emergency',
        question: 'How would you handle a fire emergency in the hotel?',
        answer: '如果在酒店遇到火灾，我会首先保持冷静，引导游客按照消防通道撤离。提醒游客用湿毛巾捂住口鼻，弯腰低姿前行。同时，拨打火警电话（119），告知火灾的位置和情况。在确保游客安全撤离后，协助酒店工作人员进行灭火和救援工作。'
    },
    {
        category: 'emergency',
        question: 'What would you do if a tourist is injured during an activity?',
        answer: '如果游客在活动中受伤，我会首先查看游客的伤势，进行初步的急救处理，如止血、包扎等。然后根据伤势的严重程度，决定是否需要送医治疗。如果伤势较轻，我会建议游客休息；如果伤势较重，我会立即拨打急救电话，送游客去医院治疗。同时，联系游客的家属，告知情况。'
    },
    {
        category: 'emergency',
        question: 'How would you handle a natural disaster during the tour?',
        answer: '如果在旅游过程中遇到自然灾害，如地震、泥石流等，我会首先确保游客的安全，引导游客到安全的地方躲避。然后联系当地的应急管理部门，了解灾害的情况和救援措施。同时，安抚游客的情绪，提供必要的物资和服务。在灾害过后，协助游客撤离灾区，确保游客的安全。'
    },
    {
        category: 'service',
        question: 'How would you handle a tourist who has special dietary requirements?',
        answer: '如果游客有特殊的饮食要求，我会首先了解游客的具体需求，如素食、清真食品、过敏食物等。然后与餐厅沟通，确保餐厅能够提供符合游客需求的食物。在安排餐食时，我会特别注意游客的饮食要求，确保游客能够吃到满意的食物。'
    },
    {
        category: 'service',
        question: 'What would you do if a tourist complains about the accommodation?',
        answer: '如果游客对住宿条件不满意，我会首先倾听游客的投诉，了解具体的问题。然后与酒店工作人员沟通，寻求解决方案，如更换房间、改善服务等。如果问题无法解决，我会向上级汇报，寻求进一步的解决方案。同时，我会安抚游客的情绪，确保旅游行程的顺利进行。'
    },
    {
        category: 'service',
        question: 'How would you handle a tourist who wants to change the itinerary?',
        answer: '如果游客想要更改行程，我会首先了解游客的具体需求和原因。然后根据旅游合同和实际情况，评估更改行程的可能性。如果更改行程不会影响其他游客的利益，我会尽量满足游客的需求。如果更改行程会影响其他游客的利益，我会向游客解释情况，寻求其他解决方案。'
    },
    {
        category: 'service',
        question: 'What would you do if a tourist is not satisfied with the tour guide service?',
        answer: '如果游客对导游服务不满意，我会首先倾听游客的意见和建议，了解具体的问题。然后反思自己的服务，如有不足之处，立即改进。同时，向游客道歉，表达改进的决心。如果游客的意见合理，我会尽量满足游客的需求，确保游客的旅游体验。'
    },
    {
        category: 'service',
        question: 'How would you handle a group of tourists with different interests?',
        answer: '如果旅游团中有不同兴趣的游客，我会首先了解每个游客的兴趣爱好。然后在安排行程时，尽量兼顾不同游客的需求，如安排自由活动时间，让游客可以根据自己的兴趣选择活动。同时，我会提供详细的景区介绍，让游客了解景区的各个方面，满足不同游客的兴趣需求。'
    },
    {
        category: 'service',
        question: 'What would you do if a tourist loses their luggage?',
        answer: '如果游客丢失行李，我会首先安抚游客的情绪，让他不要着急。然后帮助游客回忆最后一次看到行李的地方，协助寻找。如果找不到，我会联系相关部门，如航空公司、酒店等，寻求帮助。同时，提醒游客准备必要的物品，确保旅游行程的顺利进行。'
    },
    {
        category: 'service',
        question: 'How would you handle a tourist who is late for the tour?',
        answer: '如果游客迟到，我会首先联系游客，了解迟到的原因和预计到达时间。然后根据情况调整行程，确保其他游客的时间不受影响。同时，我会提醒游客注意时间，避免再次迟到。如果游客迟到时间较长，我会向上级汇报，寻求解决方案。'
    },
    {
        category: 'service',
        question: 'What would you do if a tourist wants to buy souvenirs?',
        answer: '如果游客想要购买纪念品，我会向游客介绍当地的特色产品，如湘绣、黑茶、醴陵瓷器等。同时，提醒游客注意产品的质量和价格，避免购买到假冒伪劣产品。如果游客需要，我会陪同游客购买，提供必要的建议和帮助。'
    },
    {
        category: 'service',
        question: 'How would you handle a tourist who has language barriers?',
        answer: '如果游客有语言障碍，我会尽量使用简单的英语或游客熟悉的语言与游客交流。同时，我会使用肢体语言、图片等方式辅助沟通。如果有必要，我会寻求翻译的帮助，确保游客能够理解我的介绍和指引。'
    },
    {
        category: 'service',
        question: 'What would you do if a tourist has a complaint about the tour price?',
        answer: '如果游客对旅游价格有异议，我会首先向游客解释旅游价格的构成，如交通、住宿、餐饮、门票等费用。然后根据旅游合同，说明价格的合理性。如果游客仍然有异议，我会向上级汇报，寻求解决方案。同时，我会尽量提供优质的服务，让游客感到物有所值。'
    },
    {
        category: 'policy',
        question: 'What are the visa requirements for foreign tourists visiting China?',
        answer: '外国游客访问中国需要申请签证。根据不同国家和地区的情况，签证类型和要求可能有所不同。一般来说，外国游客需要提供有效的护照、签证申请表、照片等材料。对于团队旅游，旅行社可以协助办理团体签证。此外，有些国家的公民可以享受免签或落地签政策。'
    },
    {
        category: 'policy',
        question: 'What are the regulations for foreign tourists when visiting religious sites in China?',
        answer: '外国游客在参观宗教场所时，需要遵守中国的法律法规和宗教场所的规定。具体来说，游客需要尊重宗教信仰和习俗，保持安静，不随意触摸宗教物品，不拍照或录像（如果有明确禁止的标志）。此外，游客需要遵守场所的着装要求，如穿着得体，不穿拖鞋、短裤等。'
    },
    {
        category: 'policy',
        question: 'What are the rules for taking photos in scenic areas?',
        answer: '在景区拍照时，游客需要遵守景区的规定。一般来说，景区内的自然景观和历史建筑可以拍照，但有些特殊区域可能禁止拍照，如博物馆的某些展品、宗教场所的内部等。此外，游客需要注意保护景区环境，不随意破坏植被或设施。如果使用无人机拍照，需要提前申请并获得批准。'
    },
    {
        category: 'policy',
        question: 'What are the regulations for carrying currency into and out of China?',
        answer: '外国游客携带货币进出中国需要遵守相关规定。根据中国的规定，入境时携带超过5000美元的现金需要向海关申报。出境时，携带超过20000元人民币或等值外币需要向海关申报。此外，游客可以使用信用卡、移动支付等方式在国内消费，更加方便快捷。'
    },
    {
        category: 'policy',
        question: 'What are the rules for shopping tax refunds for foreign tourists?',
        answer: '外国游客在中国大陆购物可以享受离境退税政策。具体来说，游客在指定的退税商店购买商品，金额超过500元人民币，可以在离境时申请退税。退税比例一般为11%，但需要扣除一定的手续费。游客需要在购物时索取退税申请表，并在离境时向海关出示商品和申请表，办理退税手续。'
    },
    {
        category: 'policy',
        question: 'What are the regulations for foreign tourists driving in China?',
        answer: '外国游客在中国驾驶需要持有有效的中国驾驶证或国际驾驶证。根据中国的规定，持有外国驾驶证的游客需要通过相关考试，换取中国驾驶证后才能驾驶。此外，游客需要遵守中国的交通规则，如靠右行驶、限速行驶等。如果游客没有中国驾驶证，建议选择公共交通或出租车出行。'
    },
    {
        category: 'policy',
        question: 'What are the rules for foreign tourists staying in hotels in China?',
        answer: '外国游客在中国入住酒店需要遵守相关规定。游客需要出示有效的护照或其他身份证件，办理登记手续。酒店会将游客的信息上传至公安机关系统。此外，游客需要遵守酒店的规定，如按时退房、保持房间整洁等。如果游客需要延长住宿时间，需要提前与酒店沟通。'
    },
    {
        category: 'policy',
        question: 'What are the regulations for foreign tourists visiting ethnic minority areas?',
        answer: '外国游客在参观少数民族地区时，需要尊重当地的民族风俗习惯和宗教信仰。具体来说，游客需要遵守当地的禁忌，如不随意进入他人的住所、不触摸宗教物品等。此外，游客需要注意保护环境，不随意破坏当地的自然景观和文化遗产。如果有疑问，可以向当地的导游或居民咨询。'
    },
    {
        category: 'policy',
        question: 'What are the rules for foreign tourists using the internet in China?',
        answer: '外国游客在中国使用互联网需要遵守中国的法律法规。中国的互联网审查制度可能会限制一些外国网站和应用的访问。游客可以使用VPN等工具访问这些网站，但需要注意，未经批准使用VPN可能违反中国的规定。此外，游客在使用互联网时需要遵守相关法律法规，不传播违法信息。'
    },
    {
        category: 'policy',
        question: 'What are the emergency contact numbers in China?',
        answer: '中国的紧急联系电话包括：报警电话110，急救电话120，火警电话119，交通事故电话122。外国游客在遇到紧急情况时，可以拨打这些电话寻求帮助。此外，游客可以联系所在国家的驻华使馆或领事馆，寻求领事保护和协助。'
    },
    {
        category: 'comprehensive',
        question: 'How would you introduce Hunan cuisine to foreign tourists?',
        answer: '湖南菜是中国八大菜系之一，以辣著称。湖南菜的特点是鲜、香、辣、酸，注重调味。著名的湖南菜包括剁椒鱼头、红烧肉、麻辣小龙虾、湘西土匪鸡等。湖南菜的辣不是单纯的辣味，而是辣中带香，回味无穷。游客可以在当地的餐馆品尝正宗的湖南菜，体验湖南的饮食文化。'
    },
    {
        category: 'comprehensive',
        question: 'What are the main festivals in Hunan?',
        answer: '湖南的主要节日包括春节、元宵节、清明节、端午节、中秋节等传统节日。此外，湖南还有一些地方特色节日，如苗族的四月八、土家族的摆手节、瑶族的盘王节等。这些节日都有独特的庆祝方式和文化内涵，游客可以在节日期间体验当地的民俗文化。'
    },
    {
        category: 'comprehensive',
        question: 'How would you describe the climate in Hunan?',
        answer: '湖南属于亚热带季风气候，四季分明。春季温暖湿润，夏季炎热多雨，秋季凉爽干燥，冬季寒冷潮湿。湖南的年平均气温在16-18摄氏度之间，年降水量在1200-1700毫米之间。游客可以根据不同的季节选择合适的衣物和旅游景点。'
    },
    {
        category: 'comprehensive',
        question: 'What are the main transportation options in Hunan?',
        answer: '湖南的交通非常便利，主要交通方式包括飞机、火车、汽车和水运。长沙黄花国际机场是湖南省的主要机场，有多条国内和国际航线。湖南省的铁路网络发达，有京广线、沪昆线等多条铁路干线。此外，湖南的公路网络也很完善，游客可以选择长途汽车或自驾出行。'
    },
    {
        category: 'comprehensive',
        question: 'How would you introduce Hunan\'s cultural heritage?',
        answer: '湖南有着丰富的文化遗产，包括世界文化遗产老司城遗址、世界自然遗产张家界武陵源、国家级非物质文化遗产湘绣、花鼓戏、土家族摆手舞等。这些文化遗产体现了湖南的历史和文化特色，是湖南的宝贵财富。游客可以通过参观博物馆、观看表演等方式了解湖南的文化遗产。'
    },
    {
        category: 'comprehensive',
        question: 'What are the best times to visit Hunan?',
        answer: '湖南的最佳旅游时间是春季（3-5月）和秋季（9-11月）。春季气温适宜，景色优美，是观赏桃花、油菜花等花卉的好时机。秋季天气凉爽，是观赏红叶、银杏等景观的好时机。夏季（6-8月）气温较高，但是可以避暑，如张家界、衡山等山区。冬季（12-2月）气温较低，但是可以体验雪景，如衡山的雾凇。'
    },
    {
        category: 'comprehensive',
        question: 'How would you handle a tourist who is interested in learning about Chinese history and culture?',
        answer: '如果游客对中国历史和文化感兴趣，我会向游客介绍湖南的历史文化景点，如岳麓书院、马王堆汉墓、炎帝陵等。同时，我会推荐游客参观当地的博物馆，如湖南省博物馆，了解湖南的历史和文化。此外，我会向游客介绍湖南的传统艺术和民俗文化，如湘绣、花鼓戏、土家族摆手舞等，让游客更深入地了解中国文化。'
    },
    {
        category: 'comprehensive',
        question: 'What are the main souvenirs that tourists can buy in Hunan?',
        answer: '湖南的主要纪念品包括湘绣、黑茶、醴陵瓷器、浏阳烟花、凤凰银器等。湘绣是中国四大名绣之一，以其精细的工艺和美丽的图案著称。黑茶是湖南的特产，具有保健功效。醴陵瓷器是中国著名的瓷器之一，以其洁白的质地和精美的图案著称。游客可以在当地的商店或市场购买这些纪念品，作为旅游的纪念。'
    },
    {
        category: 'comprehensive',
        question: 'How would you introduce Hunan\'s modern development?',
        answer: '湖南近年来发展迅速，特别是长沙、株洲、湘潭等地区。长沙是湖南省的省会，是一个现代化的城市，有许多高楼大厦和现代化的设施。湖南的交通、教育、科技等领域都取得了显著的成就。游客可以参观长沙的岳麓山、橘子洲等景点，感受湖南的现代发展和历史文化的融合。'
    },
    {
        category: 'comprehensive',
        question: 'What are the safety tips for tourists visiting Hunan?',
        answer: '游客在湖南旅游时需要注意以下安全事项：1. 注意个人财物安全，保管好护照、钱包等重要物品；2. 遵守交通规则，注意交通安全；3. 注意饮食卫生，避免食用不洁食物；4. 注意景区安全，遵守景区规定，不随意攀爬或进入危险区域；5. 注意天气变化，做好防晒、防雨等措施；6. 遇到紧急情况，及时拨打紧急电话寻求帮助。'
    }
];

// 笔试考点数据
const writtenExamPoints = {
    '导游业务': [
        '导游的定义：导游是指依照《导游人员管理条例》的规定取得导游证，接受旅行社委派，为旅游者提供向导、讲解及相关旅游服务的人员。',
        '导游的职责：1. 接受旅行社委派，为旅游者提供向导、讲解及相关旅游服务；2. 维护旅游者的人身和财产安全；3. 耐心解答旅游者的问询，协助处理旅途中的问题；4. 反映旅游者的意见和要求，协助安排旅游者的会见、座谈等活动。',
        '导游的权利：1. 人格尊严不受侵犯；2. 在旅游活动中享有调整或变更接待计划的权利；3. 对旅游者的违法违规行为有拒绝权；4. 对旅行社的违约行为有投诉权。',
        '导游的义务：1. 遵守职业道德，尊重旅游者的宗教信仰、民族风俗和生活习惯；2. 向旅游者讲解旅游地点的人文和自然情况，介绍风土人情和习俗；3. 向旅游者提醒注意安全，引导旅游者健康、文明旅游；4. 按照旅行社确定的接待计划，安排旅游者的旅行、游览活动。',
        '导游服务的特点：1. 独立性强；2. 脑体高度结合；3. 复杂多变；4. 跨文化性。',
        '导游服务的原则：1. 游客至上原则；2. 服务至上原则；3. 履行合同原则；4. 公平对待原则；5. 合理而可能原则。',
        '导游服务的程序：1. 接站服务；2. 入店服务；3. 核对、商定日程；4. 参观游览服务；5. 用餐服务；6. 购物服务；7. 文娱活动服务；8. 送客服务。',
        '导游人员的素质要求：1. 良好的思想品德；2. 渊博的知识；3. 较强的语言表达能力；4. 较强的组织协调能力；5. 良好的心理素质；6. 健康的身体素质。',
        '导游人员的礼仪规范：1. 仪容仪表；2. 言谈举止；3. 接人待物；4. 礼貌礼节。',
        '导游讲解的方法：1. 分段讲解法；2. 突出重点法；3. 触景生情法；4. 虚实结合法；5. 问答法；6. 制造悬念法；7. 类比法；8. 画龙点睛法。'
    ],
    '政策法规': [
        '《中华人民共和国旅游法》：2013年10月1日起施行，是我国第一部旅游基本法。',
        '《导游人员管理条例》：1999年10月1日起施行，是规范导游人员管理的行政法规。',
        '《旅行社条例》：2009年5月1日起施行，是规范旅行社经营活动的行政法规。',
        '《中国公民出国旅游管理办法》：2002年7月1日起施行，是规范中国公民出国旅游活动的行政法规。',
        '旅游合同：是旅行社与旅游者之间设立、变更、终止旅游权利义务关系的协议。',
        '旅游保险：包括旅行社责任保险和旅游者个人保险。',
        '消费者权益保护：旅游者享有安全权、知情权、自主选择权、公平交易权、求偿权、结社权、获得有关知识权、人格尊严和民族风俗习惯受尊重权、监督权等权利。',
        '旅游安全：旅行社应当对可能危及旅游者人身、财产安全的事项，向旅游者作出真实的说明和明确的警示，并采取防止危害发生的必要措施。',
        '旅游投诉：旅游者可以向旅游行政管理部门投诉，也可以向消费者协会投诉。',
        '导游证：是导游人员从事导游活动的法定证件，有效期为3年。'
    ],
    '全国导游基础知识': [
        '中国的地理位置：位于亚洲东部，太平洋西岸，是一个海陆兼备的国家。',
        '中国的国土面积：约960万平方公里，居世界第三位。',
        '中国的人口：约14亿，是世界上人口最多的国家。',
        '中国的民族：共有56个民族，其中汉族人口最多，占总人口的91.51%。',
        '中国的语言：主要语言是汉语，有普通话和各地方言。',
        '中国的宗教：主要有佛教、道教、伊斯兰教、基督教等。',
        '中国的历史朝代：夏、商、周、秦、汉、三国、晋、南北朝、隋、唐、五代十国、宋、元、明、清。',
        '中国的四大发明：造纸术、印刷术、火药、指南针。',
        '中国的世界遗产：截至2023年，中国共有56项世界遗产，其中文化遗产38项，自然遗产14项，文化与自然双重遗产4项。',
        '中国的传统节日：春节、元宵节、清明节、端午节、中秋节、重阳节等。'
    ],
    '湖南导游基础知识': [
        '湖南的地理位置：位于中国中南部，长江中游南岸，洞庭湖以南，故名湖南。',
        '湖南的行政区划：全省辖13个市、1个自治州，共122个县（市、区）。',
        '湖南的人口：约7000万，主要民族有汉族、土家族、苗族、侗族、瑶族等。',
        '湖南的地形：以山地、丘陵为主，地势西高东低，三面环山，中部为丘陵盆地，北部为洞庭湖平原。',
        '湖南的气候：属于亚热带季风气候，四季分明，雨量充沛。',
        '湖南的河流：主要有湘江、资江、沅江、澧水四大水系，均注入洞庭湖。',
        '湖南的自然资源：矿产资源丰富，有"有色金属之乡"的美誉；水能资源丰富，是全国重要的水能基地之一。',
        '湖南的历史文化：历史悠久，文化底蕴深厚，是楚文化的发祥地之一。',
        '湖南的旅游资源：拥有张家界武陵源、崀山、衡山、岳阳楼-君山岛、韶山、炎帝陵等著名旅游景点。',
        '湖南的特色产业：工程机械、轨道交通、电子信息、新材料、生物医药等。'
    ]
};

// 笔试题库数据
const questionBank = [
    {
        type: 'multiple-choice',
        question: '下列哪项不是湖南的四大水系之一？',
        options: ['湘江', '资江', '沅江', '汉江'],
        answer: '汉江',
        explanation: '湖南的四大水系是湘江、资江、沅江、澧水，均注入洞庭湖。汉江是长江的支流，主要流经湖北。'
    },
    {
        type: 'multiple-choice',
        question: '下列哪项不是中国的四大发明？',
        options: ['造纸术', '印刷术', '火药', '瓷器'],
        answer: '瓷器',
        explanation: '中国的四大发明是造纸术、印刷术、火药、指南针。瓷器是中国的重要发明之一，但不属于四大发明。'
    },
    {
        type: 'multiple-choice',
        question: '导游人员的职责不包括下列哪项？',
        options: ['接受旅行社委派，为旅游者提供向导、讲解及相关旅游服务', '维护旅游者的人身和财产安全', '向旅游者推销商品', '耐心解答旅游者的问询，协助处理旅途中的问题'],
        answer: '向旅游者推销商品',
        explanation: '导游人员的职责包括接受旅行社委派，为旅游者提供向导、讲解及相关旅游服务；维护旅游者的人身和财产安全；耐心解答旅游者的问询，协助处理旅途中的问题；反映旅游者的意见和要求，协助安排旅游者的会见、座谈等活动。向旅游者推销商品不是导游人员的职责。'
    },
    {
        type: 'multiple-choice',
        question: '《中华人民共和国旅游法》施行的时间是？',
        options: ['2012年10月1日', '2013年10月1日', '2014年10月1日', '2015年10月1日'],
        answer: '2013年10月1日',
        explanation: '《中华人民共和国旅游法》于2013年10月1日起施行，是我国第一部旅游基本法。'
    },
    {
        type: 'multiple-choice',
        question: '下列哪项不是湖南的世界遗产？',
        options: ['张家界武陵源', '崀山', '衡山', '老司城遗址'],
        answer: '衡山',
        explanation: '湖南的世界遗产包括张家界武陵源（自然遗产）、崀山（自然遗产）、老司城遗址（文化遗产）。衡山是中国五岳之一，但尚未被列入世界遗产。'
    },
    {
        type: 'multiple-choice',
        question: '导游证的有效期是？',
        options: ['1年', '2年', '3年', '5年'],
        answer: '3年',
        explanation: '导游证是导游人员从事导游活动的法定证件，有效期为3年。'
    },
    {
        type: 'multiple-choice',
        question: '下列哪项不是湖南的特色产业？',
        options: ['工程机械', '轨道交通', '电子信息', '钢铁工业'],
        answer: '钢铁工业',
        explanation: '湖南的特色产业包括工程机械、轨道交通、电子信息、新材料、生物医药等。钢铁工业不是湖南的特色产业。'
    },
    {
        type: 'multiple-choice',
        question: '下列哪项不是导游服务的原则？',
        options: ['游客至上原则', '服务至上原则', '利润至上原则', '履行合同原则'],
        answer: '利润至上原则',
        explanation: '导游服务的原则包括游客至上原则、服务至上原则、履行合同原则、公平对待原则、合理而可能原则。利润至上原则不是导游服务的原则。'
    },
    {
        type: 'multiple-choice',
        question: '湖南的省会是？',
        options: ['长沙', '株洲', '湘潭', '衡阳'],
        answer: '长沙',
        explanation: '湖南的省会是长沙，是湖南省的政治、经济、文化中心。'
    },
    {
        type: 'multiple-choice',
        question: '下列哪项不是中国的传统节日？',
        options: ['春节', '元宵节', '清明节', '圣诞节'],
        answer: '圣诞节',
        explanation: '中国的传统节日包括春节、元宵节、清明节、端午节、中秋节、重阳节等。圣诞节是西方的传统节日，不是中国的传统节日。'
    },
    {
        type: 'true-false',
        question: '湖南的简称是"湘"，因湘江而得名。',
        answer: 'true',
        explanation: '湖南的简称是"湘"，因湘江是湖南省最大的河流而得名。'
    },
    {
        type: 'true-false',
        question: '导游人员在旅游活动中享有调整或变更接待计划的权利。',
        answer: 'true',
        explanation: '导游人员在旅游活动中享有调整或变更接待计划的权利，但必须符合一定的条件，如遇到不可抗力等特殊情况。'
    },
    {
        type: 'true-false',
        question: '中国的国土面积约960万平方公里，居世界第一位。',
        answer: 'false',
        explanation: '中国的国土面积约960万平方公里，居世界第三位，仅次于俄罗斯和加拿大。'
    },
    {
        type: 'true-false',
        question: '湖南的四大水系均注入洞庭湖。',
        answer: 'true',
        explanation: '湖南的四大水系是湘江、资江、沅江、澧水，均注入洞庭湖，然后流入长江。'
    },
    {
        type: 'true-false',
        question: '《旅行社条例》于2009年5月1日起施行。',
        answer: 'true',
        explanation: '《旅行社条例》于2009年5月1日起施行，是规范旅行社经营活动的行政法规。'
    },
    {
        type: 'true-false',
        question: '导游人员的职责包括向旅游者推销商品。',
        answer: 'false',
        explanation: '导游人员的职责不包括向旅游者推销商品，导游人员不得向旅游者索取小费，不得诱导、欺骗、强迫旅游者消费。'
    },
    {
        type: 'true-false',
        question: '湖南的气候属于温带季风气候。',
        answer: 'false',
        explanation: '湖南的气候属于亚热带季风气候，四季分明，雨量充沛。'
    },
    {
        type: 'true-false',
        question: '中国的四大发明包括造纸术、印刷术、火药、指南针。',
        answer: 'true',
        explanation: '中国的四大发明是造纸术、印刷术、火药、指南针，对世界文明的发展产生了深远的影响。'
    },
    {
        type: 'true-false',
        question: '湖南的世界遗产包括张家界武陵源、崀山、老司城遗址。',
        answer: 'true',
        explanation: '湖南的世界遗产包括张家界武陵源（自然遗产）、崀山（自然遗产）、老司城遗址（文化遗产）。'
    },
    {
        type: 'true-false',
        question: '导游证的有效期为5年。',
        answer: 'false',
        explanation: '导游证的有效期为3年，有效期满需要换发。'
    }
];

// 初始化导游词模块
function initGuideWords() {
    const guideSelect = document.getElementById('guide-select');
    const guideContent = document.getElementById('guide-content');
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const stopBtn = document.getElementById('stop-btn');
    const speedControl = document.getElementById('speed-control');
    const speedValue = document.getElementById('speed-value');
    const hideChinese = document.getElementById('hide-chinese');
    const hideEnglish = document.getElementById('hide-english');
    const singleLoop = document.getElementById('single-loop');
    const fullLoop = document.getElementById('full-loop');
    
    // 加载导游词
    function loadGuideWords(index) {
        const guide = guideWords[index];
        guideContent.innerHTML = '';
        
        guide.sentences.forEach((sentence, i) => {
            const sentenceDiv = document.createElement('div');
            sentenceDiv.className = 'sentence';
            sentenceDiv.dataset.index = i;
            
            const chineseDiv = document.createElement('div');
            chineseDiv.className = 'chinese';
            chineseDiv.textContent = sentence.chinese;
            
            const englishDiv = document.createElement('div');
            englishDiv.className = 'english';
            englishDiv.textContent = sentence.english;
            
            sentenceDiv.appendChild(chineseDiv);
            sentenceDiv.appendChild(englishDiv);
            guideContent.appendChild(sentenceDiv);
        });
        
        currentGuideIndex = index;
        currentSentenceIndex = 0;
    }
    
    // 播放导游词
    function playGuideWords() {
        if (currentSentenceIndex >= guideWords[currentGuideIndex].sentences.length) {
            if (fullLoop.checked) {
                currentSentenceIndex = 0;
            } else {
                return;
            }
        }
        
        const sentence = guideWords[currentGuideIndex].sentences[currentSentenceIndex];
        const sentenceDiv = document.querySelector(`.sentence[data-index="${currentSentenceIndex}"]`);
        
        // 高亮当前句子
        document.querySelectorAll('.sentence').forEach(s => s.classList.remove('highlighted'));
        sentenceDiv.classList.add('highlighted');
        
        // 滚动到当前句子
        sentenceDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // 创建音频对象
        audio = new SpeechSynthesisUtterance(sentence.english);
        audio.rate = speed;
        
        // 尝试使用更自然的语音
        const voices = speechSynthesis.getVoices();
        // 优先选择英语语音，尤其是带语调和连读的
        const englishVoice = voices.find(voice => 
            voice.lang.startsWith('en-') && 
            (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Natural'))
        );
        if (englishVoice) {
            audio.voice = englishVoice;
        }
        
        // 设置语音参数，使发音更自然
        audio.pitch = 1.0; // 音调
        audio.volume = 1.0; // 音量
        
        audio.onend = () => {
            if (singleLoop.checked) {
                // 单句循环
                playGuideWords();
            } else {
                // 播放下一句
                currentSentenceIndex++;
                playGuideWords();
            }
        };
        
        // 确保语音播放的稳定性
        speechSynthesis.cancel(); // 先取消之前的播放
        speechSynthesis.speak(audio);
        isPlaying = true;
    }
    
    // 暂停播放
    function pauseGuideWords() {
        if (audio) {
            speechSynthesis.pause();
            isPlaying = false;
        }
    }
    
    // 停止播放
    function stopGuideWords() {
        if (audio) {
            speechSynthesis.cancel();
            isPlaying = false;
            currentSentenceIndex = 0;
            document.querySelectorAll('.sentence').forEach(s => s.classList.remove('highlighted'));
        }
    }
    
    // 调整语速
    function adjustSpeed() {
        speed = parseFloat(speedControl.value);
        speedValue.textContent = speed.toFixed(1) + 'x';
        if (audio) {
            audio.rate = speed;
        }
    }
    
    // 隐藏/显示中文
    function toggleChinese() {
        const chineseElements = document.querySelectorAll('.chinese');
        chineseElements.forEach(el => {
            if (hideChinese.checked) {
                el.style.display = 'none';
            } else {
                el.style.display = 'block';
            }
        });
    }
    
    // 隐藏/显示英文
    function toggleEnglish() {
        const englishElements = document.querySelectorAll('.english');
        englishElements.forEach(el => {
            if (hideEnglish.checked) {
                el.style.display = 'none';
            } else {
                el.style.display = 'block';
            }
        });
    }
    
    // 事件监听
    guideSelect.addEventListener('change', (e) => {
        loadGuideWords(parseInt(e.target.value));
    });
    
    playBtn.addEventListener('click', playGuideWords);
    pauseBtn.addEventListener('click', pauseGuideWords);
    stopBtn.addEventListener('click', stopGuideWords);
    speedControl.addEventListener('input', adjustSpeed);
    hideChinese.addEventListener('change', toggleChinese);
    hideEnglish.addEventListener('change', toggleEnglish);
    singleLoop.addEventListener('change', () => {
        if (singleLoop.checked) {
            fullLoop.checked = false;
        }
    });
    fullLoop.addEventListener('change', () => {
        if (fullLoop.checked) {
            singleLoop.checked = false;
        }
    });
    
    // 语音初始化
    function initVoices() {
        // 确保在页面加载时获取语音列表
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = function() {
                console.log('语音列表已加载');
            };
        }
    }
    
    // 初始加载
    loadGuideWords(0);
    initVoices();
}

// 初始化面试问答模块
function initInterview() {
    const sceneSelect = document.getElementById('scene-select');
    const randomQuestionBtn = document.getElementById('random-question-btn');
    const questionDisplay = document.getElementById('question-display');
    const hideAnswer = document.getElementById('hide-answer');
    
    // 随机抽题
    function randomQuestion() {
        const scene = sceneSelect.value;
        let filteredQuestions = interviewQuestions;
        
        if (scene !== 'all') {
            filteredQuestions = interviewQuestions.filter(q => q.category === scene);
        }
        
        const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
        const question = filteredQuestions[randomIndex];
        
        displayQuestion(question);
    }
    
    // 显示问题
    function displayQuestion(question) {
        questionDisplay.innerHTML = '';
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.textContent = question.question;
        
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer';
        answerDiv.textContent = question.answer;
        
        if (hideAnswer.checked) {
            answerDiv.style.display = 'none';
        }
        
        questionDisplay.appendChild(questionDiv);
        questionDisplay.appendChild(answerDiv);
    }
    
    // 隐藏/显示答案
    function toggleAnswer() {
        const answerDiv = document.querySelector('.answer');
        if (answerDiv) {
            if (hideAnswer.checked) {
                answerDiv.style.display = 'none';
            } else {
                answerDiv.style.display = 'block';
            }
        }
    }
    
    // 事件监听
    randomQuestionBtn.addEventListener('click', randomQuestion);
    hideAnswer.addEventListener('change', toggleAnswer);
    
    // 初始加载
    randomQuestion();
}

// 初始化笔试考点模块
function initWrittenExam() {
    const categoryTitles = document.querySelectorAll('.category-title');
    
    // 加载考点内容
    function loadExamPoints() {
        const categories = document.querySelectorAll('.category');
        
        categories.forEach((category, index) => {
            const title = category.querySelector('.category-title').textContent;
            const content = category.querySelector('.category-content');
            const points = writtenExamPoints[title];
            
            if (points) {
                content.innerHTML = '';
                const ul = document.createElement('ul');
                
                points.forEach(point => {
                    const li = document.createElement('li');
                    li.textContent = point;
                    ul.appendChild(li);
                });
                
                content.appendChild(ul);
            }
        });
    }
    
    // 折叠/展开功能
    function toggleCategory() {
        categoryTitles.forEach(title => {
            title.addEventListener('click', () => {
                const content = title.nextElementSibling;
                title.classList.toggle('collapsed');
                if (title.classList.contains('collapsed')) {
                    content.style.display = 'none';
                } else {
                    content.style.display = 'block';
                }
            });
        });
    }
    
    // 初始加载
    loadExamPoints();
    toggleCategory();
}

// 初始化笔试题库模块
function initQuestionBank() {
    const questionsContainer = document.getElementById('questions-container');
    const submitAnswersBtn = document.getElementById('submit-answers');
    const resetQuestionsBtn = document.getElementById('reset-questions');
    const resultDisplay = document.getElementById('result-display');
    
    // 加载题库
    function loadQuestions() {
        questionsContainer.innerHTML = '';
        resultDisplay.innerHTML = '';
        
        questionBank.forEach((question, index) => {
            const questionItem = document.createElement('div');
            questionItem.className = 'question-item';
            questionItem.dataset.index = index;
            
            const questionTitle = document.createElement('h4');
            questionTitle.textContent = `${index + 1}. ${question.question}`;
            
            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'options';
            
            if (question.type === 'multiple-choice') {
                question.options.forEach((option, i) => {
                    const optionDiv = document.createElement('div');
                    optionDiv.className = 'option';
                    
                    const input = document.createElement('input');
                    input.type = 'radio';
                    input.name = `question-${index}`;
                    input.value = option;
                    
                    const label = document.createElement('label');
                    label.textContent = option;
                    
                    optionDiv.appendChild(input);
                    optionDiv.appendChild(label);
                    optionsDiv.appendChild(optionDiv);
                });
            } else if (question.type === 'true-false') {
                const trueOption = document.createElement('div');
                trueOption.className = 'option';
                
                const trueInput = document.createElement('input');
                trueInput.type = 'radio';
                trueInput.name = `question-${index}`;
                trueInput.value = 'true';
                
                const trueLabel = document.createElement('label');
                trueLabel.textContent = '正确';
                
                trueOption.appendChild(trueInput);
                trueOption.appendChild(trueLabel);
                
                const falseOption = document.createElement('div');
                falseOption.className = 'option';
                
                const falseInput = document.createElement('input');
                falseInput.type = 'radio';
                falseInput.name = `question-${index}`;
                falseInput.value = 'false';
                
                const falseLabel = document.createElement('label');
                falseLabel.textContent = '错误';
                
                falseOption.appendChild(falseInput);
                falseOption.appendChild(falseLabel);
                
                optionsDiv.appendChild(trueOption);
                optionsDiv.appendChild(falseOption);
            }
            
            questionItem.appendChild(questionTitle);
            questionItem.appendChild(optionsDiv);
            questionsContainer.appendChild(questionItem);
        });
    }
    
    // 提交答案
    function submitAnswers() {
        let correctCount = 0;
        let totalCount = questionBank.length;
        
        questionBank.forEach((question, index) => {
            const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);
            const questionItem = document.querySelector(`.question-item[data-index="${index}"]`);
            
            if (selectedOption) {
                if (selectedOption.value === question.answer) {
                    questionItem.classList.add('correct');
                    correctCount++;
                } else {
                    questionItem.classList.add('incorrect');
                    
                    // 添加解析
                    const explanationDiv = document.createElement('div');
                    explanationDiv.className = 'explanation';
                    explanationDiv.textContent = `解析：${question.explanation}`;
                    questionItem.appendChild(explanationDiv);
                }
            } else {
                questionItem.classList.add('incorrect');
                
                // 添加解析
                const explanationDiv = document.createElement('div');
                explanationDiv.className = 'explanation';
                explanationDiv.textContent = `解析：${question.explanation}`;
                questionItem.appendChild(explanationDiv);
            }
        });
        
        // 显示结果
        resultDisplay.innerHTML = `
            <h3>答题结果</h3>
            <p>总题数：${totalCount}</p>
            <p>正确数：${correctCount}</p>
            <p>错误数：${totalCount - correctCount}</p>
            <p>正确率：${((correctCount / totalCount) * 100).toFixed(1)}%</p>
        `;
    }
    
    // 重置题库
    function resetQuestions() {
        loadQuestions();
    }
    
    // 事件监听
    submitAnswersBtn.addEventListener('click', submitAnswers);
    resetQuestionsBtn.addEventListener('click', resetQuestions);
    
    // 初始加载
    loadQuestions();
}

// 初始化所有模块
function init() {
    initNavigation();
    initGuideWords();
    initInterview();
    initWrittenExam();
    initQuestionBank();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);

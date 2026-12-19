import { QuizQuestion, StationMeta } from '../types/game';
import { project } from './africaGeo';

// Generated image assets from our single batch
export const ASSETS = {
  heroPanorama: '/src/assets/images/hero_africa_panorama_1797648267976.jpg',
  mascotElephant: '/src/assets/images/mascot_elephant_guide_1797648268582.jpg',
  biomeEquatorial: '/src/assets/images/biome_equatorial_1797648267020.jpg',
  biomeTropical: '/src/assets/images/biome_tropical_1797648269170.jpg',
  biomeDesert: '/src/assets/images/biome_desert_1797648269335.jpg',
  biomeSubtropical: '/src/assets/images/biome_subtropical_1797648268001.jpg',
};

export const STATIONS: StationMeta[] = [
  {
    id: 1,
    title: 'Định vị châu Phi',
    shortTitle: 'Định vị',
    badgeName: 'Nhà định vị',
    subtitle: 'Vị trí địa lí, hình dạng và kích thước',
    color: '#0284c7',
    softBg: '#e0f2fe',
    mapX: project(5, 29)[0],
    mapY: project(5, 29)[1],
    objective: 'Xác định các đại dương, biển, châu lục tiếp giáp, đường Xích đạo, hai chí tuyến và hình dạng châu Phi.',
  },
  {
    id: 2,
    title: 'Giải mã địa hình',
    shortTitle: 'Địa hình',
    badgeName: 'Nhà địa lí',
    subtitle: 'Cao nguyên, bồn địa, núi và hoang mạc',
    color: '#b45309',
    softBg: '#fef3c7',
    mapX: project(22, 22)[0],
    mapY: project(22, 22)[1],
    objective: 'Nhận biết đặc điểm địa hình đơn giản dạng khối cao nguyên cùng các dạng địa hình tiêu biểu.',
  },
  {
    id: 3,
    title: 'Kho báu lòng đất',
    shortTitle: 'Khoáng sản',
    badgeName: 'Thợ săn kho báu',
    subtitle: 'Tài nguyên khoáng sản phong phú',
    color: '#ca8a04',
    softBg: '#fef9c3',
    mapX: project(26, -19)[0],
    mapY: project(26, -19)[1],
    objective: 'Khám phá kí hiệu và phân bố các khoáng sản tiêu biểu: vàng, kim cương, đồng, uranium, dầu mỏ.',
  },
  {
    id: 4,
    title: 'Thử thách khí hậu',
    shortTitle: 'Khí hậu',
    badgeName: 'Nhà khoa học khí hậu',
    subtitle: 'Đới khí hậu và môi trường tự nhiên',
    color: '#d97706',
    softBg: '#ffedd5',
    mapX: project(15, 7)[0],
    mapY: project(15, 7)[1],
    objective: 'Phân tích sự phân bố đối xứng qua Xích đạo của các đới khí hậu và đặc trưng từng môi trường.',
  },
  {
    id: 5,
    title: 'Dòng sông huyền thoại',
    shortTitle: 'Sông hồ',
    badgeName: 'Nhà thám hiểm sông nước',
    subtitle: 'Sông Nin, sông Công-gô và hồ Victoria',
    color: '#0d9488',
    softBg: '#ccfbf1',
    mapX: project(33, 4)[0],
    mapY: project(33, 4)[1],
    objective: 'Lần theo dòng chảy sông Nin, sông Công-gô và tìm hiểu vai trò của sông, hồ đối với đời sống.',
  },
  {
    id: 6,
    title: 'Nhà bảo vệ thiên nhiên',
    shortTitle: 'Bảo vệ',
    badgeName: 'Nhà bảo vệ thiên nhiên',
    subtitle: 'Bảo vệ môi trường và sinh vật',
    color: '#15803d',
    softBg: '#dcfce7',
    mapX: project(38, -11)[0],
    mapY: project(38, -11)[1],
    objective: 'Giải quyết các tình huống môi trường và đưa 12 loài động vật về sinh cảnh tự nhiên phù hợp.',
  },
];

// ================= STATION 1 DATA =================
export interface NeighborDropZone {
  id: string;
  label: string;
  x: number;
  y: number;
  kind: 'sea' | 'ocean' | 'continent';
  fact: string;
}

export const S1_NEIGHBORS: NeighborDropZone[] = [
  {
    id: 'europe',
    label: 'Châu Âu',
    x: 280,
    y: 34,
    kind: 'continent',
    fact: 'Châu Âu nằm ở phía bắc châu Phi, ngăn cách nhau bởi biển Địa Trung Hải.',
  },
  {
    id: 'mediterranean',
    label: 'Địa Trung Hải',
    x: 380,
    y: 80,
    kind: 'sea',
    fact: 'Biển Địa Trung Hải bao bọc phía bắc châu Phi, nối với Đại Tây Dương qua eo biển Gi-bran-ta.',
  },
  {
    id: 'asia',
    label: 'Châu Á',
    x: 615,
    y: 120,
    kind: 'continent',
    fact: 'Châu Á nằm ở phía đông bắc châu Phi, ngăn cách bởi kênh đào Xuy-ê và Biển Đỏ.',
  },
  {
    id: 'redsea',
    label: 'Biển Đỏ',
    x: 575,
    y: 222,
    kind: 'sea',
    fact: 'Biển Đỏ nằm giữa đông bắc châu Phi và bán đảo Ả-rập (châu Á).',
  },
  {
    id: 'atlantic',
    label: 'Đại Tây Dương',
    x: 112,
    y: 445,
    kind: 'ocean',
    fact: 'Đại Tây Dương trải dài dọc toàn bộ bờ tây châu Phi.',
  },
  {
    id: 'indian',
    label: 'Ấn Độ Dương',
    x: 668,
    y: 485,
    kind: 'ocean',
    fact: 'Ấn Độ Dương bao bọc bờ đông và đông nam châu Phi, nơi có đảo lớn Ma-đa-ga-xca.',
  },
];

export const S1_QUESTIONS: QuizQuestion[] = [
  {
    id: 's1-q1',
    question: 'Đường Xích đạo (0°) đi qua phần nào của châu Phi?',
    options: [
      'Đi qua gần chính giữa châu Phi',
      'Chỉ đi qua cực bắc châu Phi',
      'Chỉ đi qua mũi phía nam châu Phi',
      'Không đi qua châu Phi',
    ],
    correctIndex: 0,
    explanation: 'Đường Xích đạo đi qua gần chính giữa châu Phi, nên phần lớn lãnh thổ nằm giữa hai chí tuyến.',
  },
  {
    id: 's1-q2',
    question: 'Hai đường chí tuyến đi qua châu Phi là những đường nào?',
    options: [
      'Chí tuyến Bắc (23°27′B) và Chí tuyến Nam (23°27′N)',
      'Chí tuyến Bắc và Vòng cực Bắc',
      'Chí tuyến Nam và Vòng cực Nam',
      'Kinh tuyến gốc và Vòng cực Bắc',
    ],
    correctIndex: 0,
    explanation: 'Cả Chí tuyến Bắc và Chí tuyến Nam đều chạy ngang qua châu Phi, khiến phần lớn lãnh thổ nằm trong đới nóng.',
  },
  {
    id: 's1-q3',
    question: 'Diện tích của châu Phi (kể cả các đảo) khoảng bao nhiêu?',
    options: [
      'Khoảng 10,5 triệu km²',
      'Khoảng 30,3 triệu km² (lớn thứ ba thế giới)',
      'Khoảng 44,4 triệu km² (lớn nhất thế giới)',
      'Khoảng 17,8 triệu km²',
    ],
    correctIndex: 1,
    explanation: 'Châu Phi có diện tích khoảng 30,3 triệu km², là châu lục lớn thứ ba thế giới sau châu Á và châu Mỹ.',
  },
  {
    id: 's1-q4',
    question: 'Hình dạng lãnh thổ và đường bờ biển của châu Phi có đặc điểm nổi bật gì?',
    options: [
      'Kéo dài theo chiều tây – đông, rất nhiều đảo nhỏ',
      'Dạng hình khối rõ rệt, đường bờ biển ít bị chia cắt',
      'Gồm hàng nghìn hòn đảo rời rạc',
      'Đường bờ biển khúc khuỷu với rất nhiều bán đảo lớn',
    ],
    correctIndex: 1,
    explanation: 'Châu Phi có dạng hình khối rõ rệt, bờ biển ít bị chia cắt nên ít vịnh biển, bán đảo và đảo.',
  },
];

// ================= STATION 2 DATA =================
export interface TerrainDropItem {
  id: string;
  label: string;
  x: number;
  y: number;
  zoomScale: number;
  fact: string;
}

export const S2_TERRAIN_ITEMS: TerrainDropItem[] = [
  {
    id: 'atlas',
    label: 'Dãy At-lát',
    x: project(-2, 33)[0],
    y: project(-2, 33)[1],
    zoomScale: 1.9,
    fact: 'Dãy At-lát là dãy núi uốn nếp trẻ nằm ở vùng cực tây bắc châu Phi.',
  },
  {
    id: 'sahara',
    label: 'Hoang mạc Xa-ha-ra',
    x: project(11, 23)[0],
    y: project(11, 23)[1],
    zoomScale: 1.55,
    fact: 'Xa-ha-ra là hoang mạc nhiệt đới lớn nhất thế giới, trải rộng khắp Bắc Phi.',
  },
  {
    id: 'chad',
    label: 'Bồn địa Sát',
    x: project(15, 13)[0],
    y: project(15, 13)[1],
    zoomScale: 1.85,
    fact: 'Bồn địa Sát nằm ở vùng trung bắc châu Phi, ở giữa có hồ Sát cạn dần vào mùa khô.',
  },
  {
    id: 'congo',
    label: 'Bồn địa Công-gô',
    x: project(21, -1)[0],
    y: project(21, -1)[1],
    zoomScale: 1.8,
    fact: 'Bồn địa Công-gô rộng lớn ở vùng xích đạo, là nơi rừng rậm nhiệt đới phát triển xanh tốt.',
  },
  {
    id: 'eastplateau',
    label: 'Sơn nguyên Đông Phi',
    x: project(37.5, 2)[0],
    y: project(37.5, 2)[1],
    zoomScale: 1.75,
    fact: 'Sơn nguyên Đông Phi được nâng lên mạnh, có nhiều đỉnh núi lửa cao (như Ki-li-man-gia-rô) và các hồ sâu.',
  },
];

export const S2_QUESTIONS: QuizQuestion[] = [
  {
    id: 's2-q1',
    question: 'Đặc điểm chung nổi bật nhất của địa hình châu Phi là gì?',
    options: [
      'Chủ yếu là đồng bằng thấp và ven biển',
      'Khá đơn giản, phần lớn là khối cao nguyên khổng lồ',
      'Toàn bộ là các dãy núi cao hiểm trở như Hi-ma-lay-a',
      'Chủ yếu là các đảo núi lửa ngoài khơi',
    ],
    correctIndex: 1,
    explanation: 'Địa hình châu Phi khá đơn giản, có thể xem toàn bộ lục địa là một khối cao nguyên lớn.',
  },
  {
    id: 's2-q2',
    question: 'Độ cao trung bình của địa hình châu Phi khoảng bao nhiêu?',
    options: ['Khoảng 200 m', 'Khoảng 750 m', 'Khoảng 1 500 m', 'Khoảng 2 200 m'],
    correctIndex: 1,
    explanation: 'Châu Phi có độ cao trung bình khoảng 750 m — cao thứ ba thế giới (sau Nam Cực và châu Á).',
  },
  {
    id: 's2-q3',
    question: 'Hướng nghiêng chính của địa hình châu Phi là gì?',
    options: [
      'Cao ở đông nam, thấp dần về tây bắc',
      'Cao ở tây bắc, thấp dần về đông nam',
      'Cao ở chính giữa, thấp dần ra hai cực',
      'Thấp ở phía đông, cao ở ven biển phía tây',
    ],
    correctIndex: 0,
    explanation: 'Châu Phi có địa hình cao ở phía đông nam (sơn nguyên Đông Phi, Nam Phi) và thấp dần về phía tây bắc.',
  },
  {
    id: 's2-q4',
    question: 'Dạng địa hình đặc trưng nổi tiếng ở vùng Đông Phi là gì?',
    options: [
      'Đồng bằng phù sa rộng lớn nhất thế giới',
      'Các sơn nguyên, thung lũng tách giãn và hồ kiến tạo sâu',
      'Vịnh hẹp do băng hà tạo nên',
      'Quần đảo san hô trải dài',
    ],
    correctIndex: 1,
    explanation: 'Sơn nguyên Đông Phi nằm trên đới đứt gãy lớn nên có nhiều núi lửa, thung lũng sâu và hồ dài.',
  },
  {
    id: 's2-q5',
    question: 'Đỉnh núi cao nhất châu Phi là đỉnh nào?',
    options: ['Đỉnh Ê-vơ-rét', 'Đỉnh Ki-li-man-gia-rô (5 895 m)', 'Đỉnh Mông Blăng', 'Đỉnh Phú Sĩ'],
    correctIndex: 1,
    explanation: 'Ki-li-man-gia-rô (Tan-da-ni-a) cao 5 895 m, là ngọn núi cao nhất châu Phi với đỉnh phủ tuyết quanh năm dù gần Xích đạo.',
  },
];

// ================= STATION 3 DATA =================
export interface MineralItem {
  id: 'oil' | 'gold' | 'diamond' | 'copper' | 'uranium';
  name: string;
  regionNote: string;
  x: number;
  y: number;
  fact: string;
  uses: string;
}

// Positions grounded in standard Geography 7 textbook / Atlat mineral distribution
export const S3_MINERALS: MineralItem[] = [
  {
    id: 'oil',
    name: 'Dầu mỏ',
    regionNote: 'Bắc Phi (Li-bi, An-giê-ri) và vịnh Ghi-nê',
    x: project(13, 27)[0],
    y: project(13, 27)[1],
    fact: 'Dầu mỏ và khí tự nhiên tập trung chủ yếu ở Bắc Phi (An-giê-ri, Li-bi, Ai Cập) và vùng vịnh Ghi-nê (Ni-giê-ri-a).',
    uses: 'Nguyên liệu quan trọng sản xuất nhiên liệu, xăng dầu và hóa chất.',
  },
  {
    id: 'uranium',
    name: 'Uranium',
    regionNote: 'Tây Phi (Ni-giê) và Nam Phi (Na-mi-bi-a)',
    x: project(8, 17.5)[0],
    y: project(8, 17.5)[1],
    fact: 'Châu Phi sở hữu trữ lượng uranium lớn, nổi bật ở Ni-giê và Na-mi-bi-a.',
    uses: 'Là nguồn nhiên liệu chính cho các nhà máy điện hạt nhân.',
  },
  {
    id: 'copper',
    name: 'Đồng',
    regionNote: 'Trung – Nam Phi (Dăm-bi-a, CHDC Công-gô)',
    x: project(27, -11.5)[0],
    y: project(27, -11.5)[1],
    fact: 'Vành đai đồng Trung Phi (giữa Dăm-bi-a và CHDC Công-gô) là một trong những vùng giàu đồng nhất thế giới.',
    uses: 'Dùng làm dây dẫn điện, linh kiện điện tử và hợp kim.',
  },
  {
    id: 'diamond',
    name: 'Kim cương',
    regionNote: 'Nam Phi (Bốt-xoa-na, CH Nam Phi) và Trung Phi',
    x: project(23, -22)[0],
    y: project(23, -22)[1],
    fact: 'Châu Phi nổi tiếng thế giới về kim cương tự nhiên, tập trung nhiều ở Bốt-xoa-na, Cộng hòa Nam Phi và CHDC Công-gô.',
    uses: 'Dùng trong chế tác trang sức quý và mũi khoan công nghiệp siêu cứng.',
  },
  {
    id: 'gold',
    name: 'Vàng',
    regionNote: 'Nam Phi (CH Nam Phi) và Tây Phi (Ga-na)',
    x: project(28, -26.5)[0],
    y: project(28, -26.5)[1],
    fact: 'Cộng hòa Nam Phi và Ga-na là hai vùng khai thác vàng nổi bật hàng đầu của châu Phi.',
    uses: 'Kim loại quý dùng trong trang sức, dự trữ tài chính và vi mạch điện tử.',
  },
];

export const S3_QUESTIONS: QuizQuestion[] = [
  {
    id: 's3-q1',
    question: 'Nhận xét nào đúng nhất về tài nguyên khoáng sản ở châu Phi?',
    options: [
      'Rất nghèo nàn, hầu như không có khoáng sản',
      'Phong phú và đa dạng bậc nhất thế giới',
      'Chỉ có duy nhất than đá',
      'Chỉ phân bố ở phía bắc châu lục',
    ],
    correctIndex: 1,
    explanation: 'Khoáng sản châu Phi rất phong phú, đa dạng với trữ lượng lớn nhiều loại quý như vàng, kim cương, uranium, đồng, dầu mỏ.',
  },
  {
    id: 's3-q2',
    question: 'Dầu mỏ và khí tự nhiên ở châu Phi tập trung nhiều nhất ở khu vực nào?',
    options: [
      'Sơn nguyên Đông Phi',
      'Bắc Phi và vùng vịnh Ghi-nê',
      'Đảo Ma-đa-ga-xca',
      'Mũi cực nam châu Phi',
    ],
    correctIndex: 1,
    explanation: 'Bắc Phi (An-giê-ri, Li-bi, Ai Cập) và vùng vịnh Ghi-nê (Ni-giê-ri-a) là các khu vực giàu dầu mỏ lớn của châu Phi.',
  },
  {
    id: 's3-q3',
    question: 'Hai loại khoáng sản quý nổi tiếng nhất ở khu vực Nam Phi là gì?',
    options: ['Vàng và kim cương', 'Muối và than bùn', 'Thiếc và đá vôi', 'Bô-xít và đất sét'],
    correctIndex: 0,
    explanation: 'Cộng hòa Nam Phi, Bốt-xoa-na và các nước lân cận nổi tiếng thế giới với trữ lượng vàng và kim cương lớn.',
  },
  {
    id: 's3-q4',
    question: 'Việc khai thác khoáng sản hợp lí và bền vững ở châu Phi cần chú ý điều gì?',
    options: [
      'Khai thác cạn kiệt thật nhanh để thu lợi tức thì',
      'Chế biến sâu, hạn chế xuất khẩu thô và bảo vệ môi trường đất, nước',
      'Đổ toàn bộ chất thải xuống sông hồ gần mỏ',
      'Phá hủy rừng xung quanh khu mỏ không cần trồng lại',
    ],
    correctIndex: 1,
    explanation: 'Khai thác đi đôi với bảo vệ môi trường và chế biến nâng cao giá trị giúp phát triển bền vững cho người dân châu Phi.',
  },
];

// ================= STATION 4 DATA =================
export interface ClimateCardItem {
  id: 'equatorial' | 'subequatorial' | 'tropical' | 'subtropical';
  name: string;
  image: string;
  color: string;
  description: string;
  temp: string;
  rain: string;
  environmentName: string;
  distribution: string;
}

export const S4_CLIMATE_TYPES: ClimateCardItem[] = [
  {
    id: 'equatorial',
    name: 'Khí hậu xích đạo',
    image: ASSETS.biomeEquatorial,
    color: '#1e8449',
    description: 'Nóng ẩm quanh năm, mưa rất nhiều và đều giữa các tháng; rừng rậm xanh quanh năm phát triển.',
    temp: '25°C – 28°C quanh năm',
    rain: 'Trên 2 000 mm/năm',
    environmentName: 'Môi trường xích đạo',
    distribution: 'Quanh đường Xích đạo (bồn địa Công-gô, ven vịnh Ghi-nê).',
  },
  {
    id: 'subequatorial',
    name: 'Khí hậu cận xích đạo',
    image: ASSETS.biomeTropical,
    color: '#7ec850',
    description: 'Nhiệt độ cao quanh năm, một năm có hai mùa rõ rệt: mùa mưa và mùa khô; phổ biến đồng cỏ xa-van.',
    temp: 'Trên 20°C quanh năm',
    rain: '1 000 – 1 500 mm (mùa mưa)',
    environmentName: 'Môi trường cận xích đạo (nhiệt đới)',
    distribution: 'Nằm ở hai bên vùng xích đạo (Bắc và Nam Xích đạo).',
  },
  {
    id: 'tropical',
    name: 'Khí hậu nhiệt đới',
    image: ASSETS.biomeDesert,
    color: '#e5a92a',
    description: 'Khô nóng nhất châu Phi, lượng mưa rất ít, biên độ nhiệt ngày và đêm lớn; hình thành hoang mạc rộng lớn.',
    temp: 'Mùa hạ rất nóng (>30°C)',
    rain: 'Dưới 250 mm/năm (hoang mạc)',
    environmentName: 'Môi trường nhiệt đới / hoang mạc',
    distribution: 'Xung quanh hai đường chí tuyến (Xa-ha-ra, Na-míp, Ca-la-ha-ri).',
  },
  {
    id: 'subtropical',
    name: 'Khí hậu cận nhiệt',
    image: ASSETS.biomeSubtropical,
    color: '#6ca052',
    description: 'Mùa hạ nóng khô, mùa đông ấm áp và có mưa; thực vật lá cứng kiểu Địa Trung Hải.',
    temp: 'Mùa đông mát, mùa hạ nóng',
    rain: '500 – 800 mm (chủ yếu mùa đông)',
    environmentName: 'Môi trường cận nhiệt',
    distribution: 'Hai đầu cực bắc (ven Địa Trung Hải) và cực nam châu Phi.',
  },
];

export const S4_QUESTIONS: QuizQuestion[] = [
  {
    id: 's4-q1',
    question: 'Đặc điểm khí hậu chung nổi bật nhất của châu Phi là gì?',
    options: [
      'Lạnh giá quanh năm, tuyết phủ dày',
      'Khô và nóng bậc nhất thế giới, nhiệt độ trung bình năm trên 20°C',
      'Ôn hòa và mưa nhiều quanh năm ở mọi nơi',
      'Mùa đông lạnh sâu dưới 0°C khắp lục địa',
    ],
    correctIndex: 1,
    explanation: 'Do phần lớn lãnh thổ nằm giữa hai chí tuyến và có dạng hình khối ít biển ăn sâu, châu Phi khô nóng bậc nhất thế giới.',
  },
  {
    id: 's4-q2',
    question: 'Các đới khí hậu ở châu Phi phân bố như thế nào từ Xích đạo về phía hai cực?',
    options: [
      'Chỉ phân bố ở phía nam, không có ở phía bắc',
      'Gần như đối xứng qua Xích đạo: Xích đạo → Cận xích đạo → Nhiệt đới → Cận nhiệt',
      'Thay đổi từ đông sang tây không phụ thuộc vĩ độ',
      'Đảo ngược: Hoang mạc nằm ở Xích đạo, rừng rậm ở hai chí tuyến',
    ],
    correctIndex: 1,
    explanation: 'Vì Xích đạo đi qua gần chính giữa nên các đới khí hậu và môi trường châu Phi đối xứng rõ rệt qua Xích đạo.',
  },
  {
    id: 's4-q3',
    question: 'Kiểu môi trường tự nhiên nào chiếm diện tích rộng lớn ở vùng Chí tuyến Bắc châu Phi?',
    options: ['Môi trường xích đạo', 'Môi trường hoang mạc (Xa-ha-ra)', 'Môi trường đài nguyên', 'Môi trường ôn đới'],
    correctIndex: 1,
    explanation: 'Gần Chí tuyến Bắc có áp cao cận nhiệt thống trị, hơi ẩm khó vào sâu trong lục địa, tạo nên hoang mạc Xa-ha-ra rộng lớn.',
  },
  {
    id: 's4-q4',
    question: 'Vì sao vùng duyên hải phía bắc và cực nam châu Phi có kiểu khí hậu cận nhiệt (Địa Trung Hải)?',
    options: [
      'Vì nằm ở vĩ độ cận nhiệt (ngoài hai chí tuyến) và chịu ảnh hưởng của biển',
      'Vì nằm ngay trên đường Xích đạo',
      'Vì độ cao trên 5 000 m',
      'Vì có hoang mạc bao quanh cả bốn phía',
    ],
    correctIndex: 0,
    explanation: 'Hai đầu cực bắc và cực nam nằm ngoài vùng nội chí tuyến và giáp biển nên có khí hậu cận nhiệt dễ chịu hơn.',
  },
];

// ================= STATION 5 DATA =================
export interface RiverPinTarget {
  id: 'nile' | 'congo' | 'victoria';
  name: string;
  x: number;
  y: number;
  hint: string;
  fact: string;
}

export const S5_TARGETS: RiverPinTarget[] = [
  {
    id: 'nile',
    name: 'Sông Nin',
    x: project(31.8, 22.5)[0],
    y: project(31.8, 22.5)[1],
    hint: 'Con sông dài nhất thế giới, chảy từ nam lên bắc đổ ra Địa Trung Hải.',
    fact: 'Sông Nin dài khoảng 6 650 km, chảy qua nhiều nước ở Đông và Bắc Phi rồi đổ ra biển Địa Trung Hải.',
  },
  {
    id: 'congo',
    name: 'Sông Công-gô',
    x: project(20.5, 1.5)[0],
    y: project(20.5, 1.5)[1],
    hint: 'Chảy vòng cung ở vùng xích đạo, đổ ra Đại Tây Dương.',
    fact: 'Sông Công-gô có lưu lượng nước lớn thứ hai thế giới (sau sông A-ma-dôn) do chảy qua vùng khí hậu xích đạo mưa nhiều.',
  },
  {
    id: 'victoria',
    name: 'Hồ Victoria',
    x: project(33.0, -1.2)[0],
    y: project(33.0, -1.2)[1],
    hint: 'Hồ nước ngọt lớn nhất châu Phi nằm trên sơn nguyên Đông Phi.',
    fact: 'Hồ Victoria là hồ nước ngọt lớn nhất châu Phi và là một trong những nguồn cung cấp nước chính cho sông Nin.',
  },
];

export const S5_QUESTIONS: QuizQuestion[] = [
  {
    id: 's5-q1',
    question: 'Đặc điểm chung của mạng lưới sông ngòi châu Phi là gì?',
    options: [
      'Phân bố dày đặc và đều khắp toàn châu lục',
      'Phân bố không đều; có nhiều sông ngắn, dốc ở ven biển và lưu vực nội lưu rộng lớn',
      'Tất cả sông đều bị đóng băng vào mùa đông',
      'Không có bất kì hồ nước ngọt lớn nào',
    ],
    correctIndex: 1,
    explanation: 'Do khí hậu khô nóng và địa hình cao nguyên bậc thang, sông ngòi châu Phi phân bố không đều, nhiều ghềnh thác.',
  },
  {
    id: 's5-q2',
    question: 'Vì sao sông Công-gô lại có lượng nước dồi dào quanh năm?',
    options: [
      'Chảy qua hoang mạc Xa-ha-ra nên có nhiều nước ngầm',
      'Chảy qua vùng xích đạo có lượng mưa lớn quanh năm',
      'Nhận nước từ băng tuyết tan ở cực Bắc',
      'Do có rất nhiều đập giữ nước ở cửa biển',
    ],
    correctIndex: 1,
    explanation: 'Sông Công-gô nằm trọn trong bồn địa vùng xích đạo mưa nhiều quanh năm và nhận nước từ nhiều nhánh sông hai bên Xích đạo.',
  },
  {
    id: 's5-q3',
    question: 'Vì sao các hồ lớn ở Đông Phi (như Tan-ga-ni-ca, Ma-la-uy) thường dài và rất sâu?',
    options: [
      'Do thiên thạch rơi xuống tạo thành',
      'Do hình thành trong các thung lũng đứt gãy kiến tạo',
      'Do gió thổi cát lấp kín xung quanh',
      'Do con người đào lên để nuôi cá',
    ],
    correctIndex: 1,
    explanation: 'Hầu hết các hồ lớn ở Đông Phi nằm dọc theo hệ thống đứt gãy địa chất nên có dạng hẹp, kéo dài và rất sâu.',
  },
  {
    id: 's5-q4',
    question: 'Sông và hồ có vai trò quan trọng như thế nào đối với đời sống ở châu Phi?',
    options: [
      'Chỉ để trang trí cảnh quan du lịch',
      'Cung cấp nước sinh hoạt, tưới tiêu nông nghiệp, thủy điện, giao thông và thủy sản',
      'Không có vai trò gì vì người dân chỉ dùng nước biển',
      'Chỉ gây ngập lụt quanh năm',
    ],
    correctIndex: 1,
    explanation: 'Ở châu lục khô nóng, sông hồ là nguồn sống vô giá giúp trồng trọt, phát điện, đánh bắt cá và phát triển giao thông.',
  },
];

// ================= STATION 6 DATA =================
export interface EcoScenario {
  id: string;
  issue: string;
  description: string;
  icon: 'forest' | 'wildlife' | 'water' | 'desert';
  options: Array<{ text: string; correct: boolean; feedback: string }>;
}

export const S6_SCENARIOS: EcoScenario[] = [
  {
    id: 's6-forest',
    issue: 'Suy giảm tài nguyên rừng',
    description: 'Tại một khu vực rừng nhiệt đới Trung Phi, diện tích rừng đang bị thu hẹp nhanh do chặt phá lấy gỗ và làm nương rẫy.',
    icon: 'forest',
    options: [
      {
        text: 'Tiếp tục khai thác gỗ tự nhiên thật nhanh trước khi rừng hết',
        correct: false,
        feedback: 'Cách này sẽ làm mất môi trường sống của động vật và gây xói mòn đất nghiêm trọng.',
      },
      {
        text: 'Trồng rừng phủ xanh đất trống, khai thác gỗ có kế hoạch và tuyên truyền bảo vệ rừng',
        correct: true,
        feedback: 'Chính xác! Trồng lại rừng và quản lí bền vững giúp giữ đất, giữ nước và bảo tồn đa dạng sinh học.',
      },
      {
        text: 'Đốt toàn bộ phần rừng còn lại để làm đất chăn nuôi gia súc',
        correct: false,
        feedback: 'Đốt rừng làm tăng khí nhà kính và khiến đất nhanh chóng bị thoái hóa.',
      },
    ],
  },
  {
    id: 's6-wildlife',
    issue: 'Săn bắt và buôn bán động vật hoang dã',
    description: 'Voi, tê giác và nhiều loài thú quý trên xa-van đang bị đe dọa nghiêm trọng do nạn săn trộm lấy ngà và sừng.',
    icon: 'wildlife',
    options: [
      {
        text: 'Xây dựng khu bảo tồn thiên nhiên, tăng cường tuần tra và cấm buôn bán sản phẩm động vật quý hiếm',
        correct: true,
        feedback: 'Tuyệt vời! Khu bảo tồn và pháp luật nghiêm minh là lá chắn vững chắc cho động vật hoang dã.',
      },
      {
        text: 'Cho phép săn bắt tự do để tăng thu nhập cho người dân',
        correct: false,
        feedback: 'Săn bắt tự do sẽ đẩy nhiều loài động vật quý hiếm đến bờ vực tuyệt chủng.',
      },
      {
        text: 'Di dời tất cả người dân ra khỏi châu Phi',
        correct: false,
        feedback: 'Giải pháp này không thực tế; cần kết hợp bảo tồn với phát triển du lịch sinh thái bền vững.',
      },
    ],
  },
  {
    id: 's6-water',
    issue: 'Suy giảm nguồn nước ngọt',
    description: 'Hạn hán kéo dài và khai thác quá mức khiến mực nước nhiều sông, hồ (như hồ Sát) giảm mạnh.',
    icon: 'water',
    options: [
      {
        text: 'Sử dụng nước lãng phí vì mùa mưa năm sau sẽ có lại',
        correct: false,
        feedback: 'Nguồn nước ngọt châu Phi rất quý giá và ngày càng khan hiếm khi khí hậu biến đổi.',
      },
      {
        text: 'Bơm toàn bộ nước ngầm lên mặt đất để dự trữ ngoài trời',
        correct: false,
        feedback: 'Nước dự trữ ngoài trời ở vùng nắng nóng sẽ bốc hơi rất nhanh và gây cạn nước ngầm.',
      },
      {
        text: 'Áp dụng tưới nhỏ giọt tiết kiệm nước, xây hồ chứa hợp lí và chống ô nhiễm nguồn nước',
        correct: true,
        feedback: 'Rất đúng! Tiết kiệm và giữ sạch nguồn nước giúp duy trì sản xuất và đời sống bền vững.',
      },
    ],
  },
  {
    id: 's6-desert',
    issue: 'Hoang mạc hóa lan rộng',
    description: 'Ở rìa phía nam hoang mạc Xa-ha-ra (vùng Xa-hen), cát đang lấn dần vào đất trồng trọt và đồng cỏ.',
    icon: 'desert',
    options: [
      {
        text: 'Chăn thả thật nhiều gia súc cùng lúc trên một mảnh đồng cỏ nhỏ',
        correct: false,
        feedback: 'Chăn thả quá mức làm mất thảm cỏ che phủ, khiến hoang mạc hóa diễn ra nhanh hơn.',
      },
      {
        text: 'Trồng đai cây xanh chắn cát (như sáng kiến “Bức tường xanh lớn”) và phục hồi thảm thực vật',
        correct: true,
        feedback: 'Chuẩn xác! Các dải cây xanh chịu hạn giúp giữ ẩm cho đất, chắn gió cát và cải thiện khí hậu.',
      },
      {
        text: 'Bỏ mặc đất đai bị cát lấp và không canh tác gì nữa',
        correct: false,
        feedback: 'Nếu không có giải pháp phục hồi, diện tích đất hoang mạc sẽ ngày càng mở rộng.',
      },
    ],
  },
];

export type HabitatId = 'equatorial' | 'tropical' | 'desert' | 'subtropical';

export interface HabitatMeta {
  id: HabitatId;
  name: string;
  image: string;
  color: string;
  softBg: string;
  tip: string;
}

export const S6_HABITATS: HabitatMeta[] = [
  {
    id: 'equatorial',
    name: 'Môi trường xích đạo',
    image: ASSETS.biomeEquatorial,
    color: '#15803d',
    softBg: '#dcfce7',
    tip: 'Rừng rậm nhiệt đới xanh quanh năm, ẩm ướt, nhiều tầng cây.',
  },
  {
    id: 'tropical',
    name: 'Môi trường nhiệt đới',
    image: ASSETS.biomeTropical,
    color: '#b45309',
    softBg: '#fef3c7',
    tip: 'Xa-van đồng cỏ rộng lớn với cây keo thưa, hai mùa mưa – khô.',
  },
  {
    id: 'desert',
    name: 'Môi trường hoang mạc',
    image: ASSETS.biomeDesert,
    color: '#c2410c',
    softBg: '#ffedd5',
    tip: 'Cồn cát khô nóng, ít mưa, hiếm nước, cây cối thưa thớt.',
  },
  {
    id: 'subtropical',
    name: 'Môi trường cận nhiệt',
    image: ASSETS.biomeSubtropical,
    color: '#0369a1',
    softBg: '#e0f2fe',
    tip: 'Vùng ven biển phía bắc và cực nam, mùa đông ấm có mưa.',
  },
];

export interface AnimalCard {
  id: string;
  name: string;
  habitat: HabitatId;
  fact: string;
}

export const S6_ANIMALS: AnimalCard[] = [
  {
    id: 'gorilla',
    name: 'Khỉ đột',
    habitat: 'equatorial',
    fact: 'Khỉ đột sống thành bầy trong các khu rừng rậm ẩm ướt vùng Trung Phi và ăn lá, chồi cây.',
  },
  {
    id: 'chimp',
    name: 'Tinh tinh',
    habitat: 'equatorial',
    fact: 'Tinh tinh rất thông minh, thường làm tổ trên tán cây cao trong rừng xích đạo châu Phi.',
  },
  {
    id: 'parrot',
    name: 'Vẹt châu Phi',
    habitat: 'equatorial',
    fact: 'Vẹt xám châu Phi yêu thích tầng cây cao nhiều trái cây trong rừng mưa nhiệt đới.',
  },
  {
    id: 'lion',
    name: 'Sư tử',
    habitat: 'tropical',
    fact: 'Sư tử được mệnh danh là “chúa tể thảo nguyên”, thường săn mồi theo đàn trên xa-van.',
  },
  {
    id: 'elephant',
    name: 'Voi châu Phi',
    habitat: 'tropical',
    fact: 'Voi châu Phi là loài thú trên cạn lớn nhất thế giới, thường di chuyển gần các vũng nước xa-van.',
  },
  {
    id: 'zebra',
    name: 'Ngựa vằn',
    habitat: 'tropical',
    fact: 'Những sọc trắng đen giúp ngựa vằn ngụy trang giữa đàn khi chạy trên đồng cỏ xa-van.',
  },
  {
    id: 'giraffe',
    name: 'Hươu cao cổ',
    habitat: 'tropical',
    fact: 'Chiếc cổ dài giúp hươu cao cổ dễ dàng với tới lá non trên ngọn cây keo ở xa-van.',
  },
  {
    id: 'cheetah',
    name: 'Báo săn',
    habitat: 'tropical',
    fact: 'Báo săn là loài thú chạy nhanh nhất trên cạn, thích hợp với thảo nguyên thoáng rộng.',
  },
  {
    id: 'camel',
    name: 'Lạc đà',
    habitat: 'desert',
    fact: 'Bướu tích mỡ và bàn chân rộng giúp lạc đà đi lại bền bỉ trên cát nóng hoang mạc Xa-ha-ra.',
  },
  {
    id: 'fennec',
    name: 'Cáo sa mạc',
    habitat: 'desert',
    fact: 'Đôi tai to của cáo sa mạc (cáo Fennec) giúp tản nhiệt cực tốt và nghe rõ tiếng con mồi.',
  },
  {
    id: 'scorpion',
    name: 'Bọ cạp',
    habitat: 'desert',
    fact: 'Bọ cạp thường ẩn dưới cát hoặc hốc đá vào ban ngày nóng và đi kiếm ăn lúc đêm mát.',
  },
  {
    id: 'hare',
    name: 'Thỏ rừng',
    habitat: 'subtropical',
    fact: 'Thỏ rừng thích nghi tốt với vùng cây bụi, đồi cỏ ven biển có khí hậu cận nhiệt dễ chịu.',
  },
];

// ================= KNOWLEDGE SUMMARY (Review modal) =================
export const KNOWLEDGE_SUMMARY = [
  {
    station: 'Trạm 1 · Vị trí, hình dạng và kích thước',
    points: [
      'Diện tích khoảng 30,3 triệu km² (lớn thứ ba thế giới, sau châu Á và châu Mỹ).',
      'Tiếp giáp: phía bắc giáp Địa Trung Hải (đối diện châu Âu); phía đông bắc giáp Biển Đỏ và châu Á (qua kênh Xuy-ê); phía tây giáp Đại Tây Dương; phía đông và đông nam giáp Ấn Độ Dương.',
      'Xích đạo đi qua gần chính giữa; hai đường chí tuyến chạy qua nên phần lớn lãnh thổ nằm trong đới nóng.',
      'Lãnh thổ có dạng hình khối rõ rệt, đường bờ biển ít bị chia cắt.',
    ],
  },
  {
    station: 'Trạm 2 · Địa hình',
    points: [
      'Địa hình khá đơn giản, phần lớn là khối cao nguyên lớn (độ cao trung bình khoảng 750 m).',
      'Hướng nghiêng chính: cao ở đông nam, thấp dần về tây bắc.',
      'Các dạng địa hình tiêu biểu: dãy At-lát (tây bắc), hoang mạc Xa-ha-ra (Bắc Phi), bồn địa Sát, bồn địa Công-gô, sơn nguyên Đông Phi (có đỉnh Ki-li-man-gia-rô 5 895 m).',
    ],
  },
  {
    station: 'Trạm 3 · Khoáng sản',
    points: [
      'Khoáng sản châu Phi phong phú và đa dạng bậc nhất thế giới.',
      'Dầu mỏ, khí tự nhiên: tập trung ở Bắc Phi và vịnh Ghi-nê.',
      'Vàng và kim cương: nổi tiếng ở Nam Phi (CH Nam Phi, Bốt-xoa-na) và một số nước Tây, Trung Phi.',
      'Đồng: giàu có ở vành đai đồng Trung – Nam Phi (Dăm-bi-a, CHDC Công-gô). Uranium: nổi bật ở Ni-giê, Na-mi-bi-a.',
    ],
  },
  {
    station: 'Trạm 4 · Khí hậu và môi trường tự nhiên',
    points: [
      'Khí hậu khô và nóng bậc nhất thế giới, nhiệt độ trung bình năm trên 20°C.',
      'Các đới khí hậu phân bố gần như đối xứng qua Xích đạo: Xích đạo → Cận xích đạo → Nhiệt đới → Cận nhiệt.',
      'Môi trường tự nhiên tương ứng đa dạng: rừng rậm xích đạo, xa-van, hoang mạc Xa-ha-ra rộng lớn và vùng cận nhiệt Địa Trung Hải.',
    ],
  },
  {
    station: 'Trạm 5 · Sông và hồ',
    points: [
      'Mạng lưới sông ngòi phân bố không đều, nhiều ghềnh thác.',
      'Sông Nin (~6 650 km): dài nhất thế giới, chảy từ nam lên bắc đổ ra Địa Trung Hải.',
      'Sông Công-gô: chảy vùng xích đạo, lưu lượng nước lớn thứ hai thế giới, đổ ra Đại Tây Dương.',
      'Hồ Victoria: hồ nước ngọt lớn nhất châu Phi. Nhiều hồ Đông Phi nằm trên đứt gãy kiến tạo nên dài và sâu.',
    ],
  },
  {
    station: 'Trạm 6 · Bảo vệ thiên nhiên',
    points: [
      'Các vấn đề lớn: suy giảm rừng, săn bắt động vật hoang dã, khan hiếm nguồn nước và hoang mạc hóa.',
      'Giải pháp bền vững: trồng rừng, lập khu bảo tồn thiên nhiên, cấm săn trộm, tiết kiệm nước và trồng đai cây chắn cát.',
    ],
  },
];

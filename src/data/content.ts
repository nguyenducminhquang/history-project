import type {
  AchievementItem,
  AudioChapter,
  CrossbowPartSpec,
  EthnicGroupInfo,
  Language,
  MapLandmark,
  NaturalFactor,
  SocialTier,
} from '../types/exhibition';

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    nav: {
      overview: string;
      crossbow: string;
      map: string;
      society: string;
      achievements: string;
    };
    audioCta: string;
    utility: {
      era: string;
      location: string;
      languageLabel: string;
      themeLabel: string;
      light: string;
      dark: string;
    };
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      caption: string;
      metrics: Array<{ value: string; label: string; context: string }>;
    };
    crossbowSection: {
      kicker: string;
      title: string;
      lead: string;
      controlsHint: string;
      comparePhoto: string;
      closePhoto: string;
      photoCaption: string;
      fireButton: string;
      firingLabel: string;
      reloadButton: string;
      fireAgainButton: string;
      aimYawLabel: string;
      aimPitchLabel: string;
      soundOnLabel: string;
      soundOffLabel: string;
      readyStatus: string;
      hitsLabel: string;
      scoreLabel: string;
      bullseyeLabel: string;
      missedAllLabel: string;
      triggerClickTip: string;
      explodeLabel: string;
      hideDock: string;
      showDock: string;
      resetView: string;
      presets: {
        overview: string;
        range: string;
        trigger: string;
        arrows: string;
        bow: string;
        profile: string;
      };
      partsTitle: string;
      materialLabel: string;
      dimensionLabel: string;
    };
    mapSection: {
      kicker: string;
      title: string;
      lead: string;
      regionalTab: string;
      citadelTab: string;
      layersHeading: string;
      layers: {
        topography: string;
        hydrology: string;
        defense: string;
        resources: string;
      };
      elevationLabel: string;
      coordinatesLabel: string;
      naturalLabel: string;
      strategicLabel: string;
      archaeologyLabel: string;
      selectPrompt: string;
      naturalFactorsHeading: string;
    };
    societySection: {
      kicker: string;
      title: string;
      lead: string;
      pyramidHeading: string;
      rightsLabel: string;
      evidenceLabel: string;
      fusionHeading: string;
      regionLabel: string;
      leaderLabel: string;
      economyLabel: string;
      contributionLabel: string;
    };
    achievementsSection: {
      kicker: string;
      title: string;
      lead: string;
      searchPlaceholder: string;
      categories: {
        all: string;
        military: string;
        metallurgy: string;
        agriculture: string;
        culture: string;
      };
      inspectButton: string;
      closeModal: string;
      listenItem: string;
      emptyState: string;
      accessionLabel: string;
      periodLabel: string;
      materialLabel: string;
      dimensionsLabel: string;
      locationLabel: string;
      significanceLabel: string;
      archaeologyLabel: string;
    };
    audioGuide: {
      title: string;
      subtitle: string;
      play: string;
      pause: string;
      prev: string;
      next: string;
      close: string;
      chimeToggle: string;
      speedLabel: string;
      transcriptLabel: string;
      chaptersHeading: string;
      voiceNote: string;
    };
    footer: {
      note: string;
      sources: string;
    };
  }
> = {
  vi: {
    brand: 'Âu Lạc',
    nav: {
      overview: 'Thành Cổ Loa 3D',
      crossbow: 'Huyền sử',
      map: 'Nỏ Liên Châu 3D',
      society: 'Bản đồ & Xã hội',
      achievements: 'Di sản',
    },
    audioCta: 'Thuyết minh',
    utility: {
      era: 'Niên đại: 257–179 TCN',
      location: 'Kinh đô Cổ Loa · Đông Anh, Hà Nội',
      languageLabel: 'Ngôn ngữ',
      themeLabel: 'Giao diện',
      light: 'Sáng',
      dark: 'Tối',
    },
    hero: {
      kicker: 'Chuyên khảo Bảo tàng Số · Kinh đô Âu Lạc · 257–179 TCN',
      title: 'Thành Cổ Loa và Ký ức Văn minh Âu Lạc',
      subtitle:
        'Được An Dương Vương dựng lập trên dải gò cổ ven sông Hoàng Giang sau cuộc hợp nhất Âu Việt – Lạc Việt, tòa thành đất ba vòng xoáy ốc là biểu tượng rực rỡ nhất của kỹ thuật trị thủy, luyện kim đồng Đông Sơn và khí giới Nỏ Liên Châu.',
      primaryCta: 'Khám phá Thành Cổ Loa 3D',
      secondaryCta: 'Nghe thuyết minh triển lãm',
      caption: 'Cổng Tam Quan Đền Thượng (thờ An Dương Vương) và Giếng Ngọc nhìn từ trên cao tại Khu di tích Quốc gia Đặc biệt Cổ Loa.',
      metrics: [
        { value: '257 TCN', label: 'Khởi lập kinh đô', context: 'An Dương Vương định đô Phong Khê' },
        { value: '16 km', label: 'Tổng chu vi 3 vòng thành', context: 'Thành Ngoại, Trung & Nội (~500 ha)' },
        { value: '10.000+', label: 'Mũi tên đồng ba cạnh', context: 'Khai quật tại kho Cầu Vực (1959)' },
        { value: '2.200+ năm', label: 'Mạch nguồn di sản', context: 'Kinh đô Âu Lạc & nhà Ngô (939)' },
      ],
    },
    crossbowSection: {
      kicker: 'Chương 04 · Phòng Trưng bày Hiện vật 3D',
      title: 'Mô hình 3D Nỏ Liên Châu Cổ Loa',
      lead:
        'Xoay tự do 360°, tách lớp cấu tạo, phóng cận lẫy nỏ đồng và kích hoạt mô phỏng bắn thử chùm 6 mũi tên đồng ba cạnh dựa theo hiện vật phục dựng tại bảo tàng.',
      controlsHint: 'Kéo xoay 360° · Nhấp lẫy nỏ hoặc nhấn Space để bắn · Phím R để nạp tên',
      comparePhoto: 'So sánh ảnh hiện vật',
      closePhoto: 'Ẩn ảnh đối chiếu',
      photoCaption: 'Ảnh đối chiếu: Hiện vật phục dựng Nỏ Liên Châu với cánh cung tre gỗ buộc mây, thân nỏ vẽ hoa văn và giá gỗ chữ A.',
      fireButton: 'Bắn nỏ',
      firingLabel: 'Đang phóng tên...',
      reloadButton: 'Nạp lại tên',
      fireAgainButton: 'Bắn loạt mới',
      aimYawLabel: 'Hướng',
      aimPitchLabel: 'Góc ngẩng',
      soundOnLabel: 'Tắt tiếng bắn',
      soundOffLabel: 'Bật tiếng bắn',
      readyStatus: 'Đã lên dây · 6/6 mũi tên sẵn sàng',
      hitsLabel: 'Trúng bia',
      scoreLabel: 'Điểm',
      bullseyeLabel: 'hồng tâm',
      missedAllLabel: 'Chệch bia — chỉnh lại hướng hoặc góc ngẩng rồi nạp tên bắn tiếp',
      triggerClickTip: 'Mẹo: Nhấp trực tiếp vào lẫy đồng hoặc nhấn Space',
      explodeLabel: 'Phân tách',
      hideDock: 'Thu gọn điều khiển',
      showDock: 'Mở điều khiển 3D',
      resetView: 'Góc mặc định',
      presets: {
        overview: 'Toàn cảnh',
        range: 'Trường bắn',
        trigger: 'Lẫy nỏ',
        arrows: 'Chùm mũi tên',
        bow: 'Cánh cung',
        profile: 'Mặt bên',
      },
      partsTitle: 'Giải phẫu hiện vật',
      materialLabel: 'Chất liệu',
      dimensionLabel: 'Kích thước ước tính',
    },
    mapSection: {
      kicker: 'Chương 05 · Địa lý, Địa hình & Điều kiện Tự nhiên',
      title: 'Bản đồ Tương tác Không gian Sinh tồn Âu Lạc',
      lead:
        'Chuyển đổi giữa bản đồ địa hình châu thổ Bắc Bộ và sơ đồ thủy văn – phòng thủ ba vòng thành Cổ Loa. Bật tắt các lớp dữ liệu và nhấp vào từng địa danh để khảo sát lợi thế tự nhiên.',
      regionalTab: 'Địa hình Bắc Bộ & Lãnh thổ Âu Lạc',
      citadelTab: 'Địa hình & Thủy văn Thành Cổ Loa',
      layersHeading: 'Lớp dữ liệu bản đồ',
      layers: {
        topography: 'Địa hình & Đường đồng mức',
        hydrology: 'Hệ thống Sông & Hào nước',
        defense: 'Kinh đô & Tuyến phòng thủ',
        resources: 'Đất phù sa & Tài nguyên đồng',
      },
      elevationLabel: 'Cao độ địa hình',
      coordinatesLabel: 'Tọa độ khảo cổ',
      naturalLabel: 'Điều kiện tự nhiên',
      strategicLabel: 'Giá trị chiến lược',
      archaeologyLabel: 'Dấu tích khảo cổ',
      selectPrompt: 'Chọn một điểm đánh dấu trên bản đồ để xem hồ sơ địa lý và tự nhiên chi tiết.',
      naturalFactorsHeading: 'Bốn trụ cột điều kiện tự nhiên định hình Âu Lạc',
    },
    societySection: {
      kicker: 'Chương 06 · Cơ sở Xã hội & Tổ chức Nhà nước',
      title: 'Cấu trúc Xã hội và Sự Hợp nhất Âu Việt – Lạc Việt',
      lead:
        'Từ liên minh chống quân Tần, Thục Phán – An Dương Vương xây dựng bộ máy nhà nước sơ khai chặt chẽ hơn thời Văn Lang, kết nối tầng lớp quý tộc quân sự với mạng lưới công xã nông thôn trồng lúa nước.',
      pyramidHeading: 'Tháp phân tầng xã hội Âu Lạc (nhấp từng tầng để khảo cứu)',
      rightsLabel: 'Vai trò, quyền lực và nghĩa vụ',
      evidenceLabel: 'Chứng cứ sử học & khảo cổ',
      fusionHeading: 'Hai dòng cư dân hợp thành quốc gia Âu Lạc',
      regionLabel: 'Địa bàn gốc',
      leaderLabel: 'Thủ lĩnh tiêu biểu',
      economyLabel: 'Nền tảng kinh tế',
      contributionLabel: 'Đóng góp vào Âu Lạc',
    },
    achievementsSection: {
      kicker: 'Chương 07 · Khám phá Khảo cổ & Thành tựu Tiêu biểu',
      title: 'Đỉnh cao Văn minh Kim khí Đông Sơn – Cổ Loa',
      lead:
        'Những phát minh nổi bật về kiến trúc quân sự, kỹ thuật đúc đồng hợp kim, nông cụ lúa nước và giao thương đường thủy đã khẳng định bản sắc tự chủ của người Việt cổ.',
      searchPlaceholder: 'Tìm theo tên hiện vật, chất liệu hoặc mã hồ sơ...',
      categories: {
        all: 'Tất cả',
        military: 'Quân sự & Thành lũy',
        metallurgy: 'Luyện kim Đồng',
        agriculture: 'Nông nghiệp & Thủ công',
        culture: 'Văn hóa & Giao thương',
      },
      inspectButton: 'Xem hồ sơ hiện vật',
      closeModal: 'Đóng hồ sơ',
      listenItem: 'Nghe thuyết minh mục này',
      emptyState: 'Không tìm thấy hiện vật phù hợp với từ khóa hiện tại.',
      accessionLabel: 'Mã hồ sơ',
      periodLabel: 'Niên đại',
      materialLabel: 'Chất liệu & Kỹ thuật',
      dimensionsLabel: 'Quy mô / Kích thước',
      locationLabel: 'Địa điểm phát hiện',
      significanceLabel: 'Giá trị lịch sử',
      archaeologyLabel: 'Ghi chú khảo cổ học',
    },
    audioGuide: {
      title: 'Hướng dẫn Thuyết minh Âm thanh',
      subtitle: 'Tự động đồng bộ ngôn ngữ · Kèm âm hưởng chuông đồng mở màn',
      play: 'Phát thuyết minh',
      pause: 'Tạm dừng',
      prev: 'Chương trước',
      next: 'Chương tiếp',
      close: 'Đóng trình phát',
      chimeToggle: 'Âm chuông đồng',
      speedLabel: 'Tốc độ',
      transcriptLabel: 'Phụ đề trực tiếp',
      chaptersHeading: 'Danh sách chương thuyết minh',
      voiceNote: 'Sử dụng giọng đọc trình duyệt (Web Speech API) kết hợp phụ đề đồng bộ thời gian thực.',
    },
    footer: {
      note: 'Triển lãm Số Thành Cổ Loa & Văn minh Âu Lạc (257–179 TCN) · Tổng hợp tư liệu khảo cổ học Cổ Loa & văn hóa Đông Sơn.',
      sources: 'Nguồn tham khảo: Khu di tích Quốc gia Đặc biệt Cổ Loa, Bảo tàng Lịch sử Quốc gia Việt Nam, Đại Việt Sử Ký Toàn Thư.',
    },
  },
  en: {
    brand: 'Âu Lạc',
    nav: {
      overview: '3D Citadel',
      crossbow: 'History & Myth',
      map: '3D Crossbow',
      society: 'Map & Society',
      achievements: 'Preservation',
    },
    audioCta: 'Audio Guide',
    utility: {
      era: 'Chronology: 257–179 BCE',
      location: 'Cổ Loa Capital · Đông Anh, Hanoi',
      languageLabel: 'Language',
      themeLabel: 'Appearance',
      light: 'Light',
      dark: 'Dark',
    },
    hero: {
      kicker: 'Digital Museum Monograph · Capital of Âu Lạc · 257–179 BCE',
      title: 'Cổ Loa Citadel and the Ancient World of Âu Lạc',
      subtitle:
        'Raised by King An Dương Vương along the ancient Hoàng Giang River after uniting the Âu Việt and Lạc Việt peoples, Cổ Loa’s three spiral earthen ramparts embody early Vietnamese hydraulic mastery, Đông Sơn bronze craft, and the multi-bolt Nỏ Liên Châu crossbow.',
      primaryCta: 'Explore 3D Cổ Loa Citadel',
      secondaryCta: 'Start Audio Tour',
      caption: 'Tam Quan Gate of Đền Thượng and aerial view of Giếng Ngọc (Pearl Well) at the Cổ Loa Special National Relic Site.',
      metrics: [
        { value: '257 BCE', label: 'Capital Founded', context: 'An Dương Vương moves seat to Phong Khê' },
        { value: '16 km', label: 'Three Rampart Rings', context: 'Outer, Middle & Inner (~500 ha)' },
        { value: '10,000+', label: 'Bronze Arrowheads', context: 'Excavated at Cầu Vực depot (1959)' },
        { value: '2,200+ yrs', label: 'Living Heritage', context: 'Capital of Âu Lạc & Ngô Dynasty (939)' },
      ],
    },
    crossbowSection: {
      kicker: 'Chapter 04 · Interactive 3D Artifact Pavilion',
      title: 'Nỏ Liên Châu Multi-Bolt Crossbow in 3D',
      lead:
        'Orbit freely across 360°, separate sub-assemblies in exploded view, inspect the bronze trigger lock up close, and simulate a six-bolt volley modeled faithfully on the museum display specimen.',
      controlsHint: 'Drag to orbit · Click bronze trigger or press Space to fire · Press R to reload',
      comparePhoto: 'Compare Museum Photo',
      closePhoto: 'Hide Reference Photo',
      photoCaption: 'Reference Specimen: Reconstructed Nỏ Liên Châu crossbow featuring lashed bamboo-wood prod, folk-painted stock trim, and wooden trestle stand.',
      fireButton: 'Fire Volley',
      firingLabel: 'Firing Bolts...',
      reloadButton: 'Reload Bolts',
      fireAgainButton: 'Fire Again',
      aimYawLabel: 'Traverse',
      aimPitchLabel: 'Elevation',
      soundOnLabel: 'Mute firing sound',
      soundOffLabel: 'Enable firing sound',
      readyStatus: 'Cocked · 6/6 bronze bolts loaded',
      hitsLabel: 'Target Hits',
      scoreLabel: 'Score',
      bullseyeLabel: 'bullseyes',
      missedAllLabel: 'Missed target — adjust aim angle, reload and fire again',
      triggerClickTip: 'Tip: Click the bronze trigger in 3D or press Space',
      explodeLabel: 'Exploded',
      hideDock: 'Hide Controls',
      showDock: 'Show 3D Controls',
      resetView: 'Reset Camera',
      presets: {
        overview: 'Overview',
        range: 'Firing Range',
        trigger: 'Trigger Lock',
        arrows: 'Bronze Bolts',
        bow: 'Bow Prod',
        profile: 'Profile',
      },
      partsTitle: 'Artifact Anatomy',
      materialLabel: 'Materials',
      dimensionLabel: 'Estimated Scale',
    },
    mapSection: {
      kicker: 'Chapter 05 · Geography, Topography & Natural Environment',
      title: 'Interactive Topographic Map of the Âu Lạc Realm',
      lead:
        'Switch between the Northern Red River Delta territory and the three-ring hydraulic topography of Cổ Loa Citadel. Toggle geographic layers and select markers to examine natural advantages.',
      regionalTab: 'Red River Delta & Âu Lạc Territory',
      citadelTab: 'Cổ Loa Citadel Topography & Moats',
      layersHeading: 'Map Data Layers',
      layers: {
        topography: 'Elevation & Contours',
        hydrology: 'Rivers & Hydraulic Moats',
        defense: 'Capital & Defense Lines',
        resources: 'Alluvial Plains & Copper',
      },
      elevationLabel: 'Terrain Elevation',
      coordinatesLabel: 'Archaeological Coordinates',
      naturalLabel: 'Natural Conditions',
      strategicLabel: 'Strategic Value',
      archaeologyLabel: 'Archaeological Record',
      selectPrompt: 'Select any landmark marker on the map to inspect its geography and natural conditions.',
      naturalFactorsHeading: 'Four Natural Pillars Sustaining Âu Lạc',
    },
    societySection: {
      kicker: 'Chapter 06 · Social Foundation & State Organization',
      title: 'Social Stratification and the Âu Việt – Lạc Việt Union',
      lead:
        'Born from collective resistance against Qin expansion, An Dương Vương consolidated a stronger centralized polity than earlier Văn Lang, linking military aristocrats with wet-rice agricultural communes.',
      pyramidHeading: 'Âu Lạc Social Hierarchy (select any tier to inspect)',
      rightsLabel: 'Authority, Duties & Social Role',
      evidenceLabel: 'Historical & Archaeological Evidence',
      fusionHeading: 'Two Peoples United into One State',
      regionLabel: 'Ancestral Region',
      leaderLabel: 'Historical Leadership',
      economyLabel: 'Economic Base',
      contributionLabel: 'Contribution to Âu Lạc',
    },
    achievementsSection: {
      kicker: 'Chapter 07 · Archaeological Discoveries & Achievements',
      title: 'Milestones of Đông Sơn – Cổ Loa Civilization',
      lead:
        'Breakthroughs in monumental fortification, precision bronze casting, wet-rice ploughshare metallurgy, and riverine shipbuilding defined early Vietnamese technological sovereignty.',
      searchPlaceholder: 'Search artifacts by title, material, or accession no...',
      categories: {
        all: 'All',
        military: 'Military & Fortification',
        metallurgy: 'Bronze Metallurgy',
        agriculture: 'Agriculture & Craft',
        culture: 'Culture & Waterways',
      },
      inspectButton: 'Inspect Dossier',
      closeModal: 'Close Dossier',
      listenItem: 'Listen to Audio Note',
      emptyState: 'No catalog entries match the current search filter.',
      accessionLabel: 'Accession No.',
      periodLabel: 'Period',
      materialLabel: 'Medium & Technique',
      dimensionsLabel: 'Scale / Dimensions',
      locationLabel: 'Provenance',
      significanceLabel: 'Historical Significance',
      archaeologyLabel: 'Archaeological Notes',
    },
    audioGuide: {
      title: 'Exhibition Audio Guide',
      subtitle: 'Language-synced narration · Procedural bronze bell cue',
      play: 'Play Narration',
      pause: 'Pause',
      prev: 'Previous Chapter',
      next: 'Next Chapter',
      close: 'Close Guide',
      chimeToggle: 'Bronze Chime',
      speedLabel: 'Speed',
      transcriptLabel: 'Live Transcript',
      chaptersHeading: 'Tour Chapters',
      voiceNote: 'Powered by browser speech synthesis (Web Speech API) with synchronized real-time captions.',
    },
    footer: {
      note: 'Cổ Loa Citadel & Âu Lạc Civilization Digital Exhibition (257–179 BCE) · Synthesized from Cổ Loa archaeology and Đông Sơn scholarship.',
      sources: 'References: Cổ Loa Special National Relic Site, Vietnam National Museum of History, Đại Việt Sử Ký Toàn Thư.',
    },
  },
  fr: {
    brand: 'Âu Lạc',
    nav: {
      overview: 'Citadelle 3D',
      crossbow: 'Histoire & Mythe',
      map: 'Arbalète 3D',
      society: 'Carte & Société',
      achievements: 'Patrimoine',
    },
    audioCta: 'Audioguide',
    utility: {
      era: 'Chronologie : 257–179 av. J.-C.',
      location: 'Capitale Cổ Loa · Đông Anh, Hanoï',
      languageLabel: 'Langue',
      themeLabel: 'Thème',
      light: 'Clair',
      dark: 'Sombre',
    },
    hero: {
      kicker: 'Monographie Muséale · Capitale d’Âu Lạc · 257–179 av. J.-C.',
      title: 'La Citadelle de Cổ Loa et la Civilisation d’Âu Lạc',
      subtitle:
        'Érigée par le roi An Dương Vương le long de l’ancien fleuve Hoàng Giang après l’union des Âu Việt et Lạc Việt, cette forteresse en spirale incarne le génie hydraulique, la métallurgie Đông Sơn et l’arbalète Nỏ Liên Châu.',
      primaryCta: 'Explorer la Citadelle 3D',
      secondaryCta: 'Lancer l’audioguide',
      caption: 'Portail Tam Quan du temple Đền Thượng et vue aérienne de Giếng Ngọc au site national spécial de Cổ Loa.',
      metrics: [
        { value: '257 av. J.-C.', label: 'Fondation', context: 'An Dương Vương établit sa capitale' },
        { value: '16 km', label: 'Trois enceintes', context: 'Extérieure, Médiane & Intérieure (~500 ha)' },
        { value: '10 000+', label: 'Pointes en bronze', context: 'Fouilles de Cầu Vực (1959)' },
        { value: '2 200+ ans', label: 'Mémoire vivante', context: 'Capitale d’Âu Lạc & dynastie Ngô (939)' },
      ],
    },
    crossbowSection: {
      kicker: 'Chapitre 04 · Pavillon 3D des Artefacts',
      title: 'Modèle 3D de l’arbalète Nỏ Liên Châu',
      lead:
        'Faites pivoter librement à 360°, déployez la vue éclatée, observez le déclencheur en bronze et simulez une salve de six traits d’après la reconstitution muséale.',
      controlsHint: 'Glisser pour pivoter · Cliquer la détente ou Espace pour tirer · R pour recharger',
      comparePhoto: 'Comparer la photo muséale',
      closePhoto: 'Masquer la référence',
      photoCaption: 'Référence muséale : Arbalète Nỏ Liên Châu à arc ligaturé, fût orné de motifs géométriques et trépied en bois.',
      fireButton: 'Tirer la salve',
      firingLabel: 'Tir en cours...',
      reloadButton: 'Recharger',
      fireAgainButton: 'Nouvelle salve',
      aimYawLabel: 'Direction',
      aimPitchLabel: 'Élévation',
      soundOnLabel: 'Couper le son du tir',
      soundOffLabel: 'Activer le son du tir',
      readyStatus: 'Armée · 6/6 traits en bronze chargés',
      hitsLabel: 'Impacts',
      scoreLabel: 'Score',
      bullseyeLabel: 'plein centre',
      missedAllLabel: 'Cible manquée — ajustez la visée puis rechargez',
      triggerClickTip: 'Astuce : cliquez sur la détente en bronze ou appuyez sur Espace',
      explodeLabel: 'Éclaté',
      hideDock: 'Masquer contrôles',
      showDock: 'Afficher contrôles 3D',
      resetView: 'Réinitialiser',
      presets: {
        overview: 'Vue globale',
        range: 'Stand de tir',
        trigger: 'Mécanisme',
        arrows: 'Flèches',
        bow: 'Arc',
        profile: 'Profil',
      },
      partsTitle: 'Anatomie de l’arme',
      materialLabel: 'Matériaux',
      dimensionLabel: 'Dimensions estimées',
    },
    mapSection: {
      kicker: 'Chapitre 05 · Géographie, Relief & Milieu Naturel',
      title: 'Carte Topographique Interactive du Territoire d’Âu Lạc',
      lead:
        'Basculez entre le relief du delta du Fleuve Rouge et le système hydraulique des trois enceintes de Cổ Loa. Activez les couches géographiques et explorez chaque site.',
      regionalTab: 'Delta du Fleuve Rouge & Territoire',
      citadelTab: 'Topographie & Douves de Cổ Loa',
      layersHeading: 'Couches cartographiques',
      layers: {
        topography: 'Relief & Courbes de niveau',
        hydrology: 'Fleuves & Douves hydrauliques',
        defense: 'Capitale & Défense',
        resources: 'Alluvions & Ressources',
      },
      elevationLabel: 'Altitude du relief',
      coordinatesLabel: 'Coordonnées archéologiques',
      naturalLabel: 'Conditions naturelles',
      strategicLabel: 'Rôle stratégique',
      archaeologyLabel: 'Traces archéologiques',
      selectPrompt: 'Sélectionnez un repère sur la carte pour consulter sa fiche géographique.',
      naturalFactorsHeading: 'Quatre piliers naturels de la civilisation d’Âu Lạc',
    },
    societySection: {
      kicker: 'Chapitre 06 · Structure Sociale & Organisation Étatique',
      title: 'Hiérarchie Sociale et Fusion Âu Việt – Lạc Việt',
      lead:
        'Issu de la résistance commune contre l’expansion Qin, An Dương Vương établit un État plus centralisé, articulant aristocratie militaire et communes rizicoles villageoises.',
      pyramidHeading: 'Pyramide sociale d’Âu Lạc (cliquez sur chaque strate)',
      rightsLabel: 'Autorité, droits et devoirs',
      evidenceLabel: 'Sources historiques & archéologiques',
      fusionHeading: 'Deux peuples unis au sein d’Âu Lạc',
      regionLabel: 'Territoire d’origine',
      leaderLabel: 'Direction historique',
      economyLabel: 'Base économique',
      contributionLabel: 'Apport à Âu Lạc',
    },
    achievementsSection: {
      kicker: 'Chapitre 07 · Découvertes Archéologiques & Réalisations',
      title: 'Sommets de la Civilisation Đông Sơn – Cổ Loa',
      lead:
        'Architecture défensive en spirale, métallurgie avancée du bronze, socs d’araire rizicoles et navigation fluviale témoignent de la maîtrise technique de l’ancien Vietnam.',
      searchPlaceholder: 'Rechercher par titre, matériau ou numéro...',
      categories: {
        all: 'Tout',
        military: 'Militaire & Remparts',
        metallurgy: 'Métallurgie du bronze',
        agriculture: 'Agriculture & Artisanat',
        culture: 'Culture & Navigation',
      },
      inspectButton: 'Consulter la fiche',
      closeModal: 'Fermer la fiche',
      listenItem: 'Écouter le commentaire',
      emptyState: 'Aucun artefact ne correspond à votre recherche.',
      accessionLabel: 'N° d’inventaire',
      periodLabel: 'Période',
      materialLabel: 'Matériau & Technique',
      dimensionsLabel: 'Échelle / Dimensions',
      locationLabel: 'Provenance',
      significanceLabel: 'Portée historique',
      archaeologyLabel: 'Notes archéologiques',
    },
    audioGuide: {
      title: 'Audioguide de l’Exposition',
      subtitle: 'Narration multilingue synchronisée · Cloche de bronze',
      play: 'Lire la narration',
      pause: 'Mettre en pause',
      prev: 'Chapitre précédent',
      next: 'Chapitre suivant',
      close: 'Fermer',
      chimeToggle: 'Son de cloche',
      speedLabel: 'Vitesse',
      transcriptLabel: 'Sous-titres en direct',
      chaptersHeading: 'Chapitres du parcours',
      voiceNote: 'Synthèse vocale du navigateur (Web Speech API) synchronisée avec la transcription en direct.',
    },
    footer: {
      note: 'Exposition Numérique Citadelle de Cổ Loa & Civilisation d’Âu Lạc (257–179 av. J.-C.) · Synthèse archéologique Cổ Loa & Đông Sơn.',
      sources: 'Références : Site national spécial de Cổ Loa, Musée National d’Histoire du Vietnam, Đại Việt Sử Ký Toàn Thư.',
    },
  },
};

export const CROSSBOW_PARTS: CrossbowPartSpec[] = [
  {
    id: 'stock',
    cameraPreset: 'overview',
    name: {
      vi: 'Thân nỏ & Máng dẫn tên',
      en: 'Lacquered Wooden Stock & Arrow Bed',
      fr: 'Fût en bois laqué & gouttière',
    },
    material: {
      vi: 'Gỗ cứng sơn son, viền vẽ hoa văn hình học Đông Sơn',
      en: 'Stained hardwood with geometric folk-painted edge trim',
      fr: 'Bois dur teinté à bordures peintes géométriques',
    },
    measurement: '138 × 24 × 11 cm',
    description: {
      vi: 'Thân nỏ mở rộng về phía đầu tạo thành mặt máng phẳng có rãnh định hướng, cho phép đặt song song 5–6 mũi tên đồng cùng lúc. Hai bên thành trang trí họa tiết răng cưa và chấm tròn đỏ – vàng – đen.',
      en: 'Flared forward stock forms a wide grooved arrow bed supporting 5–6 parallel bronze bolts simultaneously, bordered by painted yellow, red, black, and dark-green decorative motifs.',
      fr: 'Le fût s’élargit vers l’avant en un large lit rainuré accueillant 5 à 6 flèches parallèles, bordé de motifs peints jaunes, rouges et noirs.',
    },
  },
  {
    id: 'bow',
    cameraPreset: 'bow',
    name: {
      vi: 'Cánh cung hợp thể & Dây bện',
      en: 'Composite Bamboo-Wood Prod & Cordage',
      fr: 'Arc composite ligaturé & corde tressée',
    },
    material: {
      vi: 'Tre già ghép gỗ đàn hồi, đai dây gai quấn chặt, vẽ dải màu',
      en: 'Laminated bamboo-hardwood limbs, hemp cord bindings, painted bands',
      fr: 'Bambou et bois laminés, ligatures en chanvre, bandes peintes',
    },
    measurement: '215 cm (sải cánh cung)',
    description: {
      vi: 'Cánh cung dài xuyên ngang đầu thân nỏ, gia cố bằng thanh nẹp gỗ phía sau và nhiều vòng dây gai bện chặt giúp tăng lực đàn hồi khi kéo căng dây cung bện thừng lớn.',
      en: 'Long transverse prod backed by a secondary wooden reinforcement strut and tight hemp lashings, storing high elastic energy across the braided natural-fiber bowstring.',
      fr: 'Long arc transversal renforcé d’une entretoise postérieure et de ligatures serrées en chanvre, accumulant une forte tension sur la corde tressée.',
    },
  },
  {
    id: 'arrows',
    cameraPreset: 'arrows',
    name: {
      vi: 'Chùm mũi tên đồng ba cạnh Cổ Loa',
      en: 'Tri-Winged Co Loa Bronze Arrow Volley',
      fr: 'Faisceau de flèches à pointe trilobée',
    },
    material: {
      vi: 'Đầu đồng thiếc đúc khuôn ba cạnh sắc, cán gỗ sơn vằn trắng – đỏ – đen',
      en: 'Cast tin-bronze tri-bladed heads, banded hardwood shafts, feather fletching',
      fr: 'Pointes en bronze moulé à trois ailettes, hampes peintes, empennage',
    },
    measurement: '76 cm / mũi · đầu đồng 6–9 cm',
    description: {
      vi: 'Khảo cổ học đã phát hiện hơn 10.000 mũi tên đồng tại Cầu Vực (Cổ Loa). Thiết kế ba cạnh khí động học giúp đường bay ổn định, xuyên giáp tốt và tạo độ sát thương lớn khi bắn theo loạt.',
      en: 'Over 10,000 bronze arrowheads were excavated at Cau Vuc in Co Loa. Their aerodynamic tri-winged profile stabilized flight, boosted armor penetration, and formed a dense defensive volley.',
      fr: 'Plus de 10 000 pointes ont été mises au jour à Cau Vuc. Leur profil trilobé aérodynamique stabilisait la trajectoire et renforçait la pénétration en salve.',
    },
  },
  {
    id: 'trigger',
    cameraPreset: 'trigger',
    name: {
      vi: 'Lẫy nỏ đồng & Chốt ngắm sau',
      en: 'Bronze Trigger Lock & Rear Sighting Peg',
      fr: 'Mécanisme de détente en bronze & mire',
    },
    material: {
      vi: 'Hợp kim đồng đúc chính xác, tay cò gỗ và chốt ngắm sừng/xương',
      en: 'Precision-cast bronze lock box, wooden grip lever, vertical bone sight peg',
      fr: 'Boîtier en bronze coulé, levier en bois, mire verticale en os',
    },
    measurement: '14 × 6 × 22 cm',
    description: {
      vi: 'Hệ thống lẫy nỏ cơ khí giữ chặt dây cung ở lực kéo lớn và giải phóng dứt khoát chỉ bằng một thao tác bóp cò, kết hợp chốt ngắm đứng phía đuôi giúp xạ thủ căn chỉnh tầm bắn trên mặt thành.',
      en: 'Mechanical trigger assembly locks the heavy bowstring under full draw and releases crisply via the lower grip lever, paired with a vertical rear sighting pin for rampart elevation.',
      fr: 'Le mécanisme verrouille la corde sous forte tension et la libère nettement par la poignée inférieure, assisté d’une mire verticale arrière.',
    },
  },
  {
    id: 'stand',
    cameraPreset: 'profile',
    name: {
      vi: 'Giá gỗ chữ A định vị trên mặt thành',
      en: 'Wooden A-Frame Rampart Trestle Stand',
      fr: 'Trépied en bois d’affût sur rempart',
    },
    material: {
      vi: 'Gỗ lim nhuộm nâu thẫm, thanh giằng chạm khắc, chân đế tam giác',
      en: 'Dark-stained hardwood legs, carved lower crossbar, braced rear strut',
      fr: 'Bois dur teinté foncé, traverse sculptée, jambe de force arrière',
    },
    measurement: 'Cao 102 cm · Rộng đế 72 cm',
    description: {
      vi: 'Do trọng lượng lớn của cánh cung và chùm tên đồng, nỏ đại đặt trên giá gỗ ba chân vững chãi để phòng thủ cố định dọc theo các ụ chiến đấu và cổng thành Cổ Loa.',
      en: 'Supporting the substantial mass of the composite prod and multi-arrow load, the three-legged timber trestle stabilized aiming along Co Loa rampart bastions and gates.',
      fr: 'Soutenant le poids important de l’arc composite et des traits, le trépied en bois stabilisait la visée le long des bastions de Co Loa.',
    },
  },
];

export const MAP_LANDMARKS: MapLandmark[] = [
  // REGIONAL MAP
  {
    id: 'co-loa-regional',
    mapMode: 'regional',
    x: 492,
    y: 256,
    layer: 'defense',
    elevation: '8–14 m',
    coordinates: '21°06′48″N · 105°52′24″E',
    name: {
      vi: 'Kinh đô Cổ Loa (Phong Khê)',
      en: 'Co Loa Capital (Phong Khe)',
      fr: 'Capitale Co Loa (Phong Khe)',
    },
    subtitle: {
      vi: 'Trung tâm chính trị – quân sự toàn quốc',
      en: 'Political & military center of Au Lac',
      fr: 'Centre politique et militaire d’Au Lac',
    },
    naturalCondition: {
      vi: 'Tọa lạc trên dải gò đồi phù sa cổ cao ráo ven sông Hoàng Giang, tránh ngập lụt mùa mưa nhưng dễ đào hào dẫn nước.',
      en: 'Built atop elevated Pleistocene alluvial mounds beside the Hoang Giang River, safe from seasonal floods while feeding deep moats.',
      fr: 'Érigée sur des tertres alluviaux surélevés près du fleuve Hoang Giang, à l’abri des crues tout en alimentant les douves.',
    },
    strategicRole: {
      vi: 'Chuyển dời kinh đô từ vùng bán sơn địa Phong Châu xuống đồng bằng giúp kiểm soát ngã ba sông, trục thủy bộ và vùng nông nghiệp trù phú nhất.',
      en: 'Relocating the capital from piedmont Phong Chau to the central delta gave command over river junctions and the richest rice basin.',
      fr: 'Déplacer la capitale du piémont de Phong Chau vers le delta permit de contrôler les axes fluviaux et les plaines rizicoles.',
    },
    archaeologicalNote: {
      vi: 'Phát hiện 3 vòng thành đất đắp nện, lò đúc mũi tên đồng Đền Thượng, kho Cầu Vực và trống đồng Cổ Loa I.',
      en: 'Excavations yielded three rammed-earth ramparts, bronze casting kilns, the Cau Vuc arrow cache, and the Co Loa I bronze drum.',
      fr: 'Les fouilles ont révélé trois remparts en terre damée, des fours de fonderie, le dépôt de Cau Vuc et le tambour Co Loa I.',
    },
  },
  {
    id: 'phong-chau',
    mapMode: 'regional',
    x: 292,
    y: 192,
    layer: 'topography',
    elevation: '35–120 m',
    coordinates: '21°21′54″N · 105°19′12″E',
    name: {
      vi: 'Trung du Phong Châu – Bạch Hạc',
      en: 'Phong Chau – Bach Hac Piedmont',
      fr: 'Piémont de Phong Chau – Bach Hac',
    },
    subtitle: {
      vi: 'Cố đô Văn Lang & ngã ba hội tụ sông lớn',
      en: 'Former Van Lang seat & major river confluence',
      fr: 'Ancien siège de Van Lang & confluence fluviale',
    },
    naturalCondition: {
      vi: 'Vùng đồi bát úp chuyển tiếp giữa núi rừng Tây Bắc và đồng bằng, nơi hợp lưu của sông Đà, sông Thao và sông Lô.',
      en: 'Rolling foothill transition zone between northwestern mountains and the delta, where the Da, Thao, and Lo rivers converge.',
      fr: 'Zone de collines de transition entre les montagnes du Nord-Ouest et le delta, au confluent des rivières Da, Thao et Lo.',
    },
    strategicRole: {
      vi: 'Cửa ngõ kết nối cư dân Lạc Việt vùng đất tổ với hậu phương miền núi giàu lâm sản và quặng kim loại.',
      en: 'Gateway linking ancestral Lac Viet settlements with upland timber, stone, and mineral supply corridors.',
      fr: 'Carrefour reliant les foyers Lac Viet ancestraux aux ressources forestières et minières des hautes terres.',
    },
    archaeologicalNote: {
      vi: 'Mật độ dày đặc di chỉ văn hóa Phùng Nguyên – Đồng Đậu – Gò Mun – Đông Sơn chứng minh sự phát triển liên tục.',
      en: 'Dense sequence of Phung Nguyen, Dong Dau, Go Mun, and Dong Son archaeological layers demonstrating continuous settlement.',
      fr: 'Séquence continue des cultures Phung Nguyen, Dong Dau, Go Mun et Dong Son attestant un peuplement millénaire.',
    },
  },
  {
    id: 'viet-bac-au-viet',
    mapMode: 'regional',
    x: 472,
    y: 102,
    layer: 'topography',
    elevation: '250–900 m',
    coordinates: '22°38′00″N · 106°15′00″E',
    name: {
      vi: 'Vùng núi Đông Bắc (Địa bàn Âu Việt)',
      en: 'Northeastern Highlands (Au Viet Homeland)',
      fr: 'Hauts plateaux du Nord-Est (Foyer Au Viet)',
    },
    subtitle: {
      vi: 'Phên dậu phía Bắc & vùng mỏ quặng đồng',
      en: 'Northern mountain shield & copper-tin deposits',
      fr: 'Bouclier montagneux du Nord & gisements de cuivre',
    },
    naturalCondition: {
      vi: 'Địa hình núi đá vôi hiểm trở, thung lũng hẹp liên hoàn, giàu quặng đồng, thiếc, chì và gỗ quý đóng thuyền.',
      en: 'Karst limestone ridges and defensible valleys rich in copper, tin, and lead ores plus dense hardwood forests.',
      fr: 'Crêtes karstiques escarpées et vallées défensives riches en cuivre, étain, plomb et bois de charpente.',
    },
    strategicRole: {
      vi: 'Căn cứ xuất phát của liên minh Thục Phán chống quân Tần, tạo lớp phòng ngự tự nhiên che chắn phía bắc kinh đô Cổ Loa.',
      en: 'Stronghold of Thuc Phan’s anti-Qin coalition, serving as the natural northern shield guarding the Red River plain.',
      fr: 'Bastion de la coalition de Thuc Phan contre les Qin, formant un bouclier naturel au nord du delta.',
    },
    archaeologicalNote: {
      vi: 'Nhiều hiện vật dao găm, rìu xòe cân và mỏ khai khoáng cổ cho thấy sự giao thoa kỹ nghệ luyện kim Âu Việt – Lạc Việt.',
      en: 'Bronze daggers, ceremonial axes, and ancient ore workings reveal metallurgical exchange between Au Viet and Lac Viet artisans.',
      fr: 'Poignards en bronze, haches et sites miniers anciens révèlent la fusion métallurgique Au Viet – Lac Viet.',
    },
  },
  {
    id: 'song-hong-delta',
    mapMode: 'regional',
    x: 455,
    y: 342,
    layer: 'hydrology',
    elevation: '2–6 m',
    coordinates: '20°42′10″N · 106°01′00″E',
    name: {
      vi: 'Châu thổ Sông Hồng – Hệ thống Nhị Hà',
      en: 'Red River Alluvial Plain (Nhi Ha Basin)',
      fr: 'Plaine alluviale du Fleuve Rouge',
    },
    subtitle: {
      vi: 'Vựa lúa nước & mạng lưới giao thông thủy',
      en: 'Wet-rice granary & riverine transport web',
      fr: 'Grenier rizicole & réseau fluvial',
    },
    naturalCondition: {
      vi: 'Phù sa màu mỡ bồi đắp hằng năm, khí hậu nhiệt đới gió mùa ẩm với lượng mưa 1.600–2.000 mm/năm thuận lợi trồng lúa 2 vụ.',
      en: 'Annually renewed fertile silt and humid tropical monsoon rainfall (1,600–2,000 mm/year) supporting double-crop wet rice.',
      fr: 'Limons fertiles renouvelés chaque année et mousson humide (1 600–2 000 mm/an) propices à deux récoltes de riz.',
    },
    strategicRole: {
      vi: 'Nuôi sống dân số đông đảo, cung cấp lương thực và nhân lực cho công trình đắp thành Cổ Loa và đội thủy binh hùng hậu.',
      en: 'Sustained a dense population, supplying grain surplus and labor for Co Loa’s monumental ramparts and naval fleet.',
      fr: 'Nourrissait une population nombreuse, fournissant vivres et main-d’œuvre pour les remparts de Co Loa et la flotte.',
    },
    archaeologicalNote: {
      vi: 'Hàng trăm lưỡi cày đồng hình tim và cánh bướm Đông Sơn được tìm thấy dọc các bậc thềm phù sa cổ.',
      en: 'Hundreds of heart-shaped and butterfly-winged Dong Son bronze ploughshares recovered across delta terraces.',
      fr: 'Des centaines de socs d’araire en bronze Dong Son ont été découverts le long des terrasses alluviales.',
    },
  },
  {
    id: 'bach-dang-coast',
    mapMode: 'regional',
    x: 682,
    y: 298,
    layer: 'resources',
    elevation: '0–4 m',
    coordinates: '20°51′18″N · 106°46′05″E',
    name: {
      vi: 'Cửa biển Đông & Vịnh Bắc Bộ',
      en: 'Eastern Estuaries & Gulf of Tonkin',
      fr: 'Estuaires de l’Est & Golfe du Tonkin',
    },
    subtitle: {
      vi: 'Cửa ngõ giao thương biển và đánh bắt hải sản',
      en: 'Maritime trade gateway & coastal fisheries',
      fr: 'Porte maritime et ressources halieutiques',
    },
    naturalCondition: {
      vi: 'Hệ thống cửa sông rộng, thủy triều lên xuống mạnh, nguồn muối biển và thủy sản dồi dào.',
      en: 'Broad tidal estuaries offering natural sheltered harbors, marine salt flats, and abundant coastal fisheries.',
      fr: 'Larges estuaires à marées offrant des abris naturels, des salines et d’abondantes ressources côtières.',
    },
    strategicRole: {
      vi: 'Kết nối kinh đô Cổ Loa theo sông Đuống – sông Cầu ra biển Đông, mở rộng giao thương với khu vực Đông Nam Á.',
      en: 'Linked Co Loa via the Duong and Cau rivers to the East Sea, enabling trade across maritime Southeast Asia.',
      fr: 'Reliait Co Loa par les fleuves Duong et Cau à la mer Orientale, ouvrant le commerce maritime régional.',
    },
    archaeologicalNote: {
      vi: 'Thuyền độc mộc Việt Khê và hình thuyền chiến chạm khắc trên trống đồng khẳng định trình độ hàng hải sớm.',
      en: 'The Viet Khe dugout boat burial and war-canoe engravings on bronze drums prove advanced early navigation.',
      fr: 'La pirogue funéraire de Viet Khe et les bateaux gravés sur les tambours de bronze attestent une navigation avancée.',
    },
  },
  {
    id: 'thanh-hoa-ma',
    mapMode: 'regional',
    x: 416,
    y: 454,
    layer: 'resources',
    elevation: '4–18 m',
    coordinates: '19°49′30″N · 105°46′10″E',
    name: {
      vi: 'Lưu vực Sông Mã – Đông Sơn',
      en: 'Ma River Basin – Dong Son Core',
      fr: 'Bassin du fleuve Ma – Foyer Dong Son',
    },
    subtitle: {
      vi: 'Trung tâm luyện kim & văn hóa phía Nam Âu Lạc',
      en: 'Southern metallurgical & cultural hub',
      fr: 'Pôle métallurgique et culturel méridional',
    },
    naturalCondition: {
      vi: 'Đồng bằng ven sông Mã màu mỡ, gần các mỏ đồng và đá nguyên liệu miền Tây Thanh Hóa.',
      en: 'Fertile Ma River plain situated close to western highland copper deposits and fine clay beds.',
      fr: 'Plaine fertile du fleuve Ma proche des gisements de cuivre et des carrières d’argile de l’Ouest.',
    },
    strategicRole: {
      vi: 'Mở rộng không gian lãnh thổ và nguồn lực kinh tế của Âu Lạc xuống khu vực Bắc Trung Bộ.',
      en: 'Extended Au Lac’s territorial depth and bronze craft production southward into North-Central Vietnam.',
      fr: 'Étendait la profondeur territoriale et la production de bronze d’Au Lac vers le Centre-Nord.',
    },
    archaeologicalNote: {
      vi: 'Di chỉ Đông Sơn định danh cả thời đại đồ đồng Việt Nam với hàng loạt trống đồng, thạp đồng và vũ khí tinh xảo.',
      en: 'Type-site of the Dong Son Bronze Age, yielding iconic bronze drums, situlae, and ceremonial weaponry.',
      fr: 'Site éponyme de l’âge du bronze Dong Son, riche en tambours, situles et armes d’apparat.',
    },
  },

  // CITADEL MAP (CO LOA 3-RING TOPOGRAPHY)
  {
    id: 'thanh-noi',
    mapMode: 'citadel',
    x: 400,
    y: 248,
    layer: 'defense',
    elevation: '12–14 m',
    coordinates: 'Nội thành · Chu vi 1,65 km',
    name: {
      vi: 'Thành Nội (Vòng trung tâm)',
      en: 'Inner Citadel (Royal Enclosure)',
      fr: 'Enceinte Intérieure (Cité royale)',
    },
    subtitle: {
      vi: 'Nơi ở của vua An Dương Vương và triều đình',
      en: 'Royal residence & command center of An Duong Vuong',
      fr: 'Résidence royale et siège du pouvoir',
    },
    naturalCondition: {
      vi: 'Nằm trên khu vực đất cao ráo nhất giữa lòng Cổ Loa, mặt thành cao 4–5 m với 18 ụ hỏa hồi nhô ra ngoài.',
      en: 'Built on the highest dry terrace at the heart of Co Loa, with 4–5 m walls reinforced by 18 projecting bastions.',
      fr: 'Établie sur la terrasse la plus élevée de Co Loa, murs de 4–5 m flanqués de 18 bastions saillants.',
    },
    strategicRole: {
      vi: 'Pháo đài chỉ huy tối cao, chỉ có một cửa chính hướng Nam nhìn ra Ngự Triều Di Quy để kiểm soát tuyệt đối lối vào.',
      en: 'Supreme command keep featuring a single southern gate for strict access control and final defense.',
      fr: 'Donjon de commandement doté d’une unique porte méridionale assurant un contrôle strict des accès.',
    },
    archaeologicalNote: {
      vi: 'Khai quật nền kiến trúc ngói ống, đầu ngói trang trí văn sóng và lò đúc mũi tên đồng ngay cạnh Đền Thượng.',
      en: 'Excavations uncovered tubular roof tiles, stamped eaves tiles, and an active bronze arrowhead foundry.',
      fr: 'Mise au jour de tuiles tubulaires, d’antéfixes ornées et d’un atelier de fonte de pointes de flèches.',
    },
  },
  {
    id: 'thanh-trung',
    mapMode: 'citadel',
    x: 278,
    y: 215,
    layer: 'topography',
    elevation: '9–11 m',
    coordinates: 'Trung thành · Chu vi 6,5 km',
    name: {
      vi: 'Thành Trung (Vòng giữa hình ngũ giác uốn lượn)',
      en: 'Middle Rampart (Irregular Polygonal Ring)',
      fr: 'Enceinte Médiane (Anneau polygonal)',
    },
    subtitle: {
      vi: 'Tận dụng gò đồi tự nhiên nối liền thành lũy',
      en: 'Built by linking natural earthen mounds',
      fr: 'Édifiée en reliant les tertres naturels',
    },
    naturalCondition: {
      vi: 'Uốn lượn bám sát địa hình gò đồi tự nhiên nên không cứng nhắc hình học, giảm khối lượng đào đắp mà tăng góc bắn chéo.',
      en: 'Follows natural hillock contours rather than rigid geometry, minimizing earthwork while creating interlocking crossfire angles.',
      fr: 'Épouse les courbes des collines naturelles, réduisant le terrassement tout en multipliant les angles de tirs croisés.',
    },
    strategicRole: {
      vi: 'Khu vực đóng quân, xưởng thủ công luyện kim và kho vũ khí; có 5 cửa mở lệch hướng để ngăn địch xông thẳng.',
      en: 'Housed garrisons, bronze foundries, and arsenals; five staggered gates prevented direct enemy breakthroughs.',
      fr: 'Abritait garnisons, fonderies et arsenaux ; cinq portes décalées empêchaient toute percée directe.',
    },
    archaeologicalNote: {
      vi: 'Mặt cắt thành Trung cho thấy kỹ thuật đắp đất nện theo từng lớp xen lẫn đất sét và cát pha chống xói mòn.',
      en: 'Stratigraphic trenches show layered rammed-earth engineering alternating clay and sandy loam against monsoon erosion.',
      fr: 'Les coupes stratigraphiques révèlent une terre damée en couches alternées d’argile et de sable anti-érosion.',
    },
  },
  {
    id: 'thanh-ngoai',
    mapMode: 'citadel',
    x: 590,
    y: 165,
    layer: 'topography',
    elevation: '7–10 m',
    coordinates: 'Ngoại thành · Chu vi 8 km',
    name: {
      vi: 'Thành Ngoại (Vòng phòng tuyến ngoài cùng)',
      en: 'Outer Rampart (8 km Perimeter Wall)',
      fr: 'Enceinte Extérieure (Périmètre de 8 km)',
    },
    subtitle: {
      vi: 'Tuyến đê – thành kép chống lũ và ngăn địch',
      en: 'Dual flood-dike and outer defensive rampart',
      fr: 'Double rempart défensif et digue anti-crues',
    },
    naturalCondition: {
      vi: 'Đắp cao trung bình 4–8 m, chân thành rộng 12–20 m, phía ngoài đào hào rộng 10–30 m thông nước trực tiếp với sông Hoàng Giang.',
      en: 'Walls rising 4–8 m high with 12–20 m bases, ringed outside by 10–30 m water-filled moats fed by the Hoang Giang.',
      fr: 'Remparts hauts de 4 à 8 m sur 12 à 20 m de base, ceinturés de douves de 10 à 30 m alimentées par le Hoang Giang.',
    },
    strategicRole: {
      vi: 'Vừa là tuyến phòng thủ vòng ngoài lợi hại để triển khai Nỏ Liên Châu từ trên cao, vừa là con đê bảo vệ ruộng đồng nội thành.',
      en: 'Served both as an elevated firing platform for No Lien Chau volleys and a protective levee shielding internal farmland.',
      fr: 'Servait à la fois de plateforme élevée pour les salves de No Lien Chau et de digue protégeant les cultures.',
    },
    archaeologicalNote: {
      vi: 'Khối lượng đất đào đắp ước tính vượt 2 triệu mét khối — công trình quân sự lớn bậc nhất Đông Nam Á cổ đại.',
      en: 'Estimated at over 2 million cubic meters of earthwork—one of the largest ancient fortifications in Southeast Asia.',
      fr: 'Estimée à plus de 2 millions de m³ de terre, l’une des plus vastes fortifications antiques d’Asie du Sud-Est.',
    },
  },
  {
    id: 'dam-ca-hoang-giang',
    mapMode: 'citadel',
    x: 422,
    y: 412,
    layer: 'hydrology',
    elevation: '3–5 m',
    coordinates: 'Đầm Cả & Cửa Thủy môn phía Nam',
    name: {
      vi: 'Đầm Cả & Sông Hoàng Giang (Quân cảng thủy binh)',
      en: 'Dam Ca Lagoon & Hoang Giang Naval Basin',
      fr: 'Lagune Dam Ca & Port naval du Hoang Giang',
    },
    subtitle: {
      vi: 'Bến đậu thuyền chiến & hệ thống hào nước thông nhau',
      en: 'Sheltered war-canoe harbor & interconnected moats',
      fr: 'Port abrité de la flotte et douves interconnectées',
    },
    naturalCondition: {
      vi: 'Sông Hoàng Giang nối thông sông Hồng và sông Cầu; nước từ sông chảy qua cửa Thủy Môn vào Đầm Cả rồi tỏa ra 3 vòng hào.',
      en: 'Hoang Giang linked the Red and Cau rivers; water entered via the South Watergate into Dam Ca and circulated through all three moats.',
      fr: 'Le Hoang Giang reliait le Fleuve Rouge au fleuve Cau ; ses eaux entraient par la Porte d’Eau vers Dam Ca et les trois douves.',
    },
    strategicRole: {
      vi: 'Tạo nên căn cứ thủy quân khép kín giữa lòng thành: thuyền chiến có thể cơ động bí mật giữa các vòng hào và xuất kích ra sông lớn.',
      en: 'Formed an internal naval base allowing warships to patrol secretly between moat rings and sortie into major rivers.',
      fr: 'Constituait une base navale intérieure permettant aux embarcations de patrouiller entre les anneaux et sortir sur le fleuve.',
    },
    archaeologicalNote: {
      vi: 'Dấu tích lòng sông cổ và bến thuyền vẫn nhận diện rõ qua ảnh viễn thám và địa tầng trầm tích đầm lầy.',
      en: 'Paleo-river channels and harbor embankments remain clearly visible in aerial remote sensing and alluvial cores.',
      fr: 'Les anciens chenaux fluviaux et quais restent nettement lisibles par télédétection et carottages sédimentaires.',
    },
  },
  {
    id: 'cau-vuc-arsenal',
    mapMode: 'citadel',
    x: 545,
    y: 358,
    layer: 'resources',
    elevation: '8 m',
    coordinates: 'Khu vực Cầu Vực · Đông Nam Thành Ngoại',
    name: {
      vi: 'Kho vũ khí Cầu Vực & Xưởng đúc đồng',
      en: 'Cau Vuc Arrowhead Cache & Foundry Zone',
      fr: 'Arsenal de Cau Vuc & Zone de fonderie',
    },
    subtitle: {
      vi: 'Phát hiện hơn 10.000 mũi tên đồng năm 1959',
      en: 'Site of the 1959 discovery of 10,000+ bronze bolts',
      fr: 'Site de la découverte de 10 000+ pointes en 1959',
    },
    naturalCondition: {
      vi: 'Gần nguồn nước hào thành để tôi luyện và làm nguội khuôn đúc, thuận tiện vận chuyển than củi và quặng đồng bằng thuyền.',
      en: 'Adjacent to moat waterways for quenching casts and delivering charcoal and copper ingots by boat.',
      fr: 'Proche des douves pour le refroidissement des moules et l’acheminement par barque du charbon et du cuivre.',
    },
    strategicRole: {
      vi: 'Trung tâm sản xuất tiêu chuẩn hóa đạn dược cho lực lượng bắn Nỏ Liên Châu bảo vệ mặt Nam và Đông Nam thành.',
      en: 'Standardized munitions production hub supplying No Lien Chau crossbow detachments along the southern approaches.',
      fr: 'Centre de production standardisée de munitions pour les arbalétriers défendant le secteur sud.',
    },
    archaeologicalNote: {
      vi: 'Tìm thấy khuôn đúc đá ba mang có thể đúc hàng loạt mũi tên đồng ba cạnh giống nhau gần như tuyệt đối.',
      en: 'Three-piece stone molds proved mass production of near-identical aerodynamic bronze arrowheads.',
      fr: 'Des moules en pierre tripartite prouvent la fabrication en série de pointes en bronze quasi identiques.',
    },
  },
];

export const NATURAL_FACTORS: NaturalFactor[] = [
  {
    id: 'alluvium',
    metric: '15.000 km²',
    unit: { vi: 'Đồng bằng phù sa', en: 'Alluvial delta', fr: 'Delta alluvial' },
    title: {
      vi: 'Đất phù sa màu mỡ & Địa hình bậc thềm',
      en: 'Fertile Alluvial Silt & Terraced Mounds',
      fr: 'Limons fertiles & terrasses surélevées',
    },
    description: {
      vi: 'Hệ thống sông Hồng – Thái Bình bồi đắp đất phù sa giàu dinh dưỡng cho lúa nước, đồng thời để lại các dải gò đồi cổ cao ráo giúp dựng thành Cổ Loa tránh lũ.',
      en: 'The Red and Thai Binh rivers renewed rich wet-rice soil while elevated ancient terraces provided dry, flood-safe ground for Co Loa Citadel.',
      fr: 'Le Fleuve Rouge et le Thai Binh renouvelaient les sols rizicoles tandis que les terrasses anciennes offraient un terrain hors crue pour Co Loa.',
    },
  },
  {
    id: 'monsoon',
    metric: '1.800 mm',
    unit: { vi: 'Lượng mưa trung bình/năm', en: 'Annual monsoon rainfall', fr: 'Précipitations annuelles' },
    title: {
      vi: 'Khí hậu nhiệt đới gió mùa ẩm',
      en: 'Humid Tropical Monsoon Climate',
      fr: 'Climat tropical de mousson humide',
    },
    description: {
      vi: 'Nguồn nhiệt ẩm dồi dào cho phép thâm canh lúa nước quanh năm, đồng thời buộc cư dân Âu Lạc sớm sáng tạo kỹ thuật trị thủy, đắp đê và điều tiết hào nước.',
      en: 'Abundant warmth and seasonal rainfall enabled intensive rice cultivation while driving early mastery of dikes, drainage, and hydraulic moats.',
      fr: 'Chaleur et pluies saisonnières favorisaient la riziculture intensive tout en stimulant la maîtrise précoce des digues et des douves.',
    },
  },
  {
    id: 'minerals',
    metric: 'Cu · Sn · Pb',
    unit: { vi: 'Quặng luyện đồng thau', en: 'Bronze alloy ores', fr: 'Minerais de bronze' },
    title: {
      vi: 'Tài nguyên khoáng sản & rừng gỗ quý',
      en: 'Rich Copper-Tin Ores & Timber Reserves',
      fr: 'Gisements de cuivre-étain & forêts denses',
    },
    description: {
      vi: 'Vùng núi phía Bắc và Tây cung cấp đồng, thiếc, chì cho nghề đúc trống đồng – mũi tên đồng, cùng nguồn tre gỗ bền chắc làm Nỏ Liên Châu và thuyền chiến.',
      en: 'Northern and western uplands supplied copper, tin, and lead for bronze drums and bolts, alongside durable bamboo and hardwoods for crossbows and hulls.',
      fr: 'Les hautes terres fournissaient cuivre, étain et plomb pour tambours et flèches, ainsi que bambous et bois durs pour arbalètes et navires.',
    },
  },
  {
    id: 'waterways',
    metric: '3 trục sông',
    unit: { vi: 'Hồng · Cầu · Hoàng Giang', en: 'Red · Cau · Hoang Giang', fr: 'Rouge · Cau · Hoang Giang' },
    title: {
      vi: 'Mạng lưới thủy lộ liên hoàn chiến lược',
      en: 'Interconnected Strategic Waterway Network',
      fr: 'Réseau fluvial stratégique interconnecté',
    },
    description: {
      vi: 'Vị trí giao điểm giữa đường sông và đường bộ biến Cổ Loa thành đầu mối giao thương, đồng thời giúp thủy quân Âu Lạc cơ động nhanh khắp lưu vực.',
      en: 'Positioned at the crossroads of river and overland routes, Co Loa functioned simultaneously as a commercial emporium and agile naval hub.',
      fr: 'Au carrefour des voies fluviales et terrestres, Co Loa servait à la fois de pôle marchand et de base navale agile.',
    },
  },
];

export const SOCIAL_TIERS: SocialTier[] = [
  {
    id: 'king',
    level: 1,
    sharePercent: '~1%',
    title: {
      vi: 'Vua Thục Phán – An Dương Vương',
      en: 'King An Duong Vuong (Thuc Phan)',
      fr: 'Le Roi An Duong Vuong (Thuc Phan)',
    },
    role: {
      vi: 'Đứng đầu nhà nước Âu Lạc, tổng chỉ huy quân sự, chủ trì ngoại giao và các nghi lễ tín ngưỡng tối cao.',
      en: 'Supreme ruler of Au Lac, commander-in-chief of the army, steward of diplomacy, and chief ritual authority.',
      fr: 'Souverain suprême d’Au Lac, commandant en chef des armées, maître de la diplomatie et des rites.',
    },
    rightsAndDuties: {
      vi: 'Quyền lực tập trung cao hơn thời các Vua Hùng; trực tiếp điều động nhân lực toàn quốc xây thành Cổ Loa, tổ chức xưởng đúc vũ khí nhà nước và thống nhất hai khối cư dân Âu Việt – Lạc Việt.',
      en: 'Wielded deeper centralized authority than earlier Hung Kings, mobilizing statewide labor for Co Loa’s ramparts, state-run weapon foundries, and political unification.',
      fr: 'Exerçait un pouvoir plus centralisé que les rois Hung, mobilisant la main-d’œuvre pour Co Loa, les fonderies d’État et l’unification du royaume.',
    },
    evidence: {
      vi: 'Thành Nội Cổ Loa, dấu tích kiến trúc ngói ống cung điện và ghi chép trong Sử Ký, Thủy Kinh Chú, Đại Việt Sử Ký Toàn Thư.',
      en: 'Co Loa Inner Citadel, stamped palace roof tiles, and historical records in Shiji, Shuijingzhu, and Dai Viet Su Ky Toan Thu.',
      fr: 'Enceinte intérieure de Co Loa, tuiles palatiales et chroniques anciennes (Shiji, Dai Viet Su Ky Toan Thu).',
    },
  },
  {
    id: 'nobles',
    level: 2,
    sharePercent: '~6%',
    title: {
      vi: 'Quý tộc: Lạc hầu, Lạc tướng & Tướng lĩnh quân sự',
      en: 'Aristocracy: Lac Hau, Lac Tuong & Military Commanders',
      fr: 'Aristocratie : Lac Hau, Lac Tuong & Chefs militaires',
    },
    role: {
      vi: 'Giúp vua cai quản triều chính ở trung ương (Lạc hầu), trị vì các bộ/vùng địa phương (Lạc tướng) và chỉ huy quân đội (như tướng Cao Lỗ).',
      en: 'Assisted the king at court (Lac Hau), governed regional districts (Lac Tuong), and commanded defense engineering (such as General Cao Lo).',
      fr: 'Assistaient le roi à la cour (Lac Hau), gouvernaient les provinces (Lac Tuong) et dirigeaient l’ingénierie militaire (général Cao Lo).',
    },
    rightsAndDuties: {
      vi: 'Sở hữu nhiều tài sản quý như trống đồng, vũ khí nghi lễ, ruộng đất lớn; có nghĩa vụ thu cống nạp, duy trì trị thủy và dẫn dắt dân binh khi có chiến tranh.',
      en: 'Possessed prestige bronzes (drums, ceremonial weapons) and estates; collected tribute, oversaw water control, and led levies in wartime.',
      fr: 'Détenaient tambours de bronze et armes d’apparat ; percevaient le tribut, encadraient l’hydraulique et commandaient les milices.',
    },
    evidence: {
      vi: 'Các ngôi mộ thuyền lớn (Việt Khê, Châu Can) chôn theo hàng trăm đồ đồng tinh xảo và trống đồng quyền uy.',
      en: 'Elite boat-coffin burials (Viet Khe, Chau Can) containing hundreds of finely cast bronzes and drums.',
      fr: 'Sépultures princières en pirogues (Viet Khe, Chau Can) riches de centaines d’objets en bronze.',
    },
  },
  {
    id: 'farmers',
    level: 3,
    sharePercent: '~85%',
    title: {
      vi: 'Dân tự do: Lạc dân & Công xã nông thôn (Kẻ / Chạ)',
      en: 'Free Commoners: Lac Dan & Rural Communes',
      fr: 'Peuple libre : Lac Dan & Communes rurales',
    },
    role: {
      vi: 'Lực lượng sản xuất nòng cốt gồm nông dân trồng lúa nước, thợ đúc đồng, thợ gốm, thợ mộc và chiến binh khi có giặc ngoại xâm.',
      en: 'Backbone of society—wet-rice farmers, bronze smiths, potters, carpenters, and citizen-soldiers during external invasions.',
      fr: 'Colonne vertébrale de la société : riziculteurs, fondeurs de bronze, potiers, charpentiers et combattants en temps de guerre.',
    },
    rightsAndDuties: {
      vi: 'Canh tác trên ruộng công của công xã nông thôn, đóng thuế lúa gạo, tham gia lao dịch đắp đê – đắp thành Cổ Loa nhưng vẫn giữ quyền tự chủ cao trong sinh hoạt làng xóm.',
      en: 'Farmed communal village rice fields, paid grain tribute, and contributed corvée labor for dikes and Co Loa while maintaining vibrant village autonomy.',
      fr: 'Cultivaient les rizières communales, versaient le tribut en riz et participaient aux travaux des digues tout en gardant leur autonomie villageoise.',
    },
    evidence: {
      vi: 'Hàng nghìn lưỡi cày đồng, liềm, rìu, đồ gốm gia dụng và hình ảnh sinh hoạt cộng đồng khắc trên mặt trống đồng Đông Sơn.',
      en: 'Thousands of bronze ploughshares, sickles, everyday ceramics, and communal scenes engraved on Dong Son bronze drums.',
      fr: 'Milliers de socs en bronze, faucilles, poteries domestiques et scènes villageoises gravées sur les tambours Dong Son.',
    },
  },
  {
    id: 'servants',
    level: 4,
    sharePercent: '~8%',
    title: {
      vi: 'Tầng lớp phụ thuộc & Nô tỳ gia đình',
      en: 'Dependents & Domestic Servants',
      fr: 'Dépendants & Serviteurs domestiques',
    },
    role: {
      vi: 'Phục dịch trong gia đình quý tộc, hỗ trợ công việc thủ công nặng nhọc hoặc làm việc tại các xưởng đúc quy mô lớn.',
      en: 'Served noble households and assisted in heavy workshop or domestic labor, primarily war captives or debt dependents.',
      fr: 'Servaient les maisons aristocratiques et les travaux lourds d’ateliers, issus surtout de captifs ou de dettes.',
    },
    rightsAndDuties: {
      vi: 'Số lượng còn ít và không phải lực lượng sản xuất chính của xã hội Âu Lạc (khác với chế độ chiếm hữu nô lệ điển hình ở phương Tây cổ đại).',
      en: 'Small in proportion and never the primary engine of economic production, distinguishing Au Lac from classical Mediterranean chattel slavery.',
      fr: 'Peu nombreux et jamais moteur principal de l’économie, distinguant Au Lac de l’esclavagisme antique méditerranéen.',
    },
    evidence: {
      vi: 'Sự phân hóa rõ rệt về quy mô và đồ tùy táng giữa các khu mộ táng Đông Sơn giai đoạn muộn.',
      en: 'Sharp burial differentiation in grave goods across late Dong Son cemeteries indicates emerging social hierarchy.',
      fr: 'La différenciation marquée du mobilier funéraire dans les nécropoles Dong Son tardives reflète cette hiérarchie.',
    },
  },
];

export const ETHNIC_GROUPS: EthnicGroupInfo[] = [
  {
    id: 'au-viet',
    name: {
      vi: 'Cư dân Âu Việt (Tây Âu)',
      en: 'Au Viet (Tay Au) People',
      fr: 'Peuple Au Viet (Tay Au)',
    },
    region: {
      vi: 'Miền núi Đông Bắc Việt Nam và vùng giáp ranh phía Bắc',
      en: 'Northeastern mountains of Vietnam & northern border valleys',
      fr: 'Montagnes du Nord-Est du Vietnam et vallées septentrionales',
    },
    leader: {
      vi: 'Thủ lĩnh Thục Phán (sau lên ngôi An Dương Vương)',
      en: 'Chieftain Thuc Phan (crowned King An Duong Vuong)',
      fr: 'Chef Thuc Phan (couronné roi An Duong Vuong)',
    },
    economy: {
      vi: 'Nông nghiệp thung lũng, khai khoáng đồng – thiếc, săn bắn và lâm thổ sản',
      en: 'Valley farming, copper-tin mining, upland forestry, and highland trade',
      fr: 'Agriculture de vallée, mines de cuivre-étain et ressources forestières',
    },
    contribution: {
      vi: 'Kinh nghiệm tác chiến địa hình hiểm trở, kỹ thuật chế tác nỏ bắn xa và vai trò lãnh đạo cuộc kháng chiến chống quân Tần thắng lợi.',
      en: 'Mountain warfare expertise, long-range crossbow craftsmanship, and decisive leadership in repelling the Qin invasion.',
      fr: 'Maîtrise de la guerre en relief escarpé, fabrication d’arbalètes et rôle décisif dans la victoire contre les Qin.',
    },
  },
  {
    id: 'lac-viet',
    name: {
      vi: 'Cư dân Lạc Việt (Văn Lang)',
      en: 'Lac Viet (Van Lang) People',
      fr: 'Peuple Lac Viet (Van Lang)',
    },
    region: {
      vi: 'Châu thổ Sông Hồng, Sông Mã và Sông Cả',
      en: 'Red River, Ma River, and Ca River alluvial deltas',
      fr: 'Deltas alluviaux du Fleuve Rouge, du Ma et du Ca',
    },
    leader: {
      vi: 'Hệ thống Lạc hầu, Lạc tướng kế thừa từ thời các Vua Hùng',
      en: 'Lac Hau and Lac Tuong aristocracy descending from the Hung Kings era',
      fr: 'Aristocratie Lac Hau et Lac Tuong issue de l’époque des rois Hung',
    },
    economy: {
      vi: 'Nông nghiệp lúa nước dùng cày đồng, luyện kim trống đồng Đông Sơn, đóng thuyền và trị thủy',
      en: 'Bronze-plow wet-rice agriculture, Dong Son bronze casting, shipbuilding, and flood control',
      fr: 'Riziculture irriguée à soc en bronze, fonderie Dong Son, chantiers navals et hydraulique',
    },
    contribution: {
      vi: 'Tiềm lực kinh tế lúa nước dồi dào, nền văn hóa Đông Sơn rực rỡ và lực lượng thủy binh, thợ thủ công hùng hậu dựng xây Cổ Loa.',
      en: 'Abundant wet-rice surplus, luminous Dong Son artistry, and skilled artisans and mariners who built and defended Co Loa.',
      fr: 'Richesse rizicole, rayonnement artistique Dong Son et artisans-marins qui bâtirent et défendirent Co Loa.',
    },
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'thanh-co-loa',
    accessionNo: 'AL-ARC-001',
    category: 'military',
    period: '257–179 TCN',
    dimensions: 'Chu vi 16 km · 3 vòng thành · ~500 ha',
    location: {
      vi: 'Đông Anh, Hà Nội (Phong Khê cổ)',
      en: 'Dong Anh, Hanoi (Ancient Phong Khe)',
      fr: 'Dong Anh, Hanoï (Ancien Phong Khe)',
    },
    title: {
      vi: 'Thành Cổ Loa — Kinh đô & Quân thành xoáy ốc',
      en: 'Co Loa Citadel — Spiral Capital & Fortress',
      fr: 'Citadelle de Co Loa — Capitale en spirale',
    },
    summary: {
      vi: 'Công trình kiến trúc quân sự bằng đất đắp lớn nhất Đông Nam Á thời cổ đại, kết hợp hoàn hảo giữa địa hình gò đồi tự nhiên và 3 vòng hào nước thông sông Hoàng Giang.',
      en: 'Ancient Southeast Asia’s largest earthen fortification, fusing natural hillocks with three concentric ramparts and river-fed naval moats.',
      fr: 'Plus vaste fortification en terre d’Asie du Sud-Est antique, combinant tertres naturels et trois enceintes entourées de douves navigables.',
    },
    material: {
      vi: 'Đất đắp nện nhiều lớp, kè đá chân thành, hệ thống hào nước & ụ chiến đấu',
      en: 'Layered rammed earth, stone-reinforced foundations, hydraulic moats & bastions',
      fr: 'Terre damée multicouche, soubassements en pierre, douves hydrauliques et bastions',
    },
    significance: {
      vi: 'Đánh dấu bước nhảy vọt về quy hoạch đô thị – quân sự, khả năng tổ chức xã hội quy mô lớn và tư duy phòng thủ đa tầng thủy bộ kết hợp.',
      en: 'Marks a quantum leap in urban-military planning, large-scale state mobilization, and amphibious multi-layered defense.',
      fr: 'Marque un saut majeur dans l’urbanisme militaire, la mobilisation étatique et la défense amphibie multicouche.',
    },
    archaeologicalDetail: {
      vi: 'Các đợt khai quật khảo cổ xác nhận kỹ thuật đắp thành từ thời Âu Lạc với tường thành cao tới 8–10 m ở nhiều đoạn cùng hệ thống cửa thành bố trí lệch góc.',
      en: 'Archaeological trenches confirm Au Lac-era rammed-earth layers rising up to 8–10 m with staggered gates designed to trap attackers.',
      fr: 'Les fouilles confirment des remparts en terre damée d’époque Au Lac atteignant 8 à 10 m et des portes décalées.',
    },
    illustrationId: 'coloa',
  },
  {
    id: 'no-lien-chau',
    accessionNo: 'AL-MIL-002',
    category: 'military',
    period: 'Thế kỷ III–II TCN',
    dimensions: 'Tầm bắn ước tính 150–250 m · 5–6 mũi/lần',
    location: {
      vi: 'Cầu Vực & Đền Thượng, Cổ Loa',
      en: 'Cau Vuc & Den Thuong, Co Loa',
      fr: 'Cau Vuc & Den Thuong, Co Loa',
    },
    title: {
      vi: 'Nỏ Liên Châu & Mũi tên đồng ba cạnh',
      en: 'No Lien Chau Crossbow & Tri-Winged Bolts',
      fr: 'Arbalète No Lien Chau & Pointes trilobées',
    },
    summary: {
      vi: 'Khí giới tầm xa huyền thoại gắn với tướng Cao Lỗ, sử dụng lẫy đồng cơ khí và máng tên rộng giúp bắn đồng loạt nhiều mũi tên đồng ba cạnh sắc bén.',
      en: 'Legendary long-range weapon credited to General Cao Lo, combining a cast bronze trigger lock and wide arrow bed to launch simultaneous bronze bolt volleys.',
      fr: 'Arme légendaire attribuée au général Cao Lo, alliant détente en bronze et large gouttière pour tirer des salves simultanées.',
    },
    material: {
      vi: 'Hợp kim đồng thiếc đúc khuôn ba mang, cánh cung tre gỗ, dây gai bện',
      en: 'Three-piece stone-molded tin-bronze arrowheads, composite bamboo-wood prod',
      fr: 'Pointes coulées en moule tripartite, arc composite en bambou-bois',
    },
    significance: {
      vi: 'Thể hiện đỉnh cao cơ khí và tiêu chuẩn hóa sản xuất vũ khí hàng loạt của người Âu Lạc, tạo ưu thế phòng thủ vượt trội trên mặt thành Cổ Loa.',
      en: 'Demonstrates precision mechanics and standardized mass munitions manufacturing, granting decisive defensive superiority on Co Loa’s walls.',
      fr: 'Témoigne d’une mécanique de précision et d’une production standardisée en série assurant la supériorité défensive de Co Loa.',
    },
    archaeologicalDetail: {
      vi: 'Năm 1959, tại Cầu Vực gần Cổ Loa đã phát hiện kho hơn 10.000 mũi tên đồng ba cạnh; năm 2004–2007 tiếp tục tìm thấy lò đúc và khuôn đá đúc mũi tên ngay trong nội thành.',
      en: 'In 1959 over 10,000 bronze arrowheads were unearthed at Cau Vuc, followed in 2004–2007 by stone molds and smelting furnaces inside the citadel.',
      fr: 'Plus de 10 000 pointes furent exhumées à Cau Vuc en 1959, suivies en 2004–2007 par des moules en pierre et des fours intra-muros.',
    },
    illustrationId: 'crossbow',
  },
  {
    id: 'trong-dong-co-loa',
    accessionNo: 'AL-MET-003',
    category: 'metallurgy',
    period: 'Thế kỷ III–II TCN',
    dimensions: 'Đường kính mặt 73,6 cm · Cao 57 cm · Nặng 72 kg',
    location: {
      vi: 'Mả Tre, khu vực Thành Cổ Loa (phát hiện năm 1982)',
      en: 'Ma Tre, Co Loa Citadel (discovered 1982)',
      fr: 'Ma Tre, Citadelle de Co Loa (découvert en 1982)',
    },
    title: {
      vi: 'Trống đồng Cổ Loa I — Bảo vật Quốc gia',
      en: 'Co Loa I Bronze Drum — National Treasure',
      fr: 'Tambour en bronze Co Loa I — Trésor national',
    },
    summary: {
      vi: 'Kiệt tác đúc đồng nguyên khối lớn và đẹp bậc nhất văn hóa Đông Sơn, khắc họa ngôi sao 14 cánh, chim Lạc bay ngược chiều kim đồng hồ, nhà sàn và lễ hội thuyền chiến.',
      en: 'Masterpiece of single-pour Dong Son bronze casting adorned with a 14-rayed sun, counterclockwise Lac birds, stilt houses, and ceremonial war canoes.',
      fr: 'Chef-d’œuvre de fonte en bronze Dong Son orné d’un soleil à 14 rayons, d’oiseaux Lac, de maisons sur pilotis et de pirogues rituelles.',
    },
    material: {
      vi: 'Hợp kim đồng – thiếc – chì đúc khuôn hai mang tinh xảo',
      en: 'Tin-lead-copper bronze alloy cast via precision multi-part clay molds',
      fr: 'Alliage cuivre-étain-plomb coulé dans des moules en argile de haute précision',
    },
    significance: {
      vi: 'Biểu tượng thiêng liêng của quyền lực nhà nước, nhạc khí hiệu lệnh quân sự và là pho sử bằng hình ảnh về đời sống tinh thần người Âu Lạc.',
      en: 'Sacred emblem of state authority, military signaling instrument, and pictorial encyclopedia of Au Lac spiritual life.',
      fr: 'Symbole sacré du pouvoir étatique, instrument de commandement militaire et fresque de la vie spirituelle d’Au Lac.',
    },
    archaeologicalDetail: {
      vi: 'Bên trong trống đồng Cổ Loa I khi phát hiện chứa gần 200 hiện vật đồng khác gồm 96 lưỡi cày đồng, rìu, giáo và dao găm — minh chứng cho sự giàu có của kinh đô.',
      en: 'When unearthed in 1982, the drum contained nearly 200 bronze artifacts including 96 bronze ploughshares, axes, and spears.',
      fr: 'Lors de sa découverte en 1982, le tambour renfermait près de 200 bronzes dont 96 socs d’araire, haches et lances.',
    },
    illustrationId: 'drum',
  },
  {
    id: 'luoi-cay-dong',
    accessionNo: 'AL-AGR-004',
    category: 'agriculture',
    period: 'Thế kỷ III–II TCN',
    dimensions: 'Dài 20–26 cm · Rộng vai 14–18 cm',
    location: {
      vi: 'Cổ Loa & Đồng bằng Sông Hồng',
      en: 'Co Loa & Red River Delta',
      fr: 'Co Loa & Delta du Fleuve Rouge',
    },
    title: {
      vi: 'Bộ sưu tập Lưỡi cày đồng Cổ Loa',
      en: 'Co Loa Bronze Ploughshare Collection',
      fr: 'Collection de socs d’araire en bronze',
    },
    summary: {
      vi: 'Cải tiến vượt bậc từ cày gỗ đá sang lưỡi cày đồng hình tim và hình cánh bướm có họng tra cán, nâng cao năng suất khai phá đất phù sa nặng ven sông Hồng.',
      en: 'Major leap to socketed heart-shaped and butterfly-winged bronze ploughshares capable of turning heavy Red River alluvial clays.',
      fr: 'Progrès décisif des socs en bronze à douille, capables de labourer les lourdes terres alluviales du Fleuve Rouge.',
    },
    material: {
      vi: 'Đồng thau pha thiếc chịu mài mòn cao, đúc hàng loạt',
      en: 'Wear-resistant tin-bronze cast in standardized workshop series',
      fr: 'Bronze résistant à l’usure coulé en séries standardisées',
    },
    significance: {
      vi: 'Tạo ra bước đột phá về sản lượng lúa nước, đảm bảo lương thực dự trữ để nhà nước Âu Lạc duy trì quân đội thường trực và xây dựng kinh đô lớn.',
      en: 'Unlocked wet-rice agricultural surpluses essential to feed standing garrisons and fund Co Loa’s monumental construction.',
      fr: 'Dégagea les surplus rizicoles indispensables pour nourrir l’armée permanente et bâtir la capitale.',
    },
    archaeologicalDetail: {
      vi: 'Riêng bộ sưu tập trong trống đồng Cổ Loa I đã có 96 lưỡi cày thuộc 4 kiểu dáng chuyên biệt phù hợp cho đất trũng, đất bãi và đất gò.',
      en: 'The Co Loa I hoard alone held 96 ploughshares spanning four specialized profiles tailored to marshy, alluvial, and upland soils.',
      fr: 'Le seul dépôt de Co Loa I comptait 96 socs de quatre profils adaptés aux sols marécageux, alluviaux et de colline.',
    },
    illustrationId: 'plow',
  },
  {
    id: 'thuyen-chien-thuy-quan',
    accessionNo: 'AL-CUL-005',
    category: 'culture',
    period: 'Thế kỷ III–II TCN',
    dimensions: 'Dài 10–18 m · 12–20 tay chèo',
    location: {
      vi: 'Đầm Cả (Cổ Loa) & Lưu vực Sông Hồng – Bạch Đằng',
      en: 'Dam Ca (Co Loa) & Red River – Bach Dang Waterways',
      fr: 'Dam Ca (Co Loa) & Axes Fleuve Rouge – Bach Dang',
    },
    title: {
      vi: 'Kỹ thuật Đóng thuyền & Thủy quân Âu Lạc',
      en: 'Shipbuilding & The Au Lac Riverine Navy',
      fr: 'Construction navale & Flotte fluviale d’Au Lac',
    },
    summary: {
      vi: 'Cư dân Âu Lạc làm chủ kỹ thuật đóng thuyền dài mũi cong hình chim Lạc, có sàn chiến đấu cho cung thủ và bánh lái linh hoạt di chuyển từ hào thành ra biển lớn.',
      en: 'Au Lac shipwrights crafted long curved-prow vessels adorned with Lac-bird figureheads, archer decks, and steering oars navigating rivers to sea.',
      fr: 'Les charpentiers bâtissaient de longues embarcations à proue courbée ornée d’oiseaux Lac, ponts d’archers et gouvernails.',
    },
    material: {
      vi: 'Gỗ chò chỉ, gỗ lim ghép ván mộng và thuyền độc mộc cỡ lớn',
      en: 'Joined hardwood planks with mortise-and-tenon joints and large dugouts',
      fr: 'Planches de bois dur assemblées à tenon-mortaise et grandes pirogues',
    },
    significance: {
      vi: 'Củng cố sức mạnh phòng thủ thủy bộ và mở rộng mạng lưới trao đổi hàng hóa giữa vùng núi, đồng bằng và ven vịnh Bắc Bộ.',
      en: 'Anchored amphibious defense while connecting mountain ore producers, delta farms, and coastal ports in one trade web.',
      fr: 'Confortait la défense amphibie et reliait mines montagnardes, plaines agricoles et ports côtiers.',
    },
    archaeologicalDetail: {
      vi: 'Hình ảnh thuyền chiến nhiều tầng chèo có xạ thủ cầm cung nỏ xuất hiện sống động trên tang trống đồng Cổ Loa và Ngọc Lũ.',
      en: 'Detailed engravings of multi-oared war boats carrying archers appear prominently around the waist of Co Loa and Ngoc Lu drums.',
      fr: 'Des gravures détaillées de navires de guerre à rameurs et archers ornent la panse des tambours de Co Loa et Ngoc Lu.',
    },
    illustrationId: 'boat',
  },
  {
    id: 'ngoi-ong-gom-co-loa',
    accessionNo: 'AL-AGR-006',
    category: 'culture',
    period: 'Thế kỷ III–II TCN',
    dimensions: 'Ngói ống dài 38–42 cm · Nhiệt độ nung ~900°C',
    location: {
      vi: 'Khu di tích Đền Thượng & Thành Nội Cổ Loa',
      en: 'Den Thuong & Co Loa Inner Citadel',
      fr: 'Den Thuong & Enceinte intérieure de Co Loa',
    },
    title: {
      vi: 'Gốm xây dựng & Kiến trúc Cung điện Cổ Loa',
      en: 'Architectural Ceramics & Co Loa Palace Roofs',
      fr: 'Céramiques architecturales & Palais de Co Loa',
    },
    summary: {
      vi: 'Sự xuất hiện sớm của ngói ống, ngói bản và đầu ngói trang trí họa tiết bông sen – sóng nước chứng minh quy mô kiến trúc gỗ đồ sộ trong nội thành Cổ Loa.',
      en: 'Early mastery of high-fired tubular tiles, pan tiles, and stamped eaves tiles attests to monumental timber palace architecture inside Co Loa.',
      fr: 'L’apparition précoce de tuiles tubulaires et d’antéfixes à haute température atteste des palais monumentaux en bois à Co Loa.',
    },
    material: {
      vi: 'Đất sét tinh lọc nung lò nhiệt độ cao, in khuôn hoa văn nổi',
      en: 'Refined kiln-fired earthenware with mold-stamped relief motifs',
      fr: 'Terre cuite affinée au four à haute température à motifs estampés',
    },
    significance: {
      vi: 'Minh chứng Cổ Loa không chỉ là đồn lũy quân sự mà thực sự là một kinh đô cổ có quy hoạch cung điện, xưởng thủ công và khu dân cư hoàn chỉnh.',
      en: 'Proves Co Loa was not merely a garrison fort but a true urban capital with ceremonial palaces, workshops, and residential quarters.',
      fr: 'Prouve que Co Loa était une véritable capitale urbaine dotée de palais, d’ateliers et de quartiers résidentiels.',
    },
    archaeologicalDetail: {
      vi: 'Đầu ngói ống Cổ Loa mang phong cách bản địa độc đáo, phát lộ dày đặc trong tầng văn hóa sâu dưới nền Đền Thượng.',
      en: 'Distinctively local Co Loa eaves tiles were uncovered in dense stratified palace foundations beneath Den Thuong.',
      fr: 'Des antéfixes au style local singulier ont été dégagées dans les fondations palatiales sous le temple Den Thuong.',
    },
    illustrationId: 'ceramic',
  },
];

export const AUDIO_CHAPTERS: AudioChapter[] = [
  {
    id: 'ch-citadel-3d',
    number: '01',
    sectionId: 'citadel-3d',
    durationSec: 46,
    title: {
      vi: 'Kiến trúc Ba vòng Thành Cổ Loa',
      en: 'Architecture of the Three Ramparts of Cổ Loa',
      fr: 'Architecture des Trois Enceintes de Cổ Loa',
    },
    subtitle: {
      vi: 'Quy hoạch xoáy ốc, 18 ụ hỏa hồi & quân cảng Đầm Cả',
      en: 'Spiral earthworks, 18 bastions & Đầm Cả naval basin',
      fr: 'Remparts en spirale, 18 bastions & port de Đầm Cả',
    },
    script: {
      vi: 'Chào mừng quý khách đến với Triển lãm Số Thành Cổ Loa. Khoảng năm 257 trước Công nguyên, sau khi hợp nhất người Âu Việt và Lạc Việt, vua An Dương Vương đã dời đô về vùng gò cổ ven sông Hoàng Giang để xây dựng tòa thành đất lớn bậc nhất Đông Nam Á cổ đại. Ba vòng thành Ngoại, Trung và Nội với tổng chu vi mười sáu ki-lô-mét uốn lượn bám sát địa hình tự nhiên, nối liền ba vòng hào rộng thông vào Đầm Cả, biến Cổ Loa thành một pháo đài thủy bộ liên hoàn độc nhất vô nhị.',
      en: 'Welcome to the Cổ Loa Citadel Digital Exhibition. Around 257 BCE, after uniting the Âu Việt and Lạc Việt peoples, King An Dương Vương chose elevated mounds along the Hoàng Giang River to build Southeast Asia’s grandest ancient earthen fortress. Three concentric rings—Outer, Middle, and Inner—span sixteen kilometers and interlock with river-fed moats and Đầm Cả Lagoon, forming an unmatched amphibious capital.',
      fr: 'Bienvenue à l’Exposition Numérique de la Citadelle de Cổ Loa. Vers 257 avant notre ère, le roi An Dương Vương établit sur les tertres du Hoàng Giang la plus vaste forteresse antique d’Asie du Sud-Est. Trois enceintes totalisant seize kilomètres s’articulent avec trois douves et la lagune Đầm Cả, formant une capitale amphibie unique.',
    },
  },
  {
    id: 'ch-legend',
    number: '02',
    sectionId: 'legend',
    durationSec: 44,
    title: {
      vi: 'Huyền sử An Dương Vương & Mỵ Châu – Trọng Thủy',
      en: 'The Legend of An Dương Vương & Mỵ Châu – Trọng Thủy',
      fr: 'La Légende d’An Dương Vương & Mỵ Châu – Trọng Thủy',
    },
    subtitle: {
      vi: 'Thần Kim Quy, Nỏ Thần & Giếng Ngọc Cổ Loa',
      en: 'The Golden Turtle, Magic Crossbow & Pearl Well',
      fr: 'La Tortue d’Or, l’Arbalète Magique & le Puits de Perle',
    },
    script: {
      vi: 'Đằng sau truyền thuyết Thần Kim Quy giúp đắp thành và trao móng rùa chế Nỏ Thần là những sự thật lịch sử và khảo cổ sâu sắc. Hình tượng thành đắp rồi lở phản ánh thử thách xử lý nền đất bùn ven sông của người Âu Lạc. Còn bi kịch áo lông ngỗng của công chúa Mỵ Châu bên Giếng Ngọc mãi là lời nhắc nhở bi tráng về sự đoàn kết triều chính và lòng cảnh giác giữ gìn độc lập dân tộc.',
      en: 'Beneath the beloved myth of the Golden Turtle guiding the walls and gifting a golden claw lie verifiable engineering and political truths. Collapsing embankments reflect early struggles with soft riverine silt, while Princess Mỵ Châu’s tragedy beside the Pearl Well remains an enduring Vietnamese meditation on vigilance and unity.',
      fr: 'Derrière la légende de la Tortue d’Or et de la griffe magique se cachent des réalités tangibles : la maîtrise difficile des sols alluviaux et la mémoire politique du drame de Mỵ Châu près du Puits de Perle, leçon éternelle de vigilance.',
    },
  },
  {
    id: 'ch-crossbow',
    number: '03',
    sectionId: 'crossbow',
    durationSec: 48,
    title: {
      vi: 'Bí mật kỹ thuật Nỏ Liên Châu',
      en: 'Engineering of the Nỏ Liên Châu Crossbow',
      fr: 'Ingénierie de l’arbalète Nỏ Liên Châu',
    },
    subtitle: {
      vi: 'Lẫy nỏ đồng, máng dẫn tên & chùm mũi tên ba cạnh',
      en: 'Bronze trigger lock & tri-winged arrow volley',
      fr: 'Détente en bronze et salve de pointes trilobées',
    },
    script: {
      vi: 'Trước mắt quý khách là mô hình 3D Nỏ Liên Châu phục dựng theo hiện vật bảo tàng. Khác với nỏ thông thường chỉ bắn từng mũi, Nỏ Liên Châu sở hữu thân gỗ mở rộng phía trước để đặt song song từ năm đến sáu mũi tên đồng ba cạnh Cổ Loa. Khi kéo căng cánh cung hợp thể dài hơn hai mét và khóa chặt bằng bộ lẫy đồng cơ khí, xạ thủ chỉ cần bóp cò là cả chùm mũi tên đồng lao đi với sức xuyên phá mạnh mẽ. Hơn mười nghìn mũi tên đồng khai quật tại Cầu Vực chính là bằng chứng khảo cổ sống động cho huyền thoại Nỏ Thần.',
      en: 'Before you stands the 3D reconstruction of the Nỏ Liên Châu multi-bolt crossbow. Unlike single-shot crossbows, its flared wooden stock forms a wide grooved arrow bed holding five to six tri-winged Cổ Loa bronze arrows side by side. Once the two-meter composite prod is drawn and locked by the cast bronze trigger, a single squeeze looses an entire defensive volley. Over ten thousand bronze arrowheads excavated at Cầu Vực stand as concrete archaeological proof behind the legend of the Magic Crossbow.',
      fr: 'Devant vous se déploie la reconstitution 3D de l’arbalète Nỏ Liên Châu. Son fût élargi forme une large gouttière recevant cinq à six flèches à pointe de bronze trilobée. Une fois l’arc composite de plus de deux mètres armé sur la détente en bronze, une seule pression libère toute la salve. Les dix mille pointes exhumées à Cầu Vực confirment la réalité archéologique derrière la légende.',
    },
  },
  {
    id: 'ch-map',
    number: '04',
    sectionId: 'map',
    durationSec: 46,
    title: {
      vi: 'Địa hình & Thủy văn Không gian Âu Lạc',
      en: 'Topography & Natural Environment of Âu Lạc',
      fr: 'Topographie et Milieu Naturel d’Âu Lạc',
    },
    subtitle: {
      vi: 'Châu thổ Sông Hồng, gò đồi cổ & hệ thống hào nước',
      en: 'Red River Delta, ancient mounds & hydraulic moats',
      fr: 'Delta du Fleuve Rouge, tertres anciens & douves',
    },
    script: {
      vi: 'Quan sát bản đồ địa hình tương tác, ta thấy Cổ Loa tọa lạc tại giao điểm hoàn hảo giữa vùng trung du giàu quặng đồng, châu thổ Sông Hồng màu mỡ và hệ thống sông thông ra vịnh Bắc Bộ. Nhờ khai thác địa hình gò đồi phù sa cổ, kinh đô vừa tránh được lũ lớn mùa mưa vừa kiểm soát toàn bộ trục thủy bộ chiến lược.',
      en: 'Examining the interactive topographic map shows Cổ Loa anchored at the crossroads of mineral-rich northern hills, fertile Red River rice plains, and navigable estuaries to the Gulf of Tonkin—safe from floods yet commanding every river artery.',
      fr: 'La carte topographique révèle Cổ Loa au carrefour des collines minières du Nord, des rizières fertiles du Fleuve Rouge et des voies fluviales vers le Golfe du Tonkin.',
    },
  },
  {
    id: 'ch-society',
    number: '05',
    sectionId: 'society',
    durationSec: 42,
    title: {
      vi: 'Cơ sở Xã hội & Di sản Cổ Loa Hôm nay',
      en: 'Society, Metallurgy & Living Preservation',
      fr: 'Société, Métallurgie & Préservation Vivante',
    },
    subtitle: {
      vi: 'Công xã nông thôn, trống đồng Cổ Loa I & Đền Thượng',
      en: 'Rural communes, Cổ Loa I drum & Đền Thượng today',
      fr: 'Communes rurales, tambour Cổ Loa I & Đền Thượng',
    },
    script: {
      vi: 'Xã hội Âu Lạc kết hợp giữa bộ máy nhà nước tập trung dưới quyền An Dương Vương và sức mạnh bền bỉ của công xã nông thôn Lạc dân. Trống đồng Cổ Loa Một nặng bảy mươi hai ki-lô-gam chứa gần hai trăm hiện vật đồng cùng quần thể Đền Thượng, Giếng Ngọc và Lễ hội Cổ Loa hằng năm minh chứng cho sức sống vượt thời gian hơn hai nghìn hai trăm năm của di sản dân tộc.',
      en: 'Âu Lạc society united centralized statecraft under An Dương Vương with resilient Lạc Dân agricultural communes. The seventy-two-kilogram Cổ Loa I bronze drum, alongside today’s Đền Thượng sanctuary, Pearl Well, and annual Cổ Loa Festival, testifies to over 2,200 years of unbroken heritage.',
      fr: 'La société d’Âu Lạc unissait autorité royale et communes rizicoles solidaires. Le tambour Cổ Loa I de 72 kilos, le sanctuaire Đền Thượng, Giếng Ngọc et la fête annuelle témoignent de plus de 2 200 ans de patrimoine vivant.',
    },
  },
];

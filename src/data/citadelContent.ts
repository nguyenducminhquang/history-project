import type {
  CitadelCameraPreset,
  CitadelLayerId,
  CitadelStructureSpec,
  EpistemicBasis,
  Language,
  LegendAct,
  PreservationPhoto,
  TimelineEra,
} from '../types/exhibition';

export const CITADEL_UI_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    epistemicDisclaimer: string;
    controlsHint: string;
    hideDock: string;
    showDock: string;
    resetView: string;
    layersLabel: string;
    indexHeading: string;
    evidenceHeading: string;
    reconstructionHeading: string;
    epistemicLabels: Record<EpistemicBasis, string>;
    epistemicShort: Record<EpistemicBasis, string>;
    layers: Record<CitadelLayerId, string>;
    presets: Record<CitadelCameraPreset, string>;
  }
> = {
  vi: {
    kicker: 'Chương 01 · Phục dựng Khảo cổ học 3D',
    title: 'Kiến trúc Ba vòng Thành Cổ Loa trong Không gian 3D',
    lead:
      'Xoay, thu phóng, di chuyển ngang hoặc nhấp trực tiếp lên từng vòng thành, cửa thủy môn, Đầm Cả, Giếng Ngọc và nền cung điện để khám phá quy hoạch phòng thủ thủy bộ liên hoàn bậc nhất Đông Nam Á cổ đại.',
    epistemicDisclaimer:
      'Lưu ý khoa học: Bình đồ 3 vòng thành, hào nước và di chỉ đúc đồng dựa trên tư liệu khảo cổ; kiến trúc mái gỗ phía trên được thể hiện ở dạng phục dựng minh họa có ghi chú rõ ràng.',
    controlsHint: 'Kéo để xoay · Chuột phải để di chuyển · Nhấp trực tiếp lên công trình để khảo sát',
    hideDock: 'Thu gọn điều khiển',
    showDock: 'Mở điều khiển 3D',
    resetView: 'Toàn cảnh mặc định',
    layersLabel: 'Lớp kiến trúc',
    indexHeading: 'Danh mục Công trình trong Mô hình',
    evidenceHeading: 'Chứng cứ Khảo cổ học',
    reconstructionHeading: 'Ghi chú Phục dựng 3D',
    epistemicLabels: {
      archaeological: 'Chứng cứ Khảo cổ học Xác thực',
      hybrid: 'Nền Khảo cổ · Thượng tầng Minh họa',
      illustrative: 'Phục dựng Minh họa Giả định',
    },
    epistemicShort: {
      archaeological: 'Khảo cổ',
      hybrid: 'Kết hợp',
      illustrative: 'Minh họa',
    },
    layers: {
      outer: 'Thành Ngoại',
      middle: 'Thành Trung',
      inner: 'Thành Nội',
      waterways: 'Hào & Hoàng Giang',
      landmarks: 'Di tích & Cảnh quan',
      engineering: 'Kỹ xảo & Chiến thuật',
    },
    presets: {
      overview: 'Toàn cảnh',
      inner: 'Thành Nội (18 ụ)',
      watergate: 'Cửa Thủy Môn',
      ramparts: 'Mặt cắt Kỹ thuật',
      plan: 'Bình đồ từ trên cao',
    },
  },
  en: {
    kicker: 'Chapter 01 · 3D Archaeological Reconstruction',
    title: 'The Three Concentric Ramparts of Cổ Loa in 3D',
    lead:
      'Orbit, zoom, pan, or click directly on any rampart ring, watergate, naval lagoon, Pearl Well, or palace platform to examine Southeast Asia’s most ambitious ancient hydraulic fortress.',
    epistemicDisclaimer:
      'Methodological Note: Rampart alignments, moat geometry, and foundry sites reflect archaeological surveys; timber superstructures are stylized illustrative reconstructions.',
    controlsHint: 'Drag to orbit · Right-drag to pan · Click any structure directly to inspect',
    hideDock: 'Hide Controls',
    showDock: 'Show 3D Controls',
    resetView: 'Reset View',
    layersLabel: 'Architectural Layers',
    indexHeading: 'Interactive Site Index',
    evidenceHeading: 'Archaeological Evidence',
    reconstructionHeading: '3D Reconstruction Basis',
    epistemicLabels: {
      archaeological: 'Verified Archaeological Evidence',
      hybrid: 'Excavated Footprint · Illustrative Superstructure',
      illustrative: 'Stylized Illustrative Reconstruction',
    },
    epistemicShort: {
      archaeological: 'Evidence',
      hybrid: 'Hybrid',
      illustrative: 'Illustrative',
    },
    layers: {
      outer: 'Outer Ring',
      middle: 'Middle Ring',
      inner: 'Inner Citadel',
      waterways: 'Moats & River',
      landmarks: 'Landmarks',
      engineering: 'Engineering & Tactics',
    },
    presets: {
      overview: 'Overview',
      inner: 'Inner Citadel (18)',
      watergate: 'South Watergate',
      ramparts: 'Engineering Cutaway',
      plan: 'Top-Down Plan',
    },
  },
  fr: {
    kicker: 'Chapitre 01 · Reconstitution Archéologique 3D',
    title: 'Les Trois Enceintes de Cổ Loa en 3D',
    lead:
      'Pivotez, zoomez, déplacez la caméra ou cliquez directement sur chaque rempart, porte d’eau, lagune navale, Puits de Perle ou terrasse palatiale pour explorer cette forteresse hydraulique antique.',
    epistemicDisclaimer:
      'Note méthodologique : Le tracé des trois enceintes et douves repose sur les fouilles archéologiques ; les superstructures en bois sont des reconstitutions illustratives.',
    controlsHint: 'Glisser pour pivoter · Clic droit pour déplacer · Cliquer un édifice',
    hideDock: 'Masquer contrôles',
    showDock: 'Afficher contrôles 3D',
    resetView: 'Vue par défaut',
    layersLabel: 'Couches architecturales',
    indexHeading: 'Index des Structures',
    evidenceHeading: 'Preuves Archéologiques',
    reconstructionHeading: 'Base de Reconstitution 3D',
    epistemicLabels: {
      archaeological: 'Preuve Archéologique Avérée',
      hybrid: 'Base Fouillée · Élévation Illustrative',
      illustrative: 'Reconstitution Illustrative',
    },
    epistemicShort: {
      archaeological: 'Fouilles',
      hybrid: 'Mixte',
      illustrative: 'Illustratif',
    },
    layers: {
      outer: 'Enceinte Ext.',
      middle: 'Enceinte Méd.',
      inner: 'Cité Int.',
      waterways: 'Douves & Fleuve',
      landmarks: 'Repères',
      engineering: 'Génie & Tactique',
    },
    presets: {
      overview: 'Vue globale',
      inner: 'Cité Intérieure (18)',
      watergate: 'Porte d’Eau Sud',
      ramparts: 'Coupe Technique',
      plan: 'Plan Zénithal',
    },
  },
};

export const CITADEL_STRUCTURES: CitadelStructureSpec[] = [
  {
    id: 'outer-rampart',
    layer: 'outer',
    cameraPreset: 'ramparts',
    focusPosition: [-8.6, 4.9, 6.2],
    focusTarget: [-4.6, 0.45, 2.2],
    epistemic: 'archaeological',
    dimensions: 'Chu vi ~8 km · Cao 4–8 m · Chân rộng 12–20 m',
    title: {
      vi: 'Thành Ngoại (Vòng phòng tuyến ngoài cùng)',
      en: 'Outer Rampart (Thành Ngoại)',
      fr: 'Enceinte Extérieure (Thành Ngoại)',
    },
    subtitle: {
      vi: 'Tuyến thành đất đắp nện kết hợp đê trị thủy',
      en: 'Outer rammed-earth fortification & flood levee',
      fr: 'Rempart extérieur en terre damée et digue anti-crues',
    },
    description: {
      vi: 'Vòng thành dài nhất bám sát các gò đất tự nhiên tạo dáng uốn lượn như vỏ ốc (Loa Thành). Phía ngoài đào hào rộng thông nước sông Hoàng Giang, tạo bức tường phòng ngự đầu tiên và đê chống lũ cho cả kinh đô.',
      en: 'The longest perimeter rampart links natural alluvial hillocks into an irregular spiral-like curve. Flanked outside by a wide river-fed moat, it functioned simultaneously as the first military defense line and a flood dike.',
      fr: 'Le plus vaste rempart relie les tertres alluviaux en une courbe organique en spirale, doublée d’une large douve servant de première ligne défensive et de protection contre les crues.',
    },
    evidenceNote: {
      vi: 'Nhiều đoạn tường đất Thành Ngoại vẫn còn tồn tại rõ nét đến ngày nay tại Đông Anh (Hà Nội); mặt cắt khảo cổ xác nhận kỹ thuật đắp đất nện phân lớp từ thế kỷ III TCN.',
      en: 'Substantial earthen sections remain standing in Dong Anh today; stratigraphic excavations confirm multi-phase rammed-earth construction dating to the 3rd century BCE.',
      fr: 'D’importants tronçons subsistent aujourd’hui à Dong Anh ; les coupes stratigraphiques confirment la terre damée du IIIe siècle av. J.-C.',
    },
    reconstructionNote: {
      vi: 'Mặt cắt hình thang và độ dốc chân thành tái hiện tỷ lệ khảo cổ; các chòi cổng gỗ phía trên cửa thành mang tính phục dựng minh họa vị trí kiểm soát lối vào.',
      en: 'Trapezoidal wall cross-section reflects surveyed proportions; timber gate pavilions are stylized visual markers indicating defensive gate control.',
      fr: 'Le profil trapézoïdal reflète les relevés archéologiques ; les pavillons de porte en bois illustrent de manière stylisée le contrôle des accès.',
    },
  },
  {
    id: 'middle-rampart',
    layer: 'middle',
    cameraPreset: 'ramparts',
    focusPosition: [-5.8, 4.2, 4.4],
    focusTarget: [-2.8, 0.55, 1.4],
    epistemic: 'archaeological',
    dimensions: 'Chu vi ~6,5 km · 5 cửa mở lệch hướng',
    title: {
      vi: 'Thành Trung (Vòng thành ngũ giác uốn lượn)',
      en: 'Middle Rampart (Thành Trung)',
      fr: 'Enceinte Médiane (Thành Trung)',
    },
    subtitle: {
      vi: 'Vòng thành cao kiên cố nhất, bố trí 5 cửa lệch trục',
      en: 'Heavily fortified middle ring with five staggered gates',
      fr: 'Anneau médian fortifié à cinq portes décalées',
    },
    description: {
      vi: 'Nằm giữa Thành Ngoại và Thành Nội, Thành Trung uốn lượn bám theo địa hình gò đồi nên tạo nhiều góc khuất có lợi cho xạ thủ nỏ. Năm cửa thành mở lệch trục với Thành Ngoại buộc đối phương phải đổi hướng dưới làn tên.',
      en: 'Nestled between the outer and inner rings, the Middle Rampart hugs higher mounds and opens through five staggered gates misaligned with outer entrances, forcing attackers to turn across crossfire zones.',
      fr: 'Sise entre les enceintes extérieure et intérieure, l’enceinte médiane épouse les reliefs et s’ouvre par cinq portes volontairement décalées afin de briser tout assaut direct.',
    },
    evidenceNote: {
      vi: 'Khai quật hố thám sát năm 2007–2008 phát hiện tầng đất nện thời Âu Lạc có chèn đá tảng ở chân thành và dấu tích nhiều đợt tu bổ lịch sử.',
      en: '2007–2008 archaeological trenches exposed stone-stabilized basal footings and distinct rammed-earth strata from the Au Lac period.',
      fr: 'Les fouilles de 2007–2008 ont dégagé des soubassements renforcés de pierres et des strates de terre damée d’époque Au Lac.',
    },
    reconstructionNote: {
      vi: 'Đường cong bất đối xứng phản ánh bình đồ khảo cổ thực tế; chiều cao được chuẩn hóa nhẹ theo tỷ lệ mô hình để nhìn rõ chênh lệch giữa ba vòng thành.',
      en: 'Asymmetric polygon mirrors archaeological mapping; vertical scale is gently exaggerated for clear spatial reading across the 500-hectare footprint.',
      fr: 'Le polygone asymétrique suit les relevés ; l’échelle verticale est légèrement accentuée pour faciliter la lecture spatiale.',
    },
  },
  {
    id: 'inner-citadel',
    layer: 'inner',
    cameraPreset: 'inner',
    focusPosition: [3.2, 3.6, 4.1],
    focusTarget: [0, 0.65, -0.15],
    epistemic: 'hybrid',
    dimensions: 'Chu vi 1,65 km · 18 ụ hỏa hồi · 1 cửa Nam',
    title: {
      vi: 'Thành Nội (Cấm thành Hoàng gia)',
      en: 'Inner Citadel (Thành Nội)',
      fr: 'Enceinte Intérieure (Thành Nội)',
    },
    subtitle: {
      vi: 'Pháo đài chỉ huy hình chữ nhật với 18 ụ hỏa hồi nhô ra',
      en: 'Rectangular royal command keep with 18 projecting bastions',
      fr: 'Réduit royal rectangulaire flanqué de 18 bastions',
    },
    description: {
      vi: 'Khác với dáng uốn lượn của hai vòng ngoài, Thành Nội có bình đồ chữ nhật quy chuẩn, tọa lạc trên dải đất cao nhất trung tâm Cổ Loa. Bờ thành có 18 ụ đất đắp nhô ra ngoài (ụ hỏa hồi) để bắn chéo sườn và chỉ mở duy nhất một cửa hướng Nam.',
      en: 'Contrasting with the organic outer rings, the Inner Citadel forms a disciplined rectangle on the highest dry terrace, fortified with 18 outward-projecting earthen bastions for flanking fire and controlled by a single southern gate.',
      fr: 'Contrairement aux anneaux extérieurs organiques, l’enceinte intérieure dessine un rectangle rigoureux sur la plus haute terrasse, renforcé de 18 bastions saillants et d’une unique porte sud.',
    },
    evidenceNote: {
      vi: 'Bình đồ chữ nhật, 18 ụ đất nhô ra, cửa Nam duy nhất và lớp ngói ống Cổ Loa bên trong là các dữ kiện đã được khảo cổ học xác nhận.',
      en: 'The rectangular plan, projecting earthen bastions, single southern entrance, and interior tubular roof tile layers are confirmed by excavations.',
      fr: 'Le plan rectangulaire, les bastions saillants, l’unique porte méridionale et les couches de tuiles tubulaires sont attestés par les fouilles.',
    },
    reconstructionNote: {
      vi: 'Tất cả 18 ụ hỏa hồi đều được bố trí đúng mật độ quanh 4 mặt thành; cổng Tam Quan Nam và mặt sàn gỗ trên đỉnh ụ mang tính phục dựng minh họa kiến trúc phòng thủ cổ.',
      en: 'All 18 projecting bastions are placed around the four faces leaving Cửa Nam clear; the three-bay southern gateway and timber archer decks are illustrative reconstructions.',
      fr: 'Les 18 bastions saillants encadrent les quatre faces en dégageant la porte sud ; le portail Tam Quan et les plates-formes en bois sont illustratifs.',
    },
  },
  {
    id: 'rampart-cutaway',
    layer: 'middle',
    cameraPreset: 'ramparts',
    focusPosition: [-6.35, 2.45, 2.85],
    focusTarget: [-3.72, 0.32, 0.45],
    epistemic: 'archaeological',
    dimensions: 'Hố thám sát Thành Trung (2007–2008) · 4 lớp kỹ thuật',
    title: {
      vi: 'Mặt cắt Địa tầng & Kỹ xảo Đắp đất nện Thành Cổ Loa',
      en: 'Stratigraphic Cutaway & Rammed-Earth Engineering',
      fr: 'Coupe Stratigraphique & Génie de la Terre Damée',
    },
    subtitle: {
      vi: 'Kè đá tảng chân thành, đất nện phân lớp, dốc bất đối xứng & bậc xạ thủ',
      en: 'Stone-stabilized footing, compacted clay strata, ceramic binder & asymmetric slopes',
      fr: 'Soubassement en pierres, strates damées, liant céramique et pentes asymétriques',
    },
    description: {
      vi: 'Mặt cắt khảo cổ mở trực tiếp trên thân Thành Trung bộc lộ 4 bí quyết kỹ thuật giúp tòa thành đất tồn tại hơn 2.200 năm trên nền phù sa: (1) kè đá tảng và cuội sông dưới chân chống sụt lở, (2) đầm nện luân phiên các lớp đất sét – cát – đá ong (bản trúc), (3) rải lớp gốm vỡ/ngói ống tăng liên kết thoát nước, và (4) mặt ngoài dốc đứng chống leo trèo trong khi mặt trong tạo bậc thoai thoải để quân thủ thành cơ động lên bắn nỏ.',
      en: 'This open archaeological trench through the Middle Rampart reveals four structural breakthroughs that kept earthen walls standing over 2,200 years on alluvial soil: (1) basal river-boulder stabilization, (2) alternating compacted clay-and-sand strata, (3) a crushed pottery/tile drainage binder vein, and (4) an asymmetric profile—steep outer scarp facing the moat, terraced inner firing bench for rapid defender movement.',
      fr: 'Cette tranchée archéologique ouverte dans l’enceinte médiane révèle quatre prouesses techniques : soubassement de galets contre l’affaissement, strates alternées argile-sable damées, couche drainante de tessons et profil asymétrique (escarpe extérieure raide, banquette intérieure pour les archers).',
    },
    evidenceNote: {
      vi: 'Các đợt khai quật mặt cắt Thành Trung năm 2007–2008 (Viện Khảo cổ học Việt Nam & ĐH Illinois) đã đo vẽ trực tiếp lớp đá tảng chèn móng, các dải đất đầm chặt đa sắc và lớp mảnh ngói Cổ Loa bên trong lõi thành.',
      en: 'The 2007–2008 Middle Rampart trench excavations (Vietnam Institute of Archaeology & Univ. of Illinois) directly documented basal stone footings, multi-colored compacted strata, and embedded Co Loa tile layers.',
      fr: 'Les fouilles stratigraphiques de 2007–2008 ont directement relevé les fondations empierrées, les lits de terre damée multicolores et les couches de fragments de tuiles.',
    },
    reconstructionNote: {
      vi: 'Cọc gỗ định vị trong hố cắt và hàng rào gỗ trên bờ công sự là yếu tố minh họa kỹ thuật dựng khuôn đầm đất (bản trúc) và gia cố mặt thành thời cổ đại.',
      en: 'Vertical formwork guide posts inside the trench and upper crest palisade stakes illustrate hypothesized ancient timber shuttering and parapet reinforcement.',
      fr: 'Les poteaux de coffrage et la palissade sommitale illustrent de façon didactique les techniques supposées de coffrage et de parapet en bois.',
    },
  },
  {
    id: 'water-moats',
    layer: 'waterways',
    cameraPreset: 'watergate',
    focusPosition: [4.8, 5.2, 10.2],
    focusTarget: [0.3, 0.15, 4.4],
    epistemic: 'archaeological',
    dimensions: 'Hào rộng 10–30 m · Đầm Cả · Sông Hoàng Giang',
    title: {
      vi: 'Hệ thống 3 vòng Hào nước, Đầm Cả & Sông Hoàng Giang',
      en: 'Interconnected Moats, Đầm Cả Lagoon & Hoàng Giang River',
      fr: 'Douves Interconnectées, Lagune Đầm Cả & Fleuve Hoàng Giang',
    },
    subtitle: {
      vi: 'Hệ thống thủy văn phòng thủ kiêm quân cảng nội địa',
      en: 'Hydraulic moat network & sheltered inland naval harbor',
      fr: 'Réseau hydraulique défensif et port naval intérieur',
    },
    description: {
      vi: 'Sông Hoàng Giang (nhánh nối sông Hồng và sông Cầu) dẫn nước qua cửa Thủy Môn vào Đầm Cả ở phía Nam rồi tỏa đi khắp 3 vòng hào bao quanh thành. Thiết kế này biến Cổ Loa thành một quân cảng khép kín cho đội thuyền chiến Âu Lạc.',
      en: 'Fed by the ancient Hoàng Giang River connecting the Red and Cầu rivers, water entered Đầm Cả Lagoon and circulated across all three concentric moats, creating an inland naval basin where war canoes could maneuver unseen.',
      fr: 'Alimenté par l’ancien fleuve Hoàng Giang reliant le Fleuve Rouge au fleuve Cầu, l’eau emplissait la lagune Đầm Cả et les trois douves, formant un port naval intérieur protégé.',
    },
    evidenceNote: {
      vi: 'Ảnh vệ tinh, bản đồ địa mạo và khoan địa tầng trầm tích khẳng định lòng sông Hoàng Giang cổ, Đầm Cả và các tuyến hào nối thông nhau.',
      en: 'Remote sensing, geomorphological mapping, and alluvial sediment cores confirm the paleo-Hoàng Giang channel, Đầm Cả basin, and moat linkages.',
      fr: 'La télédétection, la géomorphologie et les carottages alluviaux confirment l’ancien lit du Hoàng Giang, Đầm Cả et les canaux de jonction.',
    },
    reconstructionNote: {
      vi: 'Mực nước trong mô hình tái hiện trạng thái ngập nước đầy đủ thời cổ đại (hiện nay nhiều đoạn hào đã thu hẹp hoặc biến thành ao hồ, ruộng trũng).',
      en: 'Water surface depicts full ancient hydraulic capacity; today many moat stretches survive as narrowed ponds, streams, and low-lying paddies.',
      fr: 'Le niveau d’eau figure la pleine capacité hydraulique antique, aujourd’hui partiellement comblée en étangs et rizières.',
    },
  },
  {
    id: 'south-watergate',
    layer: 'waterways',
    cameraPreset: 'watergate',
    focusPosition: [2.9, 2.7, 7.8],
    focusTarget: [0.18, 0.4, 4.88],
    epistemic: 'hybrid',
    dimensions: 'Cửa Thủy Môn phía Nam · Thông Đầm Cả',
    title: {
      vi: 'Cửa Thủy Môn (Cổng nước kiểm soát thuyền chiến)',
      en: 'South Watergate (Cửa Thủy Môn)',
      fr: 'Porte d’Eau Sud (Cửa Thủy Môn)',
    },
    subtitle: {
      vi: 'Yết hầu thủy lộ nối sông Hoàng Giang vào Đầm Cả',
      en: 'Fortified naval chokepoint between river and lagoon',
      fr: 'Verrou fluvial entre le Hoàng Giang et la lagune',
    },
    description: {
      vi: 'Nằm ở mặt Nam Thành Ngoại, Cửa Thủy Môn cho phép thuyền vận tải và thuyền chiến Âu Lạc ra vào quân cảng Đầm Cả, đồng thời có thể đóng kín khi có chiến sự để ngăn thủy quân địch xâm nhập sâu vào hào thành.',
      en: 'Positioned along the southern Outer Rampart, the Watergate regulated naval access between the Hoàng Giang River and Đầm Cả, allowing Au Lac vessels to sortie while sealing off hostile approaches.',
      fr: 'Située au sud de l’enceinte extérieure, la Porte d’Eau contrôlait le passage des navires entre le fleuve et Đầm Cả, pouvant être verrouillée en cas d’attaque.',
    },
    evidenceNote: {
      vi: 'Khoảng mở thủy lộ tại mặt Nam Thành Ngoại nối thẳng sông Hoàng Giang vào Đầm Cả là dấu tích địa hình rõ ràng được giới sử học xác nhận.',
      en: 'The southern hydrological breach connecting the paleo-river channel directly into Đầm Cả is clearly documented in topographic surveys.',
      fr: 'L’ouverture hydraulique méridionale reliant l’ancien chenal fluvial à Đầm Cả est clairement attestée par les relevés topographiques.',
    },
    reconstructionNote: {
      vi: 'Hai trụ canh gạch và cầu gỗ bắc ngang cửa nước là cấu trúc minh họa giúp hình dung cơ chế kiểm soát giao thông thủy cổ đại.',
      en: 'Twin watch-piers and the timber bridge overhead are stylized reconstructions illustrating how ancient defenders controlled water passage.',
      fr: 'Les tours de garde jumelles et le pont en bois sont des reconstitutions stylisées illustrant le contrôle du passage naval.',
    },
  },
  {
    id: 'palace-platform',
    layer: 'landmarks',
    cameraPreset: 'inner',
    focusPosition: [2.4, 2.6, 2.5],
    focusTarget: [0, 0.72, -0.18],
    epistemic: 'illustrative',
    dimensions: 'Khu vực Đền Thượng & Ngự Triều Di Quy',
    title: {
      vi: 'Khu Cung điện Trung tâm & Nền Đền Thượng',
      en: 'Central Royal Palace Zone & Đền Thượng Terrace',
      fr: 'Zone Palatiale Centrale & Terrasse Đền Thượng',
    },
    subtitle: {
      vi: 'Phục dựng minh họa kiến trúc gỗ lợp ngói ống Cổ Loa',
      en: 'Illustrative reconstruction of tiled timber court halls',
      fr: 'Reconstitution illustrative des salles palatiales en bois',
    },
    description: {
      vi: 'Tọa lạc tại trung tâm Thành Nội (nơi ngày nay là Đền Thượng thờ An Dương Vương), khu vực này từng là nơi thiết triều và xử lý quốc sự. Dấu tích khảo cổ cho thấy các công trình gỗ quy mô lớn từng lợp ngói ống và đầu ngói trang trí tinh xảo.',
      en: 'Occupying the core of the Inner Citadel (where Đền Thượng Temple stands today), this terrace hosted royal audiences. Excavated roof tiles prove substantial timber-framed halls crowned with kiln-fired terracotta tiles.',
      fr: 'Au cœur de l’enceinte intérieure (site actuel du temple Đền Thượng), cette terrasse abritait la cour royale dans de vastes édifices en bois couverts de tuiles en terre cuite.',
    },
    evidenceNote: {
      vi: 'Khảo cổ học đã phát lộ nền đất đầm chặt, hố chân cột và số lượng lớn ngói ống, ngói bản, đầu ngói hoa văn đặc trưng thời Cổ Loa.',
      en: 'Excavations recovered compacted foundations, post-holes, and abundant Co Loa tubular tiles and stamped eaves tiles.',
      fr: 'Les fouilles ont dégagé des fondations damées, trous de poteaux et de nombreuses tuiles tubulaires et antéfixes estampées.',
    },
    reconstructionNote: {
      vi: 'Chưa có bản vẽ nguyên trạng kiến trúc gỗ thế kỷ III TCN; cụm mái ngói hai tầng trong mô hình 3D là phục dựng minh họa dựa trên bố cục trục Đền Thượng và dữ liệu ngói ống.',
      en: 'No intact 3rd-century BCE timber elevation survives; the tiered terracotta-roofed hall shown here is an explicitly illustrative reconstruction informed by tile finds and the axial layout.',
      fr: 'Aucune élévation en bois du IIIe siècle av. J.-C. ne subsiste ; le pavillon à double toiture en terre cuite est une reconstitution illustrative assumée.',
    },
  },
  {
    id: 'pearl-well',
    layer: 'landmarks',
    cameraPreset: 'inner',
    focusPosition: [-2.6, 2.7, 4.8],
    focusTarget: [-0.92, 0.2, 2.38],
    epistemic: 'archaeological',
    dimensions: 'Hồ Bán Nguyệt & Giếng tròn trước Đền Thượng',
    title: {
      vi: 'Giếng Ngọc (Hồ Bán Nguyệt trước Đền Thượng)',
      en: 'Giếng Ngọc (Pearl Well & Crescent Pond)',
      fr: 'Giếng Ngọc (Puits de Perle & Étang en Croissant)',
    },
    subtitle: {
      vi: 'Dấu ấn không gian thiêng gắn với truyền thuyết Mỵ Châu – Trọng Thủy',
      en: 'Sacred water landmark tied to the Mỵ Châu – Trọng Thủy legend',
      fr: 'Lieu sacré associé à la légende de Mỵ Châu et Trọng Thủy',
    },
    description: {
      vi: 'Nằm ngay trước trục cửa Đền Thượng, Giếng Ngọc có vành kè đá hình tròn nổi bật giữa lòng hồ bán nguyệt xanh thẳm — một dấu ấn cảnh quan đặc trưng còn lưu giữ nguyên vẹn đến hiện tại và gắn liền với ký ức văn hóa Âu Lạc.',
      en: 'Directly fronting the ceremonial axis of Đền Thượng, the circular stone-ringed Pearl Well sits inside an emerald crescent pond—an unmistakable real-world landscape landmark deeply woven into Co Loa’s cultural memory.',
      fr: 'Face à l’axe cérémoniel du temple Đền Thượng, la margelle circulaire en pierre du Puits de Perle émerge d’un étang en croissant, repère paysager emblématique préservé jusqu’à nos jours.',
    },
    evidenceNote: {
      vi: 'Hồ và vành giếng tròn hiện hữu ngay trong Khu di tích Quốc gia đặc biệt Cổ Loa (được chụp trực diện từ trên cao trong bộ ảnh tư liệu bên dưới).',
      en: 'The crescent lake and circular stone well ring stand intact today within the Co Loa Special National Relic Site (seen directly in the aerial site photography below).',
      fr: 'L’étang et la margelle circulaire sont intacts aujourd’hui au sein du site national spécial de Co Loa (visibles sur la photo aérienne ci-dessous).',
    },
    reconstructionNote: {
      vi: 'Vành giếng tròn trong mô hình được mô phỏng trực tiếp từ hình thái thực địa ngày nay để kết nối không gian cổ đại với di tích hiện hữu.',
      en: 'The circular curb geometry mirrors the present-day monument to bridge ancient site planning with the living heritage landscape.',
      fr: 'La géométrie circulaire reproduit le monument actuel pour relier le plan antique au paysage patrimonial vivant.',
    },
  },
  {
    id: 'cau-vuc-foundry',
    layer: 'landmarks',
    cameraPreset: 'overview',
    focusPosition: [6.4, 3.3, 5.4],
    focusTarget: [3.45, 0.35, 2.62],
    epistemic: 'archaeological',
    dimensions: 'Kho 10.000+ mũi tên đồng · Khuôn đá ba mang',
    title: {
      vi: 'Khu Đúc đồng & Kho Mũi tên Cầu Vực',
      en: 'Cầu Vực Bronze Foundry & Arrowhead Depot',
      fr: 'Fonderie de Bronze & Arsenal de Cầu Vực',
    },
    subtitle: {
      vi: 'Trung tâm chế tác vũ khí tiêu chuẩn hóa của quân đội Âu Lạc',
      en: 'Standardized bronze munitions hub of the Au Lac army',
      fr: 'Pôle de fabrication standardisée des munitions d’Au Lac',
    },
    description: {
      vi: 'Khu vực Đông Nam thành ngoại và vùng kề cận Đền Thượng lưu giữ bằng chứng rực rỡ về công nghiệp quốc phòng thời Âu Lạc: lò nấu đồng, khuôn đá ba mang và kho chôn giấu hơn 10.000 mũi tên đồng ba cạnh sắc bén.',
      en: 'The southeastern zone and foundry trenches near Đền Thượng preserve extraordinary evidence of state-organized defense industry: bronze smelting kilns, three-piece stone molds, and a buried arsenal of over 10,000 tri-winged arrowheads.',
      fr: 'Le secteur sud-est et les ateliers voisins conservent les preuves d’une industrie militaire étatique : fours de fonte, moules en pierre tripartites et dépôt de plus de 10 000 pointes en bronze.',
    },
    evidenceNote: {
      vi: 'Cuộc khai quật năm 1959 tại Cầu Vực thu được hàng vạn mũi tên đồng; các đợt khai quật 2004–2007 tiếp tục tìm thấy lò đúc và khuôn đá hoàn chỉnh.',
      en: 'The 1959 Cau Vuc excavation recovered over ten thousand bronze arrowheads, complemented by 2004–2007 kiln and mold discoveries.',
      fr: 'Les fouilles de 1959 à Cau Vuc ont livré plus de dix mille pointes, complétées en 2004–2007 par la découverte des fours et moules.',
    },
    reconstructionNote: {
      vi: 'Cụm lò nung đất nung và biểu tượng mũi tên đồng ba cạnh được tạo hình cô đọng để định vị rõ cụm xưởng quân khí trong toàn cảnh thành.',
      en: 'Clustered earthen furnace domes and the tri-winged bronze marker symbolize the excavated foundry footprint at scale.',
      fr: 'Les fours en terre et le repère en bronze trilobé localisent de manière synthétique la zone de fonderie fouillée.',
    },
  },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'era-257bce',
    year: '257 TCN',
    eraLabel: { vi: 'Lập quốc Âu Lạc', en: 'Founding of Âu Lạc', fr: 'Fondation d’Âu Lạc' },
    title: {
      vi: 'Hợp nhất Âu Việt – Lạc Việt & Dời đô về Cổ Loa',
      en: 'Union of Âu Việt & Lạc Việt and Relocation to Cổ Loa',
      fr: 'Union Âu Việt – Lạc Việt & Capitale à Cổ Loa',
    },
    summary: {
      vi: 'Sau thắng lợi trong cuộc kháng chiến chống quân Tần, thủ lĩnh Thục Phán lên ngôi An Dương Vương, hợp nhất hai khối cư dân Âu Việt và Lạc Việt, dời kinh đô từ vùng trung du Phong Châu xuống vị trí chiến lược Cổ Loa giữa đồng bằng Sông Hồng.',
      en: 'After repelling Qin expansion, leader Thục Phán ascended as King An Dương Vương, uniting the Âu Việt and Lạc Việt peoples and shifting the capital from upland Phong Châu to the fertile delta crossroads of Cổ Loa.',
      fr: 'Après avoir repoussé les Qin, Thục Phán devint le roi An Dương Vương, unissant Âu Việt et Lạc Việt et déplaçant la capitale vers le carrefour stratégique de Cổ Loa.',
    },
    keyFact: {
      vi: 'Mở đầu bước chuyển từ trung du xuống làm chủ châu thổ Bắc Bộ.',
      en: 'Marked the decisive shift from piedmont valleys to full command of the Red River Delta.',
      fr: 'Marqua le passage décisif du piémont à la maîtrise du delta du Fleuve Rouge.',
    },
  },
  {
    id: 'era-255bce',
    year: '255–210 TCN',
    eraLabel: { vi: 'Kỳ tích Kiến thiết', en: 'Monumental Engineering', fr: 'Génie Monumental' },
    title: {
      vi: 'Đắp ba vòng Thành Cổ Loa & Chế tạo Nỏ Liên Châu',
      en: 'Building the Three Ramparts & Perfecting the Nỏ Liên Châu',
      fr: 'Édification des Trois Enceintes & Arbalète Nỏ Liên Châu',
    },
    summary: {
      vi: 'Huy động hàng vạn nhân công đắp nối trên 2 triệu mét khối đất thành ba vòng lũy và ba vòng hào thông sông Hoàng Giang. Đồng thời, tướng Cao Lỗ tổ chức xưởng đúc hàng loạt mũi tên đồng ba cạnh và hoàn thiện cơ chế Nỏ Liên Châu.',
      en: 'State labor mobilized over 2 million cubic meters of rammed earth across three concentric walls and river-linked moats, while General Cao Lỗ standardized tri-winged bronze bolts and multi-shot crossbows.',
      fr: 'Plus de 2 millions de m³ de terre damée furent érigés en trois remparts reliés au fleuve, tandis que le général Cao Lỗ standardisait les pointes en bronze et l’arbalète multi-flèches.',
    },
    keyFact: {
      vi: 'Tòa quân thành cổ lớn bậc nhất khu vực Đông Nam Á.',
      en: 'The largest known ancient earthen fortification complex in Southeast Asia.',
      fr: 'La plus vaste fortification antique en terre d’Asie du Sud-Est.',
    },
  },
  {
    id: 'era-179bce',
    year: '208–179 TCN',
    eraLabel: { vi: 'Thử thách Lịch sử', en: 'Historical Turning Point', fr: 'Tournant Historique' },
    title: {
      vi: 'Kháng chiến chống Triệu Đà & Bi kịch sụp đổ Âu Lạc',
      en: 'Defense Against Triệu Đà & The Fall of Cổ Loa',
      fr: 'Résistance contre Triệu Đà & Chute de Cổ Loa',
    },
    summary: {
      vi: 'Nhờ hệ thống thành hào kiên cố và Nỏ Liên Châu, quân dân Âu Lạc nhiều lần đánh lui các cuộc tiến công của Triệu Đà (Nam Việt). Tuy nhiên, sự chia rẽ nội bộ và mất cảnh giác ngoại giao (được dân gian hóa qua truyện Mỵ Châu – Trọng Thủy) khiến Cổ Loa thất thủ năm 179 TCN.',
      en: 'Fortified walls and crossbow volleys repeatedly repulsed Triệu Đà’s invasions. Yet internal discord and diplomatic vulnerability—immortalized in the Mỵ Châu – Trọng Thủy tragedy—led to Cổ Loa’s fall in 179 BCE.',
      fr: 'Remparts et salves d’arbalètes repoussèrent longtemps Triệu Đà, mais divisions internes et perte de vigilance entraînèrent la chute de Cổ Loa en 179 av. J.-C.',
    },
    keyFact: {
      vi: 'Bài học sâu sắc muôn đời về cảnh giác giữ nước và đoàn kết nội bộ.',
      en: 'Left an enduring Vietnamese historical lesson on vigilance and internal unity.',
      fr: 'Laisse une leçon durable sur la vigilance nationale et la cohésion interne.',
    },
  },
  {
    id: 'era-939ce',
    year: '939 SCN',
    eraLabel: { vi: 'Phục hưng Độc lập', en: 'Sovereignty Reclaimed', fr: 'Souveraineté Retrouvée' },
    title: {
      vi: 'Ngô Quyền xưng Vương, chọn lại Cổ Loa làm Kinh đô',
      en: 'King Ngô Quyền Restores Cổ Loa as Capital of Independent Vietnam',
      fr: 'Le Roi Ngô Quyền rétablit Cổ Loa comme Capitale',
    },
    summary: {
      vi: 'Sau chiến thắng Bạch Đằng năm 938 chấm dứt hơn một nghìn năm Bắc thuộc, Ngô Quyền đã chọn Cổ Loa làm kinh đô nhà Ngô như một tuyên ngôn kế thừa mạch nguồn quốc thống từ thời An Dương Vương.',
      en: 'Following his decisive 938 CE Bạch Đằng victory ending a millennium of northern domination, Ngô Quyền deliberately reinstated Cổ Loa as royal capital to affirm continuity with the ancient Âu Lạc state.',
      fr: 'Après sa victoire de Bạch Đằng en 938 mettant fin à un millénaire de domination, Ngô Quyền rétablit Cổ Loa comme capitale pour affirmer la continuité avec Âu Lạc.',
    },
    keyFact: {
      vi: 'Cổ Loa trở thành kinh đô duy nhất hai lần gánh vác sứ mệnh dựng nước.',
      en: 'Unique among Vietnamese capitals in serving two foundational independent dynasties.',
      fr: 'Unique capitale vietnamienne à avoir servi deux dynasties fondatrices.',
    },
  },
  {
    id: 'era-modern',
    year: '1959–Nay',
    eraLabel: { vi: 'Khảo cổ & Bảo tồn', en: 'Archaeology & Preservation', fr: 'Archéologie & Préservation' },
    title: {
      vi: 'Những phát hiện chấn động & Di tích Quốc gia Đặc biệt',
      en: 'Landmark Excavations & Special National Monument Status',
      fr: 'Fouilles Majeures & Monument National Spécial',
    },
    summary: {
      vi: 'Từ kho 10.000 mũi tên đồng Cầu Vực (1959), trống đồng Cổ Loa I (1982) chứa 96 lưỡi cày đồng, đến lò đúc mũi tên Đền Thượng (2004–2007), khảo cổ học đã chứng minh tầm vóc lịch sử có thật của Cổ Loa. Năm 2012, quần thể được xếp hạng Di tích Quốc gia Đặc biệt.',
      en: 'From the 1959 Cầu Vực arrowhead hoard and 1982 Cổ Loa I bronze drum to 2004–2007 foundry kilns, modern archaeology verified Cổ Loa’s historical scale. In 2012 it was designated a Special National Relic Site.',
      fr: 'Du dépôt de 1959 et du tambour Co Loa I (1982) aux fours fouillés en 2004–2007, l’archéologie moderne a confirmé sa grandeur. Classée Monument National Spécial en 2012.',
    },
    keyFact: {
      vi: 'Đang được quy hoạch thành Công viên Lịch sử – Sinh thái – Nhân văn Cổ Loa.',
      en: 'Preserved today as a living historical, ecological, and cultural heritage park in Hanoi.',
      fr: 'Préservée aujourd’hui comme parc historique, écologique et culturel à Hanoï.',
    },
  },
];

export const LEGEND_ACTS: LegendAct[] = [
  {
    id: 'act-kim-quy',
    actNumber: 'I',
    title: {
      vi: 'Thần Kim Quy & Bức thành Xoáy ốc',
      en: 'The Golden Turtle & The Spiral Ramparts',
      fr: 'La Tortue d’Or & Les Remparts en Spirale',
    },
    quote: {
      vi: '“Đắp đến đâu lại lở đến đó, cho đến khi Sứ Thanh Giang hiện lên dẫn đường quy hoạch thành theo hình xoáy ốc...”',
      en: '“Each rampart collapsed as soon as it rose, until the Golden Turtle Spirit emerged from the river to guide the spiral plan...”',
      fr: '« Chaque rempart s’effondrait à peine élevé, jusqu’à ce que la Tortue d’Or surgisse du fleuve pour guider le tracé en spirale... »',
    },
    mythNarrative: {
      vi: 'Truyền thuyết kể rằng khi An Dương Vương dựng thành ở Phong Khê, thành cứ đắp xong lại đổ vì yêu tinh gà trắng phá hoại. Nhờ lập đàn cầu khẩn, Thần Kim Quy (Sứ Thanh Giang) hiện lên diệt trừ yêu khí, giúp nhà vua hoàn thành tòa Loa Thành chín vòng chỉ trong nửa tháng.',
      en: 'Folklore recounts that whenever An Dương Vương raised the earthen walls, a malevolent white-rooster spirit toppled them overnight. After royal prayers, the Golden Turtle Spirit appeared, banished the omen, and guided construction of the spiraling Loa Citadel.',
      fr: 'La légende raconte que les remparts s’écroulaient sans cesse sous l’effet d’un esprit maléfique, jusqu’à l’intervention de la Tortue d’Or qui permit d’achever la citadelle en spirale.',
    },
    historicalCore: {
      vi: 'Dưới góc nhìn địa chất – thủy văn, đất phù sa ven sông Hoàng Giang có nhiều túi bùn yếu khiến những đợt đắp thành đầu tiên dễ sụt lở. Người Âu Lạc đã đúc kết kinh nghiệm: kè đá tảng chân thành, đắp đất nện nhiều lớp và nương theo dải gò đồi tự nhiên — chính hình thái uốn lượn đó tạo nên huyền thoại thành ốc.',
      en: 'Geoarchaeology reveals a practical engineering struggle: marshy riverside pockets initially caused earthen slopes to slump. Âu Lạc builders solved this by stabilizing foundations with boulders, compacting alternating clay-sand strata, and tracing higher natural mounds—yielding the organic spiral form.',
      fr: 'La géoarchéologie explique cet obstacle : les poches marécageuses provoquaient des glissements. Les bâtisseurs stabilisèrent les bases par des pierres, damèrent la terre par couches et suivirent les tertres naturels, donnant naissance à la silhouette en spirale.',
    },
    landmarkLink: {
      vi: 'Liên hệ thực địa: Thành Ngoại & Thành Trung Cổ Loa',
      en: 'Site Anchor: Outer & Middle Earthen Ramparts',
      fr: 'Repère sur site : Enceintes Extérieure et Médiane',
    },
  },
  {
    id: 'act-no-than',
    actNumber: 'II',
    title: {
      vi: 'Móng Rùa Vàng, Tướng Cao Lỗ & Nỏ Liên Châu',
      en: 'The Golden Claw, General Cao Lỗ & The Magic Crossbow',
      fr: 'La Griffe d’Or, le Général Cao Lỗ & l’Arbalète Magique',
    },
    quote: {
      vi: '“Giữ lấy lẫy này mà chế nỏ, một phát bắn ra có thể đẩy lùi hàng vạn quân xâm lăng...”',
      en: '“Fashion a trigger from this claw; a single release shall turn back ten thousand invaders...”',
      fr: '« Façonne une détente avec cette griffe ; un seul tir repoussera dix mille envahisseurs... »',
    },
    mythNarrative: {
      vi: 'Trước khi từ biệt, Thần Kim Quy rút một chiếc móng trao cho An Dương Vương làm lẫy nỏ thần đặt tên là Linh Quang Kim Trảo Thần Cơ. Nhờ sức mạnh kỳ diệu của chiếc nỏ, quân Âu Lạc dễ dàng đánh tan đội quân hùng mạnh của Triệu Đà khi chúng tiến đánh Cổ Loa.',
      en: 'Before departing, the Golden Turtle gifted one of its golden claws as the trigger for a sacred crossbow named Linh Quang Kim Trảo. Powered by this relic, An Dương Vương’s garrison shattered Triệu Đà’s advancing army before the gates.',
      fr: 'Avant de repartir, la Tortue d’Or offrit l’une de ses griffes comme gâchette d’une arbalète prodigieuse, permettant aux défenseurs de briser les assauts de Triệu Đà.',
    },
    historicalCore: {
      vi: 'Sử cũ và khảo cổ học ghi nhận vai trò của danh tướng – tổng công trình sư Cao Lỗ. “Lẫy móng rùa” chính là hình ảnh ẩn dụ cho bộ lẫy nỏ đúc bằng đồng tinh xảo, kết hợp với máng tên rộng bắn đồng loạt nhiều mũi tên đồng ba cạnh được sản xuất hàng loạt tại xưởng Cầu Vực.',
      en: 'Chronicles and archaeology credit General and chief engineer Cao Lỗ. The “golden claw” poetically remembers a precision-cast bronze trigger lock paired with a wide grooved stock launching synchronized volleys of mass-produced Cầu Vực tri-winged bronze bolts.',
      fr: 'Chroniques et archéologie célèbrent le général-ingénieur Cao Lỗ. La « griffe d’or » évoque poétiquement la détente en bronze moulé tirant en salve les pointes trilobées produites en série à Cầu Vực.',
    },
    landmarkLink: {
      vi: 'Liên hệ thực địa: Kho mũi tên Cầu Vực & Lò đúc Đền Thượng',
      en: 'Site Anchor: Cầu Vực Arsenal & Đền Thượng Foundry',
      fr: 'Repère sur site : Arsenal de Cầu Vực & Fonderie',
    },
  },
  {
    id: 'act-my-chau',
    actNumber: 'III',
    title: {
      vi: 'Áo Lông Ngỗng Mỵ Châu & Giếng Ngọc Cổ Loa',
      en: 'Mỵ Châu’s Goose Feathers & The Pearl Well',
      fr: 'Les Plumes d’Oie de Mỵ Châu & le Puits de Perle',
    },
    quote: {
      vi: '“Giặc ở ngay sau lưng nhà vua đó!” — Lời cảnh tỉnh bi tráng giữa lòng biển Đông.',
      en: '“The enemy rides right behind you!” — The tragic awakening by the East Sea.',
      fr: '« L’ennemi est juste derrière vous ! » — L’éveil tragique au bord de la mer Orientale.',
    },
    mythNarrative: {
      vi: 'Không thắng nổi bằng vũ lực, Triệu Đà cầu hòa và cho con trai Trọng Thủy sang ở rể, kết duyên cùng công chúa Mỵ Châu. Trọng Thủy đánh tráo lẫy nỏ thần rồi dẫn quân đánh úp Cổ Loa. Trên đường tháo chạy, Mỵ Châu rắc lông ngỗng chỉ đường cho chồng, dẫn tới bi kịch mất nước và truyền thuyết ngọc trai rửa nước Giếng Ngọc Cổ Loa trở nên sáng trong.',
      en: 'Defeated in battle, Triệu Đà sued for peace and sent his son Trọng Thủy to marry Princess Mỵ Châu. Secretly swapping the bronze trigger, Trọng Thủy launched a surprise assault. Fleeing south, Mỵ Châu left goose feathers to guide her husband, sealing the kingdom’s fall—and giving birth to the legend that pearls washed in Cổ Loa’s Pearl Well gleam pure.',
      fr: 'Vaincu par les armes, Triệu Đà fit épouser la princesse Mỵ Châu par son fils Trọng Thủy, qui déroba la détente magique avant d’attaquer par surprise. La piste de plumes d’oie semée par Mỵ Châu scella la chute du royaume et la légende du Puits de Perle.',
    },
    historicalCore: {
      vi: 'Bi kịch Mỵ Châu – Trọng Thủy kết tinh ký ức đau thương của dân tộc về bài học cảnh giác trước mưu kế chia rẽ, mất đoàn kết triều chính (việc An Dương Vương xa lánh tướng tài Cao Lỗ) và tầm quan trọng của việc bảo mật khí giới quốc gia.',
      en: 'Beyond romance and grief, the tale distills an enduring political memory: the peril of court factionalism (An Dương Vương’s alienation of General Cao Lỗ), compromised defense secrets, and complacency during uneasy truces.',
      fr: 'Au-delà du drame humain, ce récit cristallise la mémoire politique d’une cour divisée (la mise à l’écart du général Cao Lỗ), de secrets militaires compromis et d’une trêve trompeuse.',
    },
    landmarkLink: {
      vi: 'Liên hệ thực địa: Giếng Ngọc & Đền thờ Công chúa Mỵ Châu tại Cổ Loa',
      en: 'Site Anchor: Giếng Ngọc (Pearl Well) & Am Mỵ Châu Shrine',
      fr: 'Repère sur site : Puits de Perle & Sanctuaire Mỵ Châu',
    },
  },
];

export const PRESERVATION_PHOTOS: PreservationPhoto[] = [
  {
    id: 'photo-aerial-well',
    src: '/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu_24062634.webp',
    aspect: 'wide',
    caption: {
      vi: 'Toàn cảnh từ trên cao: Trục Đền Thượng (An Dương Vương) đối diện Hồ Bán Nguyệt và vòng đá tròn Giếng Ngọc.',
      en: 'Top-down aerial view: The symmetrical terracotta roofs of Đền Thượng facing the emerald Crescent Pond and circular stone ring of Giếng Ngọc.',
      fr: 'Vue zénithale : Les toits en terre cuite du temple Đền Thượng face à l’étang en croissant et à la margelle circulaire de Giếng Ngọc.',
    },
    detail: {
      vi: 'Mặt bằng trục nghi lễ cổ truyền vẫn giữ trọn vẹn sự hài hòa giữa kiến trúc gỗ ngói đỏ và mặt nước phong thủy.',
      en: 'The traditional ceremonial axis still preserves the spatial balance between red-tiled timber halls and sacred water.',
      fr: 'L’axe cérémoniel traditionnel conserve l’harmonie entre pavillons en bois à tuiles rouges et miroirs d’eau.',
    },
    credit: { vi: 'Khu di tích Cổ Loa · Đông Anh, Hà Nội', en: 'Co Loa Relic Site · Dong Anh, Hanoi', fr: 'Site historique de Co Loa · Hanoï' },
  },
  {
    id: 'photo-tam-quan',
    src: '/assets/aistudio/thanh-co-loa-1__1__95cb9dbe.webp',
    aspect: 'landscape',
    caption: {
      vi: 'Cổng Tam Quan Đền Thượng với bậc đá rồng chầu, tường gạch cổ rêu phong và cửa gỗ sơn son.',
      en: 'Tam Quan Gate of Đền Thượng with stone dragon balustrades, weathered masonry, and vermilion timber doors.',
      fr: 'Portail Tam Quan du temple Đền Thượng avec escalier aux dragons de pierre, briques anciennes et portes vermillon.',
    },
    detail: {
      vi: 'Di sản kiến trúc tín ngưỡng được các thế hệ cư dân Cổ Loa gìn giữ và tu bổ cẩn trọng qua nhiều thế kỷ.',
      en: 'Ceremonial gateway faithfully maintained by generations of Cổ Loa villagers across centuries.',
      fr: 'Portail cérémoniel patiemment préservé par les générations d’habitants de Cổ Loa.',
    },
    credit: { vi: 'Nghi môn Đền Thượng', en: 'Đền Thượng Main Gate', fr: 'Porte principale Đền Thượng' },
  },
  {
    id: 'photo-axis',
    src: '/assets/aistudio/thanh-co-loa-1_91a9f1f3.webp',
    aspect: 'landscape',
    caption: {
      vi: 'Trục bậc đá dẫn từ cổng Tam Quan qua hai ao sen nhỏ lên sân Nghi Môn và chính điện Đền Thượng.',
      en: 'Elevated perspective tracing the stone staircase axis past twin flanking ponds up to the inner sanctuary.',
      fr: 'Perspective plongeante le long de l’escalier de pierre encadré de deux bassins jusqu’au sanctuaire.',
    },
    detail: {
      vi: 'Bố cục nâng dần theo cao độ tự nhiên của dải gò cổ nằm ngay trong lòng Thành Nội Cổ Loa.',
      en: 'Stepped terraces follow the natural elevation of the ancient dry mound inside the Inner Citadel.',
      fr: 'Les terrasses étagées épousent le relief naturel de l’ancien tertre au cœur de l’enceinte intérieure.',
    },
    credit: { vi: 'Trục kiến trúc Thành Nội', en: 'Inner Citadel Ceremonial Axis', fr: 'Axe cérémoniel intérieur' },
  },
  {
    id: 'photo-panorama',
    src: '/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu-3_f0afed20.webp',
    aspect: 'wide',
    caption: {
      vi: 'Quần thể Đền Thượng ẩn mình dưới tán cổ thụ xanh thẫm giữa không gian làng cổ Cổ Loa ngày nay.',
      en: 'Panoramic view of the Đền Thượng sanctuary sheltered beneath ancient tree canopies within living Cổ Loa village.',
      fr: 'Vue panoramique du sanctuaire Đền Thượng niché sous les arbres centenaires au cœur du village vivant de Cổ Loa.',
    },
    detail: {
      vi: 'Lễ hội Cổ Loa hằng năm (mùng 6 tháng Giêng âm lịch) quy tụ Bát xã Loa Thành tưởng niệm vua An Dương Vương.',
      en: 'Every 6th day of the Lunar New Year, eight historic communes gather here for the Cổ Loa Festival honoring King An Dương Vương.',
      fr: 'Chaque 6e jour du Nouvel An lunaire, huit communes historiques s’y réunissent pour le festival de Cổ Loa.',
    },
    credit: { vi: 'Toàn cảnh Di tích Quốc gia Đặc biệt', en: 'Special National Monument Panorama', fr: 'Panorama du Monument National Spécial' },
  },
];

export const STORY_UI_COPY: Record<
  Language,
  {
    timeline: {
      kicker: string;
      title: string;
      lead: string;
      significanceHeading: string;
      significanceLead: string;
      keyFactLabel: string;
    };
    legend: {
      kicker: string;
      title: string;
      lead: string;
      mythTab: string;
      historyTab: string;
      photoCaption: string;
    };
    preservation: {
      kicker: string;
      title: string;
      lead: string;
      statusTitle: string;
      statusText: string;
      festivalTitle: string;
      festivalText: string;
      archaeologyTitle: string;
      archaeologyText: string;
    };
    loading3d: string;
    error3d: string;
  }
> = {
  vi: {
    timeline: {
      kicker: 'Chương 02 · Bối cảnh Lịch sử & Dòng thời gian',
      title: 'Hơn Hai Thiên Niên Kỷ Ký ức Cổ Loa',
      lead:
        'Từ kinh đô đầu tiên chinh phục đồng bằng Sông Hồng của nước Âu Lạc đến biểu tượng phục hưng độc lập thời Ngô Quyền và những phát hiện khảo cổ học hiện đại.',
      significanceHeading: 'Ý nghĩa Lịch sử & Văn hóa Trường tồn',
      significanceLead:
        'Cổ Loa đánh dấu bước trưởng thành vượt bậc của nhà nước Việt cổ: tổ chức xã hội đủ sức huy động hàng vạn người đắp thành trị thủy, làm chủ luyện kim đồng ở trình độ tiêu chuẩn hóa, và khẳng định ý thức tự chủ trước các đế chế phương Bắc.',
      keyFactLabel: 'Dấu ấn lịch sử',
    },
    legend: {
      kicker: 'Chương 03 · Huyền sử & Sự thật Khảo cổ',
      title: 'Truyền thuyết An Dương Vương và Mỵ Châu – Trọng Thủy',
      lead:
        'Đằng sau câu chuyện bi tráng về Thần Kim Quy, Nỏ Thần và chiếc áo lông ngỗng là những lớp trầm tích lịch sử có thật về kỹ thuật xây thành, quân khí đồng Cổ Loa và bài học cảnh giác giữ nước.',
      mythTab: 'Truyền thuyết dân gian',
      historyTab: 'Cốt lõi lịch sử & khảo cổ',
      photoCaption: 'Giếng Ngọc và Đền Thượng nhìn từ trên cao — nơi ký ức truyền thuyết hòa quyện cùng cảnh quan di tích có thật.',
    },
    preservation: {
      kicker: 'Chương 08 · Bảo tồn Di sản Hôm nay',
      title: 'Cổ Loa Giữa Nhịp Sống Đương Đại',
      lead:
        'Hơn 2.200 năm sau ngày Thục Phán đắp thành, những đoạn lũy đất cổ, Đền Thượng, Giếng Ngọc và Lễ hội Bát xã Loa Thành vẫn hiện diện sống động ngay giữa ngoại thành Hà Nội.',
      statusTitle: 'Di tích Quốc gia Đặc biệt (2012)',
      statusText:
        'Quần thể khảo cổ – kiến trúc nghệ thuật Cổ Loa rộng hơn 500 ha được bảo vệ ở cấp độ cao nhất, định hướng phát triển thành Công viên Lịch sử – Sinh thái – Nhân văn.',
      festivalTitle: 'Di sản Văn hóa Phi vật thể Quốc gia',
      festivalText:
        'Lễ hội Cổ Loa khai hội mùng 6 tháng Giêng âm lịch hằng năm với nghi thức rước kiệu Bát xã Loa Thành, đấu vật, bắn nỏ và hát quan họ, giữ lửa tri ân An Dương Vương.',
      archaeologyTitle: 'Bảo tồn Khoảng mở Khảo cổ',
      archaeologyText:
        'Nhiều đoạn tường thành, hào cổ và hố thám sát đúc mũi tên đồng đang được số hóa 3D và khoanh vùng bảo vệ trước áp lực đô thị hóa của Thủ đô.',
    },
    loading3d: 'Đang khởi tạo không gian phục dựng 3D...',
    error3d: 'Không thể khởi tạo đồ họa 3D trên trình duyệt này. Vui lòng xem tư liệu ảnh và bản đồ tương tác bên dưới.',
  },
  en: {
    timeline: {
      kicker: 'Chapter 02 · Historical Context & Chronology',
      title: 'Over Two Millennia of Cổ Loa Memory',
      lead:
        'From Âu Lạc’s pioneering delta capital to Ngô Quyền’s restoration of independence and modern archaeological excavations unveiling Vietnam’s earliest monumental state.',
      significanceHeading: 'Enduring Historical & Cultural Significance',
      significanceLead:
        'Cổ Loa represents a watershed in early Vietnamese statehood: mobilizing massive communal labor for hydraulic fortification, standardizing bronze metallurgy, and asserting political sovereignty along the Red River.',
      keyFactLabel: 'Historical Milestone',
    },
    legend: {
      kicker: 'Chapter 03 · Myth & Archaeological Reality',
      title: 'The Legend of An Dương Vương and Mỵ Châu – Trọng Thủy',
      lead:
        'Beneath the poetic tragedy of the Golden Turtle, the Magic Crossbow, and scattered goose feathers lie verifiable layers of ancient earthwork engineering, bronze foundry science, and statecraft lessons.',
      mythTab: 'Folk Legend',
      historyTab: 'Historical & Archaeological Core',
      photoCaption: 'Aerial view of Giếng Ngọc (Pearl Well) and Đền Thượng—where living legend meets enduring physical heritage.',
    },
    preservation: {
      kicker: 'Chapter 08 · Present-Day Preservation',
      title: 'Cổ Loa as a Living Heritage Landscape',
      lead:
        'More than 2,200 years after King An Dương Vương raised its earthen ramparts, ancient wall segments, Đền Thượng, Giếng Ngọc, and traditional village festivals continue to thrive in northern Hanoi.',
      statusTitle: 'Special National Monument (2012)',
      statusText:
        'Covering over 500 hectares, the Cổ Loa archaeological and architectural complex holds Vietnam’s highest heritage designation and is planned as a Historical–Ecological Heritage Park.',
      festivalTitle: 'National Intangible Cultural Heritage',
      festivalText:
        'Held every 6th day of the Lunar New Year, the Cổ Loa Festival unites eight historic villages in ceremonial processions, traditional crossbow contests, and rituals honoring An Dương Vương.',
      archaeologyTitle: 'Safeguarding Subsurface Archaeology',
      archaeologyText:
        'Remaining rampart embankments, ancient moat corridors, and bronze foundry zones are actively surveyed, digitized in 3D, and buffered against modern urban expansion.',
    },
    loading3d: 'Preparing interactive 3D reconstruction...',
    error3d: 'Unable to initialize 3D WebGL in this browser. Explore the archival photography and topographic maps below.',
  },
  fr: {
    timeline: {
      kicker: 'Chapitre 02 · Contexte Historique & Chronologie',
      title: 'Plus de Deux Millénaires de Mémoire à Cổ Loa',
      lead:
        'De la capitale pionnière d’Âu Lạc dans le delta à la restauration de l’indépendance par Ngô Quyền et aux grandes fouilles archéologiques contemporaines.',
      significanceHeading: 'Portée Historique et Culturelle Durable',
      significanceLead:
        'Cổ Loa marque une étape décisive de l’État vietnamien ancien : mobilisation collective pour l’hydraulique défensive, standardisation du bronze et affirmation de la souveraineté.',
      keyFactLabel: 'Repère historique',
    },
    legend: {
      kicker: 'Chapitre 03 · Légende & Réalité Archéologique',
      title: 'La Légende d’An Dương Vương et de Mỵ Châu – Trọng Thủy',
      lead:
        'Derrière le récit tragique de la Tortue d’Or, de l’arbalète magique et des plumes d’oie se cachent des réalités tangibles : génie civil en terre damée, fonderies de bronze et leçons politiques.',
      mythTab: 'Récit légendaire',
      historyTab: 'Noyau historique & archéologique',
      photoCaption: 'Vue aérienne de Giếng Ngọc et du temple Đền Thượng, où le mythe rejoint le paysage réel.',
    },
    preservation: {
      kicker: 'Chapitre 08 · Préservation Contemporaine',
      title: 'Cổ Loa dans le Paysage d’Aujourd’hui',
      lead:
        'Plus de 2 200 ans après l’édification des remparts, les levées de terre antiques, le temple Đền Thượng, Giếng Ngọc et les fêtes villageoises demeurent vivants au nord de Hanoï.',
      statusTitle: 'Monument National Spécial (2012)',
      statusText:
        'S’étendant sur plus de 500 hectares, le complexe archéologique bénéficie du plus haut niveau de protection patrimoniale au Vietnam.',
      festivalTitle: 'Patrimoine Culturel Immatériel National',
      festivalText:
        'Chaque 6e jour du Nouvel An lunaire, le festival de Cổ Loa réunit huit communes historiques autour de processions, concours d’arbalète et hommages à An Dương Vương.',
      archaeologyTitle: 'Protection des Couches Archéologiques',
      archaeologyText:
        'Remparts subsistants, tracés de douves et zones de fonderies sont cartographiés en 3D et protégés face à l’urbanisation de la capitale.',
    },
    loading3d: 'Chargement de la reconstitution 3D interactive...',
    error3d: 'Impossible d’initialiser le rendu 3D WebGL. Parcourez les photographies d’archives et les cartes interactives.',
  },
};

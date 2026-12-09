import type { TerrainTypeId } from '../data/terrainTypes';

interface TerrainIllustrationProps {
  terrainId: TerrainTypeId;
  className?: string;
}

/**
 * Hand-crafted polychrome museum-atlas geological block & landscape illustrations
 * for each characteristic Âu Lạc & Cổ Loa landform type.
 */
export function TerrainIllustration({
  terrainId,
  className = 'w-full h-full',
}: TerrainIllustrationProps) {
  switch (terrainId) {
    case 'karst-highlands':
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-karst" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D6E8F2" />
              <stop offset="100%" stopColor="#F5EEDB" />
            </linearGradient>
            <linearGradient id="karst-lit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9B472" />
              <stop offset="100%" stopColor="#9A6B2F" />
            </linearGradient>
            <linearGradient id="karst-shade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5D6B5E" />
              <stop offset="100%" stopColor="#2F403D" />
            </linearGradient>
          </defs>
          {/* Sky backdrop */}
          <rect width="280" height="156" fill="url(#sky-karst)" />
          {/* Soft sun & mist */}
          <circle cx="228" cy="30" r="14" fill="#F2C86B" opacity="0.65" />
          <path d="M 10 68 Q 75 56, 140 66 T 270 60 L 280 86 L 0 86 Z" fill="#FFFFFF" opacity="0.35" />

          {/* Distant jagged limestone ridge */}
          <path d="M -5 92 L 36 42 L 62 66 L 96 28 L 130 62 L 164 36 L 198 70 L 234 44 L 285 92 Z" fill="#8AA19A" opacity="0.72" />

          {/* Foreground sculpted karst peaks (sunlit left + shaded right facets) */}
          <polygon points="18,108 66,34 86,108" fill="url(#karst-lit)" />
          <polygon points="66,34 114,108 86,108" fill="url(#karst-shade)" />

          <polygon points="94,108 152,22 174,108" fill="url(#karst-lit)" />
          <polygon points="152,22 212,108 174,108" fill="url(#karst-shade)" />

          <polygon points="184,108 228,46 244,108" fill="url(#karst-lit)" />
          <polygon points="228,46 274,108 244,108" fill="url(#karst-shade)" />

          {/* Forest foothills & mountain torrent */}
          <path d="M 0 104 Q 44 90, 88 102 T 182 100 T 280 104 L 280 116 L 0 116 Z" fill="#2A6B54" />
          <path d="M 142 78 C 134 92, 126 100, 118 114" fill="none" stroke="#53A8D8" strokeWidth="4" strokeLinecap="round" />
          <path d="M 142 78 C 134 92, 126 100, 118 114" fill="none" stroke="#BCE4F8" strokeWidth="1.4" strokeLinecap="round" />

          {/* Geological limestone bedrock cutaway with bronze/copper ore veins */}
          <rect x="0" y="114" width="280" height="42" fill="#5D5348" />
          <path d="M 0 124 L 280 118 L 280 136 L 0 142 Z" fill="#736656" />
          <path d="M 0 138 L 280 132 L 280 156 L 0 156 Z" fill="#463E35" />
          {/* Tilted limestone fracture lines */}
          <g stroke="#9D8E79" strokeWidth="1" opacity="0.55">
            <line x1="28" y1="114" x2="18" y2="156" />
            <line x1="78" y1="114" x2="66" y2="156" />
            <line x1="138" y1="114" x2="124" y2="156" />
            <line x1="205" y1="114" x2="192" y2="156" />
          </g>
          {/* Gleaming copper-tin ore veins */}
          <path d="M 164 126 L 182 135 L 202 128 L 222 142" fill="none" stroke="#E8B857" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="182" cy="135" r="3" fill="#D97A36" />
          <circle cx="202" cy="128" r="2.5" fill="#44C0A8" />
        </svg>
      );

    case 'piedmont-hills':
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-piedmont" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DDEAF2" />
              <stop offset="100%" stopColor="#F7ECD7" />
            </linearGradient>
            <linearGradient id="hill-warm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6EA16B" />
              <stop offset="100%" stopColor="#3B6D4B" />
            </linearGradient>
            <linearGradient id="hill-amber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C99A4E" />
              <stop offset="100%" stopColor="#8F6124" />
            </linearGradient>
          </defs>
          <rect width="280" height="156" fill="url(#sky-piedmont)" />
          {/* Distant horizon hills */}
          <path d="M 0 74 Q 45 48, 92 68 Q 145 42, 200 66 Q 242 50, 280 70 L 280 112 L 0 112 Z" fill="#9CB89A" />

          {/* Characteristic Vietnamese "đồi bát úp" (inverted bowl domes) */}
          <path d="M -10 108 Q 42 50, 98 108 Z" fill="url(#hill-warm)" />
          <path d="M 52 110 Q 112 44, 174 110 Z" fill="url(#hill-amber)" />
          <path d="M 138 110 Q 198 52, 258 110 Z" fill="url(#hill-warm)" />
          <path d="M 208 110 Q 252 68, 292 110 Z" fill="#4D7E57" />

          {/* Contoured terrace lines along dome hills */}
          <path d="M 74 88 Q 112 68, 150 88" fill="none" stroke="#F1D59B" strokeWidth="1.2" opacity="0.7" />
          <path d="M 162 90 Q 198 72, 232 90" fill="none" stroke="#A8D4A6" strokeWidth="1.2" opacity="0.65" />

          {/* River confluence winding between foothills */}
          <path d="M 0 106 C 58 102, 92 108, 146 114 C 194 110, 232 104, 280 110" fill="none" stroke="#2477A6" strokeWidth="7" />
          <path d="M 0 106 C 58 102, 92 108, 146 114 C 194 110, 232 104, 280 110" fill="none" stroke="#8AD0F2" strokeWidth="2" opacity="0.85" />

          {/* Laterite / Ferralite reddish-ochre soil cutaway */}
          <rect x="0" y="114" width="280" height="42" fill="#A65E38" />
          <path d="M 0 128 Q 90 120, 180 130 T 280 124 L 280 156 L 0 156 Z" fill="#7D4325" />
          <path d="M 0 142 Q 110 136, 200 144 T 280 140 L 280 156 L 0 156 Z" fill="#59321F" />
          {/* Pebble & mineral flecks */}
          <g fill="#E3B982" opacity="0.6">
            <circle cx="46" cy="126" r="2.2" />
            <circle cx="98" cy="134" r="1.8" />
            <circle cx="164" cy="124" r="2.4" />
            <circle cx="228" cy="136" r="2" />
          </g>
        </svg>
      );

    case 'alluvial-delta':
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-delta" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBE5F4" />
              <stop offset="100%" stopColor="#F5F3E4" />
            </linearGradient>
            <linearGradient id="paddy-field" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6BB87B" />
              <stop offset="100%" stopColor="#267A59" />
            </linearGradient>
          </defs>
          <rect width="280" height="156" fill="url(#sky-delta)" />
          {/* Distant gentle ridge silhouette */}
          <path d="M 0 66 Q 75 56, 155 62 T 280 65 L 280 76 L 0 76 Z" fill="#AFC9BD" opacity="0.65" />

          {/* Expansive flat alluvial wet-rice plain */}
          <rect x="0" y="72" width="280" height="44" fill="url(#paddy-field)" />

          {/* Perspective wet-rice paddy bund grid */}
          <g stroke="#A8E0AD" strokeWidth="1" opacity="0.6">
            <line x1="0" y1="82" x2="280" y2="82" />
            <line x1="0" y1="94" x2="280" y2="94" />
            <line x1="0" y1="106" x2="280" y2="106" />
            <line x1="48" y1="72" x2="22" y2="116" />
            <line x1="94" y1="72" x2="78" y2="116" />
            <line x1="184" y1="72" x2="206" y2="116" />
            <line x1="232" y1="72" x2="262" y2="116" />
          </g>

          {/* Golden ripened rice patches */}
          <polygon points="34,82 88,82 82,94 26,94" fill="#D9B75A" opacity="0.72" />
          <polygon points="196,94 246,94 256,106 202,106" fill="#D9B75A" opacity="0.68" />

          {/* Broad meandering silt-laden Red River */}
          <path
            d="M 148 72 C 138 82, 166 88, 152 98 C 136 108, 122 110, 114 116 L 154 116 C 166 108, 184 100, 174 88 C 166 80, 162 76, 166 72 Z"
            fill="#2880AE"
          />
          {/* Alluvial sandbar in river */}
          <ellipse cx="152" cy="103" rx="11" ry="3.2" fill="#E3C88E" />

          {/* Tiny stilt-house village + bamboo cluster on river levee */}
          <g fill="#6E3B1E">
            <path d="M 60 72 L 68 63 L 76 72 Z" />
            <rect x="64" y="72" width="8" height="4" />
            <path d="M 78 72 L 85 65 L 92 72 Z" />
          </g>
          <circle cx="52" cy="69" r="5" fill="#1E6B4F" />
          <circle cx="96" cy="69" r="4.5" fill="#1E6B4F" />

          {/* Deep fertile dark-silt & river-clay strata */}
          <rect x="0" y="116" width="280" height="40" fill="#5E4A35" />
          <rect x="0" y="128" width="280" height="12" fill="#7D6244" />
          <rect x="0" y="140" width="280" height="16" fill="#463728" />
          {/* Underground water table lens under river */}
          <ellipse cx="136" cy="120" rx="28" ry="6" fill="#3B93C2" opacity="0.85" />
        </svg>
      );

    case 'coastal-estuary':
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-coast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8DDF2" />
              <stop offset="100%" stopColor="#EDF5FA" />
            </linearGradient>
            <linearGradient id="sea-gulf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B96C7" />
              <stop offset="100%" stopColor="#164E78" />
            </linearGradient>
          </defs>
          <rect width="280" height="156" fill="url(#sky-coast)" />
          {/* Gulf of Tonkin open water */}
          <rect x="0" y="68" width="280" height="48" fill="url(#sea-gulf)" />

          {/* Wave glint lines */}
          <g stroke="#B8E4FA" strokeWidth="1.2" opacity="0.6" strokeLinecap="round">
            <path d="M 164 78 Q 178 75, 192 78" fill="none" />
            <path d="M 212 88 Q 228 85, 244 88" fill="none" />
            <path d="M 176 102 Q 194 99, 212 102" fill="none" />
            <path d="M 236 74 Q 250 71, 264 74" fill="none" />
          </g>

          {/* Coastal marsh peninsula & braided tidal sandbars */}
          <path d="M 0 66 L 106 66 C 122 72, 134 86, 118 98 C 98 110, 62 116, 0 116 Z" fill="#468C6B" />
          <ellipse cx="142" cy="86" rx="24" ry="7" fill="#E3C78C" />
          <ellipse cx="122" cy="104" rx="28" ry="6" fill="#D9B97A" />

          {/* Mangrove & coastal reed clusters */}
          <g fill="#1D664B">
            <circle cx="24" cy="70" r="8" />
            <circle cx="38" cy="72" r="7" />
            <circle cx="54" cy="76" r="8" />
            <circle cx="72" cy="82" r="7" />
            <circle cx="88" cy="88" r="6" />
          </g>

          {/* Dong Son bronze-drum style war canoe gliding in estuary */}
          <g transform="translate(182, 82)">
            <path d="M 0 8 Q 22 15, 46 6 Q 38 11, 22 11 Q 8 11, 0 8 Z" fill="#7D3B1D" />
            <path d="M 0 8 Q -5 2, -2 -2" fill="none" stroke="#B33224" strokeWidth="2" strokeLinecap="round" />
            <path d="M 46 6 Q 51 0, 48 -3" fill="none" stroke="#E8B857" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="8" x2="14" y2="1" stroke="#2C221A" strokeWidth="1.5" />
            <line x1="28" y1="8" x2="26" y2="1" stroke="#2C221A" strokeWidth="1.5" />
          </g>

          {/* Tidal sand & marine sediment cutaway */}
          <rect x="0" y="116" width="280" height="40" fill="#B59B70" />
          <path d="M 110 116 L 280 116 L 280 132 C 215 130, 160 124, 110 116 Z" fill="#226894" />
          <path d="M 0 132 Q 95 128, 190 136 T 280 132 L 280 156 L 0 156 Z" fill="#6F5E48" />
        </svg>
      );

    case 'ancient-mounds':
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-mound" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7EAF3" />
              <stop offset="100%" stopColor="#F6EEDA" />
            </linearGradient>
            <linearGradient id="mound-earth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C98D46" />
              <stop offset="100%" stopColor="#8C5422" />
            </linearGradient>
          </defs>
          <rect width="280" height="156" fill="url(#sky-mound)" />

          {/* Surrounding flood-prone lowland plain */}
          <rect x="0" y="96" width="280" height="20" fill="#6BA47A" />
          {/* Floodwater line mark on far left/right */}
          <rect x="0" y="102" width="46" height="14" fill="#3287B5" opacity="0.82" />
          <rect x="234" y="102" width="46" height="14" fill="#3287B5" opacity="0.82" />

          {/* Elevated natural Pleistocene mound rising above floodwaters */}
          <path d="M 28 116 C 58 92, 76 74, 140 74 C 204 74, 222 92, 252 116 Z" fill="#5A8C58" />

          {/* Co Loa layered rammed-earth rampart built directly atop natural mound */}
          <polygon points="78,86 104,48 176,48 202,86" fill="url(#mound-earth)" />
          {/* Compacted rammed-earth horizontal strata bands */}
          <g stroke="#F0D098" strokeWidth="1.2" opacity="0.72">
            <line x1="96" y1="58" x2="184" y2="58" />
            <line x1="89" y1="68" x2="191" y2="68" />
            <line x1="83" y1="78" x2="197" y2="78" />
          </g>

          {/* Timber palisade & watchtower atop rampart */}
          <g fill="#7A311D">
            <rect x="116" y="34" width="48" height="14" fill="#8C4828" />
            <polygon points="108,36 140,18 172,36" fill="#B33224" />
            <line x1="140" y1="10" x2="140" y2="18" stroke="#6E3B1E" strokeWidth="2" />
            <polygon points="140,10 154,13 140,16" fill="#E8B857" />
          </g>

          {/* Elevation callout tick */}
          <g stroke="#1C4E78" strokeWidth="1.1" strokeDasharray="2 2">
            <line x1="42" y1="48" x2="100" y2="48" />
            <line x1="42" y1="102" x2="42" y2="48" />
          </g>
          <text x="37" y="76" textAnchor="end" fill="#1C4E78" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            +14m
          </text>

          {/* Underground Pleistocene compacted clay-sand mound core */}
          <rect x="0" y="116" width="280" height="40" fill="#785A3D" />
          <path d="M 38 116 C 72 104, 208 104, 242 116 L 260 142 L 20 142 Z" fill="#A67E53" />
          <rect x="0" y="140" width="280" height="16" fill="#523E2A" />
        </svg>
      );

    case 'hydraulic-moats':
    default:
      return (
        <svg viewBox="0 0 280 156" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sky-moat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBE4F2" />
              <stop offset="100%" stopColor="#EFF6FA" />
            </linearGradient>
            <linearGradient id="moat-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#42A3D1" />
              <stop offset="100%" stopColor="#195A82" />
            </linearGradient>
          </defs>
          <rect width="280" height="156" fill="url(#sky-moat)" />

          {/* Left Outer Rampart & Right Middle Rampart flanking the moat */}
          <polygon points="-8,112 24,52 68,52 94,112" fill="#B57B38" />
          <polygon points="-8,112 24,52 44,52 24,112" fill="#8C5924" opacity="0.55" />
          <polygon points="186,112 212,42 258,42 288,112" fill="#B57B38" />
          <polygon points="186,112 212,42 232,42 212,112" fill="#8C5924" opacity="0.55" />

          {/* Grass crest & bamboo along rampart shoulders */}
          <rect x="24" y="48" width="44" height="5" fill="#3B8258" />
          <rect x="212" y="38" width="46" height="5" fill="#3B8258" />
          <circle cx="22" cy="48" r="6" fill="#2A6B4A" />
          <circle cx="256" cy="38" r="7" fill="#2A6B4A" />

          {/* Deep hydraulic moat channel fed by Hoang Giang */}
          <polygon points="74,80 206,80 190,122 90,122" fill="url(#moat-water)" />
          {/* Water surface highlights */}
          <g stroke="#BCE8FC" strokeWidth="1.4" opacity="0.8" strokeLinecap="round">
            <line x1="88" y1="88" x2="122" y2="88" />
            <line x1="156" y1="92" x2="188" y2="92" />
            <line x1="108" y1="100" x2="152" y2="100" />
          </g>

          {/* Patrolling Au Lac naval canoe inside moat */}
          <g transform="translate(116, 70)">
            <path d="M 0 10 Q 24 17, 48 9 Q 38 14, 24 14 Q 10 14, 0 10 Z" fill="#8C3620" />
            <path d="M 0 10 Q -5 4, -2 0" fill="none" stroke="#E8B857" strokeWidth="2" strokeLinecap="round" />
            <path d="M 48 9 Q 53 3, 50 -1" fill="none" stroke="#E8B857" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="10" x2="18" y2="3" stroke="#1E1812" strokeWidth="1.6" />
            <line x1="30" y1="10" x2="30" y2="3" stroke="#1E1812" strokeWidth="1.6" />
          </g>

          {/* Clay-lined riverbed & subterranean strata */}
          <path d="M 0 112 L 86 112 L 94 126 L 186 126 L 194 112 L 280 112 L 280 156 L 0 156 Z" fill="#5D4B3B" />
          <path d="M 0 134 L 280 134 L 280 156 L 0 156 Z" fill="#43362B" />
          {/* Waterproof clay bed indicator under moat */}
          <path d="M 86 122 L 194 122 L 186 131 L 94 131 Z" fill="#2E7D6F" opacity="0.85" />
        </svg>
      );
  }
}

export interface CatSticker {
  id: string;
  name: string;
  category: 'face' | 'pose' | 'emoji' | 'decoration' | 'accessory';
  svg: string;
}

function svgToDataURL(svg: string): string {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export const CAT_STICKERS: CatSticker[] = [
  {
    id: 'cat_head_cute',
    name: '萌猫头',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="g1" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFE4C4"/>
          <stop offset="100%" stop-color="#DEB887"/>
        </radialGradient>
      </defs>
      <path d="M20 35 L10 10 L35 25 Z" fill="#DEB887"/>
      <path d="M80 35 L90 10 L65 25 Z" fill="#DEB887"/>
      <circle cx="50" cy="55" r="35" fill="url(#g1)"/>
      <ellipse cx="38" cy="50" rx="6" ry="8" fill="#2D2D2D"/>
      <ellipse cx="62" cy="50" rx="6" ry="8" fill="#2D2D2D"/>
      <circle cx="40" cy="48" r="2" fill="white"/>
      <circle cx="64" cy="48" r="2" fill="white"/>
      <path d="M45 62 Q50 68 55 62" stroke="#FF69B4" stroke-width="2" fill="none"/>
      <ellipse cx="50" cy="60" rx="4" ry="3" fill="#FFB6C1"/>
      <ellipse cx="28" cy="60" rx="6" ry="4" fill="#FFB6C1" opacity="0.6"/>
      <ellipse cx="72" cy="60" rx="6" ry="4" fill="#FFB6C1" opacity="0.6"/>
      <path d="M30 68 Q35 75 40 70" stroke="#8B4513" stroke-width="1.5" fill="none"/>
      <path d="M30 72 Q35 78 40 74" stroke="#8B4513" stroke-width="1.5" fill="none"/>
      <path d="M70 68 Q65 75 60 70" stroke="#8B4513" stroke-width="1.5" fill="none"/>
      <path d="M70 72 Q65 78 60 74" stroke="#8B4513" stroke-width="1.5" fill="none"/>
    </svg>`
  },
  {
    id: 'cat_head_sleepy',
    name: '困困猫',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="sg2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#B8B8B8"/>
          <stop offset="100%" stop-color="#808080"/>
        </linearGradient>
      </defs>
      <path d="M15 30 L5 5 L32 22 Z" fill="url(#sg2)"/>
      <path d="M85 30 L95 5 L68 22 Z" fill="url(#sg2)"/>
      <circle cx="50" cy="55" r="38" fill="url(#sg2)"/>
      <path d="M32 48 Q38 52 44 48" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M56 48 Q62 52 68 48" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M46 60 Q50 65 54 60" stroke="#696969" stroke-width="2" fill="none"/>
      <ellipse cx="50" cy="58" rx="3" ry="2" fill="#FFB6C1"/>
      <text x="75" y="30" font-size="16" fill="#7B68EE">z</text>
      <text x="85" y="22" font-size="12" fill="#9370DB">z</text>
      <ellipse cx="30" cy="60" rx="5" ry="3" fill="#FFB6C1" opacity="0.5"/>
      <ellipse cx="70" cy="60" rx="5" ry="3" fill="#FFB6C1" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'cat_head_angry',
    name: '炸毛猫',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M18 32 L8 8 L15 20 L5 15 L12 25 L3 22 L33 28 Z" fill="#FF6347"/>
      <path d="M82 32 L92 8 L85 20 L95 15 L88 25 L97 22 L67 28 Z" fill="#FF6347"/>
      <circle cx="50" cy="55" r="35" fill="#FF7F50"/>
      <path d="M28 40 L40 48" stroke="#8B0000" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 40 L60 48" stroke="#8B0000" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="38" cy="52" rx="5" ry="7" fill="#FFFF00"/>
      <ellipse cx="62" cy="52" rx="5" ry="7" fill="#FFFF00"/>
      <ellipse cx="38" cy="52" rx="2" ry="4" fill="#000"/>
      <ellipse cx="62" cy="52" rx="2" ry="4" fill="#000"/>
      <path d="M45 65 L50 72 L55 65" stroke="#8B0000" stroke-width="2" fill="none"/>
      <polygon points="48,72 50,78 52,72" fill="#FFFFFF"/>
      <polygon points="44,72 46,76 48,72" fill="#FFFFFF"/>
      <polygon points="52,72 54,76 56,72" fill="#FFFFFF"/>
    </svg>`
  },
  {
    id: 'cat_head_love',
    name: '爱心眼',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="lg3" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFF0F5"/>
          <stop offset="100%" stop-color="#FFC0CB"/>
        </radialGradient>
      </defs>
      <path d="M18 35 L8 10 L33 25 Z" fill="#FFC0CB"/>
      <path d="M82 35 L92 10 L67 25 Z" fill="#FFC0CB"/>
      <circle cx="50" cy="55" r="36" fill="url(#lg3)"/>
      <path d="M33 45 C33 38 40 38 40 45 C40 38 47 38 47 45 C47 53 40 60 40 60 C40 60 33 53 33 45" fill="#FF1493"/>
      <path d="M53 45 C53 38 60 38 60 45 C60 38 67 38 67 45 C67 53 60 60 60 60 C60 60 53 53 53 45" fill="#FF1493"/>
      <circle cx="36" cy="42" r="2" fill="white" opacity="0.8"/>
      <circle cx="56" cy="42" r="2" fill="white" opacity="0.8"/>
      <path d="M43 65 Q50 72 57 65" stroke="#FF69B4" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="63" rx="4" ry="3" fill="#FFB6C1"/>
      <path d="M25 28 Q28 22 33 25" stroke="#FF69B4" stroke-width="1.5" fill="none"/>
      <path d="M67 25 Q72 22 75 28" stroke="#FF69B4" stroke-width="1.5" fill="none"/>
    </svg>`
  },
  {
    id: 'cat_head_wink',
    name: '眨眼猫',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="wg4" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFF8DC"/>
          <stop offset="100%" stop-color="#F4A460"/>
        </radialGradient>
      </defs>
      <path d="M18 32 L8 8 L33 23 Z" fill="#F4A460"/>
      <path d="M82 32 L92 8 L67 23 Z" fill="#F4A460"/>
      <circle cx="50" cy="55" r="35" fill="url(#wg4)"/>
      <path d="M32 50 Q38 46 44 50" stroke="#2D2D2D" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="62" cy="50" rx="6" ry="7" fill="#2D2D2D"/>
      <circle cx="64" cy="48" r="2" fill="white"/>
      <path d="M46 62 Q50 67 54 62" stroke="#FF69B4" stroke-width="2" fill="none"/>
      <ellipse cx="50" cy="60" rx="3" ry="2" fill="#FFB6C1"/>
      <ellipse cx="30" cy="60" rx="5" ry="3" fill="#FFB6C1" opacity="0.6"/>
      <ellipse cx="70" cy="58" rx="5" ry="3" fill="#FFB6C1" opacity="0.6"/>
      <path d="M72 38 Q80 35 78 45" stroke="#FF8C00" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 'cat_sitting',
    name: '端坐猫',
    category: 'pose',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="sitg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A0522D"/>
          <stop offset="100%" stop-color="#8B4513"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="75" rx="28" ry="20" fill="url(#sitg)"/>
      <ellipse cx="30" cy="90" rx="10" ry="6" fill="#8B4513"/>
      <ellipse cx="70" cy="90" rx="10" ry="6" fill="#8B4513"/>
      <path d="M22 30 L12 8 L38 22 Z" fill="#8B4513"/>
      <path d="M78 30 L88 8 L62 22 Z" fill="#8B4513"/>
      <circle cx="50" cy="45" r="30" fill="url(#sitg)"/>
      <ellipse cx="38" cy="42" rx="5" ry="6" fill="#2D2D2D"/>
      <ellipse cx="62" cy="42" rx="5" ry="6" fill="#2D2D2D"/>
      <circle cx="40" cy="40" r="1.5" fill="white"/>
      <circle cx="64" cy="40" r="1.5" fill="white"/>
      <ellipse cx="50" cy="52" rx="3" ry="2" fill="#FFB6C1"/>
      <path d="M45 55 Q50 60 55 55" stroke="#2D2D2D" stroke-width="1.5" fill="none"/>
      <path d="M25 52 Q20 50 18 55" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M25 55 Q20 55 18 58" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M75 52 Q80 50 82 55" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M75 55 Q80 55 82 58" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M78 70 Q95 60 90 85" stroke="#8B4513" stroke-width="8" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'cat_playing',
    name: '玩耍猫',
    category: 'pose',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="plg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFD700"/>
          <stop offset="100%" stop-color="#FFA500"/>
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="65" rx="20" ry="15" fill="url(#plg)" transform="rotate(-30 30 65)"/>
      <ellipse cx="25" cy="78" rx="8" ry="5" fill="#FFA500" transform="rotate(-20 25 78)"/>
      <ellipse cx="45" cy="72" rx="8" ry="5" fill="#FFA500"/>
      <path d="M45 35 L55 15 L70 30 Z" fill="#FFA500"/>
      <path d="M80 45 L92 28 L85 45 Z" fill="#FFA500"/>
      <circle cx="68" cy="50" r="22" fill="url(#plg)"/>
      <ellipse cx="60" cy="47" rx="4" ry="5" fill="#2D2D2D"/>
      <ellipse cx="76" cy="50" rx="4" ry="5" fill="#2D2D2D"/>
      <circle cx="61" cy="45" r="1.5" fill="white"/>
      <circle cx="77" cy="48" r="1.5" fill="white"/>
      <ellipse cx="68" cy="57" rx="3" ry="2" fill="#FFB6C1"/>
      <path d="M64 60 Q68 64 72 60" stroke="#2D2D2D" stroke-width="1.5" fill="none"/>
      <circle cx="90" cy="75" r="8" fill="#FF6B6B"/>
      <circle cx="87" cy="72" r="2" fill="white" opacity="0.7"/>
      <path d="M15 55 Q5 45 10 35" stroke="#FFA500" stroke-width="6" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'cat_sleeping',
    name: '睡觉猫',
    category: 'pose',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="slg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E6E6FA"/>
          <stop offset="100%" stop-color="#DDA0DD"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="70" rx="40" ry="22" fill="url(#slg)"/>
      <path d="M85 65 Q95 55 92 75" stroke="#DDA0DD" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M20 55 L12 40 L32 48 Z" fill="#DDA0DD"/>
      <path d="M45 50 L40 35 L55 45 Z" fill="#DDA0DD"/>
      <circle cx="35" cy="58" r="18" fill="url(#slg)"/>
      <path d="M28 55 Q33 58 38 55" stroke="#2D2D2D" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M40 55 Q45 58 50 55" stroke="#2D2D2D" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="35" cy="62" rx="3" ry="2" fill="#FFB6C1"/>
      <path d="M32 65 Q35 68 38 65" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <text x="70" y="35" font-size="18" fill="#9370DB">z</text>
      <text x="80" y="28" font-size="14" fill="#BA55D3">z</text>
      <text x="88" y="22" font-size="10" fill="#DDA0DD">z</text>
    </svg>`
  },
  {
    id: 'cat_stretching',
    name: '伸懒腰',
    category: 'pose',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="stg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#F5F5DC"/>
          <stop offset="50%" stop-color="#EEE8AA"/>
          <stop offset="100%" stop-color="#F5F5DC"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="60" rx="35" ry="18" fill="url(#stg)"/>
      <ellipse cx="20" cy="60" rx="12" ry="12" fill="url(#stg)"/>
      <ellipse cx="80" cy="60" rx="12" ry="12" fill="url(#stg)"/>
      <path d="M10 48 L5 30 L20 42 Z" fill="#EEE8AA"/>
      <path d="M28 48 L33 30 L18 42 Z" fill="#EEE8AA"/>
      <circle cx="18" cy="58" r="15" fill="url(#stg)"/>
      <ellipse cx="12" cy="56" rx="4" ry="5" fill="#2D2D2D"/>
      <ellipse cx="24" cy="56" rx="4" ry="5" fill="#2D2D2D"/>
      <circle cx="13" cy="54" r="1.5" fill="white"/>
      <circle cx="25" cy="54" r="1.5" fill="white"/>
      <ellipse cx="18" cy="62" rx="2" ry="1.5" fill="#FFB6C1"/>
      <path d="M15 65 Q18 68 21 65" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M85 60 Q95 65 92 50" stroke="#EEE8AA" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M50 78 Q45 72 50 68 Q55 72 50 78" fill="#EEE8AA" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'emoji_paw',
    name: '猫爪印',
    category: 'emoji',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="pawg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFB6C1"/>
          <stop offset="100%" stop-color="#FF69B4"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="62" rx="22" ry="18" fill="url(#pawg)"/>
      <ellipse cx="28" cy="40" rx="10" ry="14" fill="url(#pawg)"/>
      <ellipse cx="50" cy="30" rx="10" ry="14" fill="url(#pawg)"/>
      <ellipse cx="72" cy="40" rx="10" ry="14" fill="url(#pawg)"/>
      <ellipse cx="30" cy="68" rx="5" ry="4" fill="#FF1493" opacity="0.6"/>
      <ellipse cx="50" cy="70" rx="6" ry="5" fill="#FF1493" opacity="0.6"/>
      <ellipse cx="70" cy="68" rx="5" ry="4" fill="#FF1493" opacity="0.6"/>
      <ellipse cx="28" cy="40" rx="4" ry="6" fill="#FF1493" opacity="0.5"/>
      <ellipse cx="50" cy="30" rx="4" ry="6" fill="#FF1493" opacity="0.5"/>
      <ellipse cx="72" cy="40" rx="4" ry="6" fill="#FF1493" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'emoji_heart_paw',
    name: '爱心猫爪',
    category: 'emoji',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="hpawg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF6B6B"/>
          <stop offset="100%" stop-color="#EE5A5A"/>
        </radialGradient>
      </defs>
      <path d="M50 80 C30 65 20 50 25 35 C30 25 45 25 50 38 C55 25 70 25 75 35 C80 50 70 65 50 80" fill="url(#hpawg)"/>
      <ellipse cx="40" cy="50" rx="5" ry="7" fill="#FFB6C1"/>
      <ellipse cx="50" cy="45" rx="5" ry="7" fill="#FFB6C1"/>
      <ellipse cx="60" cy="50" rx="5" ry="7" fill="#FFB6C1"/>
      <ellipse cx="42" cy="62" rx="4" ry="3" fill="#FFB6C1"/>
      <ellipse cx="58" cy="62" rx="4" ry="3" fill="#FFB6C1"/>
      <ellipse cx="50" cy="64" rx="5" ry="4" fill="#FFB6C1"/>
      <circle cx="45" cy="42" r="2" fill="white" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'emoji_fish',
    name: '小鱼干',
    category: 'emoji',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="fishg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#87CEEB"/>
          <stop offset="100%" stop-color="#4682B4"/>
        </linearGradient>
      </defs>
      <ellipse cx="45" cy="55" rx="28" ry="18" fill="url(#fishg)"/>
      <polygon points="73,55 92,40 92,70" fill="#4682B4"/>
      <polygon points="30,40 35,28 42,38" fill="#5F9EA0"/>
      <polygon points="30,70 35,82 42,72" fill="#5F9EA0"/>
      <circle cx="30" cy="52" r="4" fill="white"/>
      <circle cx="31" cy="52" r="2" fill="#2D2D2D"/>
      <path d="M20 58 Q25 62 30 58" stroke="#2D2D2D" stroke-width="1.5" fill="none"/>
      <path d="M40 48 Q45 50 50 48" stroke="#5F9EA0" stroke-width="1" fill="none"/>
      <path d="M40 55 Q45 57 50 55" stroke="#5F9EA0" stroke-width="1" fill="none"/>
      <path d="M40 62 Q45 64 50 62" stroke="#5F9EA0" stroke-width="1" fill="none"/>
      <ellipse cx="60" cy="48" rx="3" ry="2" fill="#87CEEB" opacity="0.6"/>
      <ellipse cx="65" cy="60" rx="2" ry="1.5" fill="#87CEEB" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'emoji_mouse',
    name: '小老鼠',
    category: 'emoji',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="moueg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#C0C0C0"/>
          <stop offset="100%" stop-color="#808080"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="60" rx="30" ry="22" fill="url(#moueg)"/>
      <circle cx="25" cy="35" r="12" fill="#A9A9A9"/>
      <circle cx="25" cy="35" r="8" fill="#FFB6C1"/>
      <circle cx="75" cy="35" r="12" fill="#A9A9A9"/>
      <circle cx="75" cy="35" r="8" fill="#FFB6C1"/>
      <ellipse cx="72" cy="58" rx="8" ry="10" fill="url(#moueg)"/>
      <ellipse cx="75" cy="55" rx="3" ry="3" fill="#2D2D2D"/>
      <circle cx="76" cy="54" r="1" fill="white"/>
      <circle cx="80" cy="62" r="2" fill="#FFB6C1"/>
      <path d="M78 66 Q85 70 82 64" stroke="#2D2D2D" stroke-width="1" fill="none"/>
      <path d="M20 65 Q5 70 8 85" stroke="#808080" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="75" r="2" fill="#FFB6C1" opacity="0.7"/>
    </svg>`
  },
  {
    id: 'emoji_wool',
    name: '毛线球',
    category: 'emoji',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="woolg" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FF6B9D"/>
          <stop offset="100%" stop-color="#C44569"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="55" r="35" fill="url(#woolg)"/>
      <ellipse cx="35" cy="40" rx="6" ry="4" fill="#FF8FB1" opacity="0.6" transform="rotate(-20 35 40)"/>
      <ellipse cx="65" cy="45" rx="7" ry="5" fill="#FF8FB1" opacity="0.6" transform="rotate(25 65 45)"/>
      <ellipse cx="40" cy="70" rx="8" ry="5" fill="#FF8FB1" opacity="0.6" transform="rotate(-15 40 70)"/>
      <ellipse cx="60" cy="65" rx="6" ry="4" fill="#FF8FB1" opacity="0.6" transform="rotate(30 60 65)"/>
      <path d="M25 35 Q35 30 45 38 Q55 30 65 38" stroke="#FFF0F5" stroke-width="2" fill="none" opacity="0.8"/>
      <path d="M30 50 Q40 45 50 52 Q60 45 70 52" stroke="#FFF0F5" stroke-width="2" fill="none" opacity="0.8"/>
      <path d="M35 65 Q45 60 55 68 Q65 60 75 68" stroke="#FFF0F5" stroke-width="2" fill="none" opacity="0.8"/>
      <path d="M20 75 Q5 85 12 95" stroke="#C44569" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="12" cy="95" r="4" fill="#C44569"/>
    </svg>`
  },
  {
    id: 'deco_cat_bow',
    name: '蝴蝶结',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="bowg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FF1493"/>
          <stop offset="100%" stop-color="#C71585"/>
 </linearGradient>
      </defs>
      <ellipse cx="30" cy="50" rx="22" ry="16" fill="url(#bowg)" transform="rotate(-15 30 50)"/>
      <ellipse cx="70" cy="50" rx="22" ry="16" fill="url(#bowg)" transform="rotate(15 70 50)"/>
      <circle cx="50" cy="50" r="10" fill="#FFB6C1"/>
      <circle cx="50" cy="50" r="6" fill="#FF69B4"/>
      <path d="M15 40 Q5 50 12 60" stroke="#FF1493" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M85 40 Q95 50 88 60" stroke="#FF1493" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M48 60 L42 80 L52 75 L58 80 L52 60" fill="url(#bowg)"/>
      <ellipse cx="25" cy="45" rx="4" ry="3" fill="#FFB6C1" opacity="0.5"/>
      <ellipse cx="75" cy="45" rx="4" ry="3" fill="#FFB6C1" opacity="0.5"/>
      <circle cx="48" cy="48" r="2" fill="white" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'deco_crown',
    name: '小王冠',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="crowng" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFD700"/>
          <stop offset="100%" stop-color="#FFA500"/>
        </linearGradient>
      </defs>
      <polygon points="50,15 65,45 35,45" fill="url(#crowng)"/>
      <polygon points="25,25 40,45 10,45" fill="url(#crowng)"/>
      <polygon points="75,25 90,45 60,45" fill="url(#crowng)"/>
      <rect x="10" y="45" width="80" height="15" rx="3" fill="url(#crowng)"/>
      <circle cx="50" cy="20" r="5" fill="#FF69B4"/>
      <circle cx="50" cy="20" r="2" fill="white" opacity="0.8"/>
      <circle cx="25" cy="32" r="4" fill="#87CEEB"/>
      <circle cx="75" cy="32" r="4" fill="#98FB98"/>
      <circle cx="15" cy="52" r="3" fill="#E6E6FA"/>
      <circle cx="35" cy="52" r="3" fill="#E6E6FA"/>
      <circle cx="50" cy="52" r="3" fill="#E6E6FA"/>
      <circle cx="65" cy="52" r="3" fill="#E6E6FA"/>
      <circle cx="85" cy="52" r="3" fill="#E6E6FA"/>
      <path d="M40 50 Q50 60 60 50" stroke="#FFD700" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 'deco_star',
    name: '闪亮星星',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="starg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFF00"/>
          <stop offset="100%" stop-color="#FFD700"/>
        </radialGradient>
      </defs>
      <polygon points="50,10 61,35 88,35 67,52 76,78 50,63 24,78 33,52 12,35 39,35" fill="url(#starg)"/>
      <polygon points="50,20 57,38 77,38 62,49 68,67 50,55 32,67 38,49 23,38 43,38" fill="#FFFACD" opacity="0.6"/>
      <circle cx="45" cy="40" r="3" fill="white" opacity="0.9"/>
      <circle cx="55" cy="45" r="2" fill="white" opacity="0.8"/>
      <circle cx="48" cy="55" r="1.5" fill="white" opacity="0.7"/>
      <path d="M85 15 L90 20 L85 25 L80 20 Z" fill="#FFD700"/>
      <path d="M15 80 L18 85 L15 90 L12 85 Z" fill="#FFD700"/>
      <path d="M88 75 L92 78 L88 81 L84 78 Z" fill="#FFD700"/>
    </svg>`
  },
  {
    id: 'deco_cloud',
    name: '小云朵',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="cloudg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#E6E6FA"/>
        </linearGradient>
      </defs>
      <ellipse cx="35" cy="55" rx="20" ry="16" fill="url(#cloudg)"/>
      <ellipse cx="55" cy="48" rx="22" ry="18" fill="url(#cloudg)"/>
      <ellipse cx="72" cy="58" rx="18" ry="14" fill="url(#cloudg)"/>
      <ellipse cx="45" cy="65" rx="25" ry="15" fill="url(#cloudg)"/>
      <ellipse cx="30" cy="48" rx="8" ry="6" fill="white" opacity="0.8"/>
      <ellipse cx="60" cy="40" rx="6" ry="5" fill="white" opacity="0.8"/>
      <circle cx="40" cy="55" r="3" fill="#87CEEB" opacity="0.4"/>
      <circle cx="60" cy="60" r="2.5" fill="#87CEEB" opacity="0.4"/>
      <circle cx="50" cy="50" r="2" fill="#87CEEB" opacity="0.3"/>
    </svg>`
  },
  {
    id: 'deco_rainbow',
    name: '彩虹桥',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <path d="M10 80 Q50 10 90 80" stroke="#FF6B6B" stroke-width="8" fill="none"/>
      <path d="M18 80 Q50 20 82 80" stroke="#FFA500" stroke-width="8" fill="none"/>
      <path d="M26 80 Q50 30 74 80" stroke="#FFD700" stroke-width="8" fill="none"/>
      <path d="M34 80 Q50 40 66 80" stroke="#98FB98" stroke-width="8" fill="none"/>
      <path d="M42 80 Q50 50 58 80" stroke="#87CEEB" stroke-width="8" fill="none"/>
      <path d="M50 80 Q50 60 50 80" stroke="#DDA0DD" stroke-width="8" fill="none"/>
      <ellipse cx="15" cy="85" rx="10" ry="6" fill="white" opacity="0.9"/>
      <ellipse cx="85" cy="85" rx="10" ry="6" fill="white" opacity="0.9"/>
      <ellipse cx="20" cy="80" rx="6" ry="4" fill="white"/>
      <ellipse cx="80" cy="80" rx="6" ry="4" fill="white"/>
    </svg>`
  },
  {
    id: 'deco_heart',
    name: '爱心气泡',
    category: 'decoration',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="heartg" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FF6B9D"/>
          <stop offset="100%" stop-color="#EE5A5A"/>
        </radialGradient>
      </defs>
      <path d="M50 75 C25 55 15 38 22 25 C30 15 45 15 50 30 C55 15 70 15 78 25 C85 38 75 55 50 75" fill="url(#heartg)"/>
      <ellipse cx="38" cy="35" rx="5" ry="7" fill="white" opacity="0.5"/>
      <circle cx="42" cy="32" r="2" fill="white" opacity="0.8"/>
      <circle cx="60" cy="35" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="80" cy="15" r="5" fill="#FFB6C1" opacity="0.8"/>
      <circle cx="88" cy="25" r="3" fill="#FFB6C1" opacity="0.6"/>
      <circle cx="92" cy="32" r="2" fill="#FFB6C1" opacity="0.5"/>
      <circle cx="18" cy="20" r="4" fill="#FFB6C1" opacity="0.7"/>
      <circle cx="10" cy="28" r="2.5" fill="#FFB6C1" opacity="0.5"/>
    </svg>`
  },
  {
    id: 'acc_sunglasses',
    name: '墨镜',
    category: 'accessory',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect x="5" y="40" width="90" height="6" rx="3" fill="#1a1a1a"/>
      <circle cx="28" cy="55" r="20" fill="#2D2D2D" stroke="#1a1a1a" stroke-width="3"/>
      <circle cx="72" cy="55" r="20" fill="#2D2D2D" stroke="#1a1a1a" stroke-width="3"/>
      <ellipse cx="28" cy="55" rx="15" ry="15" fill="#4169E1" opacity="0.7"/>
      <ellipse cx="72" cy="55" rx="15" ry="15" fill="#4169E1" opacity="0.7"/>
      <ellipse cx="22" cy="48" rx="4" ry="3" fill="white" opacity="0.4"/>
      <ellipse cx="66" cy="48" rx="4" ry="3" fill="white" opacity="0.4"/>
      <rect x="45" y="43" width="10" height="4" rx="2" fill="#1a1a1a"/>
    </svg>`
  },
  {
    id: 'acc_bowtie',
    name: '领结',
    category: 'accessory',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="btg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4169E1"/>
          <stop offset="100%" stop-color="#1E3A8A"/>
        </linearGradient>
      </defs>
      <polygon points="20,50 5,30 5,70" fill="url(#btg)"/>
      <polygon points="80,50 95,30 95,70" fill="url(#btg)"/>
      <ellipse cx="25" cy="50" rx="20" ry="18" fill="url(#btg)" transform="rotate(-8 25 50)"/>
      <ellipse cx="75" cy="50" rx="20" ry="18" fill="url(#btg)" transform="rotate(8 75 50)"/>
      <circle cx="50" cy="50" r="12" fill="#FFD700"/>
      <circle cx="50" cy="50" r="8" fill="#FFA500"/>
      <circle cx="48" cy="48" r="2" fill="white" opacity="0.6"/>
      <path d="M15 45 Q25 40 35 45" stroke="white" stroke-width="1.5" fill="none" opacity="0.3"/>
      <path d="M65 45 Q75 40 85 45" stroke="white" stroke-width="1.5" fill="none" opacity="0.3"/>
      <path d="M48 62 L45 85 L52 80 L55 85 L52 62" fill="url(#btg)"/>
    </svg>`
  },
  {
    id: 'acc_hat',
    name: '生日帽',
    category: 'accessory',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="hatg" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FF6B6B"/>
          <stop offset="50%" stop-color="#FFD93D"/>
          <stop offset="100%" stop-color="#6BCB77"/>
        </linearGradient>
      </defs>
      <polygon points="50,5 85,75 15,75" fill="url(#hatg)"/>
      <ellipse cx="50" cy="75" rx="35" ry="8" fill="#FF6B6B"/>
      <polygon points="50,5 60,20 40,20" fill="#FFD93D" opacity="0.5"/>
      <polygon points="30,35 38,45 22,45" fill="#FFFFFF" opacity="0.6"/>
      <polygon points="70,35 78,45 62,45" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="40" cy="55" r="4" fill="#FFFFFF"/>
      <circle cx="60" cy="55" r="4" fill="#FFFFFF"/>
      <circle cx="50" cy="65" r="3" fill="#FFFFFF"/>
      <circle cx="50" cy="8" r="8" fill="#FF69B4"/>
      <circle cx="48" cy="6" r="3" fill="white" opacity="0.8"/>
      <ellipse cx="30" cy="75" rx="5" ry="3" fill="#FFB6C1" opacity="0.7"/>
      <ellipse cx="70" cy="75" rx="5" ry="3" fill="#FFB6C1" opacity="0.7"/>
    </svg>`
  },
  {
    id: 'cat_head_surprised',
    name: '惊讶猫',
    category: 'face',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="surg" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#F0F8FF"/>
          <stop offset="100%" stop-color="#B0E0E6"/>
        </radialGradient>
      </defs>
      <path d="M18 35 L8 10 L33 25 Z" fill="#B0E0E6"/>
      <path d="M82 35 L92 10 L67 25 Z" fill="#B0E0E6"/>
      <circle cx="50" cy="55" r="35" fill="url(#surg)"/>
      <circle cx="38" cy="48" r="8" fill="white"/>
      <circle cx="62" cy="48" r="8" fill="white"/>
      <ellipse cx="38" cy="50" rx="4" ry="6" fill="#2D2D2D"/>
      <ellipse cx="62" cy="50" rx="4" ry="6" fill="#2D2D2D"/>
      <circle cx="40" cy="47" r="1.5" fill="white"/>
      <circle cx="64" cy="47" r="1.5" fill="white"/>
      <ellipse cx="50" cy="62" rx="6" ry="8" fill="#2D2D2D"/>
      <ellipse cx="50" cy="60" rx="3" ry="4" fill="#FF69B4"/>
      <ellipse cx="30" cy="60" rx="6" ry="4" fill="#FFB6C1" opacity="0.5"/>
      <ellipse cx="70" cy="60" rx="6" ry="4" fill="#FFB6C1" opacity="0.5"/>
      <path d="M25 35 Q20 25 15 30" stroke="#4682B4" stroke-width="1.5" fill="none"/>
      <path d="M75 35 Q80 25 85 30" stroke="#4682B4" stroke-width="1.5" fill="none"/>
    </svg>`
  },
];

export const stickerCategories = [
  { id: 'face', name: '表情包', icon: '😺' },
  { id: 'pose', name: '姿势', icon: '🐱' },
  { id: 'emoji', name: '小物', icon: '🐾' },
  { id: 'decoration', name: '装饰', icon: '✨' },
  { id: 'accessory', name: '配饰', icon: '🎀' },
];

export function getStickerDataURL(sticker: CatSticker): string {
  return svgToDataURL(sticker.svg);
}

export function getStickersByCategory(category: string): CatSticker[] {
  if (category === 'all') return CAT_STICKERS;
  return CAT_STICKERS.filter(s => s.category === category);
}

export async function loadStickerImage(sticker: CatSticker): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = getStickerDataURL(sticker);
  });
}

export async function preloadStickers(): Promise<Map<string, HTMLImageElement>> {
  const stickerMap = new Map<string, HTMLImageElement>();
  for (const sticker of CAT_STICKERS) {
    try {
      const img = await loadStickerImage(sticker);
      stickerMap.set(sticker.id, img);
    } catch (e) {
      console.warn(`Failed to load sticker ${sticker.id}`, e);
    }
  }
  return stickerMap;
}

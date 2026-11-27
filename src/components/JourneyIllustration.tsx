export function JourneyIllustration() {
  return (
    <figure className="home-painting" aria-label="Illustrated journey from Debre Birhan to AASTU Addis Ababa">
      <svg
        viewBox="0 0 816 1488"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Illustration showing AASTU campus in Addis Ababa above Debre Birhan town"
      >
        <defs>
          <linearGradient id="addis-sky" x1="0" y1="0" x2="0" y2="740" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#77b3d9" />
            <stop offset="0.55" stopColor="#94c6e3" />
            <stop offset="1" stopColor="#cbe3ef" />
          </linearGradient>
          <linearGradient id="db-sky" x1="0" y1="735" x2="0" y2="1120" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#84bede" />
            <stop offset="0.65" stopColor="#b4d9eb" />
            <stop offset="1" stopColor="#dfeef5" />
          </linearGradient>
          <linearGradient id="aastu-lawn" x1="0" y1="540" x2="0" y2="744" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#6ba34a" />
            <stop offset="1" stopColor="#4f8334" />
          </linearGradient>
          <linearGradient id="db-horizon" x1="0" y1="950" x2="0" y2="1488" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#819f67" />
            <stop offset="0.5" stopColor="#688c4b" />
            <stop offset="1" stopColor="#486b34" />
          </linearGradient>
          <clipPath id="top-panel-clip">
            <rect x="0" y="0" width="816" height="732" />
          </clipPath>
          <clipPath id="bottom-panel-clip">
            <rect x="0" y="756" width="816" height="732" />
          </clipPath>
        </defs>

        {/* TOP HALF: AASTU CAMPUS & ADDIS ABABA SKYLINE (referencing photos/AASTU.jpg) */}
        <g clipPath="url(#top-panel-clip)">
          <rect x="0" y="0" width="816" height="740" fill="url(#addis-sky)" />

          {/* Drifting highland clouds */}
          <g className="home-painting-clouds" fill="#f7fafc" opacity="0.92">
            <path d="M56 140c0-26 24-44 52-40 12-26 42-40 72-32 24-22 66-14 78 16 26 2 44 22 40 46 0 18-16 32-36 32H88c-18 0-32-10-32-22z" />
            <path d="M470 96c0-20 18-34 40-32 10-22 38-32 64-24 18-16 50-10 60 12 20 2 34 18 30 36 0 14-14 24-30 24H496c-14 0-26-8-26-16z" />
            <path d="M620 232c0-18 16-30 36-28 10-18 32-26 54-20 16-14 42-8 50 10 18 2 28 14 26 30 0 12-12 20-26 20H642c-12 0-22-6-22-12z" />
          </g>

          {/* Distant Entoto ridges & Addis horizon silhouettes */}
          <path
            d="M-20 430 Q140 345 290 390 T590 365 T840 410 L840 580 L-20 580 Z"
            fill="#6b93ab"
            opacity="0.55"
          />
          <path
            d="M-20 455 Q190 405 380 440 T840 430 L840 580 L-20 580 Z"
            fill="#4d795f"
            opacity="0.45"
          />

          {/* Subtle Addis Ababa city towers in far distance */}
          <g fill="#5b7f95" opacity="0.55">
            <rect x="64" y="348" width="42" height="120" rx="2" />
            <rect x="120" y="372" width="32" height="96" rx="2" />
            <rect x="445" y="330" width="38" height="140" rx="3" />
            <rect x="678" y="352" width="46" height="118" rx="2" />
          </g>

          {/* AASTU Iconic Yellow & Green Academic Buildings */}
          {/* Left green/yellow wing */}
          <g>
            <polygon points="32,418 286,386 286,574 32,574" fill="#639a67" />
            <polygon points="286,386 352,402 352,574 286,574" fill="#d9b44a" />
            {/* Window bands */}
            <g fill="#2b4539" opacity="0.72">
              <rect x="52" y="428" width="214" height="14" />
              <rect x="52" y="454" width="214" height="14" />
              <rect x="52" y="480" width="214" height="14" />
              <rect x="52" y="506" width="214" height="14" />
            </g>
            <g fill="#9e7f25" opacity="0.45">
              <rect x="302" y="422" width="34" height="18" />
              <rect x="302" y="454" width="34" height="18" />
              <rect x="302" y="486" width="34" height="18" />
            </g>
            {/* Entrance portal */}
            <rect x="298" y="532" width="42" height="42" fill="#233128" />
          </g>

          {/* Center yellow/light-green block */}
          <g>
            <polygon points="366,412 528,396 528,574 366,574" fill="#c9a53e" />
            <polygon points="528,396 592,412 592,574 528,574" fill="#95c488" />
            <g fill="#735b1d" opacity="0.5">
              <rect x="380" y="428" width="132" height="12" />
              <rect x="380" y="452" width="132" height="12" />
              <rect x="380" y="476" width="132" height="12" />
            </g>
          </g>

          {/* Right green academic building */}
          <g>
            <rect x="646" y="366" width="176" height="208" fill="#84b87d" />
            <rect x="614" y="382" width="32" height="192" fill="#6b9f68" />
            <g fill="#37563a" opacity="0.62">
              <rect x="664" y="394" width="136" height="16" />
              <rect x="664" y="424" width="136" height="16" />
              <rect x="664" y="454" width="136" height="16" />
              <rect x="664" y="484" width="136" height="16" />
            </g>
          </g>

          {/* Campus evergreen & pine trees */}
          <g className="home-painting-sway">
            <path d="M405 568 L425 466 L445 568 Z" fill="#2d5a34" />
            <path d="M452 568 L470 482 L488 568 Z" fill="#3a6b3e" />
            <path d="M538 568 L560 462 L582 568 Z" fill="#2f5f36" />
            <ellipse cx="614" cy="522" rx="28" ry="42" fill="#3d723f" />
            <ellipse cx="142" cy="534" rx="26" ry="30" fill="#3b6e3c" />
          </g>

          {/* AASTU Central Lawn & Curved Circular Plaza Walkways */}
          <rect x="0" y="564" width="816" height="176" fill="url(#aastu-lawn)" />
          <path
            d="M-20 604 Q210 612 315 628 T565 628 Q690 612 836 604 L836 622 Q688 630 562 646 T318 646 Q210 630 -20 622 Z"
            fill="#e5dfd3"
          />
          <ellipse cx="430" cy="648" rx="145" ry="46" fill="#e5dfd3" />
          <ellipse cx="430" cy="648" rx="108" ry="31" fill="#5e9642" />
          <ellipse cx="430" cy="648" rx="44" ry="13" fill="#e5dfd3" />
          <path d="M412 688 L374 736 L402 736 L432 694 Z" fill="#e5dfd3" />
          <path d="M180 622 L120 736 L146 736 L204 624 Z" fill="#e5dfd3" />
          <path d="M620 624 L696 736 L722 736 L644 622 Z" fill="#e5dfd3" />

          {/* Tiny campus students walking */}
          <g fill="#22201e">
            <circle cx="176" cy="602" r="4" />
            <rect x="173" y="607" width="6" height="14" rx="2" />
            <circle cx="192" cy="604" r="4" />
            <rect x="189" y="609" width="6" height="12" rx="2" />
          </g>
        </g>

        {/* DIVIDING HORIZON BAND BETWEEN TOP & BOTTOM WORLDS */}
        <rect x="0" y="732" width="816" height="24" fill="#eae6df" />

        {/* BOTTOM HALF: DEBRE BIRHAN HOMETOWN (referencing photos/debreBirhan City.jpg) */}
        <g clipPath="url(#bottom-panel-clip)">
          <rect x="0" y="756" width="816" height="400" fill="url(#db-sky)" />

          {/* Highland Debre Birhan clouds */}
          <g className="home-painting-clouds" fill="#ffffff" opacity="0.9">
            <path d="M96 860c0-20 18-34 40-30 12-22 36-32 60-24 18-16 48-10 56 12 20 2 32 16 30 32 0 12-12 22-28 22H122c-14 0-26-6-26-12z" />
            <path d="M480 826c0-22 22-38 46-34 12-24 40-36 68-26 22-18 58-10 68 14 22 2 38 18 34 38 0 14-14 26-32 26H508c-16 0-28-8-28-18z" />
          </g>

          {/* Highland plateau & distant town hills */}
          <path
            d="M-20 960 Q180 924 400 946 T836 936 L836 1490 L-20 1490 Z"
            fill="url(#db-horizon)"
          />

          {/* Background Debre Birhan buildings */}
          <g>
            <rect x="24" y="998" width="96" height="86" fill="#5e7f6f" />
            <rect x="136" y="1014" width="110" height="80" fill="#c9897d" />
            <rect x="262" y="982" width="126" height="122" fill="#467c6a" />
            {/* Open concrete frame building under construction */}
            <rect x="380" y="958" width="118" height="148" fill="#8b887e" />
            <g stroke="#5c5951" strokeWidth="4">
              <line x1="386" y1="984" x2="492" y2="984" />
              <line x1="386" y1="1014" x2="492" y2="1014" />
              <line x1="386" y1="1044" x2="492" y2="1044" />
              <line x1="418" y1="958" x2="418" y2="1102" />
              <line x1="454" y1="958" x2="454" y2="1102" />
            </g>
            <rect x="514" y="996" width="112" height="106" fill="#d9cbb8" />
            <rect x="644" y="986" width="144" height="122" fill="#5d7f91" />
            <rect x="644" y="986" width="144" height="16" fill="#b44b3e" />
          </g>

          {/* Foreground mid-rise commercial buildings & signature cylindrical corner tower */}
          <g>
            {/* Warm cream mid-rise on left */}
            <rect x="44" y="1072" width="186" height="132" fill="#ded0b6" />
            <g fill="#4b5a64" opacity="0.72">
              <rect x="62" y="1092" width="148" height="16" />
              <rect x="62" y="1122" width="148" height="16" />
              <rect x="62" y="1152" width="148" height="16" />
            </g>

            {/* Green/red accent building */}
            <rect x="228" y="1034" width="166" height="142" fill="#4b7c5d" />
            <rect x="228" y="1034" width="166" height="14" fill="#c04f3d" />
            <g fill="#dce9e1" opacity="0.8">
              <rect x="246" y="1062" width="130" height="14" />
              <rect x="246" y="1088" width="130" height="14" />
              <rect x="246" y="1114" width="130" height="14" />
            </g>

            {/* Iconic cylindrical rotunda building at center-right */}
            <rect x="424" y="1136" width="236" height="144" fill="#ece9e2" />
            <rect x="388" y="1134" width="68" height="146" rx="22" fill="#d8d4cb" />
            <path d="M384 1138 Q422 1106 460 1138 Z" fill="#b84a3d" />
            <g fill="#354854" opacity="0.78">
              <rect x="468" y="1160" width="174" height="18" />
              <rect x="468" y="1194" width="174" height="18" />
              <rect x="468" y="1228" width="174" height="18" />
            </g>

            {/* Blue glass corner block */}
            <rect x="668" y="1148" width="148" height="140" fill="#638796" />
            <rect x="668" y="1148" width="148" height="16" fill="#f1efea" />
          </g>

          {/* Main Debre Birhan avenue & blue minibuses */}
          <polygon points="0,1268 418,1138 418,1184 0,1368" fill="#62666b" />
          <line x1="16" y1="1318" x2="404" y2="1160" stroke="#e4decb" strokeWidth="3" strokeDasharray="14 10" />

          {/* Tiny blue & white Ethiopian minibuses */}
          <g>
            <rect x="82" y="1272" width="54" height="24" rx="4" fill="#f2f4f5" />
            <rect x="82" y="1282" width="54" height="8" fill="#46965d" />
            <rect x="176" y="1230" width="32" height="18" rx="4" fill="#4b99c9" />
            <rect x="234" y="1202" width="28" height="16" rx="4" fill="#4b99c9" />
          </g>

          {/* Foreground highland greenery, eucalyptus cluster & wildflowers */}
          <path d="M-20 1352 Q210 1316 440 1344 T836 1330 L836 1490 L-20 1490 Z" fill="#527a3d" />
          <path d="M-20 1396 Q240 1370 500 1398 T836 1384 L836 1490 L-20 1490 Z" fill="#3f652e" />

          <g className="home-painting-sway">
            {/* Eucalyptus / highland bush */}
            <ellipse cx="628" cy="1264" rx="58" ry="44" fill="#3b6e35" />
            <ellipse cx="660" cy="1274" rx="38" ry="30" fill="#4c8442" />

            {/* Highland grass blades & Ethiopian daisies (Adey Abeba) */}
            <path d="M84 1488 L98 1392 M112 1488 L118 1404 M144 1488 L156 1384 M260 1488 L270 1398 M320 1488 L308 1392 M540 1488 L552 1396 M690 1488 L678 1390 M748 1488 L760 1404" stroke="#7aa857" strokeWidth="5" strokeLinecap="round" />

            {/* Adey Abeba yellow & coral wildflowers */}
            <g>
              <circle cx="98" cy="1392" r="14" fill="#eab32e" />
              <circle cx="98" cy="1392" r="5" fill="#703e1b" />
              <circle cx="156" cy="1384" r="16" fill="#f0bf38" />
              <circle cx="156" cy="1384" r="6" fill="#703e1b" />
              <circle cx="308" cy="1392" r="13" fill="#e0584d" />
              <circle cx="308" cy="1392" r="5" fill="#f6d860" />
              <circle cx="552" cy="1396" r="15" fill="#f0bf38" />
              <circle cx="552" cy="1396" r="5" fill="#703e1b" />
              <circle cx="678" cy="1390" r="14" fill="#ffffff" />
              <circle cx="678" cy="1390" r="5" fill="#eab32e" />
            </g>
          </g>
        </g>
      </svg>
    </figure>
  );
}

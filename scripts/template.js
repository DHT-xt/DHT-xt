module.exports = function generateSVG({ title, artist, coverBase64, primaryColor, secondaryColor, tertiaryColor }) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 800 160" fill="none">
    <style>
        .text-title {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: 16px;
            font-weight: 700;
            fill: #FFFFFF;
        }
        .text-artist {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: 13px;
            font-weight: 500;
            fill: #A7A7A7;
        }
        .text-time {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: 10px;
            fill: #777777;
        }
    </style>
    
    <defs>
        <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${primaryColor}" stop-opacity="0.35"/>
            <stop offset="60%" stop-color="${secondaryColor}" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#0b0c10" stop-opacity="0.95"/>
        </linearGradient>

        <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="card-shadow" x="-5%" y="-5%" width="110%" height="110%">
            <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="#000000" flood-opacity="0.6"/>
        </filter>

        <clipPath id="center-cover-clip">
            <circle cx="80" cy="80" r="25" />
        </clipPath>
    </defs>

    <rect width="800" height="160" rx="20" fill="#0d0e12" filter="url(#card-shadow)" />
    <rect width="800" height="160" rx="20" fill="url(#bg-gradient)" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5" />
    
    <circle cx="80" cy="80" r="45" fill="${primaryColor}" opacity="0.4" filter="url(#neon-glow)" />

    <g>
        <animateTransform attributeName="transform" type="rotate" from="0 80 80" to="360 80 80" dur="8s" repeatCount="indefinite" />
        <circle cx="80" cy="80" r="56" fill="#141418" stroke="#2c2c35" stroke-width="1" />
        <circle cx="80" cy="80" r="50" fill="none" stroke="#1c1c22" stroke-width="0.8" stroke-dasharray="30 8 10 4" />
        <circle cx="80" cy="80" r="42" fill="none" stroke="#1c1c22" stroke-width="0.6" />
        <circle cx="80" cy="80" r="34" fill="none" stroke="#1c1c22" stroke-width="0.5" />
        <circle cx="80" cy="80" r="25" fill="#111" />
        <image href="${coverBase64}" x="55" y="55" width="50" height="50" clip-path="url(#center-cover-clip)" />
        <circle cx="80" cy="80" r="4" fill="#0d0e12" />
    </g>

    <text x="160" y="52" class="text-title">${title}</text>
    <text x="160" y="74" class="text-artist">${artist}</text>
    
    <rect x="160" y="105" width="540" height="4" rx="2" fill="#ffffff" fill-opacity="0.1" />
    <rect x="160" y="105" width="0" height="4" rx="2" fill="${primaryColor}">
        <animate attributeName="width" values="0;540" dur="25s" repeatCount="indefinite" />
    </rect>
    
    <text x="160" y="122" class="text-time">1:14</text>
    <text x="700" y="122" class="text-time" text-anchor="end">-2:48</text>

    <g transform="translate(740, 0)">
        <rect x="0" y="105" width="3.5" height="15" rx="1.7" fill="${primaryColor}">
            <animate attributeName="height" values="5;24;10;28;5" dur="0.8s" repeatCount="indefinite" />
            <animate attributeName="y" values="110;91;105;87;110" dur="0.8s" repeatCount="indefinite" />
        </rect>
        <rect x="6" y="105" width="3.5" height="20" rx="1.7" fill="${primaryColor}">
            <animate attributeName="height" values="18;6;25;11;18" dur="0.6s" repeatCount="indefinite" />
            <animate attributeName="y" values="97;109;90;104;97" dur="0.6s" repeatCount="indefinite" />
        </rect>
        <rect x="12" y="105" width="3.5" height="25" rx="1.7" fill="${primaryColor}">
            <animate attributeName="height" values="26;9;21;6;26" dur="0.7s" repeatCount="indefinite" />
            <animate attributeName="y" values="89;106;94;109;89" dur="0.7s" repeatCount="indefinite" />
        </rect>
        <rect x="18" y="105" width="3.5" height="18" rx="1.7" fill="${primaryColor}">
            <animate attributeName="height" values="10;27;7;19;10" dur="0.9s" repeatCount="indefinite" />
            <animate attributeName="y" values="105;88;108;96;105" dur="0.9s" repeatCount="indefinite" />
        </rect>
    </g>
</svg>`;
};

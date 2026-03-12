import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  textAnchor?: 'start' | 'middle' | 'end';
  dominantBaseline?: 'auto' | 'middle' | 'hanging';
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  className = '',
  fontSize = 48,
  fontWeight = 700,
  letterSpacing = 0,
  textAnchor = 'middle',
  dominantBaseline = 'middle',
}) => {
  return (
    <svg
      viewBox="0 0 1000 200"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <style>{`
          .svg-text {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            font-size: ${fontSize}px;
            font-weight: ${fontWeight};
            letter-spacing: ${letterSpacing}px;
            fill: currentColor;
          }
        `}</style>
      </defs>
      <text
        x="500"
        y="100"
        textAnchor={textAnchor}
        dominantBaseline={dominantBaseline}
        className="svg-text"
      >
        {text}
      </text>
    </svg>
  );
};

export default SvgTextLogo;
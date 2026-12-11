import React from 'react';
import { ParagraphBlock, TextSegment } from '../types/sugya';

interface RichTextProps {
  blocks?: ParagraphBlock[];
  className?: string;
  torahFont?: boolean;
}

function renderSegments(segments?: TextSegment[]) {
  if (!segments) return null;
  return segments.map((seg, idx) => {
    if (seg.bold && seg.italic) {
      return (
        <strong key={idx} className="font-bold italic">
          {seg.text}
        </strong>
      );
    }
    if (seg.bold) {
      return (
        <strong key={idx} className="font-bold text-[#151A15] dark:text-[#F4F7F3]">
          {seg.text}
        </strong>
      );
    }
    if (seg.italic) {
      return (
        <em key={idx} className="italic">
          {seg.text}
        </em>
      );
    }
    return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({
  blocks,
  className = '',
  torahFont = false,
}) => {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div
      className={`space-y-3.5 ${
        torahFont ? 'font-torah text-[1.125rem] leading-[1.85]' : 'text-[0.98rem] leading-[1.75]'
      } ${className}`}
    >
      {blocks.map((block, idx) => {
        if (block.type === 'quote') {
          return (
            <blockquote
              key={idx}
              className="my-4 rounded-lg border border-[#D7DDD3] bg-[#EFF2EC] px-5 py-4 font-torah text-[1.08rem] leading-[1.85] text-[#1F261F] dark:border-[#2E352D] dark:bg-[#1E231E] dark:text-[#E2E7E1]"
            >
              {renderSegments(block.segments)}
            </blockquote>
          );
        }

        if (block.type === 'list' && block.items) {
          return (
            <ul key={idx} className="space-y-2.5 pr-5 list-disc marker:text-[#4B6435] dark:marker:text-[#8FB36C]">
              {block.items.map((itemSegs, i) => (
                <li key={i} className="pr-1">
                  {renderSegments(itemSegs)}
                </li>
              ))}
            </ul>
          );
        }

        return <p key={idx}>{renderSegments(block.segments)}</p>;
      })}
    </div>
  );
};

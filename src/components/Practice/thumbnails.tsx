import React from "react";
import styles from "./pages.module.css";

// Small pictures of a question in each view, for the choice between them on
// the practice pages. The exam view's two, one for each look, are always light,
// like the screens they stand for, and take those screens' colors
// (src/components/Exam: exam.css and book.css); the study view's follows the
// color mode.

/** A line of text. */
const Line = ({ x, y, width, className }: { x: number; y: number; width: number; className?: string }) => (
  <rect x={x} y={y} width={width} height={3} rx={1.5} className={className} />
);

const CHOICES = [62, 48, 70, 54];

/** The exam view in the book's look. */
export function TestThumbnail(): React.JSX.Element {
  return (
    <svg viewBox="0 0 240 150" className={styles.picture} aria-hidden>
      <rect width={240} height={150} fill="#f1f3f4" />
      {/* The bar: the title, the tools, and the switch between the views */}
      <rect width={240} height={17} fill="#ffffff" />
      <rect y={17} width={240} height={0.8} fill="#e3e6e8" />
      <g fill="#1f2937">
        <Line x={10} y={7} width={36} />
        {[84, 103, 122, 141].map((x) => (
          <rect key={x} x={x} y={7} width={13} height={3} rx={1.5} opacity={0.55} />
        ))}
      </g>
      <rect x={196} y={3.5} width={36} height={10} rx={3} fill="#e9ecee" />
      <rect x={197.5} y={5} width={17} height={7} rx={2} fill="#ffffff" />
      <Line x={201} y={7} width={10} />
      <rect x={218.5} y={7} width={9} height={3} rx={1.5} fill="#8b929d" />
      {/* The question numbers, with the current one dark */}
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          {i === 2 ? (
            <rect x={52.4 + i * 11.4} y={22.5} width={9.6} height={9.6} rx={2.4} fill="#1f2937" />
          ) : null}
          <circle
            cx={57.2 + i * 11.4}
            cy={27.3}
            r={1.6}
            fill={i === 2 ? "#ffffff" : "#1f2937"}
            opacity={i < 2 ? 0.35 : i === 2 ? 1 : 0.7}
          />
        </g>
      ))}
      <rect x={12} y={38} width={216} height={104} rx={4} fill="#ffffff" />
      <g fill="#1f2937">
        <Line x={22} y={46} width={38} />
      </g>
      <Line x={194} y={46} width={24} className={styles.accent} />
      <g fill="#5d6572">
        <Line x={34} y={60} width={150} />
        <Line x={34} y={67} width={118} />
      </g>
      {CHOICES.map((width, i) => (
        <g key={i}>
          <circle
            cx={38}
            cy={83 + i * 12}
            r={3.2}
            fill="#ffffff"
            stroke="#8b929d"
            strokeWidth={0.9}
          />
          <rect x={47} y={81.5 + i * 12} width={width} height={3} rx={1.5} fill="#aab0b8" />
        </g>
      ))}
      <g fill="#8b929d">
        <Line x={96} y={133} width={18} />
        <Line x={126} y={133} width={18} />
      </g>
    </svg>
  );
}

/** The exam view in the CPA exam's look. */
export function ExamThumbnail(): React.JSX.Element {
  return (
    <svg viewBox="0 0 240 150" className={styles.picture} aria-hidden>
      <rect width={240} height={150} fill="#ececec" />
      <rect width={240} height={15} fill="#043a4e" />
      <rect x={8} y={6} width={44} height={3} rx={1.5} fill="#ffffff" />
      <rect x={200} y={4} width={32} height={7} rx={1} fill="#d5440b" />
      <rect y={15} width={240} height={15} fill="#ffffff" />
      {[8, 22, 36].map((x) => (
        <rect key={x} x={x} y={18.5} width={8} height={8} rx={1} fill="#043a4e" opacity={0.75} />
      ))}
      <rect x={198} y={21} width={34} height={3} rx={1.5} fill="#043a4e" />
      {/* The question numbers, with the current one in orange */}
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={12 + i * 11.4}
          y={36}
          width={9}
          height={8}
          fill={i === 2 ? "#d5440b" : "#ffffff"}
          stroke={i === 2 ? "#d5440b" : "#a4aeb3"}
          strokeWidth={0.75}
        />
      ))}
      <rect x={12} y={50} width={216} height={92} fill="#ffffff" />
      <g fill="#5b666c">
        <Line x={22} y={60} width={150} />
        <Line x={22} y={67} width={118} />
      </g>
      {CHOICES.map((width, i) => (
        <g key={i}>
          <circle
            cx={26}
            cy={85 + i * 14}
            r={3.5}
            fill={i === 1 ? "#043a4e" : "#ffffff"}
            stroke="#043a4e"
          />
          <rect x={35} y={83.5 + i * 14} width={width} height={3} rx={1.5} fill="#a4aeb3" />
        </g>
      ))}
      {/* The calculator, over the page */}
      <g>
        <rect x={162} y={72} width={58} height={64} fill="#ffffff" stroke="#043a4e" />
        <rect x={162} y={72} width={58} height={9} fill="#043a4e" />
        <rect x={167} y={85} width={48} height={9} fill="#ececec" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={167 + (i % 4) * 12.4}
            y={98 + Math.floor(i / 4) * 8.8}
            width={10.4}
            height={6.8}
            rx={1}
            fill={i % 4 === 3 ? "#043a4e" : "#c9d0d3"}
          />
        ))}
      </g>
    </svg>
  );
}

export function BookThumbnail(): React.JSX.Element {
  return (
    <svg viewBox="0 0 240 150" className={styles.picture} aria-hidden>
      <rect width={240} height={150} className={styles.paper} />
      <g className={styles.ink}>
        <Line x={16} y={9} width={26} />
        <rect x={186} y={6} width={9} height={9} rx={4.5} opacity={0.35} />
        <rect x={200} y={6} width={9} height={9} rx={4.5} opacity={0.35} />
        <rect x={214} y={6} width={9} height={9} rx={4.5} opacity={0.35} />
      </g>
      <g className={styles.accent}>
        <rect x={52} y={29} width={7} height={7} rx={1.5} />
        <Line x={63} y={31} width={40} />
        <rect x={110} y={32.2} width={78} height={0.8} opacity={0.5} />
      </g>
      <g className={styles.ink}>
        <Line x={52} y={46} width={134} />
        <Line x={52} y={53} width={104} />
      </g>
      <rect x={46} y={79} width={148} height={27} rx={3} className={styles.rightRow} />
      {CHOICES.map((width, i) => {
        const y = [70, 87, 114, 128][i];
        return (
          <g key={i}>
            {i === 1 ? (
              <>
                <circle cx={56} cy={y} r={4} className={styles.rightMark} />
                <path
                  d={`M54 ${y} l1.5 1.5 l2.8 -3`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={1.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <circle cx={56} cy={y} r={3.5} className={styles.ring} />
            )}
            <g className={styles.ink}>
              <Line x={65} y={y - 1.5} width={width} />
            </g>
          </g>
        );
      })}
      <g className={styles.ink} opacity={0.45}>
        <Line x={65} y={96} width={112} />
      </g>
    </svg>
  );
}

import { Fragment } from "react";
import { cssVars } from "@/lib/css";

interface Props {
  text: string;
  /** Index of the first word, to continue a sequence across several <SplitWords> in one heading. */
  from?: number;
}

/** Wraps each word for the "words" animation: [data-word] > span, with --i as its place in the line. */
export function SplitWords({ text, from = 0 }: Props) {
  const words = text.split(/\s+/).filter(Boolean);
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span data-word="">
        <span style={cssVars({ "--i": from + i })}>{word}</span>
      </span>
    </Fragment>
  ));
}

/** How many words <SplitWords> makes of `text` (to continue the index in the next part). */
export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

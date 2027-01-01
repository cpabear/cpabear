import { useState } from "react";
import { Platform, ScrollView, Text as NativeText, View } from "react-native";
import { mathText, parseMath } from "@cpabear/core/math";
import type { Align, Block, Inline, RichText } from "@cpabear/core/rich-text";
import { fonts, useTheme } from "@/theme";
import Text from "../Text";
import { withCodes } from "../SectionCode";
import Breakdown from "./Breakdown";
import { CELL_GAP, columnWidths } from "./columns";
import Journal from "./Journal";
import MathView from "./MathView";

// Draws a card's or a question's text (packages/core/src/rich-text.ts) with
// native views.

const MONO = Platform.select({ ios: "Menlo", default: "monospace" });

type Look = {
  size: number;
  /** Cards are in the book's serif, and questions in Inter. */
  serif: boolean;
  centered: boolean;
  color: "text" | "quiet";
};

const faces = (serif: boolean) =>
  serif
    ? { b: fonts.serifBold, i: fonts.serifItalic }
    : { b: fonts.sansBold, i: fonts.sansItalic };

function runs(text: Inline[], serif: boolean): React.ReactNode[] {
  return text.map((run, i) => {
    if (typeof run === "string") return <NativeText key={i}>{withCodes(run)}</NativeText>;
    if ("math" in run) return <NativeText key={i}>{mathText(parseMath(run.math))}</NativeText>;
    if ("code" in run) {
      return (
        <NativeText key={i} style={{ fontFamily: MONO, letterSpacing: 0 }}>
          {run.code}
        </NativeText>
      );
    }
    const [children, fontFamily] = "b" in run ? [run.b, faces(serif).b] : [run.i, faces(serif).i];
    return (
      <NativeText key={i} style={{ fontFamily }}>
        {runs(children, serif)}
      </NativeText>
    );
  });
}

function Words({ text, look, align }: { text: Inline[]; look: Look; align?: Align }) {
  return (
    <Text
      font={look.serif ? "serif" : "sans"}
      size={look.size}
      color={look.color}
      maxFontSizeMultiplier={2}
      style={{
        lineHeight: Math.round(look.size * 1.5),
        textAlign: align ?? (look.centered ? "center" : "left"),
      }}
    >
      {runs(text, look.serif)}
    </Text>
  );
}

function Table({ block, look }: { block: Extract<Block, { kind: "table" }>; look: Look }) {
  const theme = useTheme();
  const [room, setRoom] = useState(0);
  const size = look.size * 0.9;
  const [header, ...body] = block.rows;
  const widths = room > 0 ? columnWidths(block.rows, room, size) : [];
  const gap = size * CELL_GAP;
  const line = { borderColor: theme.text };

  // The rules of a chapter's table: 1px between rows and columns, and none at
  // its edges.
  const row = (cells: Inline[][], key: number, head = false) => (
    <View
      key={key}
      style={[line, { flexDirection: "row", borderTopWidth: key === 0 ? 0 : 1 }]}
    >
      {widths.map((width, i) => (
        <View
          key={i}
          style={[
            line,
            {
              width,
              borderLeftWidth: i === 0 ? 0 : 1,
              paddingHorizontal: gap,
              paddingVertical: size * 0.4,
              justifyContent: head ? "flex-end" : "flex-start",
            },
          ]}
        >
          <Words
            text={head ? [{ b: cells[i] ?? [] }] : (cells[i] ?? [])}
            look={{ ...look, size, serif: head ? false : look.serif, centered: false }}
            align={block.align[i]}
          />
        </View>
      ))}
    </View>
  );

  return (
    <View
      style={{ alignSelf: "stretch", alignItems: look.centered ? "center" : "flex-start" }}
      onLayout={(event) => setRoom(event.nativeEvent.layout.width)}
    >
      {room > 0 ? (
        <Sideways>
          <View>
            {row(header, 0, true)}
            {body.map((cells, i) => row(cells, i + 1))}
          </View>
        </Sideways>
      ) : null}
    </View>
  );
}

/** Something that may be wider than the screen, and then scrolls. */
function Sideways({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      horizontal
      style={{ maxWidth: "100%", flexGrow: 0 }}
      alwaysBounceHorizontal={false}
      showsHorizontalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

function BlockView({ block, look }: { block: Block; look: Look }): React.JSX.Element {
  const theme = useTheme();
  switch (block.kind) {
    case "p":
      return <Words text={block.text} look={look} />;
    case "list":
      return (
        <View style={{ alignSelf: "stretch", gap: look.size * 0.4 }}>
          {block.items.map((item, i) => (
            <View key={i} style={{ flexDirection: "row" }}>
              <View style={{ width: look.size * (block.start === null ? 1.1 : 1.6) }}>
                {block.start === null ? (
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: 3,
                      backgroundColor: theme[look.color],
                      marginTop: look.size * 0.75 - 2.5,
                    }}
                  />
                ) : (
                  <Words text={[`${block.start + i}.`]} look={{ ...look, centered: false }} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Rich text={item} look={{ ...look, centered: false }} />
              </View>
            </View>
          ))}
        </View>
      );
    case "table":
      return <Table block={block} look={look} />;
    case "math":
      return (
        <Sideways>
          <MathView tex={block.tex} size={look.size} color={theme[look.color]} />
        </Sideways>
      );
    case "journal":
      return <Journal code={block.code} size={look.size} />;
    case "breakdown":
      return <Breakdown code={block.code} size={look.size} mono={MONO} />;
    case "code":
      return (
        <Sideways>
          <Text
            size={look.size * 0.85}
            color={look.color}
            style={{ fontFamily: MONO, letterSpacing: 0, lineHeight: Math.round(look.size * 1.35) }}
          >
            {block.code}
          </Text>
        </Sideways>
      );
  }
}

export default function Rich({ text, look }: { text: RichText; look: Look }): React.JSX.Element {
  return (
    <View style={{ gap: look.size * 0.8, alignItems: look.centered ? "center" : "stretch" }}>
      {text.map((block, i) => (
        <BlockView key={i} block={block} look={look} />
      ))}
    </View>
  );
}

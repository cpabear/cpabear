import { View } from "react-native";
import { mathText, parseMath, type MathNode } from "@cpabear/core/math";
import Text from "../Text";

// A formula on a line of its own, from the tree in packages/core/src/math.ts.

function Node({ node, size, color }: { node: MathNode; size: number; color: string }): React.JSX.Element {
  const words = (text: string, font: "serif" | "serifItalic" = "serif", at = size) => (
    <Text font={font} size={at} style={{ color, letterSpacing: 0 }} maxFontSizeMultiplier={1}>
      {text}
    </Text>
  );
  const part = (child: MathNode, at = size) => <Node node={child} size={at} color={color} />;
  const rule = Math.max(1, size / 16);

  switch (node.kind) {
    case "text":
      return words(node.text, node.italic ? "serifItalic" : "serif");
    case "sign":
      return <View style={{ paddingHorizontal: size * 0.24 }}>{words(node.text)}</View>;
    case "space":
      return <View style={{ width: size }} />;
    case "row":
      return (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {node.items.map((item, i) => (
            <Node key={i} node={item} size={size} color={color} />
          ))}
        </View>
      );
    case "fraction":
      return (
        <View style={{ alignItems: "center", marginHorizontal: size * 0.12 }}>
          <View style={{ paddingHorizontal: size * 0.2 }}>{part(node.top)}</View>
          <View style={{ alignSelf: "stretch", height: rule, backgroundColor: color, marginVertical: 2 }} />
          <View style={{ paddingHorizontal: size * 0.2 }}>{part(node.bottom)}</View>
        </View>
      );
    case "root":
      return (
        <View style={{ flexDirection: "row", alignItems: "stretch" }}>
          <View style={{ justifyContent: "center" }}>{words("√", "serif", size * 1.25)}</View>
          <View style={{ borderTopWidth: rule, borderColor: color, paddingTop: 2, paddingHorizontal: 2 }}>
            {part(node.body)}
          </View>
        </View>
      );
    case "script": {
      const small = size * 0.7;
      return (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {part(node.base)}
          <View>
            {node.sup ? <View style={{ marginBottom: node.sub ? 0 : size * 0.7 }}>{part(node.sup, small)}</View> : null}
            {node.sub ? <View style={{ marginTop: node.sup ? 0 : size * 0.7 }}>{part(node.sub, small)}</View> : null}
          </View>
        </View>
      );
    }
    case "lines":
      return (
        <View style={{ flexDirection: "row" }}>
          <View style={{ alignItems: "flex-end" }}>
            {node.lines.map(({ left }, i) => (
              <View key={i} style={{ minHeight: size * 1.6, justifyContent: "center" }}>
                {part(left)}
              </View>
            ))}
          </View>
          <View>
            {node.lines.map(({ right }, i) => (
              <View key={i} style={{ minHeight: size * 1.6, justifyContent: "center" }}>
                {part(right)}
              </View>
            ))}
          </View>
        </View>
      );
  }
}

export default function MathView({ tex, size, color }: { tex: string; size: number; color: string }) {
  const tree = parseMath(tex);
  return (
    <View accessible accessibilityLabel={mathText(tree)}>
      <Node node={tree} size={size} color={color} />
    </View>
  );
}

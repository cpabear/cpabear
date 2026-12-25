import { useState } from "react";
import { Pressable, View } from "react-native";
import { parseJournalEntry } from "@cpabear/core/journal";
import { useTheme } from "@/theme";
import Text from "../Text";

// A journal entry, ruled as in the chapters (see "Journal entries" under Design
// Rules in AGENTS.md): 1px lines in the text color, credits indented, and a
// dollar sign on the first amount of each column. A tap on an account shows
// its type under it, where the site shows a label.

const amountText = (amount: number): string =>
  amount.toLocaleString("en-US", {
    minimumFractionDigits: amount % 1 ? 2 : 0,
    maximumFractionDigits: amount % 1 ? 2 : 0,
  });

export default function Journal({ code, size }: { code: string; size: number }): React.JSX.Element {
  const theme = useTheme();
  const [open, setOpen] = useState<number | null>(null);
  const { date, entries } = parseJournalEntry(code);
  const small = size * 0.9;
  const line = { borderColor: theme.text };
  const gap = small * 0.5;
  // Both columns as wide as the longest amount, so the entry stays even.
  const longest = Math.max(6, ...entries.map((entry) => amountText(entry.amount).length + 1));
  const column = Math.ceil(longest * small * 0.6 + 2 * gap);
  const first = { debit: entries.findIndex((e) => !e.isCreditRow), credit: entries.findIndex((e) => e.isCreditRow) };

  const amountCell = (text: string, label?: string, header = false) => (
    <View
      style={[line, { width: column, borderLeftWidth: 1, paddingHorizontal: gap, justifyContent: "center" }]}
    >
      <Text
        font={header ? "sansBold" : "sans"}
        size={small}
        accessibilityLabel={label}
        style={{ textAlign: "right", fontVariant: ["tabular-nums"] }}
      >
        {text}
      </Text>
    </View>
  );

  return (
    <View style={{ width: "100%", maxWidth: 560 }}>
      <View style={{ flexDirection: "row" }}>
        <View style={[line, { flex: 1, borderBottomWidth: 1, justifyContent: "flex-end", paddingVertical: gap }]}>
          {date ? (
            <Text size={small} color="quiet">
              {date}
            </Text>
          ) : null}
        </View>
        <View style={[line, { flexDirection: "row", borderTopWidth: 1, borderBottomWidth: 1 }]}>
          {amountCell("Debit", undefined, true)}
          {amountCell("Credit", undefined, true)}
        </View>
      </View>
      {entries.map((entry, i) => {
        const credit = entry.isCreditRow;
        const text = `${i === first.debit || i === first.credit ? "$" : ""}${amountText(entry.amount)}`;
        const types = entry.accountTypes
          ?.map(({ account, label }) => (account ? `${account}: ${label}` : label))
          .join(". ");
        return (
          <View key={i} style={[line, { flexDirection: "row", borderBottomWidth: 1 }]}>
            <Pressable
              style={{ flex: 1, paddingVertical: gap, paddingRight: gap, paddingLeft: credit ? size * 1.5 : 0 }}
              disabled={!types}
              onPress={() => setOpen(open === i ? null : i)}
              accessibilityRole="button"
              accessibilityLabel={`${credit ? "Credit" : "Debit"} ${entry.account}, ${text}`}
              accessibilityHint="Shows the type of account"
            >
              <Text size={small}>{entry.account}</Text>
              {open === i ? (
                <Text size={small * 0.88} color="quiet">
                  {types}
                </Text>
              ) : null}
            </Pressable>
            {amountCell(credit ? "" : text)}
            {amountCell(credit ? text : "")}
          </View>
        );
      })}
    </View>
  );
}

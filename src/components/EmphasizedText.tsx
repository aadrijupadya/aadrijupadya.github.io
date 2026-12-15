interface EmphasizedTextProps {
  text: string;
}

/** Renders a string, turning **wrapped** segments into bold text. */
export function EmphasizedText({ text }: EmphasizedTextProps) {
  // Splitting on the marker leaves emphasised segments at odd positions.
  return text.split("**").map((segment, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-fg">
        {segment}
      </strong>
    ) : (
      segment
    ),
  );
}

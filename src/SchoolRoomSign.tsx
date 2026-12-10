import React from "react";

const colors: Record<string, string> = {
  "1": "#835079",
  "2": "#377983",
  "3": "#798541",
  "레이메이": "#94583f",
  "슈에츠": "#426a8a"
};

export default function SchoolRoomSign({ id, name }: { id: string; name: string }) {
  const classroom = /^([0-9]+)-[A-Z]$/.exec(id);
  const color = colors[classroom ? classroom[1] : id] || "#56616a";
  const screw: React.CSSProperties = {
    width: 3, height: 3, flexShrink: 0, borderRadius: "50%", backgroundColor: "#a4aaa9"
  };
  return (
    <span title={name} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      gap: 2, padding: "3px 2px", maxWidth: "100%", boxSizing: "border-box",
      backgroundColor: "#fff", color: "#202420", border: "1px solid #bcc1bc",
      borderTop: "3px solid " + color, borderRadius: 3, whiteSpace: "nowrap",
      fontSize: classroom ? 20 : name.length >= 4 ? 16 : 18, fontWeight: 700, lineHeight: "24px"
    }}>
      <span aria-hidden="true" style={screw} />
      {classroom ? id : name}
      <span aria-hidden="true" style={screw} />
    </span>
  );
}

export default function Example({ rtl = false }) {
  return (
    <div
      data-testid="box"
      dir={rtl ? "rtl" : "ltr"}
      style={{ textAlign: rtl ? "right" : "left" }}
    >
      {rtl ? "RTL Text" : "LTR Text"}
    </div>
  );
}

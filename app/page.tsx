export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700 }}>My Diary</h1>

      <a
        href="/new"
        style={{
          display: "inline-block",
          marginTop: 20,
          padding: "10px 16px",
          border: "1px solid #ccc",
          borderRadius: 10,
          textDecoration: "none"
        }}
      >
        ＋ 新しく書く
      </a>
    </main>
  );
}

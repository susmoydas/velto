'use client';
export default function NotFound() {
  return (
    <section className="page nf fade">
      <span className="hanko nf__stamp">無</span>
      <h1>404</h1>
      <p>This page drifted away like a cloud. Let’s go back.</p>
      <a className="cta" href="#">
        Back home →
      </a>
    </section>
  );
}

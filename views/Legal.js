'use client';
const T = { privacy: 'Privacy Policy', cookie: 'Cookie Policy', terms: 'Terms', company: 'Company' };
export default function Legal({ p }) {
  return (
    <section className="legalpg fade">
      {p === 'company' ? (
        <>
          <h1>Company</h1>
          <dl className="co">
            {[
              ['Name', 'velto Inc.'],
              ['Founded', '2021'],
              ['Founder', 'Aiko Tanabe'],
              ['Address', 'Kyoto, Japan'],
              ['Business', 'Brand identity, campaigns, web & interactive'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <>
          <h1>{T[p] || T.privacy}</h1>
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <h2>Article {i}</h2>
              <p>
                velto respects your privacy. This placeholder text describes how information is collected, used and
                protected when you use this website. Replace it with your own policy before going live.
              </p>
            </div>
          ))}
        </>
      )}
    </section>
  );
}

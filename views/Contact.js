'use client';
import { useState } from 'react';
import { studio } from '../components/data';
import { sound } from '../components/sound';
const TOPICS = ['Branding', 'Website', 'Packaging', 'Other'];
export default function Contact() {
  const [sent, setSent] = useState(false); const [d, setD] = useState({ topic: 'Branding' });
  const set = k => e => setD({ ...d, [k]: e.target.value });
  return (
    <section className="contact fade">
      <header className="pg-head"><h1>Contact <small className="jp">お問い合わせ</small></h1><p>Tell us about your idea — even a rough one. Consultations and estimates are free, and we reply within two working days.</p></header>
      <div className="ct2">
        <div className="ct2__info">
          <span className="lbl">Write to us</span>
          <a className="ct2__mail" href={`mailto:${studio.email}`} onMouseEnter={() => sound.blip(620)}>{studio.email}</a>
          <dl>{[['Tel', studio.phone], ['Studio', studio.address], ['Hours', 'Weekdays 10:00 – 19:00 JST']].map(([k, v]) => <div key={k}><dt className="lbl">{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        {!sent ? (
          <form className="ct2__form" onSubmit={e => { e.preventDefault(); sound.blip(880, 0.2); setSent(true); }}>
            <div className="ct2__topics"><span className="lbl">I’m interested in</span>
              <div>{TOPICS.map(t => <button type="button" key={t} className={d.topic === t ? 'on' : ''} onClick={() => { setD({ ...d, topic: t }); sound.blip(700, 0.05, 0.04); }}>{t}</button>)}</div></div>
            <div className="ct2__row">
              <label><span className="lbl">Name *</span><input required value={d.name || ''} onChange={set('name')} /></label>
              <label><span className="lbl">Email *</span><input required type="email" value={d.email || ''} onChange={set('email')} /></label>
            </div>
            <label><span className="lbl">Company</span><input value={d.company || ''} onChange={set('company')} /></label>
            <label><span className="lbl">Message *</span><textarea required rows={4} value={d.msg || ''} onChange={set('msg')} /></label>
            <label className="ct2__agree"><input type="checkbox" required /><span>I agree to the <a className="ul" href="#legal-privacy">privacy policy</a>.</span></label>
            <button className="ct2__send" data-cursor="Send">Send message <span className="jp">送信</span></button>
          </form>
        ) : (
          <div className="ct2__done"><span className="jp">ありがとう</span><p>Thank you{d.name ? `, ${d.name.split(' ')[0]}` : ''}. We’ll be in touch soon.</p><span className="lbl">Demo form — connect an email service before launch.</span></div>
        )}
      </div>
    </section>
  );
}

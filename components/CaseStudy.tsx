'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CaseStudy as CaseStudyData } from '@/types/project';

const label: React.CSSProperties = {
  fontSize: '13px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  opacity: 0.4,
  display: 'block',
  marginBottom: '14px',
};

const body: React.CSSProperties = {
  fontSize: '18px',
  lineHeight: 1.6,
  opacity: 0.8,
  margin: 0,
};

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="case-row">
      <span style={label} className="case-row-label">{title}</span>
      <div className="case-row-body">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {items.map((item, i) => (
        <li key={i} style={{ ...body, display: 'flex', gap: '16px' }}>
          <span style={{ opacity: 0.4, fontSize: '13px', paddingTop: '5px', minWidth: '20px' }}>{String(i + 1).padStart(2, '0')}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  // Portrait screenshots would be cropped to an unreadable strip by `cover`;
  // letterbox them inside the 16:9 frame instead.
  const [portrait, setPortrait] = useState(false);
  return (
    <figure style={{ margin: 0 }}>
      <div className="case-figure" style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: '1.2vw', overflow: 'hidden', background: '#111' }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 1100px"
          style={{ objectFit: portrait ? 'contain' : 'cover' }}
          onLoad={(e) => {
            const img = e.currentTarget;
            setPortrait(img.naturalHeight > img.naturalWidth);
          }}
        />
      </div>
      {caption && (
        <figcaption style={{ fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.4, marginTop: '12px' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function CaseStudy({ data, title }: { data: CaseStudyData; title: string }) {
  const [first, ...rest] = data.images;
  return (
    <section
      id="case-study"
      className="case-study text-white"
      style={{ fontFamily: 'Helvetica, Arial, sans-serif', padding: '120px 60px 140px', maxWidth: '1220px', margin: '0 auto' }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '20px', marginBottom: '64px' }}>
        <h2 style={{ fontSize: '2.4vw', margin: 0, fontWeight: 400, textTransform: 'uppercase', lineHeight: 1 }} className="case-title">Case study</h2>
        <span style={{ ...label, marginBottom: 0 }}>{title}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
        <Row title="The problem"><p style={body}>{data.problem}</p></Row>
        <Row title="My role"><p style={body}>{data.role}</p></Row>
        {first && <Figure {...first} />}
        <Row title="Design"><List items={data.design} /></Row>
        {rest[0] && <Figure {...rest[0]} />}
        <Row title="Engineering"><List items={data.engineering} /></Row>
        {rest.length > 1 && (
          <div className="case-grid" style={{ display: 'grid', gridTemplateColumns: rest.length > 2 ? '1fr 1fr' : '1fr', gap: '32px' }}>
            {rest.slice(1).map((img) => <Figure key={img.src} {...img} />)}
          </div>
        )}
        <Row title="Outcome"><List items={data.outcome} /></Row>
        {data.links && data.links.length > 0 && (
          <Row title="See it live">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
              {data.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white uppercase"
                  style={{ fontSize: '15px', letterSpacing: '0.12em', opacity: 0.7, cursor: 'none', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '4px' }}
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </Row>
        )}
      </div>
    </section>
  );
}

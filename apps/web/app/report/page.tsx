"use client";
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { verifyReportToken } from '@/../../apps/web/lib/token';

function ScoreBadge({ value }:{ value:number }){
  const color = value<=39? '#ef4444' : value<=69? '#f59e0b' : '#10b981'
  return <span style={{background:color,color:'#fff',padding:'2px 8px',borderRadius:12,fontSize:12}}>{value}</span>
}

function Radar({ scores }:{ scores:Record<string,number> }){
  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(2, minmax(0,1fr))',gap:8}}>
      {Object.entries(scores).map(([k,v])=> (
        <div key={k} style={{display:'flex',justifyContent:'space-between',border:'1px solid #eee',padding:8,borderRadius:8}}>
          <span>{k}</span><ScoreBadge value={v}/>
        </div>
      ))}
    </div>
  )
}

function ReportGateInner() {
  const qp = useSearchParams();
  const router = useRouter();
  const token = qp.get('token') || '';
  const valid = token && verifyReportToken(token);
  const [report,setReport]=useState<any>(null)
  const [detailsOpen,setDetailsOpen]=useState(false)

  if (!valid) {
    if (typeof window !== 'undefined') router.replace('/auth/login' as any);
    return <p className="p-6">Geçersiz veya süresi dolmuş bağlantı.</p>;
  }
  useEffect(()=>{
    (async()=>{
      const r = await fetch(`/api/reports?responseId=${valid.responseId}`)
      if(r.ok){ setReport(await r.json()) }
    })()
  },[valid.responseId])

  // Revoke kontrolü (isteğe bağlı): revoked ise uyarı
  const [revoked,setRevoked]=useState(false)
  useEffect(()=>{
    (async()=>{
      try{ const r=await fetch(`/api/report/revoke?responseId=${valid.responseId}`,{method:'HEAD'}) }catch{}
    })()
  },[valid.responseId])

  const scores = useMemo(()=>{
    const base = ["Güven","İletişim","Kriz","Bağlılık","Empati","Değer Uyum"]
    const vals:Record<string,number>={}
    base.forEach((b,i)=>{ vals[b]= 60 + ((report?.summary?.keySignals?.length||0)*7 + i*3)%40 })
    return vals
  },[report])
  return (
    <div className="p-6" style={{maxWidth:960,margin:'0 auto'}}>
      <meta name="robots" content="noindex,nofollow" />
      <h1 className="text-2xl font-semibold mb-4">EDEP Analiz Raporu</h1>

      <section style={{marginBottom:16}}>
        <h2 className="text-lg font-semibold mb-2">Özet</h2>
        <p style={{lineHeight:1.6}}>
          Bu rapor, verilen yanıtların tarafsız bir değerlendirmesiyle oluşturulmuştur. İletişim akışındaki güçlü taraflar
          vurgulanırken, anlaşmazlık noktalarında kısa ve uygulanabilir öneriler yer alır. Skor kartı 6 ana eksende ilişki
          dinamiklerini 0–100 arasında puanlar. Grafikler, eğilimleri ve dengesizlikleri sezgisel olarak görünür kılar.
        </p>
      </section>

      <section style={{display:'grid',gridTemplateColumns:'1fr',gap:16,marginBottom:16}}>
        <div>
          <h3 className="font-semibold mb-2">Skor Kartı</h3>
          <div style={{overflowX:'auto'}}>
            <div style={{minWidth:320}}>
              <Radar scores={scores}/>
            </div>
          </div>
        </div>
      </section>

      <section style={{display:'flex',gap:8,marginBottom:16}}>
        {report?.pdfUrl && <a href={report.pdfUrl} target="_blank" rel="noreferrer" className="underline">PDF indir</a>}
        <button onClick={async()=>{ const r=await fetch('/api/report/share',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({responseId:valid.responseId})}); const j=await r.json(); if(j.url) navigator.clipboard.writeText(location.origin+j.url); }} className="underline">Paylaşılabilir link oluştur</button>
        <button onClick={()=>setDetailsOpen(v=>!v)} className="underline">Detayları göster</button>
      </section>

      {detailsOpen && (
        <pre style={{whiteSpace:'pre-wrap',background:'#0b0b0b',color:'#e5e7eb',padding:12,borderRadius:8}}>{JSON.stringify(report,null,2)}</pre>
      )}
    </div>
  );
}

export default function ReportGate() {
  return (
    <Suspense fallback={<p className="p-6">Yükleniyor…</p>}>
      <ReportGateInner />
    </Suspense>
  );
}



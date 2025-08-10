"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function TestPage(){
  const [loading,setLoading]=useState(true)
  const [qid,setQid]=useState<string>('')
  const [responseId,setResponseId]=useState<string>('')
  const [jobId,setJobId]=useState<string>('')
  const [report,setReport]=useState<any>(null)
  const router=useRouter()
  useEffect(()=>{
    (async()=>{
      try{
        const res=await fetch('/api/questions?code=intro-100')
        const data=await res.json()
        setQid(data?.questionnaire?.id||'')
      }finally{setLoading(false)}
    })()
  },[])

  async function submitMock(){
    const answers:any={}
    for(let i=1;i<=100;i++){ answers[`q${i}`]=Math.ceil(Math.random()*5) }
    const r1=await fetch('/api/responses',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({questionnaireId:qid,answers})})
    const j1=await r1.json()
    setResponseId(j1.responseId)
    const r2=await fetch('/api/analysis',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({responseId:j1.responseId})})
    const j2=await r2.json()
    setJobId(j2.jobId)
    alert(`Analiz kuyruğa alındı: job=${j2.jobId}`)
    // Opsiyonel kısa polling (max 20 sn)
    const started=Date.now()
    const timer=setInterval(async()=>{
      if(!j1.responseId) return
      const r=await fetch(`/api/reports?responseId=${j1.responseId}`)
      if(r.ok){ const data=await r.json(); setReport(data); clearInterval(timer) }
      if(Date.now()-started>20000) clearInterval(timer)
    },2000)
  }

  async function fetchReport(){
    if(!responseId) return
    const r=await fetch(`/api/reports?responseId=${responseId}`)
    if(r.ok){ setReport(await r.json()) } else { setReport({error: await r.text()}) }
  }

  if(loading) return <div style={{padding:20}}>Yükleniyor…</div>
  if(!qid) return <div style={{padding:20}}>Anket bulunamadı.</div>
  return (
    <div style={{padding:20}}>
      <h1>Intro-100 Test</h1>
      <p>Hızlı deneme: 100 sahte cevap gönder ve analizi başlat.</p>
      <button onClick={submitMock} style={{padding:'10px 16px',border:'1px solid #ccc'}}>Gönder ve Analizi Başlat</button>
      {responseId && (
        <div style={{marginTop:16}}>
          <div><b>responseId:</b> <code>{responseId}</code></div>
          {jobId && <div><b>jobId:</b> <code>{jobId}</code></div>}
          <button onClick={fetchReport} style={{marginTop:8,padding:'8px 12px',border:'1px solid #ccc'}}>Raporu getir</button>
        </div>
      )}
      {report && (
        <div style={{marginTop:16}}>
          <h3>Rapor</h3>
          {report.pdfUrl ? (
            <div>
              <a href={report.pdfUrl} target="_blank" rel="noreferrer">PDF’i aç</a>
              <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(report,null,2)}</pre>
            </div>
          ) : (
            <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(report,null,2)}</pre>
          )}
        </div>
      )}
    </div>
  )
}



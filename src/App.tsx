import { useState, type ReactNode } from 'react'
import './App.css'
import prescriptionPdf from './assets/document/F6EBY9-FULL.pdf'

const BrandMark = () => (
  <svg className="brand-svg" width="38" height="38" viewBox="0 0 38 38" role="img" aria-label="Memed">
    <circle cx="19" cy="19" r="19" fill="#6256d9" />
    <path
      d="M9.5 24.9V13.8c0-1.15.92-2.08 2.07-2.08 1.08 0 1.8.55 2.38 1.42l5.05 7.38 5.05-7.38c.58-.87 1.3-1.42 2.38-1.42 1.15 0 2.07.93 2.07 2.08v11.1c0 1.15-.92 2.08-2.07 2.08-1.15 0-2.08-.93-2.08-2.08v-6.02l-3.35 4.85c-.38.56-.97.87-1.9.87-.94 0-1.53-.31-1.91-.87l-3.35-4.85v6.02c0 1.15-.93 2.08-2.08 2.08-1.15 0-2.07-.93-2.07-2.08Z"
      fill="#fff"
    />
  </svg>
)

const Icon = ({ name, size = 20 }: { name: 'heart' | 'help' | 'copy' | 'eye' | 'download' | 'receipt' | 'lock' | 'close'; size?: number }) => {
  const paths: Record<typeof name, ReactNode> = {
    heart: <path d="M12 21s-7.2-4.35-9.45-8.3C.15 8.45 2.65 4 7.2 4c2.1 0 3.55 1.1 4.8 2.65C13.25 5.1 14.7 4 16.8 4c4.55 0 7.05 4.45 4.65 8.7C19.2 16.65 12 21 12 21Z" fill="currentColor" stroke="none"/>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 3.9 1.88c-.8.55-1.6 1.12-1.6 2.62"/><path d="M12 17h.01"/></>,
    copy: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    eye: <><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M12 11v5"/></>,
    download: <><path d="M12 3v12"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M5 21h14"/></>,
    receipt: <><path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21V3Z"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    close: <><path d="M6 6l12 12M18 6 6 18"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyCode = async () => {
    await navigator.clipboard?.writeText('F6EBY9')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const downloadPrescription = async () => {
    const response = await fetch(prescriptionPdf)
    const pdfBlob = await response.blob()
    const downloadUrl = URL.createObjectURL(pdfBlob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = 'F6EBY9-FULL.pdf'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark" aria-label="Memed">
          <BrandMark />
        </div>
        <button className="help-button" aria-label="Abrir chat de ajuda"><Icon name="help" size={23} /></button>
      </header>

      <div className="content">
        <section className="prescriber-card">
          <div className="prescriber">
            <p>Receita enviada por</p>
            <strong>Dra. Vanessa Serrano Bezerra</strong>
          </div>
          <button className="code-button" onClick={copyCode} aria-label="Copiar código da receita">
            <span>Código da receita: <b>F6EBY9</b></span>
            <Icon name="copy" size={19} />
            {copied && <small className="copied">Copiado!</small>}
          </button>
          <div className="header-actions">
            <button className="outline-button" onClick={() => setDetailsOpen(true)}><Icon name="eye" size={19} /> Ver detalhes</button>
            <a className="download-primary" href={prescriptionPdf} onClick={(event) => { event.preventDefault(); void downloadPrescription() }}><Icon name="download" size={19} /> Baixar receita</a>
          </div>
        </section>

        <main>
          <section className="items-section">
            <h1>Itens da sua receita</h1>
            <article className="medicine-card">
              <div className="medicine-head">
                <div className="medicine-image" aria-label="Imagem do medicamento">
                  <div className="medicine-box"><i /><span /><b>10mg</b></div>
                </div>
                <div className="medicine-name">
                  <h2>Ritalina 10mg, Comprimido (60un)</h2>
                  <p>Cloridrato de metilfenidato 10mg</p>
                </div>
              </div>
              <div className="dose">Tomar 1 comprimido, via oral, 1 vez ao dia</div>
              <div className="quantity"><span>Quantidade</span><strong>1 embalagem</strong></div>
            </article>
          </section>

          <section className="purchase-card">
            <h2>Mostre o QR code ou código de barras e compre sem precisar imprimir sua receita</h2>
            <p>Código da receita: <b>F6EBY9</b></p>

            <div className="codes">
              <div className="code-box">
                <div className="qr" aria-label="QR code da receita"><img src={`${import.meta.env.BASE_URL}qr-prescricao.svg`} alt="QR Code da receita" /></div>
                <strong>QR Code</strong>
              </div>
              <div className="code-box">
                <div className="barcode" aria-label="Código de barras">
                  {Array.from({ length: 44 }, (_, i) => <i key={i} style={{ width: `${i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 1}px` }} />)}
                </div>
                <strong>Código de barras</strong>
              </div>
            </div>

            <a className="download-full" href={prescriptionPdf} onClick={(event) => { event.preventDefault(); void downloadPrescription() }}><Icon name="download" size={20} /> Baixar receita</a>
          </section>
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Navegação">
        <button className="active"><Icon name="receipt" size={23} /><span>Receita</span></button>
        <button><Icon name="lock" size={21} /><span>Privacidade</span></button>
      </nav>

      {detailsOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDetailsOpen(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-label="Detalhes da receita" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setDetailsOpen(false)} aria-label="Fechar"><Icon name="close" /></button>
            <h2>Detalhes da receita</h2>
            <dl>
              <div><dt>Paciente</dt><dd>João da Silva</dd></div>
              <div><dt>Profissional</dt><dd>Dra. Vanessa Serrano Bezerra</dd></div>
              <div><dt>CRM</dt><dd>CRM 12345</dd></div>
              <div><dt>Código</dt><dd>F6EBY9</dd></div>
              <div><dt>Emissão</dt><dd>04/12/2026</dd></div>
            </dl>
          </section>
        </div>
      )}
    </div>
  )
}

export default App

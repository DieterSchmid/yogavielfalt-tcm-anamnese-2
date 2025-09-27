import 'dotenv/config'
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import nodemailer from 'nodemailer'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(express.json({ limit: '2mb' }))

// Serve built app
app.use(express.static(path.join(__dirname, 'dist')))

// Email transport via SMTP
const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  SMTP_SECURE, // 'true' or 'false'
  MAIL_FROM,
  MAIL_TO,
} = process.env

let transporter = null
if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS){
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: (SMTP_SECURE === 'true'),
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
}

// Health
app.get('/api/health', (req,res)=> res.json({ ok: true }))

app.post('/api/send-report', async (req, res) => {
  try {
    if (!transporter) {
      return res.status(500).send('Mail-Transport ist nicht konfiguriert. Bitte SMTP_* Variablen setzen.')
    }
    const { patient, answers, report, markdown } = req.body || {}
    const subject = `Auswertung Ernährungsanamnese – ${patient?.vorname || 'Patient'}`
    const text = markdown || JSON.stringify({ patient, answers, report }, null, 2)

    const info = await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: MAIL_TO || SMTP_USER,
      subject,
      text,
    })

    res.json({ ok: true, messageId: info.messageId })
  } catch (e) {
    res.status(500).send(String(e))
  }
})

// Fallback to SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log('Server listening on port', PORT)
})

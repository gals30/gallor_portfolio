import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AboutPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>About Me</h1>
        <p>Hi! I'm <strong>Marian B. Gallor</strong>, a passionate student who loves designing</p>
        <p>I love doing paintings and drawing also i love designing</p>
      </main>
      <FooterPage />
    </div>
  )
}

export default AboutPage
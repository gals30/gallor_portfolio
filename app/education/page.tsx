import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function EducationPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Educational Background</h1>
        <ul>
          <li>
            <strong>College:</strong> Dalubhasaan ng lungsod ng san pablo
            <br />
            Bachelor of Science in Information Technology
            <br />
            2026 – Present
          </li>
          <li style={{ marginTop: '20px' }}>
            <strong>Senior High School:</strong> San Jose Integrated High School
            <br />
            2020 – 2022
          </li>
          <li style={{ marginTop: '20px' }}>
            <strong>Junior High School:</strong> San Jose Integrated High School
            <br />
            2016 – 2020
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default EducationPage
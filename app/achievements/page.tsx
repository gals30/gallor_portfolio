import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AchievementsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Achievements & Awards</h1>
        <ul>
          <li>
            <strong>Academic Excellence Award</strong> – san jose integrated high school, 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Academic Excellence Award</strong> – san jose integrated high school, 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Achievement 3</strong> – Description here, Year
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default AchievementsPage
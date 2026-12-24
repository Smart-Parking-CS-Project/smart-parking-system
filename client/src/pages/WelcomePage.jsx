import Header from '../components/Header'
import HeroCard from '../components/HeroCard'

// הדף הראשי: לוגו + כרטיס כניסה, ממורכזים במסך
export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-100 px-6 py-8">
      <div className="mx-auto w-full max-w-xl">
        <Header />

        <main className="mt-8">
          <HeroCard onEnter={() => console.log('בהמשך: מעבר למפת החניונים')} />
        </main>
      </div>
    </div>
  )
}

import Header from "./components/Header"
import Hero from "./components/Hero"
import CompetitionsEvents from "./components/CompetitionsEvents"
import PathToLeague from "./components/PathToLeague"
import WhatIsBotleague from "./components/WhatIsBotleague"
import Categories from "./components/Categories"
import CompetitionDisciplines from "./components/CompetitionDisciplines"
import LeagueAdvantage from "./components/LeagueAdvantage"
import JoinEcosystem from "./components/JoinEcosystem"
import Sponsors from "./components/Sponsors"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <CompetitionsEvents />
        <PathToLeague />
        <WhatIsBotleague />
        <Categories />
        <CompetitionDisciplines />
        <LeagueAdvantage />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  )
}

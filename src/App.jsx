import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import ZborPregled from './pages/pjevackiAnsambli/ZborPregled'
import ZborNovi from './pages/pjevackiAnsambli/ZborNovi'
import ZborPromjena from './pages/pjevackiAnsambli/ZborPromjena'
import ProjektiPregled from './pages/projekti/ProjektiPregled'
import ProjektNovi from './pages/projekti/ProjektNovi'
import ProjektPromjena from './pages/projekti/ProjektPromjena'
import Home from './pages/Home'

function App() {
  return (
    <Container>
      <Izbornik />
      <Container className='app'>
        <Routes>
          <Route path={RouteNames.HOME} element={<Home />} />
          <Route path={RouteNames.ZBOROVI} element={<ZborPregled />} />
          <Route path={RouteNames.ZBOROVI_NOVI} element={<ZborNovi />} />
          <Route path={RouteNames.ZBOROVI_PROMJENA} element={<ZborPromjena />} />
          <Route path={RouteNames.PROJEKTI} element={<ProjektiPregled />} />
          <Route path={RouteNames.PROJEKTI_NOVI} element={<ProjektNovi />} />
          <Route path={RouteNames.PROJEKTI_PROMJENA} element={<ProjektPromjena />} />
        </Routes>
      </Container>
      <hr />
      &copy; HPD Lipa | Tin Buhin
    </Container>
  )
}

export default App

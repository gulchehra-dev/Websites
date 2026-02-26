import Footer from "../components/footer/footer"
import { Header } from "../components/header/header"
 import Websites from "../components/HomeComponents/Websites"
import Welcoming from "../components/HomeComponents/Welcoming"

const Home = () => {
  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'var(--home-bg)'
        }}
      >
        <Header/>
        <Welcoming/>
        <Websites/>
      </div>
      <Footer/>
    </>
  )
}

export default Home
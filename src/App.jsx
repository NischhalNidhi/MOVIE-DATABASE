import Header from "./components/Header"
import Footer from "./components/Footer"
import Button from "./components/Button"
import Drawersidebar from "./components/Drawersidebar"

function App() {
  return (
    <>
      <Header />
      <div className=' flex h-[85vh] items-centerjustify-center'>
        <Button />
      </div>
      <Footer />
    </>
  )
}

export default App
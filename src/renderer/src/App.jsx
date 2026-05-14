import Versions from './components/Versions'
import electronLogo from './assets/electron.svg'
import Login from './Page/Login'
function App() {
  const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  return (
    <>
    <Login></Login>
    </>
  )
}

export default App

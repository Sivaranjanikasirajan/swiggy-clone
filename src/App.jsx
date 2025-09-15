import{BrowserRouter,Routes,Route}from'react-router-dom'
import Home from './components/home'
import Corporate from './components/style/swiggy-corporate'
import Partner from './components/partner'
import App_page from './components/get in app'

function App() {
  return (
    <div>

        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/corporate' element={<Corporate/>}/>
            <Route path='/partner' element={<Partner/>}/>
            <Route path='/app' element={<App_page/>}/>
            
            
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
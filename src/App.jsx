import{BrowserRouter,Routes,Route}from'react-router-dom'
import Home from './components/home'
import Corporate from './components/style/swiggy-corporate'

function App() {
  return (
    <div>

        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
            
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
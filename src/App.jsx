import { useState, useEffect } from 'react'
import Header from './components/Header'
import { initialRovers } from './data/rovers'
import Kpi from './components/Kpi'
import Dashboard from './components/Dashboard'
import Fleet from './components/Fleet'
import './App.css'
import Alerts from './components/Alerts'
import RoverCRUD from './components/RoverCRUD'


function App() {

  const [rovers, setRovers] = useState(initialRovers);

     // Simulate rover telemetry
    useEffect(() => {
      const timer = setInterval(() => {
          setRovers(previousRovers => {
              return previousRovers.map(rover => ({
                  ...rover,
                  battery: Math.round((Math.max(0, rover.battery - Math.random() * 0.2) + Number.EPSILON) * 100) / 100,
                  temperature: Math.round((rover.temperature + (Math.random() - 0.5) * 0.5 + Number.EPSILON) * 100) / 100
                }));
          });
      }, 2000);

      // Cleanup interval
      return () => clearInterval(timer);

    }, []);

    

  
  return (
    <>
      <Header></Header>
      <main className='page'>
         
          <>

              <Kpi rovers={rovers}></Kpi>
              <Dashboard></Dashboard>
              <Fleet rovers={rovers}></Fleet>  
              <Alerts rovers={rovers}></Alerts>     
              <RoverCRUD rovers={rovers} setRovers={setRovers}></RoverCRUD>      
          </>

         
      </main>

      <footer>
        &copy; 2026 NETRA  All Rights Reserved by Dr.Velmurugan A K
   </footer>
    </>
  )
}

export default App
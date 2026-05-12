import React from 'react'
import Mainslogun from '../components/Mainslogun'
import Mainmenu from '../components/Mainmenu'
import Reveiwe from '../components/Reveiwe'


const App = () => {
  return (
    <>   
 <div className="bg-[url('/src/assets/photos/mainbg.png')] bg-cover bg-center w-full min-h-screen">
  <Mainslogun/>
  <Mainmenu/>
  <Reveiwe />
 </div>
    </>
  )
}

export default App
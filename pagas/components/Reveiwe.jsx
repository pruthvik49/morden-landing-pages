import React from 'react'
import goldbar from '../src/assets/photos/gold_divider.svg'
import janamodel from '../src/assets/photos/janamodel.jpg'
const Reveiwe = () => {
  return (
        <>
        {/* <div>
           <img src={goldbar} alt="" />
         </div>  */}
     <div id='main' className='text-white my-20 mx-3 rounded-2xl flex justify-between border allborder '>
    <div className='bebas-neue-regular p-5 w-[55%]'>
        <h1 className='text-6xl '> Juice was so refreshinnn </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore quos deserunt nostrum. Tempora minima quisquam velit id, dolor hic voluptatum nobis accusamus exercitationem dolores expedita assumenda provident impedit dicta nam animi nihil voluptas iure cupiditate possimus. Incidunt, iusto! Eos, ut aut provident placeat soluta perspiciatis maxime eius nihil ipsa laudantium!</p>
    </div>
    <div className="bg-cover bg-center w-96 m-3 rounded-2xl h-120" style={{ backgroundImage: `url(${janamodel})` }}>
    </div>
   </div> 
   </>
  )
}

export default Reveiwe
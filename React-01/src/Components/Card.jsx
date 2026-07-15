import React from 'react'
import { ArrowRight } from 'lucide-react'

function Card(data) {
  return (
    <>
     <div className="card">
        <div className="img-box">
          <img src="https://i.pinimg.com/736x/ec/fe/fc/ecfefc03145dd372c7e15ed01b8718dc.jpg" alt="" />
        </div>
        <div className="content-box">
          <div className="skills">
            <span>React</span>
            <span>Wordpress</span>
            <span>CMS</span>
          </div>
          <div className="title">
            <h3>My Portfolio</h3>
          </div>
          <div className="desc">
            Hi, here's my portfolio website. 
          </div>
          <div className="btn-box">
             <button>View More <ArrowRight /></button>
          </div>
        </div>
     </div>
    </>
  )
}

export default Card
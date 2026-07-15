import React from 'react';
import { ArrowRight } from 'lucide-react';

function Card({ img, title, desc, skills }) {
  return (
    <div className="card">
      <div className="img-box">
        <img src={img} alt={title} />
      </div>

      <div className="content-box">
        <div className="skills">
          {skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>

        <div className="title">
          <h3>{title}</h3>
        </div>

        <div className="desc">
          {desc}
        </div>

        <div className="btn-box">
          <button>
            View More <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
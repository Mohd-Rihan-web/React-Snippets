import React from 'react'
import Card from '../Components/Card';

function CardInfo() {

   const data = [
    {
      img:"https://i.pinimg.com/736x/ec/fe/fc/ecfefc03145dd372c7e15ed01b8718dc.jpg",
      title: "My Portfolio",
      desc: "Hi, here's my portfolio website.",
      skills: ["React", "Wordpress", "CMS"],
    },
    {
      img:"https://i.pinimg.com/1200x/1f/47/42/1f47423e6b7507580a4491ff3ebfa47e.jpg",
      title: "React App",
      desc: "Hi, here's my react app website.",
      skills: ["React", "Node.js", "Express"],
    },
      {
      img:"https://i.pinimg.com/736x/f1/17/e9/f117e975059366f10d422e535c8940f6.jpg",
      title: "Bthrust",
      desc: "Hi, here's my WP project i've wroked on.",
      skills: ["CMS", "Wordpress", "Flexible Content"],
    },
    {
      img:"https://i.pinimg.com/736x/ec/9f/6b/ec9f6b75b78ed140a44820f1f3def49f.jpg",
      title: "Zifto",
      desc: "It's a service based website, Built on Wordpress CMS.",
      skills: ["WordPress", "WP Bakery", "PHP"],
    },
     {
      img:"https://i.pinimg.com/736x/65/b1/98/65b19867905194d55faae49d29a1b9fb.jpg",
      title: "Bthrust",
      desc: "Hi, here's my WP project i've wroked on.",
      skills: ["CMS", "Wordpress", "Flexible Content"],
    },
    {
      img:"https://i.pinimg.com/736x/af/e1/c0/afe1c0ffa8704ff20c270fcdd75d5112.jpg",
      title: "Zifto",
      desc: "It's a service based website, Built on Wordpress CMS.",
      skills: ["WordPress", "WP Bakery", "PHP"],
    }
];


  return (
    <>
    {data.map((item, index) => {
     return <Card  key={index} img={item.img} title={item.title} desc={item.desc} skills={item.skills} />
    })
}
    </>
  )
}
export default CardInfo
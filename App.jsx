import { useState,useEffect } from 'react'
//import heroImg from './assets/hero.png'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
import './App.css'
import  Code from "./Code.jpg";
import Code2 from "./Code2.jpg"
import Code3 from "./Code3.png"
import email from "./email.png"
import image from "./image.png"
import img from "./img.png"
import insta from "./insta.png"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
function App() {
  const [ count, setCount ] = useState(false)
  
  useEffect(()=>{
    if(count===true){
      document.getElementById("men").classList.toggle('togg')
    }
    
    //alert(document.getElementById("men"))
    setCount(false)
  },[count])
  return (
    <>
      <div className="container">
        <div className="head">
          <h1>Bendobio</h1>
          <div className="submenu">
          <button className="menu" onClick={()=>setCount(true)}>☰</button>
          
          </div>
          
        </div>
        
        <ul id="men">
          
            <p>contactez-nous</p>
            <li><a href="https://github.com/bendobio10-design">github</a></li>
            <li><a href="https://www.linkedin.com/in/bendobio-undefined-b8b171453?utm_source=share_via&utm_content=profile&utm_medium=member_android">linkedin</a></li>
            <li><a href="mailto:bendobio10@gmail.com">email</a></li>
            <li><a href="https://www.instagram.com/bendobio?cnvx=dnZydDBqajdxYTYx">instagram</a></li>
            
          </ul>
        
      <div className="header">
        <div className="profil">
        <img src={Code3} className="profile"></img>
        </div>
      <h3>bien venu dans benimer groups</h3>
      </div>
      <div className="center">
        <div className="mar">
        Développeur Web Front-End

Je suis un développeur Web Front-End passionné par la création de sites Web modernes, responsives et interactifs. Je conçois des interfaces élégantes, accessibles et adaptées à tous les appareils (mobile, tablette et ordinateur).

Je travaille
avec les technologies HTML5, CSS3, JavaScript, React.js et Vue.js pour transformer des idées en expériences numériques modernes.

Mon objectif est de créer des sites Web perlformants, avec un design attractif, une navigation fluide et une excellente expérience utilisateur.



Mes compétences :


- HTML5 et CSS3
- JavaScript
- Bootstrap
- React.js
- Vue.js
- Responsive Design
- Git et GitHub

Ma vision : apprendre continuellement, développer mes compétences et créer des solutions Web innovantes.
       <div className="centero">
         <div id="spaner" className="col-10 col-md-6 col-lg-4 col-xl-3">
        <span className="col-1"> Html</span><span className="col-1">css</span><span className="col-1">javascript</span>
           <br></br><br></br><span className="col-1">react</span><span className="col-1">vue.js</span> 
         </div>
       </div> 
        <button id="butt">voir les projet</button>
        </div>
      </div>
        <div className="photo" >
          
          
        </div>
        <div className="contact"><h1> Contacter-Nous:</h1></div>
        <div className="footer">
         <a href="https://github.com/bendobio10-design"><img src={img}></img></a> <a href="https://www.linkedin.com/in/bendobio-undefined-b8b171453?utm_source=share_via&utm_content=profile&utm_medium=member_android"><img src={image}></img></a> <a href="https://www.instagram.com/bendobio?cnvx=dnZydDBqajdxYTYx"><img src={insta}></img></a><a href="mailto:bendobio10@gmail.com"><img src={email} id="email"></img></a>
        </div>
      </div>
      <div className="copy">
      <footer>
  <p>&copy; 2026 benimer groups <br></br> Tous droits réservés.</p>
</footer>
      </div>
      
    </>
  )
}

export default App


import { HashLink } from "react-router-hash-link"
export const HomeHero = () => {
  const text = "Pranav Jain"
  return (
    <section id="home" className="min-h-screen flex items-center md:px-10 px-5 py-5 gradient shadow-xl" >
    
<div className="container mx-auto flex flex-col items-center gap-8">
  <div className="text-center"> 
  <p className="font-mono text-[#d8f36a] text-base md:text-lg font-medium">Ex-GitLab backend engineer · Ruby on Rails, Source Code team</p>
      <div className=" glitch-wrapper">
          <div className="glitch after:content-[attr(data-glitch)] before:content-[attr(data-glitch)]" data-glitch ={text}>{text}</div>

      </div>
  </div>
 
<p className="text-slate-50 text-xl font-medium">I build AI agents and LLM pipelines, and the evals that decide what ships.</p>

<button className="rounded-xl bg-slate-50 px-5 py-3 text-base  font-medium text-slate-700 transition duration-200 hover:bg-slate-200 active:bg-brand-700"><HashLink smooth to="/#project">Projects</HashLink> </button>
</div>


       
    
    
    
    </section>
  )
}

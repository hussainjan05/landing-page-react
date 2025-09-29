import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import  Navbar  from './components/Navbar';
import Heropage from './components/Heropage';
import Cards from './components/Cards';
import About from './components/About';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Testimonials from './components/Testimonials';
import MeetTheTeam from './components/MeetTheTeam';
import ContactForm from './components/ContactForm';




function App() {
  return (
    <>
  <Navbar />
  <Heropage />
<section className="second-part">
  
  <div className="sec2">
    <h1>features</h1>
  </div>

  <div className="secpart">
    <Cards icon = {<i class="bi bi-chat-dots-fill"  style={{ color: "white" }}></i>} />
     <Cards icon ={<i class="bi bi-megaphone-fill" style={{ color: "white" }}></i>} />
      <Cards icon ={<i class="bi bi-people-fill" style={{ color: "white" }}></i>} />
       <Cards icon ={<i class="bi bi-magic" style={{ color: "white" }}></i>} />
  </div>

</section>

<section className="about-page">
    <About />

    
  </section>


  <section className="service">
    <div className="service-heading">
      <h1>OUR <span>SER</span>VICES</h1>
      <br />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos porro pariatur nemo.</p>

    </div>

    <div className="services-cards">
      <Cards icon={<i class="bi bi-wordpress" style={{ color: "white" }}></i>} />
        <Cards  icon={<i class="bi bi-cart-check-fill" style={{ color: "white" }} ></i> } />
          <Cards  icon={ <i class="bi bi-cloud-arrow-down-fill"style={{ color: "white" }} ></i>} />
            <Cards  icon={<i class="bi bi-translate" style={{ color: "white" }}></i>}  />
              <Cards  icon={<i class="bi bi-airplane-engines-fill" style={{ color: "white" }}></i>} />
                <Cards  icon={<i class="bi bi-transparency" style={{ color: "white" }}></i>} />
                  <Cards  icon={ <i class="bi bi-gear-fill" style={{ color: "white" }}></i>} />
                    <Cards  icon={<i class="bi bi-person-workspace"style={{ color: "white" }}></i>}  />
    </div>
  </section>


<section className="gallery">
  <div className="gallery-heading">
    <h1>GA<span>LL</span>ERY</h1>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam repudiandae aperiam atque.</p>
  </div>

  <div className="all-pics">
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/01-large.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/02-small.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/03-large.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/04-small.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/05-large.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/06-small.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/07-small.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/09-small.jpg" alt="" />
    <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/10-small.jpg  " alt="" />
     <img src="https://react-landing-page-template-93ne.vercel.app/img/portfolio/08-small.jpg" alt="" />
  </div>
</section>

<section className="clients">

  <Testimonials />

</section>
  

<MeetTheTeam  />

  
 <section>
  
  <ContactForm />
 </section>

  

    </>
  )
}

export default App

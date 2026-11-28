import './contact-page.css'
import { NewTabLink } from '../utils';

function ContactPage() {
    return (
    <div className='contact-page-container'>
        <div className='header-container'>
            <h1> Contact </h1>
        </div>
        <figure className='figure'>
             <img className='contact-png' alt="" src={require('../resources/img/about-page-sunflowers.webp')} width={900} height={385} decoding="async" />
             <figcaption style={{fontSize:'x-small', textAlign:'right'}}> Photoshop courtesy of <NewTabLink 
                        href='https://groovyboron.com/' 
                        linkedText='Griffin Bates'/>. </figcaption>
        </figure>
        <p> Shoot me an email at kylie.zhang(at)princeton.edu to get in touch.</p>
        <p> You can also reach me at the following (virtual) locations: </p>
        <ul className='contact-links'>
            <li> <NewTabLink href='https://www.linkedin.com/in/kyliez/' 
                             linkedText={<img alt=""
                             src={require('../resources/img/linkedin-official-logo.png')}/>
                             }/>
            </li>
            
            <li> <NewTabLink href='mailto:kylie.zhang@princeton.edu'
                             linkedText={<img alt="Email Kylie"
                             src={require('../resources/img/mail-icon.png')}/>
                             }/> 
            </li>

            <li> <NewTabLink href='https://github.com/skyien-z' 
                             linkedText={<img alt=""
                             src={require('../resources/img/github-mark.png')}/>
                             }/> 
            </li>
        </ul>
        <p> Take care! </p>
    </div>
    )
}

export default ContactPage;

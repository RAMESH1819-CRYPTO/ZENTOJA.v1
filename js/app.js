/* ==========================================
   ZENTOJA Landing Page
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       Smooth Scroll
    =========================== */

    document.querySelectorAll('nav a').forEach(link => {

        link.addEventListener("click", function(e){

            const href = this.getAttribute("href");

            if(href.startsWith("#")){

                e.preventDefault();

                const target = document.querySelector(href);

                if(target){

                    target.scrollIntoView({
                        behavior:"smooth"
                    });

                }

            }

        });

    });

    /* ===========================
       Navbar Shadow
    =========================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 40){

            navbar.style.boxShadow="0 15px 40px rgba(0,0,0,.12)";
            navbar.style.transition=".3s";

        }else{

            navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.05)";

        }

    });

    /* ===========================
       Reveal Animation
    =========================== */

    const revealElements = document.querySelectorAll(
        ".feature-card,.about-left,.about-right,.cta,.footer"
    );

    function reveal(){

        revealElements.forEach(el=>{

            const top = el.getBoundingClientRect().top;

            if(top < window.innerHeight - 120){

                el.classList.add("show");

            }

        });

    }

    window.addEventListener("scroll", reveal);

    reveal();

    /* ===========================
       Hero Buttons
    =========================== */

    const heroStart = document.querySelector(".hero .start-btn");

    if(heroStart){

        heroStart.onclick=()=>{

            window.location.href="register.html";

        }

    }

    const heroDemo=document.querySelector(".hero .login-btn");

    if(heroDemo){

        heroDemo.onclick=()=>{

            alert("Demo video coming soon!");

        }

    }

    /* ===========================
       About Button
    =========================== */

    const learnBtn=document.querySelector(".about .start-btn");

    if(learnBtn){

        learnBtn.onclick=()=>{

            alert("More features will be available soon!");

        }

    }

    /* ===========================
       CTA Buttons
    =========================== */

    const ctaStart=document.querySelector(".cta .start-btn");

    if(ctaStart){

        ctaStart.onclick=()=>{

            window.location.href="register.html";

        }

    }

    const ctaContact=document.querySelector(".cta .login-btn");

    if(ctaContact){

        ctaContact.onclick=()=>{

            window.location.href="#contact";

        }

    }

});
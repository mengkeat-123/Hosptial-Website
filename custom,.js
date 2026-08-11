
document.querySelector('.menu-toggle').addEventListener('click', ()=>{

document.querySelector('.navbar nav').classList.toggle('show');

});

document.querySelectorAll('.accordion-title').forEach(title=>{


    title.addEventListener('click', ()=>{
        const content = title.nextElementSibling;
        content.computedStyleMap.display = content.computedStyleMap.display ==='block' ?'none':'block';

    })
})

const accordianItems =document.querySelectorAll('.accordian-item');

accordianItems.forEach(item=>{
    item.addEventListener('click',()=>{
        accordianItems.forEach(el=>{
            if(el !==item)
                el.classList.remove('active');
        });
            item.classList.toggle('active');
        })
    

    });
   
    const counters= document.querySelectorAll('.counter');
    let counterStarted = false; 
    const startCounters = () => {
         startCounters = () =>{
            counters.forEach(counter => {
                counter.innerText ='0';
                const updateCounter = () => {
                    const target =+counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = target / 100;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.innerText = target;
                    };
                };
                updateCounter();

            })
         }
    } 

    window.addEventListener('scroll', () => {
        
            const counterSection = document.querySelector('.counter-section');
            const sectionTop=counterSection.offsetTop;
             if(!counterStarted && window.scrollY+ window.innerHeight >= sectionTop){
                 startCounters();
                 counterStarted = true;
             }
        
    })
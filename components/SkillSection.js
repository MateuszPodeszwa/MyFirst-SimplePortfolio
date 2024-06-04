class SkillSection
    extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({mode: 'open'});
    }

    connectedCallback() {

        this.shadowRoot.innerHTML = `
            <style>
                .marquee {
                  display: flex;
                  block-size: var(--marquee-item-height);
                  margin-block: var(--marquee-item-height);
                  position: relative;
                  overflow-x: hidden;
                  mask-image: linear-gradient(
                    to right,
                    hsl(0 0% 100% / 0),
                    hsl(0 0% 100% / 1) 20%,
                    hsl(0 0% 100% / 1) 80%,
                    hsl(0 0% 100% / 0)
                  );
                  margin: 40px 20px;
                }
                
                .marquee--8 {
                  --marquee-item-width: 170px;
                  --marquee-item-height: 70px;
                  --marquee-duration: 86s;
                  --marquee-items: 8;
                }
                
                .marquee--3 {
                  --marquee-item-width: 150px;
                  --marquee-item-height: 150px;
                  --marquee-duration: 24s;
                  --marquee-items: 3;
                }
                
                .marquee--6 {
                  --marquee-item-width: 166px;
                  --marquee-item-height: 100px;
                  --marquee-duration: 32s;
                  --marquee-items: 6;
                }
                
                .marquee__item {
                  --marquee-item-offset: max(
                    calc(var(--marquee-item-width) * var(--marquee-items)),
                    calc(100% + var(--marquee-item-width))
                  );
                  --marquee-delay: calc(var(--marquee-duration) / var(--marquee-items) * (var(--marquee-items) - var(--marquee-item-index)) * -1);
                  position: absolute;
                  inset-inline-start: var(--marquee-item-offset);
                  transform: translateX(-50%);
                  animation: go linear var(--marquee-duration) var(--marquee-delay, 0s) infinite;
                }
                
                .marquee__item-reverse {
                  --marquee-item-offset: max(
                    calc(var(--marquee-item-width) * var(--marquee-items)),
                    calc(100% + var(--marquee-item-width))
                  );
                  --marquee-delay: calc(var(--marquee-duration) / var(--marquee-items) * (var(--marquee-items) - var(--marquee-item-index)) * -1);
                  position: absolute;
                  inset-inline-start: var(--marquee-item-offset);
                  transform: translateX(+50%);
                  animation: go-reverse linear var(--marquee-duration) var(--marquee-delay, 0s) infinite !important;
                }
                 
                div.marquee__item {
                background: var(--background-hero-color);
                border-radius: 4px !important; 
                border: 1px solid var(--background-secondary-color);
                width: 120px;
                height: 60px;
                text-align: center;
                display: flex;
                align-items: center;
                justify-content: center;
                
                p { 
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    max-width: 20ch; /* Adjust the value as needed */
                }
                }
                
                .marquee--8 .marquee__item:nth-of-type(1) {
                  --marquee-item-index: 1;
                }
                
                .marquee--8 .marquee__item:nth-of-type(2) {
                  --marquee-item-index: 2;
                }
                
                .marquee--8 .marquee__item:nth-of-type(3) {
                  --marquee-item-index: 3;
                }
                
                .marquee--8 .marquee__item:nth-of-type(4) {
                  --marquee-item-index: 4;
                }
                
                .marquee--8 .marquee__item:nth-of-type(5) {
                  --marquee-item-index: 5;
                }
                
                .marquee--8 .marquee__item:nth-of-type(6) {
                  --marquee-item-index: 6;
                }
                
                .marquee--8 .marquee__item:nth-of-type(7) {
                  --marquee-item-index: 7;
                }
                
                .marquee--8 .marquee__item:nth-of-type(8) {
                  --marquee-item-index: 8;
                }
                
                .marquee--3 .marquee__item:nth-of-type(1) {
                  --marquee-item-index: 1;
                }
                
                .marquee--3 .marquee__item:nth-of-type(2) {
                  --marquee-item-index: 2;
                }
                
                .marquee--3 .marquee__item:nth-of-type(3) {
                  --marquee-item-index: 3;
                }
                
                .marquee--6 .marquee__item:nth-of-type(1) {
                  --marquee-item-index: 1;
                }
                
                .marquee--6 .marquee__item:nth-of-type(2) {
                  --marquee-item-index: 2;
                }
                
                .marquee--6 .marquee__item:nth-of-type(3) {
                  --marquee-item-index: 3;
                }
                
                .marquee--6 .marquee__item:nth-of-type(4) {
                  --marquee-item-index: 4;
                }
                
                .marquee--6 .marquee__item:nth-of-type(5) {
                  --marquee-item-index: 5;
                }
                
                .marquee--6 .marquee__item:nth-of-type(6) {
                  --marquee-item-index: 6;
                }
                
                @keyframes go {
                  to {  
                    inset-inline-start: calc(var(--marquee-item-width) * -1);
                  }
                }
                
                @keyframes go-reverse {
                    from {
                        inset-inline-start: calc(var(--marquee-item-width) * -1);
                    }
                    to {
                        inset-inline-start: var(--marquee-item-offset);
                    }
                }

            </style>
            <div class="marquee marquee--8">
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
                <div class="marquee__item"><p>Some Text</p></div>
            </div>
            
            <div class="marquee marquee--8">
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
                <div class="marquee__item-reverse marquee__item"><p>Some Text</p></div>
            </div>

        `;
    }
}

customElements.define('skill-section', SkillSection);

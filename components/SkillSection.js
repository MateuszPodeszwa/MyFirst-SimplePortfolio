class SkillSection
    extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({mode: 'open'});
    }

    connectedCallback() {

        this.shadowRoot.innerHTML = `
            <style>
                * {
                color: white;
                background: transparent;
                }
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
                }
                
                .marquee--8 {
                  --marquee-item-width: 100px;
                  --marquee-item-height: 100px;
                  --marquee-duration: 36s;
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
                
                .marquee__item:nth-child(4n) {
                  border-top-right-radius: 1rem;
                }
                
                .marquee__item:nth-child(4n + 1) {
                  border-bottom-right-radius: 1rem;
                }
                
                .marquee__item:nth-child(4n + 2) {
                  border-bottom-left-radius: 1rem;
                }
                
                .marquee__item:nth-child(4n + 3) {
                  border-top-left-radius: 1rem;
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

            </style>
            
            
            <div class="marquee marquee--8">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=HTML" width="100" height="100" alt="HTML">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=CSS" width="100" height="100" alt="CSS">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=JavaScript" width="100" height="100" alt="JavaScript">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=React" width="100" height="100" alt="React">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=Node.js" width="100" height="100" alt="Node.js">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=Python" width="100" height="100" alt="Python">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=Git" width="100" height="100" alt="Git">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=Docker" width="100" height="100" alt="Docker">
            </div>
            <div class="marquee marquee--3">
              <img class="marquee__item" src="https://placehold.co/150x150/282c34/61dafb?font=playfair-display&text=MySQL" width="150" height="150" alt="MySQL">
              <img class="marquee__item" src="https://placehold.co/150x150/282c34/61dafb?font=playfair-display&text=MongoDB" width="150" height="150" alt="MongoDB">
              <img class="marquee__item" src="https://placehold.co/150x150/282c34/61dafb?font=playfair-display&text=AWS" width="150" height="150" alt="AWS">
            </div>
            <div class="marquee marquee--6">
              <img class="marquee__item" src="https://placehold.co/100x100/282c34/61dafb?font=playfair-display&text=Linux" width="100" height="100" alt="Linux">
              <img class="marquee__item" src="https://placehold.co/150x100/282c34/61dafb?font=playfair-display&text=GraphQL" width="150" height="100" alt="GraphQL">
              <img class="marquee__item" src="https://placehold.co/125x100/282c34/61dafb?font=playfair-display&text=TypeScript" width="125" height="100" alt="TypeScript">
              <img class="marquee__item" src="https://placehold.co/110x100/282c34/61dafb?font=playfair-display&text=Sass" width="110" height="100" alt="Sass">
              <img class="marquee__item" src="https://placehold.co/133x100/282c34/61dafb?font=playfair-display&text=Webpack" width="133" height="100" alt="Webpack">
              <img class="marquee__item" src="https://placehold.co/166x100/282c34/61dafb?font=playfair-display&text=Firebase" width="166" height="100" alt="Firebase">
            </div>

        `;
    }
}

customElements.define('skill-section', SkillSection);

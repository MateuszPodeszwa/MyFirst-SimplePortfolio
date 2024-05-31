class PricingTable
    extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({mode: 'open'});
    }

    connectedCallback() {

        this.shadowRoot.innerHTML = `
            <style>
                @import '/css/base.css';
                @import '/css/variables.css';
                
                div.section {
                    display    : grid;
                    list-style : none; place-items : center;
                }
                
                .pricing-plans {
                    display               : grid;
                    align-items           : stretch !important; /* This ensures all items stretch to the same height */
                    max-width             : var(--page-max-width);
                    margin                : 0;
                    padding               : 0;
                    text-wrap             : pretty;
                    gap                   : 20px;
                    grid-column           : 1 / 1 / 1;
                    grid-template-columns : 1fr 1fr 1fr;
                
                    @media (width < 1400px) {
                        padding-right         : 10px;
                        padding-left          : 10px;
                        grid-template-columns : 1fr 1fr;
                
                        .pricing-card:last-child {
                            width       : 100%;
                            grid-column : 1 / -1; /* Stretching the third item across all columns */
                        }
                    }
                
                    @media (width < 1200px) {
                        grid-template-columns : 1fr;
                        .pricing-card {
                            width : 100%;
                        }
                    }
                }
                
                .pricing-card {
                    display          : grid;
                    padding          : 40px;
                    color            : var(--text-primary-color);
                    border           : 1px solid var(--background-darker-color);
                    border-radius    : 16px;
                    background-color : var(--background-top-navagation);
                    gap              : 24px;
                    transition: all 200ms ease-in;
                    
                    &:hover {
                        cursor: pointer;
                        scale: 1.025;
                        box-shadow: 15px 15px 20px rgba(0, 0, 0, 0.2);
                        filter: brightness(150%);
                    }
                }
                
                .pricing-card.premium {
                    color            : var(--text-primary-color);
                    background-color       : var(--background-darker-color);
                    -webkit-font-smoothing : antialiased;
                }
                
                .premium .pricing-card__ul li::before {
                    color : #3399FF;
                }
                
                .pricing-card__meta {
                    display : grid;
                    gap     : 24px;
                }
                
                .pricing-card__title {
                    font-size      : 24px;
                    font-weight    : bold;
                    margin-bottom  : 8px;
                    text-transform : uppercase;
                }
                
                .pricing-card__desc {
                    font-size   : 16px;
                    line-height : 1.5;
                }
                
                .pricing-card__price {
                    font-size   : 48px;
                    font-weight : bold;
                    display     : flex;
                    align-items : baseline;
                    gap         : 4px;
                }
                
                .pricing-card__price sub {
                    font-size   : 14px;
                    font-weight : 600;
                }
                
                .pricing-card__ul {
                    list-style : none;
                }
                
                .pricing-card__ul li {
                    font-size      : 16px;
                    line-height    : 1.5;
                    margin-left    : 36px;
                    padding-bottom : 12px;
                }
                
                .pricing-card__ul li::before {
                    font-size    : 20px;
                    font-weight  : 600;
                    margin-right : 10px;
                    margin-left  : -32px;
                    content      : '✓';
                    color        : #007FFF;
                }

            </style>
            
            <div class="pricing-plans section">
                <div class="pricing-card standard">
                    <div class="pricing-card__header">
                        <div class="pricing-card__title">Community Membership</div>
                        <div class="pricing-card__desc">Join to the community of ambitious people helping each other on my Patreon and Discord</div>
                    </div>
                    <div class="pricing-card__meta">
                        <div class="pricing-card__price"> FREE <sub>FOREVER</sub></div>
                        <ul class="pricing-card__ul">
                            <li>Member only<strong> DISCOUNTS</strong></li>
                            <li><strong>Free</strong> content</li>
                            <li>Help and Advice</li>
                            <li><strong>Private community</strong></li>
                        </ul>
                    </div>
                </div>
                
                <div class="pricing-card standard">
                    <div class="pricing-card__header">
                        <div class="pricing-card__title">Intermediate Courses</div>
                        <div class="pricing-card__desc">Join as a paid member for exclusive paid-only content, and tons of other benefits!</div>
                    </div>
                    <div class="pricing-card__meta">
                        <div class="pricing-card__price"><!--<sup>STARTING AT</sup>-->£2.50<sub>MONTHLY</sub></div>
                        <ul class="pricing-card__ul">
                            <li>Exclusive <strong>VIP </strong>group</li>
                            <li>Access to calls and messages</li>
                            <li><strong>Personalised</strong> tutorials and advice</li>
                            <li><strong>Face-to-Face</strong> discussion</li>
                        </ul>
                    </div>
                </div>
                
                <div class="pricing-card premium">
                    <div class="pricing-card__header">
                        <div class="pricing-card__title">ONE-OFF PAYMENT</div>
                        <div class="pricing-card__desc">Buy all of my courses and templates, and own it forever. No expiratory date!</div>
                    </div>
                    <div class="pricing-card__meta">
                        <div class="pricing-card__price"><!--<sup>STARTING AT</sup>-->£10.50<sub>FOREVER</sub></div>
                        <ul class="pricing-card__ul">
                            <li><strong>No obligations</strong></li>
                            <li>Own your content</li>
                            <li>Available offline</li>
                            <li>Access to full library</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('pricing-table', PricingTable);

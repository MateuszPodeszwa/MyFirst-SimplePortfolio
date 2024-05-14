class PricingTable extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {

        this.shadowRoot.innerHTML = `
            <style>
                @import "/css/base.css";
                
                div.section {
                    list-style: none;
                    display: grid; place-items: center;
                }

                .pricing-plans {
                  padding: 0;
                  gap: 21px;
                  width: 1300px;
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr;
                  text-wrap: pretty;
                }

                .pricing-card {
                  color: #111;
                  padding: 40px;
                  background-color: #fff;
                  display: grid;
                  gap: 24px;
                  border-radius: 16px;
                  border: 1px solid #ccc;
                }

                .pricing-card.premium {
                  background-color: #111;
                  color: #f7f7f7;
                  -webkit-font-smoothing: antialiased;
                }

                .premium .pricing-card__ul li::before {
                  color: #3399FF;
                }
                
                .pricing-card__meta {
                  display: grid;
                  gap: 24px;
                }

                .pricing-card__title {
                  margin-bottom: 8px;
                  font-size: 24px;
                  text-transform: uppercase;
                  font-weight: bold;
                }
                
                .pricing-card__desc {
                  font-size: 16px;
                  line-height: 1.5;
                }

                .pricing-card__price {
                  font-size: 48px;
                  font-weight: bold;
                  display: flex;
                  align-items: baseline;
                  gap: 4px;
                }
                
                .pricing-card__price sub {
                  font-size: 14px;
                  font-weight: 600;
                }

                .pricing-card__ul {
                  list-style: none;
                }
                
                .pricing-card__ul li {
                  padding-bottom: 12px;
                  font-size: 16px;
                  margin-left: 36px;
                  line-height: 1.5;
                }
                .pricing-card__ul li::before {
                  content: '✓';
                  margin-left: -32px;
                  margin-right: 10px;
                  font-weight: 600;
                  color: #007FFF;
                  font-size: 20px;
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

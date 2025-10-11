import './Subscription.scss';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const Subscription = () => {
    return (
        <div className="subscription-section">
            <div className="container">
                <div className="header">
                    <h1>Choose Your Plan</h1>
                    <p>Unlock more features and lower fees with our Pro plan.</p>
                </div>
                <div className="pricing-cards">
                    {/* Free Plan Card */}
                    <div className="plan-card">
                        <div className="plan-header">
                            <h2>Free Plan</h2>
                            <p>For freelancers just getting started.</p>
                        </div>
                        <div className="plan-price">
                            <span className="price-main">20%</span>
                            <span className="price-subtext">platform fee per project</span>
                        </div>
                        <ul className="features-list">
                            <li><CheckIcon /> Up to 3 client projects at a time</li>
                            <li><CheckIcon /> Standard support</li>
                            <li><CheckIcon /> Basic analytics</li>
                        </ul>
                        <button className="plan-button disabled">Current Plan</button>
                    </div>

                    {/* Pro Plan Card */}
                    <div className="plan-card pro">
                        <div className="recommended-badge">RECOMMENDED</div>
                        <div className="plan-header">
                            <h2>Pro Plan</h2>
                            <p>For established freelancers and teams.</p>
                        </div>
                        <div className="plan-price">
                            <span className="price-main">$29</span>
                            <span className="price-subtext">per month</span>
                        </div>
                        <ul className="features-list">
                            <li><CheckIcon /> <strong>5%</strong> platform fee per project</li>
                            <li><CheckIcon /> <strong>Unlimited</strong> client projects</li>
                            <li><CheckIcon /> Create and manage a team of freelancers</li>
                            <li><CheckIcon /> Priority support</li>
                            <li><CheckIcon /> Advanced analytics and reporting</li>
                        </ul>
                        <button className="plan-button pro-button">Upgrade to Pro</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Subscription;


// =
// Features.js - THE 4 FEATURE ICONS SECTION
// =
// Shows 4 selling points with emoji icons:
// Shipping, Guarantee, Sustainable, Made with Love

import { DeliveryIcon, ShieldIcon, LeafIcon, HeartIcon } from './Icons.jsx';

// Array of feature data - easy to modify or add more
const featuresData = [
  {
    key: 'shipping',
    title: 'Worldwide Shipping',
    description: 'Carefully packaged and shipped globally with full insurance coverage',
  },
  {
    key: 'guarantee',
    title: 'Lifetime Guarantee',
    description: 'Every piece is guaranteed against defects for a lifetime of use',
  },
  {
    key: 'sustainable',
    title: 'Sustainable Craft',
    description: 'Made with locally sourced clay and eco-friendly firing processes',
  },
  {
    key: 'love',
    title: 'Made with Love',
    description: 'Each piece is handcrafted with intention and care by master artisans',
  },
];

function Features() {
  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {/* Loop through each feature and render a card */}
          {featuresData.map((feature, index) => {
            const icons = [
              <DeliveryIcon key="d" className="icon feature-icon-svg" />,
              <ShieldIcon key="s" className="icon feature-icon-svg" />,
              <LeafIcon key="l" className="icon feature-icon-svg" />,
              <HeartIcon key="h" className="icon feature-icon-svg" />,
            ];

            return (
              <div className="feature" key={feature.key}>
                <div className="feature-icon">{icons[index]}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;

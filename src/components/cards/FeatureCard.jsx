import LocalizedText from '../common/LocalizedText.jsx'
function FeatureCard({ feature }) {
  return (
    <article className="feature-card">
      {feature.label && <p className="type-label"><LocalizedText>{feature.label}</LocalizedText></p>}
      <h3 className="type-h3"><LocalizedText>{feature.title}</LocalizedText></h3>
      {feature.description && <p className="type-body"><LocalizedText>{feature.description}</LocalizedText></p>}
    </article>
  )
}

export default FeatureCard

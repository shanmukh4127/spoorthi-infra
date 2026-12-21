import LocalizedText from '../common/LocalizedText.jsx'
function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <p className="type-label"><LocalizedText>{service.label}</LocalizedText></p>
      <h3 className="type-h3"><LocalizedText>{service.title}</LocalizedText></h3>
      {service.description && <p className="type-body"><LocalizedText>{service.description}</LocalizedText></p>}
    </article>
  )
}

export default ServiceCard

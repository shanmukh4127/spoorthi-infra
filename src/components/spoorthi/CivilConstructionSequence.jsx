import LocalizedText from '../common/LocalizedText.jsx'
function CivilConstructionSequence({ items }) {
  return <ol className="civil-sequence-list">{items.map(item => <li key={item.number}><div className="civil-sequence-list__copy"><span className="type-label">{item.number}</span><h3><LocalizedText>{item.title}</LocalizedText></h3><p><LocalizedText>{item.description}</LocalizedText></p></div><span className="civil-sequence-list__line" aria-hidden="true" /></li>)}</ol>
}
export default CivilConstructionSequence

import LocalizedText from '../common/LocalizedText.jsx'
function SkipLink({ targetId }) {
  return <a className="skip-link" href={`#${targetId}`}><LocalizedText>{"Skip to main content"}</LocalizedText></a>
}

export default SkipLink

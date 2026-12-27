import { teluguEditorial } from './teluguEditorial.js'
import { teluguNarrative } from './teluguNarrative.js'
import { teluguLabels } from './teluguLabels.js'
import { teluguVisible } from './teluguVisible.js'

// Project descriptions and other client-authored content remain as entered.
export const telugu = Object.freeze({
  'Home': 'హోమ్', 'Projects': 'ప్రాజెక్టులు', 'Contact': 'సంప్రదించండి', 'Menu': 'మెనూ',
  'Shift to Tejes': 'తేజెస్‌కు వెళ్లండి', 'Shift to Spoorthi': 'స్ఫూర్తికి వెళ్లండి',
  'Discuss your project': 'మీ ప్రాజెక్ట్ గురించి మాట్లాడండి', 'Discuss your space': 'మీ స్థలం గురించి మాట్లాడండి',
  'Explore projects': 'ప్రాజెక్టులు చూడండి', 'View project': 'ప్రాజెక్ట్ చూడండి', 'Explore project': 'ప్రాజెక్ట్ చూడండి',
  'Explore the design stages': 'డిజైన్ దశలను చూడండి',
  'Save to shortlist': 'షార్ట్‌లిస్ట్‌లో సేవ్ చేయండి', 'Saved to shortlist': 'షార్ట్‌లిస్ట్‌లో ఉంది',
  'Project shortlist': 'ప్రాజెక్ట్ షార్ట్‌లిస్ట్', 'Saved projects': 'సేవ్ చేసిన ప్రాజెక్టులు',
  '0 of 3 saved': '3లో 0 సేవ్ చేశారు', '1 of 3 saved': '3లో 1 సేవ్ చేశారు',
  '2 of 3 saved': '3లో 2 సేవ్ చేశారు', '3 of 3 saved': '3లో 3 సేవ్ చేశారు',
  'Save one more to compare.': 'పోల్చడానికి మరో ప్రాజెక్ట్‌ను సేవ్ చేయండి.',
  'Compare 2 projects': '2 ప్రాజెక్టులను పోల్చండి', 'Compare 3 projects': '3 ప్రాజెక్టులను పోల్చండి',
  'Review saved projects': 'సేవ్ చేసిన ప్రాజెక్టులను చూడండి',
  'Remove a saved project to add another': 'మరో ప్రాజెక్ట్‌ను జోడించడానికి సేవ్ చేసిన ఒక ప్రాజెక్ట్‌ను తొలగించండి',
  'Remove unavailable saved project': 'అందుబాటులో లేని సేవ్ చేసిన ప్రాజెక్ట్‌ను తొలగించండి',
  'Save up to three projects to compare their details here.': 'పోల్చడానికి మూడు ప్రాజెక్టుల వరకు సేవ్ చేయండి.',
  'Compare saved projects': 'సేవ్ చేసిన ప్రాజెక్టులను పోల్చండి', 'Hide comparison': 'పోలికను దాచండి',
  'Project comparison': 'ప్రాజెక్టుల పోలిక', 'Details': 'వివరాలు', 'Category': 'వర్గం', 'Location': 'ప్రదేశం',
  'Area (sq.ft)': 'విస్తీర్ణం (చ.అ.)', 'Scope': 'పని పరిధి', 'Not provided': 'వివరాలు ఇవ్వలేదు',
  'A vision for space.': 'స్థలానికి ఒక దృక్పథం.', 'Built around you.': 'మీ అవసరాలకు అనుగుణంగా.',
  'One idea.': 'ఒక ఆలోచన.', 'Every detail connected.': 'ప్రతి వివరమూ అనుసంధానమై ఉంది.',
  'Explore architectural concepts and 3D studies, or share your project brief with Spoorthi Infra.': 'ఆర్కిటెక్చర్ ఆలోచనలు, 3D నమూనాలను చూడండి లేదా మీ ప్రాజెక్ట్ వివరాలను స్ఫూర్తి ఇన్‌ఫ్రాతో పంచుకోండి.',
  'Choose an available time in India Standard Time. The team will confirm your request.': 'భారత ప్రామాణిక సమయం ప్రకారం అందుబాటులో ఉన్న సమయాన్ని ఎంచుకోండి. బృందం మీ అభ్యర్థనను నిర్ధారిస్తుంది.',
  'Your consultation request was received. The team will confirm the time with you.': 'మీ సంప్రదింపు అభ్యర్థన అందింది. బృందం సమయాన్ని మీతో నిర్ధారిస్తుంది.',
  'Requesting…': 'అభ్యర్థిస్తోంది…',
  'Architecture, construction and spatial design, from the first plan to a new perspective.': 'తొలి ప్రణాళిక నుంచి కొత్త దృక్కోణం వరకు ఆర్కిటెక్చర్, నిర్మాణం, స్పేస్ డిజైన్.',
  'A feeling.': 'ఒక అనుభూతి.', 'Before a word.': 'మాటకు ముందే.',
  'Explore interiors shaped by proportion, material and light.': 'కొలతలు, మెటీరియల్స్, వెలుగుతో తీర్చిదిద్దిన ఇంటీరియర్లను అన్వేషించండి.',
  'About Spoorthi': 'స్ఫూర్తి గురించి', 'Planning, design and construction, connected.': 'ప్రణాళిక, డిజైన్, నిర్మాణం కలిసి.',
  'Civil construction': 'సివిల్ నిర్మాణం', 'Architecture & planning': 'ఆర్కిటెక్చర్, ప్రణాళిక',
  '3D & spatial experiences': '3D, స్థల అనుభవాలు', 'Interior design': 'ఇంటీరియర్ డిజైన్',
  'Construction capabilities': 'నిర్మాణ సేవలు', 'Before we begin.': 'మొదలుపెట్టే ముందు.',
  'Where do I start?': 'ఎక్కడ మొదలుపెట్టాలి?', 'Can I explore a design before construction?': 'నిర్మాణానికి ముందు డిజైన్ చూడవచ్చా?',
  'How is project cost determined?': 'ప్రాజెక్ట్ ఖర్చు ఎలా నిర్ణయిస్తారు?', 'Are these completed client projects?': 'ఇవి పూర్తయిన క్లయింట్ ప్రాజెక్టులా?',
  'Your project brief': 'మీ ప్రాజెక్ట్ వివరాలు', 'Let’s hear your idea.': 'మీ ఆలోచన చెప్పండి.',
  'Your name': 'మీ పేరు', 'Full name': 'పూర్తి పేరు', 'Email address': 'ఈమెయిల్ చిరునామా', 'Phone number': 'ఫోన్ నంబర్',
  'Project type': 'ప్రాజెక్ట్ రకం', 'Select project type': 'ప్రాజెక్ట్ రకం ఎంచుకోండి', 'Select type': 'రకం ఎంచుకోండి',
  'Residential': 'నివాసం', 'Commercial': 'వాణిజ్యం', 'Interior': 'ఇంటీరియర్', 'Infrastructure': 'మౌలిక సదుపాయాలు',
  'Approximate area (sq.ft)': 'సుమారు విస్తీర్ణం (చ.అ.)', 'Tell us about the project': 'ప్రాజెక్ట్ గురించి చెప్పండి',
  'Send enquiry': 'విచారణ పంపండి', 'Prepare a copy': 'కాపీ సిద్ధం చేయండి', 'Clear draft': 'డ్రాఫ్ట్ తొలగించండి',
  'Download enquiry': 'విచారణ డౌన్‌లోడ్ చేయండి', 'Copy enquiry': 'విచారణ కాపీ చేయండి', 'Open in email': 'ఈమెయిల్‌లో తెరవండి',
  'Project planner': 'ప్రాజెక్ట్ ప్లానర్', 'Define the scope. Take the next step.': 'పని పరిధిని నిర్ణయించి తదుపరి అడుగు వేయండి.',
  '01 / Project type': '01 / ప్రాజెక్ట్ రకం', '02 / Support you need': '02 / కావలసిన సేవ', '03 / Area (sq.ft)': '03 / విస్తీర్ణం (చ.అ.)',
  'Review project plan': 'ప్రణాళికను పరిశీలించండి', 'Add plan to enquiry': 'ప్రణాళికను విచారణకు జోడించండి',
  'Property type': 'ఆస్తి రకం', 'Approximate location': 'సుమారు ప్రదేశం',
  'Preferred contact method': 'సంప్రదించే విధానం',
  'Consultation': 'సంప్రదింపు', 'Request a time to talk.': 'మాట్లాడేందుకు సమయం ఎంచుకోండి.',
  'Available time (IST)': 'అందుబాటులో ఉన్న సమయం (IST)', 'Select a time': 'సమయం ఎంచుకోండి',
  'What would you like to discuss?': 'దేని గురించి మాట్లాడాలనుకుంటున్నారు?', 'Request consultation': 'సంప్రదింపు కోరండి',
  'Two visions • One journey': 'రెండు దృక్పథాలు • ఒక ప్రయాణం', 'Explore Spoorthi': 'స్ఫూర్తిని చూడండి', 'Explore Tejes': 'తేజెస్‌ను చూడండి',
  'Two visions': 'రెండు దృక్పథాలు', 'One journey': 'ఒక ప్రయాణం',
  'Building tomorrow': 'రేపటి నిర్మాణం', 'Spaces that inspire': 'స్ఫూర్తినిచ్చే స్థలాలు',
  'From concept to completion, we build spaces that stand the test of time.': 'ఆలోచన నుంచి పూర్తి అయ్యే వరకు, కాలానికి నిలిచే స్థలాలను నిర్మిస్తాం.',
  'We design beautiful, functional and personalised spaces that feel like home.': 'ఇంటిలా అనిపించే అందమైన, ఉపయోగకరమైన, మీకు అనుగుణమైన స్థలాలను రూపొందిస్తాం.',
  'With Strength': 'బలంతో', 'and Structure': 'నిర్మాణంతో', 'Thoughtful Interiors': 'ఆలోచనాత్మక ఇంటీరియర్లు', 'for Modern Living': 'ఆధునిక జీవనానికి',
  'Great spaces begin with a conversation.': 'మంచి స్థలాలు సంభాషణతో మొదలవుతాయి.',
  'Tell us about your project': 'మీ ప్రాజెక్ట్ గురించి చెప్పండి', 'Get in touch': 'సంప్రదించండి',
  'Contact information': 'సంప్రదింపు వివరాలు', 'Explore the project planner': 'ప్రాజెక్ట్ ప్లానర్ చూడండి',
  'Prepare your project brief': 'మీ ప్రాజెక్ట్ వివరాలను సిద్ధం చేయండి', 'Find inspiration in our work': 'మా పనిలో ప్రేరణ పొందండి',
  'View all projects': 'అన్ని ప్రాజెక్టులు చూడండి', 'Start a conversation': 'సంభాషణ ప్రారంభించండి',
  'Services': 'సేవలు', 'About': 'మా గురించి',
  'Services interested in': 'ఆసక్తి ఉన్న సేవలు', '(optional)': '(ఐచ్ఛికం)',
  'Space planning': 'స్థల ప్రణాళిక', '3D visualization': '3D రూపకల్పన', 'Materials & finishes': 'మెటీరియల్స్, ఫినిషింగ్', 'Execution': 'అమలు',
  'Send your project details to the Tejes Interiors team.': 'మీ ప్రాజెక్ట్ వివరాలను తేజెస్ ఇంటీరియర్స్ బృందానికి పంపండి.',
  'Your details are sent when you submit the form.': 'ఫారం సమర్పించినప్పుడు మీ వివరాలు పంపబడతాయి.',
  'Sending…': 'పంపుతోంది…', 'Please check the highlighted fields.': 'గుర్తించిన వివరాలను పరిశీలించండి.',
  'Sending your enquiry…': 'మీ విచారణను పంపుతోంది…',
  'Your enquiry was received by Tejes Interiors. Download a copy for your records.': 'మీ విచారణ తేజెస్ ఇంటీరియర్స్‌కు అందింది. మీ కోసం ఒక కాపీని డౌన్‌లోడ్ చేసుకోండి.',
  'New interior': 'కొత్త ఇంటీరియర్', 'Renovation': 'పునరుద్ధరణ', 'Single-room design': 'ఒక గది డిజైన్', 'Design consultation': 'డిజైన్ సంప్రదింపు',
  'Another project': 'మరో ప్రాజెక్ట్', 'Apartment': 'అపార్ట్‌మెంట్', 'Villa / independent home': 'విల్లా / సొంత ఇల్లు', 'Office': 'కార్యాలయం',
  'Commercial space': 'వాణిజ్య స్థలం', 'Another property': 'మరో ఆస్తి', 'Phone call': 'ఫోన్ కాల్',
  'Select property type': 'ఆస్తి రకం ఎంచుకోండి',
  'Client voices': 'క్లయింట్ల అభిప్రాయాలు', 'What clients say.': 'క్లయింట్లు ఏమంటున్నారు.',
  'Share the project type, location, approximate area and your priorities through our contact page. Your enquiry goes directly to the Spoorthi team.': 'సంప్రదింపు పేజీలో ప్రాజెక్ట్ రకం, ప్రదేశం, సుమారు విస్తీర్ణం, మీ ప్రాధాన్యతలను పంచుకోండి. మీ విచారణ నేరుగా స్ఫూర్తి బృందానికి వెళ్తుంది.',
  'The design pages connect 2D planning with 3D visualization. The spatial experience also includes an interactive concept study you can explore in your browser.': 'డిజైన్ పేజీల్లో 2D ప్రణాళిక, 3D రూపకల్పన చూడవచ్చు. బ్రౌజర్‌లో ఇంటరాక్టివ్ స్థల నమూనాను కూడా అన్వేషించవచ్చు.',
  'Cost depends on location, area, scope, materials and finish level. Use the project planner to organize your requirements, then request a quotation based on your brief.': 'ఖర్చు ప్రదేశం, విస్తీర్ణం, పని పరిధి, మెటీరియల్స్, ఫినిషింగ్‌పై ఆధారపడుతుంది. ప్లానర్‌లో మీ అవసరాలు నమోదు చేసి, అంచనా కోసం అడగండి.',
  'The current illustrated collection contains architectural concept studies. They demonstrate design ideas and are not presented as completed client projects.': 'ప్రస్తుత చిత్రాల సేకరణలో ఆర్కిటెక్చర్ నమూనాలు ఉన్నాయి. ఇవి డిజైన్ ఆలోచనలను చూపుతాయి. పూర్తయిన క్లయింట్ ప్రాజెక్టులుగా చూపడం లేదు.',
  'Send your project details directly to Spoorthi Infra. You can also keep a copy for your records.': 'మీ ప్రాజెక్ట్ వివరాలను నేరుగా స్ఫూర్తి ఇన్‌ఫ్రాకు పంపండి. మీ కోసం ఒక కాపీని కూడా ఉంచుకోవచ్చు.',
  'Your draft stays in this browser tab when storage is available. Download a copy before closing the tab.': 'స్టోరేజ్ అందుబాటులో ఉంటే మీ డ్రాఫ్ట్ ఈ బ్రౌజర్ ట్యాబ్‌లో ఉంటుంది. ట్యాబ్ మూసే ముందు ఒక కాపీని డౌన్‌లోడ్ చేసుకోండి.',
  'Enquiry sent successfully': 'విచారణ విజయవంతంగా పంపబడింది',
  'Thank you for getting in touch. Your project details have been received by the Spoorthi team.': 'సంప్రదించినందుకు ధన్యవాదాలు. మీ ప్రాజెక్ట్ వివరాలు స్ఫూర్తి బృందానికి అందాయి.',
  'Your enquiry has been sent to Spoorthi Infra. The team can now review it in their inbox.': 'మీ విచారణ స్ఫూర్తి ఇన్‌ఫ్రాకు పంపబడింది. బృందం దాన్ని పరిశీలించగలదు.',
  'Please check the highlighted details.': 'గుర్తించిన వివరాలను పరిశీలించండి.',
  'Please enter your name.': 'మీ పేరు నమోదు చేయండి.', 'Please enter a valid email address.': 'సరైన ఈమెయిల్ చిరునామా నమోదు చేయండి.',
  'Please select a project type.': 'ప్రాజెక్ట్ రకాన్ని ఎంచుకోండి.', 'Please tell us a little about your project.': 'మీ ప్రాజెక్ట్ గురించి కొంచెం చెప్పండి.',
})

const copy = { ...teluguNarrative, ...teluguLabels, ...teluguVisible, ...teluguEditorial, ...telugu }
const byLowerCase = new Map(Object.entries(copy).map(([key, value]) => [key.toLowerCase(), value]))

export function translateInterface(text, language) {
  if (language !== 'te' || typeof text !== 'string') return text
  const trimmed = text.trim()
  const prefix = trimmed.match(/^(\d+\s*\/\s*)(.+)$/)
  const translated = copy[trimmed] || byLowerCase.get(trimmed.toLowerCase()) ||
    (prefix && (copy[prefix[2]] || byLowerCase.get(prefix[2].toLowerCase())) ? prefix[1] + (copy[prefix[2]] || byLowerCase.get(prefix[2].toLowerCase())) : null)
  return translated ? text.replace(trimmed, translated) : text
}

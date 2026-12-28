const problems = {
  400: 'Please check your enquiry details.',
  403: 'This request must come from the configured site origin.',
  409: 'That consultation time is no longer available. Please choose another.',
  429: 'Too many enquiries. Please try again in a few minutes.',
  503: 'Enquiries are temporarily unavailable. Please try again later.',
}

export function enquiryProblem(error, fallback) {
  if (error?.name === 'TimeoutError') return 'The request timed out. Please try again.'
  return problems[error?.status] || fallback
}

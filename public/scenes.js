export const arenas = {
  neutral: { label: 'Neutral ground', detail: 'An open arena with no home advantage.' },
  city: { label: 'City streets', detail: 'There’s plenty of cover and metal around. The streets are empty.' },
  ocean: { label: 'Open ocean', detail: 'Deep water, open sky and no dry land.' },
}
export const prepTimes = {
  none: { label: 'No prep', detail: 'Neither side knows who’s coming.' },
  week: { label: 'One week', detail: 'Each side gets a week to study the other.' },
  year: { label: 'One year', detail: 'Both sides have a year to train and build whatever they’ll need.' },
}
export const hasOption = (options, key) => typeof key === 'string' && Object.hasOwn(options, key)
export const rules =
  'Everyone fights in character with their usual gear. No allies or borrowed powers. You win if your opponent gives up, can’t keep fighting or gets taken out of the arena.'

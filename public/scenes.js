export const arenas = {
  neutral: { label: 'Neutral ground', detail: 'An open arena with no home advantage.' },
  city: { label: 'City streets', detail: 'Cover, steel and technology. No bystanders.' },
  ocean: { label: 'Open ocean', detail: 'Deep water, open sky and no dry land.' },
}
export const prepTimes = {
  none: { label: 'No prep', detail: 'No warning or prior knowledge.' },
  week: { label: 'One week', detail: 'Both get seven days and a dossier on the other.' },
  year: { label: 'One year', detail: 'Both can research, train and build countermeasures.' },
}
export const hasOption = (options, key) => typeof key === 'string' && Object.hasOwn(options, key)
export const rules =
  'One on one, in character. Standard gear, no allies or borrowed power. Win by incapacitation, surrender or removal from the fight.'

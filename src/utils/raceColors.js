const RACE_COLOR_MAP = {
  Saiyan: 'orange',
  Namekian: 'green-7',
  Human: 'blue-6',
  Android: 'grey-7',
  Majin: 'purple-5',
  God: 'deep-orange-6',
  Angel: 'light-blue-5',
  Evil: 'red-7',
  Unknown: 'grey-6',
  Nucleico: 'teal-6',
  'Frieza Race': 'purple-3',
  Jiren: 'grey-8',
}

export function getRaceColor(race) {
  return RACE_COLOR_MAP[race] ?? 'grey-6'
}

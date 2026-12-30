import sizes from './sizes.json';

export type Photo = { id: string; alt: string; note: string; w: number; h: number };
export type Set = { slug: string; name: string; short: string; intro: string; cover: string; at: string; photos: Photo[] };

const make = (key: string, list: [alt: string, note: string][]): Photo[] => list.map(([alt, note], i) => {
  const id = `${key}-${String(i + 1).padStart(2, '0')}`, [w, h] = (sizes as unknown as Record<string, [number, number]>)[id];
  return { id, alt, note, w, h };
});
const fire = 'House fire, Howard County, December 26, 2026', parade = 'Lisbon Christmas Parade, December 2026', golf = 'Golf outing';

export const sets: Set[] = [
  {
    slug: 'sports', name: 'Sports photography', short: 'Sports', cover: 'sports-03', at: '58% 40%',
    intro: 'Football, basketball, lacrosse, soccer and baseball, from the sideline to the trophy.',
    photos: make('sports', [
      ['Black and white close-up of a football player looking straight out of a white helmet', 'Football'],
      ['Soccer players jumping into each other’s arms under the lights', 'Soccer'],
      ['Football player tucking the ball away in front of the goalpost', 'Football'],
      ['Basketball player driving low past a defender with an arm raised', 'Basketball'],
      ['Lacrosse players crouched for a faceoff in front of orange autumn trees', 'Lacrosse'],
      ['Lacrosse goalkeeper watching the ball come in', 'Lacrosse'],
      ['Team lifting a trophy with a stadium light behind it', 'Soccer'],
      ['Black and white portrait of a football player on the sideline', 'Football'],
      ['Football player fastening a gold helmet', 'Football'],
      ['Basketball player dribbling past the opposing bench', 'Basketball'],
      ['Soccer team jumping together after the final whistle', 'Soccer'],
      ['Black and white photo of a football player walking past the stands', 'Football'],
      ['Black and white photo of an Orioles pitcher looking down with a glove at the chest', 'Baseball'],
      ['Black and white photo of a football player in front of two teammates in helmets', 'Football'],
      ['Soccer player calling out with a hand beside the mouth', 'Soccer'],
      ['Black and white photo of an Orioles outfielder with both arms raised', 'Baseball'],
      ['Black and white photo of a football player waiting between teammates', 'Football'],
      ['Orioles batter clapping in front of a full crowd', 'Baseball'],
      ['Football player in a gold jersey and helmet at sunset', 'Football'],
      ['Three Orioles players meeting at home plate', 'Baseball'],
    ]),
  },
  {
    slug: 'photojournalism', name: 'Photojournalism', short: 'Photojournalism', cover: 'news-02', at: '46% 50%',
    intro: 'What happened, photographed while it was happening.',
    photos: make('news', [
      ['Yellow tanker truck with red and blue lights on a dark road', fire],
      ['Firefighter in full gear walking past an engine at night', fire],
      ['Firefighters working on ladders at the side of a burned house', fire],
      ['Tower ladder raised into the night sky', fire],
      ['Fire engines lining a wet road, lit red', fire],
      ['Front of a Howard County fire engine with its lights on', fire],
      ['Hoses running across the grass toward the engines', fire],
      ['Fire engine parked in front of a dark house', fire],
      ['Back of a tanker truck driving away with its lights on', fire],
      ['People walking down a closed avenue between tall buildings and flags', 'New York City'],
      ['Crowd walking along Eutaw Street beside the ballpark warehouse', 'Eutaw Street, Baltimore'],
    ]),
  },
  {
    slug: 'events', name: 'Event photography', short: 'Events', cover: 'events-02', at: '70% 60%',
    intro: 'Parades, outings and the people who show up for them.',
    photos: make('events', [
      ['DJ in a Santa coat waving from a parade float beside a giant inflatable Santa', parade],
      ['Person dressed as the Grinch waving from a cage carried by a loader', parade],
      ['Truck with a wreath driving between two lines of people', parade],
      ['The Grinch cage lifted high under a clear blue sky', parade],
      ['DJ in a Santa coat with both arms wide on a float', parade],
      ['Green combine harvester decorated for the parade', parade],
      ['Golf ball rolling toward the hole with players behind it', golf],
      ['Golfers shaking hands beside a row of carts', golf],
      ['Golfer picking a ball out of the hole while the group watches', golf],
    ]),
  },
];
/** The mix on the main gallery page: a few from each, in turn. */
const pick = (n: number) => sets.map((s) => s.photos[n]).filter(Boolean);
export const mixed: Photo[] = Array.from({ length: 6 }, (_, i) => pick(i)).flat();

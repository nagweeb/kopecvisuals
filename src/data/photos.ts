import sizes from './sizes.json';

export type Photo = { id: string; alt: string; note: string; where?: string; w: number; h: number };
/** `where` and `text` show under a story's heading. Leave out anything that isn't certain, such as a date. */
export type Story = { where: string; text: string };
export type Group = { name: string; photos: Photo[]; story?: Story };
export type Set = { slug: string; name: string; short: string; intro: string; close: { heading: string; text?: string; button: string }; cover: Photo; at: string; groups: Group[]; photos: Photo[] };

const all = new Map<string, Photo>();
/** Each line: the photo's name in public/photos, a description for people who can't see it, and a caption if it differs from the group's. */
const group = (name: string, set: string, list: [key: string, alt: string, note?: string][], story?: Story): Group => ({ name, story, photos: list.map(([key, alt, note]) => {
  const id = `${set}-${key}`, size = (sizes as unknown as Record<string, [number, number]>)[id];
  if (!size || all.has(id)) throw new Error(`${id} is ${size ? 'listed twice' : 'missing from public/photos'}`);
  const p = { id, alt, note: note ?? name, where: note ? undefined : story?.where, w: size[0], h: size[1] }; all.set(id, p); return p;
}) });
const ravens = 'Ravens game day, Baltimore';

const sports = [
  group('Football', 'sports', [
    ['1859', 'Black and white photo of a football player in a white Good Counsel jersey looking down through a helmet visor'],
    ['k5405', 'Pikesville football player tucking the ball away in front of a teammate'],
    ['9375', 'Football player in a gold helmet running past the goalpost'],
    ['k5118', 'Black and white photo of a football player set and waiting behind a coach holding the ball'],
    ['k4033', 'Football player in pink gloves and shoes standing on the grass with both hands up'],
    ['4751', 'Ball carrier brought down between two tacklers in front of the bench'],
    ['k5613', 'Football player with pink gloves running with the ball'],
    ['k4198', 'Black and white photo of three Pikesville players with fingers to their lips'],
    ['k5140', 'Black and white photo of a football player cutting across the field'],
    ['k5630', 'Football player seen from behind, flexing near the end zone'],
    ['k5713', 'Quarterback waiting for the snap with an official behind'],
  ]),
  group('Basketball', 'sports', [
    ['9881', 'Basketball player rising to the rim for a layup'],
    ['0236', 'Basketball player dribbling past the opposing bench'],
    ['9752', 'Basketball player stretching for a layup over a defender'],
    ['0928', 'Basketball player driving low past a defender with an arm raised'],
    ['9299', 'Black and white portrait of a basketball player looking down'],
    ['3741', 'Two basketball players reaching for a rebound under the rim'],
    ['9757', 'Basketball player pushing past a defender toward the basket'],
    ['8636', 'Basketball player protecting the ball from a defender'],
    ['9756', 'Basketball player shooting over a defender'],
    ['0043', 'Two teammates meeting on the court before the game'],
    ['9758', 'Basketball player with a hand on the hip, toned blue and white'],
    ['0042', 'Two teammates in light blue slapping hands before the game'],
  ]),
  group('Soccer', 'sports', [
    ['k6229', 'Soccer players jumping into each other’s arms under the lights'],
    ['k5967', 'Soccer player swinging a leg to strike the ball at night'],
    ['9110', 'Soccer team lifting a trophy against a gray sky'],
    ['k6589', 'Three soccer players high-fiving at night'],
    ['9113', 'Black and white photo of a soccer player calling out with a hand beside the mouth'],
    ['9105', 'Soccer team shouting around a trophy'],
    ['k6464', 'Soccer player following through after a kick at night'],
    ['9286', 'Young soccer player running with the ball in front of autumn trees'],
    ['k6273', 'Soccer team gathered in a circle at night'],
    ['9292', 'Two young soccer players racing for the ball'],
    ['k4747', 'Four soccer players holding a trophy together'],
    ['9281', 'Young soccer player controlling the ball in front of the goal'],
    ['9120', 'Students leaning over the fence, one with both hands over the mouth', 'Student section'],
    ['k3868', 'Crowd in the stands waving a large Maryland flag', 'Student section'],
    ['9148', 'Soccer team and coaches posing with a trophy on the field'],
  ]),
  group('Lacrosse', 'sports', [
    ['9461', 'Lacrosse player holding off a defender in front of orange autumn trees'],
    ['9438', 'Lacrosse players crouched for a faceoff in front of orange autumn trees'],
    ['9441', 'Black and white photo of a lacrosse player resting the stick across the chest'],
    ['9453', 'Lacrosse player running past a defender'],
    ['9432', 'Lacrosse goalkeeper watching the play from the goal'],
    ['9437', 'Lacrosse player jumping over a teammate at the faceoff'],
    ['9445', 'Lacrosse defender leaning into the ball carrier'],
    ['9428', 'Lacrosse player falling with one leg in the air'],
    ['9419', 'Lacrosse team in white helmets gathered in a huddle'],
    ['9443', 'Two lacrosse players bent low over the ball'],
    ['9446', 'Lacrosse player scooping up a ground ball'],
    ['9436', 'Lacrosse players fighting for the ball on the ground'],
  ]),
  group('Baseball', 'sports', [
    ['6925', 'Black and white photo of an Orioles outfielder with both arms raised'],
    ['6787', 'Fan in an Orioles jersey spraying water into the air'],
    ['6807', 'Black and white photo of an Orioles pitcher looking down with a glove at the chest'],
    ['6816', 'Orioles batter clapping in front of a full crowd'],
    ['6922', 'Orioles clock on top of the scoreboard under a blue sky', 'Camden Yards, Baltimore'],
    ['6834', 'Black and white photo of an Orioles batter walking behind the net'],
    ['6846', 'Orioles players meeting at home plate, seen over the crowd'],
    ['6806', 'Black and white photo of an Orioles batter jogging along the base line'],
    ['6835', 'Orioles runner standing on the base with a hand at the mouth'],
    ['6794', 'Orioles batter fixing a glove outside the batter’s box'],
    ['6798', 'Orioles runner greeted by a coach while rounding the base'],
    ['6785', 'Black and white photo of an Orioles batter in front of a packed crowd'],
    ['6827', 'Orioles mascot standing above the crowd'],
    ['6934', 'Black and white photo of an Orioles player at home plate with the dugout behind'],
    ['6952', 'Black and white photo of an Orioles player walking back from home plate'],
    ['5744', 'Crowd walking along Eutaw Street beside the ballpark warehouse', 'Eutaw Street, Baltimore'],
  ]),
];
const news = [
  group('House fire', 'news', [
    ['0158', 'Firefighter in full gear walking past an engine at night'],
    ['0165', 'Ladder truck at work under the trees at night'],
    ['0168', 'Firefighter crossing a wet road, lit red by the trucks'],
    ['0154', 'Tower ladder raised into the night sky'],
    ['0167', 'Tanker truck and firefighters on a wet road, lit red'],
    ['0156', 'Front of a Howard County fire engine with its lights on'],
    ['0162', 'Open back of a fire engine with yellow hoses packed inside'],
    ['0174', 'Tanker truck with its lights on along a dark road'],
    ['0169', 'Tower 10 ladder stretching across the frame'],
    ['0170', 'Fire engine parked in front of a house with smoke above the roof'],
    ['0018', 'Ladder marked Howard County Fire and Rescue Truck 7 against a red sky'],
  ], { where: 'Howard County, Maryland, December 26, 2026', text: 'Firefighters respond to a house fire after dark, with engines, tankers and ladder trucks lining a wet road.' }),
  group('Streets of Manhattan', 'news', [
    ['9693', 'People walking down a closed avenue between tall buildings and flags'],
    ['9988', 'Back of a New York fire truck driving down an avenue'],
    ['9692', 'Person dressed as the Grinch driving a pink pedicab past people taking photos'],
    ['9689', 'Empty avenue with crowds waiting behind barriers on both sides'],
    ['0045', 'Side of a red FDNY fire truck'],
    ['9670', 'People crossing the street in front of a dark glass building'],
  ], { where: 'New York City', text: 'An avenue closed to cars, the crowds that filled it and the fire trucks passing through.' }),
];
const events = [
  group('Lisbon Christmas Parade', 'events', [
    ['9857', 'DJ in a Santa coat waving from a parade float beside a giant inflatable Santa'],
    ['9868', 'Person dressed as the Grinch standing in a decorated cage carried by a loader'],
    ['9865', 'DJ in a Santa suit pointing up at the Grinch in the cage'],
    ['9874', 'The Grinch waving from the cage beside a crowd and an inflatable Santa'],
    ['9862', 'DJ with both arms up in front of a line of green tractors'],
    ['9856', 'Truck driving between two lines of people under an American flag'],
    ['9855', 'Close-up of the Grinch waving through the bars of the cage'],
    ['9871', 'Truck with a wreath on the front under an American flag'],
  ], { where: 'Lisbon, Maryland, December 2026', text: 'Tractors, trucks and a caged Grinch roll through town for the yearly Farmers Feed the Hungry parade, which supports local food charities and the volunteer fire company.' }),
  group('Baltimore and the holidays', 'events', [
    ['k9500', 'Marching band and a large crowd filling Ravenswalk, seen from above', ravens],
    ['k9390', 'Group of Ravens fans in jerseys posing together', ravens],
    ['0044', 'Silver star on a Christmas tree with circles of light around it', 'Christmas tree'],
  ]),
];
const pics = (g: Group[]) => g.flatMap((x) => x.photos), get = (id: string) => { const p = all.get(id); if (!p) throw new Error(`${id} is not in the list`); return p; };
export const sets: Set[] = [
  { slug: 'sports', name: 'Sports photography', short: 'Sports', cover: get('sports-k6229'), at: '50% 82%', intro: 'Football, basketball, soccer, lacrosse and baseball, from the sideline to the trophy.', close: { heading: 'Have a game coming up?', button: 'Ask about your game' }, groups: sports, photos: pics(sports) },
  { slug: 'photojournalism', name: 'Photojournalism', short: 'Photojournalism', cover: get('news-0158'), at: '50% 60%', intro: 'Local news, emergency response and everyday life, from Howard County to New York City.', close: { heading: 'Have a story to cover?', text: 'For editorial assignments, photo licensing and publication, get in touch.', button: 'Editorial inquiries' }, groups: news, photos: pics(news) },
  { slug: 'events', name: 'Event photography', short: 'Events', cover: get('events-9857'), at: '66% 50%', intro: 'Parades, game days and the people who show up for them.', close: { heading: 'Planning an event?', button: 'Ask about your event' }, groups: events, photos: pics(events) },
];
/** The first gallery page: a few favorites from every set. */
export const mixed: Photo[] = ['sports-1859', 'events-9857', 'news-0158', 'sports-k6229', 'news-0165', 'sports-9461', 'events-9868', 'sports-9881', 'news-9693', 'sports-6925', 'news-0168', 'sports-k5405', 'events-9862', 'sports-9110', 'news-9988', 'sports-6787', 'sports-9441', 'news-0174'].map(get);
/** The home page, in rows of two, four and two: four sports, two news and two event photos. */
export const home: Photo[] = ['news-0167', 'sports-9461', 'sports-9881', 'sports-6925', 'events-k9500', 'sports-9120', 'events-9874', 'news-9693'].map(get);

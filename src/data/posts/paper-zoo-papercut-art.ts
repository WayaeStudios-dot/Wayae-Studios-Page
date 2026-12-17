import type { Post } from '../news';

export const paperZooArt: Post = {
  slug: 'paper-zoo-papercut-art',
  date: '2026-12-17',
  title: 'Devlog: building the paper-cut look of Paper Zoo',
  summary: 'From one test fox to 72 animals, 12 paper tiles and a colour-turning trick: how Paper Zoo got its handmade look.',
  image: 'paper-zoo-logo.png',
  body: [
    'Paper Zoo\'s look is easy to describe: everything should look as if it was cut from layered coloured paper and glued onto a storybook page. Making that hold up across 72 animals, 10 chapter scenes and every button took a few decisions worth sharing. This post has two parts. First, why we think this style suits a memory game, with the research and the games that influenced us. Then, how the art actually came together.',


    '## Why paper at all?',
    'Paper Zoo is meant to feel like a storybook for everyone, not a lecture and not a slot machine. Paper does that job well. It looks handmade, it feels warm and tactile, and it reads as friendly at a glance, which suits a game about animals.',
    'We are not the first to notice. Media Molecule built Tearaway as a world made of paper, and its lead designer Rex Crowle has said that papercraft is not just a low polygon count, and that most games do not celebrate the properties of paper. The team even built concept art from real paper, as [Game Informer reported](https://gameinformer.com/b/news/archive/2013/03/28/media-molecule-talks-about-crafting-the-world-of-tearaway.aspx). [GamesBeat described the game](https://gamesbeat.com/tearaway-is-a-love-letter-to-paper/) as a love letter to paper, and [Kill Screen asked why more designers are turning to paper](https://killscreen.com/age-digital-magic-why-are-some-game-designers-turning-paper). The lesson we took is that a paper look works best when it is treated as a real material, with layers, edges and shadows, and not as a filter laid over flat art.',

    '## Soft curves',
    'Look at the tiles and buttons and you will see that nearly everything is rounded, scalloped or wavy. There is research behind that instinct. In a well-known 2006 study, [Bar and Neta found that people prefer curved visual objects](https://pubmed.ncbi.nlm.nih.gov/16913943/) and like sharp, angular ones less. They suggested that sharp angles can read as a sign of threat. Later work cautions that [the threat idea does not explain everything](https://pmc.ncbi.nlm.nih.gov/articles/PMC4975689), and that curved shapes seem simply pleasant in themselves. For a game that people should feel relaxed playing, we were happy to lean toward curves.',

    '## Colour that tells things apart',
    'Paper Zoo asks you to remember where things are, so every card has to be easy to tell from its neighbours. Strong, contrasting paper colours help. Psychologists have long described the [von Restorff, or isolation, effect](https://en.wikipedia.org/wiki/Von_Restorff_effect): an item that stands out from its surroundings, for example because it is a different colour, is more likely to be remembered.',
    'It would be easy to oversell that. The classic experiments usually involve one distinctive item among plain ones, while a Paper Zoo board is a grid in which everything is colourful. Recent work also finds that the effect [differs between recall and recognition](https://www.ovid.com/journals/jeplm/fulltext/10.1037/xlm0001518~the-von-restorff-effect-in-free-recall-recognition-and). So we treat colour as a helper for telling cards apart quickly, and for making matching pairs feel connected through their shared tile, not as a memory trick.',

    '## Pictures first',
    'There is almost no text on the cards. The animals are the content. Research on the picture superiority effect, which is that pictures tend to be remembered better than words, has been around for decades. The cause is still debated. Paivio\'s dual coding theory says a picture can be stored as both an image and a name, while other researchers argue that [pictures are simply more perceptually distinctive](https://link.springer.com/article/10.3758/s13421-018-0858-9). Either way, a [recent paper](https://pubmed.ncbi.nlm.nih.gov/30895914/) still calls the effect well documented, and it fits a game where the goal is to remember which picture is where.',

    '## Shadows that say "this is a card"',
    'Every card, tile and button has a soft shadow under its top layer. Part of that is looks, but depth cues also help people read what they see. Research on extended-reality displays, such as [this study of shape and shadow](https://arxiv.org/abs/2201.01889), finds that shadows influence how people judge where an object sits relative to a surface, and interface guidance such as [this Smashing Magazine article](https://smashingmagazine.com/2017/02/shadows-blur-effects-user-interface-design) notes that raised elements suggest they can be pressed. The proof for flat phone screens is thinner than the practical advice, so we keep the shadows gentle and consistent. They are there to make the page feel layered and to make cards and buttons look tappable.',

    '## How far to trust all this',
    'None of these studies tested Paper Zoo. They are background, and some of the evidence is thinner than we would like. What they give us is a set of sensible design instincts: use a real material, favour soft shapes, keep colours distinct, lead with pictures and use shadows with restraint. Whether it works for players is something we are finding out in internal testing, and we would rather say so than pretend we have proof.',

    '## Now, how it was made',
    'With the reasons out of the way, here is how the art was built.',

    '## Starting with one fox',
    'Before committing to 72 animals, we needed to know the style would work. So we started with a single animal, a fox, as a style test. We made the artwork in Canva in a paper-cut collage style, and the fox let us check the things that matter: simple shapes, clear colour contrast, and just enough shadow to feel like real paper.',
    'img:news/paper-zoo-art/fox-test-vs-final.jpg|An early style test of the fox, next to the finished card.',
    'The finished fox has more layered pieces and a softer, felt-like paper texture. The ears, face, chest and tail are separate shapes in different tones, each with a slightly deeper shadow underneath. That recipe became the template for every animal after it.',

    '## A paper tile behind every animal',
    'A bare animal on a flat card would look plain, so every card face sits on a paper tile. We made 12 of them. Each has its own colour and its own edge, from rounded corners to scallops and notched corners, all built from layers of paper just like the animals.',
    'img:news/paper-zoo-art/tiles.jpg|The 12 paper tiles.',
    'The tiles also help gameplay. Both cards of a pair share the same tile, so a pair is not only the same animal, it also matches in colour and shape. The game deals the tiles from a shuffled pile, so a board never repeats a tile until all 12 have been used.',
    'img:news/paper-zoo-art/card-build.jpg|A card face is a paper tile plus an animal.',

    '## Running out of tiles',
    'There was one problem. The biggest boards have 18 pairs, which is more than 12 tiles. We still wanted every pair on a board to look different from the others.',
    'The answer is a tiny shader that turns the colours of a tile around the colour wheel. A quarter turn, a half turn or a three-quarter turn gives the same paper shape in a new colour. Twelve tiles become many more looks, and the paper stays consistent because only the colour changes.',
    'img:news/paper-zoo-art/hue-shift.jpg|One tile, turned around the colour wheel.',

    '## The paw-print back',
    'When the cards are face down, you spend a lot of time looking at their backs, so the back has to be calm. We chose a single teal paw print cut from two layers of paper, with no frame around it. It says "animals" at a glance and stays out of the way once you flip the cards.',
    'gallery:news/paper-zoo-art/card-back.png|The paw-print card back.',

    '## Paper buttons',
    'We wanted menus to feel like the same paper world instead of standard rounded rectangles. There are 12 paper button shapes, from scalloped clouds to ticket stubs, and the different kinds of button in the game each use one of them. The game stretches a button to the width it needs while keeping its natural proportions, so the paper never looks squashed.',
    'img:news/paper-zoo-art/buttons.jpg|The paper button shapes.',

    '## Scenes for every chapter',
    'Each of the 10 chapters has a full-page scene as its backdrop, from the savanna to the poles and the ocean. They are tall pages made for a phone in portrait, and they are what makes the game feel like turning the pages of a book.',
    'gallery:scenes/africa.jpg,scenes/asia.jpg,scenes/europe.jpg,scenes/north_america.jpg,scenes/south_america.jpg,scenes/australia.jpg,scenes/polar.jpg,scenes/oceans.jpg,scenes/garden.jpg|Chapter scenes.',

    '## Motion without frame-by-frame animation',
    'All the movement in Paper Zoo is done in code with tweens and particles, not drawn frame by frame. Cards flip and settle, and effects like particles are added on top, all from the same flat paper pieces. It suits the look, because a paper cut-out can tilt, slide and flip without ever needing to turn into something else.',

    '## One last detail: the type',
    'The text is set in Fredoka, a rounded typeface, which is open source under the SIL Open Font License. Its soft round letters sit comfortably next to the paper shapes, and it is the same font we use on this website.',

    '## Sources',
    'Game Informer: [Media Molecule talks about crafting the world of Tearaway](https://gameinformer.com/b/news/archive/2013/03/28/media-molecule-talks-about-crafting-the-world-of-tearaway.aspx). GamesBeat: [Tearaway is a love letter to paper](https://gamesbeat.com/tearaway-is-a-love-letter-to-paper/). Kill Screen: [Why are some game designers turning to paper?](https://killscreen.com/age-digital-magic-why-are-some-game-designers-turning-paper)',
    'Bar and Neta (2006): [Humans prefer curved visual objects](https://pubmed.ncbi.nlm.nih.gov/16913943/), Psychological Science. [Review discussing the curvature effect](https://pmc.ncbi.nlm.nih.gov/articles/PMC4975689).',
    '[The von Restorff effect](https://en.wikipedia.org/wiki/Von_Restorff_effect) and a [2025 study on free recall, recognition and source memory](https://www.ovid.com/journals/jeplm/fulltext/10.1037/xlm0001518~the-von-restorff-effect-in-free-recall-recognition-and).',
    'Picture superiority: [distinctiveness account](https://link.springer.com/article/10.3758/s13421-018-0858-9) and [Listening to the picture-superiority effect](https://pubmed.ncbi.nlm.nih.gov/30895914/).',
    'Shadows and depth: [Stay in Touch! Shape and Shadow Influence Surface Contact in XR Displays](https://arxiv.org/abs/2201.01889) and [Smashing Magazine on shadows in UI design](https://smashingmagazine.com/2017/02/shadows-blur-effects-user-interface-design).',

    '## See it in motion',
    'Pictures only go so far. The paper shapes feel better in your hands, with the flip and the tap of every card. Paper Zoo is in internal testing, and you can join the test from the home page.',
    'gallery:news/paper-zoo/study.jpg,news/paper-zoo/play.jpg|Paper Zoo in play.',
  ],
};

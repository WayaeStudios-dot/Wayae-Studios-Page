import type { Post } from '../news';

export const paperZooHowItWorks: Post = {
  slug: 'paper-zoo-how-it-works',
  date: '2026-12-17',
  title: 'Paper Zoo: study the page, flip the cards, beat the clock',
  summary: 'What Paper Zoo is about, and how a level, the clock, combos, stars and lives work.',
  image: 'paper-zoo-logo.png',
  body: [
    'Paper Zoo is a paper-cut storybook memory game for Android. You study a page full of animals, watch the cards flip face down, and then race the clock to find every matching pair. It sounds simple, and it is, but there is a lot hiding inside those pages. Here is what we are aiming for and how the game works.',

    '## Why we made it',
    'We wanted a game that feels like opening a picture book. Everything in Paper Zoo is built from layered paper shapes in bright, tactile colours, from the 72 animal cards to the chapter scenes. We also wanted the play itself to be worth your time, so the game has three goals.',
    'The first is to give your memory and focus a fun workout in a way that feels like play rather than practice. The second is to help you meet animals and learn where in the world they live, without a single lecture. The third is to be easy to pick up for a few minutes at a time, whoever you are. It is a storybook for everyone, not just for kids.',

    '## How a level works',
    'Every level is one page of the book, and every page follows the same three beats.',
    'Study. All of the cards start face up. You get a few seconds to look at the page and remember where each animal sits. Early levels give you a relaxed moment, a couple of seconds for a tiny board. Later pages give you a shorter look, so your eyes have to work faster.',
    'Flip. The cards turn face down together and the paw-print backs appear. This is the moment the page goes from a picture to a puzzle.',
    'Match. A timer bar starts to run. Tap two cards to flip them. If they show the same animal, they stay face up as a pair. If not, they turn back and you try again. Find every pair before the bar runs out and you win the page.',
    'Wrong guesses never cost you anything except time and your combo. Only running out of time costs you a life, which we will get to below.',
    'gallery:news/paper-zoo/study.jpg,news/paper-zoo/play.jpg|The study phase, then the match phase with cards flipped face down.',
    'svg:level-flow|One level from start to finish.',

    '## Beating the clock',
    'The time you get depends on how many pairs are on the board. On the first level you have eight seconds plus four seconds for each pair. As you move through the book, the clock gradually tightens, so by the last levels you have a bit over three seconds per pair. We tuned the curve so that it feels like you are getting better, not like the game is getting unfair.',
    'Each chapter also has its own rhythm. The fourth and eighth levels are gentler ones with a smaller board and extra time, a place to catch your breath. The tenth level is the finale of the chapter, with the tightest clock of the set.',
    'If you run out of time, the game is kind about the second try. Your next attempt at that same level gets ten percent more time, and that extra help can build up over a few tries. It is there to keep a tough page from becoming a wall.',


    '## Combos, points and stars',
    'Every pair you match is worth 100 points. Match pairs back to back and you build a combo, which adds 25 more points for each match in the streak, up to a bonus of 100. A wrong guess resets the streak, so the best players slow down just enough to be sure.',
    'When you finish a page you also earn 10 points for every whole second left on the clock. And if you finish without a single wrong guess, you get a 200-point bonus for a perfect page.',

    'Stars are decided by how much time you have left. Finish with more than half of the clock remaining and you earn three stars. More than a quarter earns two, and anything else earns one. You can replay any finished level from the map to chase a better result, and only your best score for each level counts, so replaying can never inflate your total.',
    'svg:scoring-stars|Where the points and stars come from.',

    '## What the research says',
    'We like to check our ideas against the evidence, and the picture is encouraging but needs honest wording.',
    'Recalling facts from memory is one of the best-supported ways to learn them. Decades of work on the testing effect, summarised in [this Carnegie Mellon overview](https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/) and [Karpicke\'s 2025 review](https://learninglab.psych.purdue.edu/downloads/2025/2025_Karpicke_Retrieval_Based_Learning_Review.pdf), shows that trying to retrieve information beats simply re-reading it. Matching an animal to its pair, or deciding whether a fact is true, is exactly that kind of retrieval.',
    'Games can also work as learning tools. A [meta-analysis of digital games for learning](https://link.springer.com/article/10.1007/s10648-019-09498-w) found that game design matters more than the medium, and a [review of game-based learning in early childhood](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11018941/) reported positive effects on cognitive and engagement outcomes. A small [classroom study of a card-based programme](https://core.ac.uk/works/8217441) also found gains in children\'s working memory, though it was preliminary.',
    'There is an important limit. The [scientific consensus on brain training](https://longevity.stanford.edu/a-consensus-on-the-brain-training-industry-from-the-scientific-community/) and a [review of the evidence](https://www.pubmed.gov/27697851/) find that people reliably get better at the games they practise, but there is little proof that this makes them sharper in everyday life. So we do not promise that Paper Zoo will make you smarter. We promise a fun way to practise remembering, and to pick up a few animal facts along the way.',

    '## A book of ten chapters',
    'Paper Zoo is organised as a storybook with 10 chapters of 10 levels each, 100 levels in all. Every chapter takes you to a different part of the world and opens with its own title page showing the scene and the animals you are about to meet.',
    'You travel through Africa, Asia, Europe, North America, South America and Australia, then on to the Poles and the Oceans. After that comes a chapter in the Garden, with its ladybugs, bees and snails, and the last chapter, Around the World, which reviews every animal you have met. In total there are 72 animals, from lions and pandas to axolotls, quokkas, puffins and seahorses.',
    'A level opens when you finish the one before it, and the map shows your stars so you can see where to go back and improve.',
    'gallery:news/paper-zoo/chapter.jpg,news/paper-zoo/map.jpg|A chapter title page and the chapter map, with stars for every level.',
    'gallery:scenes/africa.jpg,scenes/asia.jpg,scenes/europe.jpg,scenes/north_america.jpg,scenes/south_america.jpg,scenes/australia.jpg,scenes/polar.jpg,scenes/oceans.jpg,scenes/garden.jpg|The chapter scenes, from the savanna to the garden.',

    '## Growing difficulty',
    'The boards start small. The very first level is a tiny grid with just three pairs, so you can learn the rhythm of study, flip and match. As the book goes on, the grid grows step by step until you are facing boards of 18 pairs on a six-by-six grid.',
    'Each chapter has eight animals of its own, and the bigger boards in later chapters bring in animals you already met in earlier ones. That means the book quietly reviews what you have learned while it gets harder. Some boards with an odd number of spaces leave the centre cell empty, which keeps the layout neat.',
    'svg:difficulty|The board grows from 3 pairs to 18. The dips are the gentler pages on levels 4 and 8 of every chapter.',
    'gallery:news/paper-zoo/bigger.jpg|A bigger board in the Asia chapter.',

    '## Lives and hints',
    'You have three lives. A life is lost when time runs out on a page, never because of a wrong guess. When you are out of lives you can wait, since one life comes back every 20 minutes, or you can choose to watch a short rewarded ad to get a life back. Watching an ad is always your choice.',
    'On a tough page, a hint lets you peek at the cards for a moment. A hint is also unlocked by an optional ad. The clock waits while a hint is showing, so you are not punished for asking.',
    'You can pause at any time. The pause screen hides the board so nobody can use it to study the cards, and it gives you a way to resume, restart the level, go to the map or switch sound on and off. Restarts are limited, and they come back over time, so a level cannot be restarted again and again to memorise it.',

    '## True or False',
    'Besides the book, Paper Zoo has a second way to play. True or False gives you a round of ten statements about animals, each with a picture. You decide if it is true or false, and then the game explains the answer, so you learn something either way.',
    'Some of them might surprise you. Is it true that an elephant trunk has a bone in it? It is not: a trunk is made of around 40,000 muscles. And a giraffe has just seven neck bones, exactly the same number as you. There are 66 statements in the pool, and each round is a fresh mix of about half true and half false ones, with never two about the same animal. You earn stars based on how many you get right.',

    'gallery:news/paper-zoo/quiz.jpg,news/paper-zoo/home.jpg|True or False, and the home screen.',

    '## Where Paper Zoo is now',
    'Paper Zoo is in internal testing on Android. Our testers are playing through the chapters and helping us tune difficulty, timing and the overall feel. If you would like to be one of them, you can sign up on the home page and we will send you an invite.',
    'Thank you for reading, and happy matching!',
  ],
};

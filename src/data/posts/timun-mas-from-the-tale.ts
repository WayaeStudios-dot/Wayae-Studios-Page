import type { Post } from '../news';

export const timunMasFromTheTale: Post = {
  slug: 'timun-mas-from-the-tale',
  date: '2026-12-24',
  title: 'Devlog: starting from the tale of Timun Mas',
  summary: 'Before any code, there was a story. How we read Timun Mas dan Buto Ijo, where the versions differ, and why a chase suits an endless runner.',
  body: [
    'img:news/timun-tale/hero.jpg|From our story pages: Timun Mas runs home to Mbok Srini.',
    'Every game starts somewhere. For Timun Mas dan Buto Ijo, it started with a story, not a mechanic. This devlog is about that starting point: what we read, what we noticed, and the questions that shaped how we are approaching the game. It is not a look at the finished product, because there is not one yet.',

    '## Why a folktale?',
    'A good chase is already a game. Someone is behind you, you are running, and the world keeps putting things in your way. Timun Mas has all of that, and it is a story that many people in Indonesia grew up hearing, especially in Central and East Java, where it is a beloved part of the local folklore, according to [Wikipedia\'s summary](https://en.wikipedia.org/wiki/Timun_Mas).',
    'It also suits a studio that likes games with something to learn in them: a story with real roots, passed down and retold, is a good place to start.',

    '## Reading the tale',
    'The core of the story is simple, and most retellings agree on it. A widow, Mbok Srini, longs for a child. A green giant, Buto Ijo, gives her a cucumber seed, and in return she promises him the child when she grows up. The seed grows into a golden cucumber, and inside is a baby girl, Timun Mas. As the years pass, the giant\'s return gets closer.',
    'A hermit helps. He gives Timun Mas four small packets: cucumber seeds, needles, salt and terasi, a fermented shrimp paste. When Buto Ijo comes, she runs and throws them behind her one at a time. Each one becomes an obstacle: a field of tangling cucumber vines, a thicket of sharp bamboo, a great sea, and finally boiling mud. You can read versions of this in [Wikipedia](https://en.wikipedia.org/wiki/Timun_Mas) and in [TIMES Indonesia\'s retelling](https://timesindonesia.co.id/english/305531/folktale-the-legend-of-timun-mas).',
    'gallery:news/timun-tale/panel_02.jpg,news/timun-tale/panel_05.jpg,news/timun-tale/panel_07.jpg|From our story pages: the giant\'s offer, the hermit\'s gift and the cucumber vines.',
    'gallery:news/timun-tale/panel_08.jpg,news/timun-tale/panel_09.jpg|The bamboo thicket and the boiling mud.',
    'What struck us is the structure. It is a chase in escalating stages, with four gifts used in a fixed order. That is close to how an action game is paced.',

    '## Where the versions differ',
    'Folktales live in many tellings, and Timun Mas is no exception. Some of the differences are small. Some change what the story means.',
    'The origin of Timun Mas varies. In some tellings she is born from a golden cucumber and raised by the widow Mbok Srini. In others the giant\'s claim is tied to a childless couple who found a baby. The ending varies too. In several versions the salt becomes a sea that drowns the giant, while in others he survives the sea and is only defeated by the mud from the terasi.',
    'Even the tone changes. [Wikipedia notes](https://en.wikipedia.org/wiki/Timun_Mas) a 2016 children\'s edition in which Buto Ijo is a lonely giant who only wants Timun Mas as a friend. A [2021 study of an intertextual retelling in an advertisement](https://journal.unnes.ac.id/sju/index.php/sutasoma/article/view/42836) points out that the folk version ends tragically for the giant, while the advertisement gives it a happy ending.',
    'For our story pages we made some choices. We kept the seed-and-promise opening, the hermit\'s four packets in their traditional order, and the mud ending. In our telling Buto Ijo crosses the sea before the mud finally stops him. Nothing about this is the one true version. It is the version we found works best for ten illustrated pages.',

    '## Who is Buto Ijo?',
    'The name is simple: "ijo" means green, and "buto" is a giant. In Javanese lore the word is used for giants or invisible spirits, as the [Mask Museum\'s note on the Javanese Buto](https://www.maskmuseum.org/?p=2093) explains. That matters, because Buto Ijo is not just a big brute. He belongs to a world of spirits and bargains, and he makes a deal with a lonely widow.',
    'It also shapes how he looks. In a chase he is always behind you, so he has to read at a glance: big, unmistakably green, with patterned skin and a torn red cloth.',

    '## What the tale teaches',
    'Scholars have read the story in many ways. Character-education studies point to values like honesty, responsibility and hard work. An [ecocritical reading](https://english.binus.ac.id/?p=10118) finds in it a message about living without greed and in balance with the natural world. It is also, at heart, a story about a mother\'s love and a child\'s courage and quick thinking.',
    'For us the most important lesson is the one in the gifts. Timun Mas does not win by being strong. The packets are ordinary things: seeds, needles, salt, a bit of shrimp paste. She wins by using what she has, at the right moment. We would like the game to feel like that, with the player winning by timing and nerve, not by power.',

    '## Why an endless runner?',
    'Once we saw the tale as a chase, the genre followed. The runner was popularised by [Canabalt](https://en.wikipedia.org/wiki/Canabalt), made by Adam Saltsman in 2009 for a game-jam challenge about doing the bare minimum. Saltsman has described wanting to make a one-button game that he thought was really fun, and the only control is jump, where holding the button makes you jump higher. [Game Developer\'s profile of Saltsman](https://www.gamedeveloper.com/design/lessons-from-a-master-adam-saltsman) and his notes on [tuning Canabalt](https://gamedeveloper.com/design/tuning-canabalt) are a useful read for anyone interested in how little a game needs.',
    'A runner suits Timun Mas for a simple reason: a chase has one verb, and that verb is run. You never get to stop and fight the giant, and the story never lets Timun Mas turn around either. The question is not whether you will be chased, but how long you can keep going. The giant stays behind you, and everything else is about staying ahead.',

    '## Questions we are still asking',
    'Adapting a tale means making choices, and we are still making some of them. How frightening should the giant be for a game that families can play? How should the four magic packets show up in play? How do we keep the heart of the story, a clever girl and a mother who loves her, while turning it into something you play in short bursts?',
    'We do not have final answers, and that is part of why we wanted to write this down. We would rather think in public than pretend the answers were obvious.',

    '## Reading list',
    'The tale: [Timun Mas on Wikipedia](https://en.wikipedia.org/wiki/Timun_Mas) and [TIMES Indonesia\'s retelling](https://timesindonesia.co.id/english/305531/folktale-the-legend-of-timun-mas).',
    'Buto Ijo and Javanese giants: [Mask Museum, Javanese Buto](https://www.maskmuseum.org/?p=2093).',
    'Readings and variants: [an intertextual study of Timun Mas and Buto Ijo in an advertisement](https://journal.unnes.ac.id/sju/index.php/sutasoma/article/view/42836) and an [ecocritical reading of Timun Emas](https://english.binus.ac.id/?p=10118).',
    'The runner: [Canabalt](https://en.wikipedia.org/wiki/Canabalt), [Lessons from a master: Adam Saltsman](https://www.gamedeveloper.com/design/lessons-from-a-master-adam-saltsman) and [Tuning Canabalt](https://gamedeveloper.com/design/tuning-canabalt).',
    'Thank you for reading. If you know a version of the story that is different from the ones above, we would love to hear it.',
  ],
};

export interface PostImage {
  src: string
  alt: string
  caption?: string
}

export interface Post {
  id: string
  weekLabel: string
  date: string
  title: string
  summary: string
  tags: string[]
  body: string[]
  images?: PostImage[]
}

export const posts: Post[] = [
  {
    id: 'kickoff',
    weekLabel: 'Pre-season',
    date: '2026-07-25',
    title: 'Project kickoff',
    summary: 'Brief locked with Felix.',
    tags: ['admin', 'kickoff'],
    body: [
      'Locked the brief with Felix. Firmament is a four-minute 2D hand-drawn short on twos at 24 fps, with characters layered over 3D camera-tracked environments.',
      'Dexter: character design, storyboard, rough animation, colour and background. Felix: script, sound, edit and delivery.',
    ],
  },
  {
    id: 'week-01',
    weekLabel: 'Week 1',
    date: '2026-09-04',
    title: 'Responsibility matrix and format',
    summary: 'Responsibility matrix and project format set.',
    tags: ['pre-production', 'worldbuilding'],
    body: [
      'Wrote the responsibility matrix with Felix. Felix: script, sound, compositing and editing, grade and export, documentation. Dexter: concept and character design, storyboard, rough and clean-up animation, colour and background. Shared R/A: concept art and storyboard. Consulted: script and compositing. Contribution to animation and colour: Felix.',
      'Format: about four minutes, 2D characters on twos at 24 fps, 3D camera-tracked environments. Setting: c. 2210s, post-apocalyptic, military-tech, Hong Kong MTR-inspired station architecture.',
    ],
  },
  {
    id: 'week-04',
    weekLabel: 'Week 4',
    date: '2026-09-25',
    title: 'Character turnarounds',
    summary: 'Four character turnaround sheets completed.',
    tags: ['character design', 'turnarounds'],
    body: [
      'Drew and inked four character turnaround sheets: Singjik, Mutsumi, Nozomi and Cyanos. Each sheet has front, side and back views with secondary details.',
      "Singjik: cap, ponytail, cropped tactical jacket, GAZER backpack mount. Mutsumi: mask, sleeveless top, loose trousers, leg armour. Nozomi: short bob, sleeveless tactical top, belt, forearm wraps, loose trousers. Cyanos: headset, long cloak, gloves, rifle.",
      'All four sheets carry the joint credit.',
    ],
    images: [
      {
        src: '/blog/sheet-singjik.webp',
        alt: 'Singjik character turnaround sheet with front, side and back views, cap, ponytail, cropped tactical jacket, knee pads and boots.',
        caption: 'Singjik turnaround sheet.',
      },
      {
        src: '/blog/sheet-mutsumi.webp',
        alt: 'Mutsumi character turnaround sheet with front, side and back views, red hair, face mask, sleeveless top, loose trousers and leg armour.',
        caption: 'Mutsumi turnaround sheet.',
      },
      {
        src: '/blog/sheet-nozomi.webp',
        alt: 'Nozomi character turnaround sheet with front, side and back views, short bob, sleeveless tactical top, belt, wraps and loose trousers.',
        caption: 'Nozomi turnaround sheet.',
      },
      {
        src: '/blog/sheet-cyanos.webp',
        alt: 'Cyanos character turnaround sheet with front, side and back views, headset, long cape, gloves and a rifle worn across the body.',
        caption: 'Cyanos turnaround sheet.',
      },
    ],
  },
  {
    id: 'week-05',
    weekLabel: 'Week 5',
    date: '2026-10-02',
    title: 'Expression and gesture sheets',
    summary: 'Four expression and gesture sheets completed.',
    tags: ['character design', 'expressions'],
    body: [
      'Completed four expression and gesture sheets. Each sheet has eight expressions: Joy, Anticipation, Anger, Trust, Sadness, Surprise, Fear and Disgust, plus signature gestures. The sheets are line art.',
      'Singjik: deadpan default and flat anger. Cyanos: blank default. Mutsumi: open, ready posture. Nozomi: open face and punch gesture. Hand details use gloves, wraps and mechanical fists.',
    ],
    images: [
      {
        src: '/blog/expr-nozomi.webp',
        alt: 'Nozomi expression sheet with eight labelled emotions and two signature gestures, including a relaxed standing pose and a punch.',
        caption: 'Nozomi expression and gesture sheet.',
      },
    ],
  },
  {
    id: 'week-06',
    weekLabel: 'Week 6',
    date: '2026-10-09',
    title: 'Style frames',
    summary: 'Two style frames completed.',
    tags: ['style frames', 'colour'],
    body: [
      'Completed two style frames. Frame 1: Nozomi in the foreground, Cyanos behind her on the platform, teal-lit abandoned station, broken train carriage, graffiti, wet floor. Frame 2: Singjik standing, Mutsumi crouched, green-lit wrecked station, pillar marked 110.',
      'Both frames include the colour palette strips. Lighting: overhead fluorescents, green and teal fill, deep blacks, warm skin tones. The frames are the colour and lighting reference for later shots.',
    ],
    images: [
      {
        src: '/blog/styleframe-01.webp',
        alt: 'Style frame of Nozomi in the foreground and Cyanos behind her in a teal-lit abandoned metro station with a wrecked train carriage.',
        caption: 'Style frame 1: Nozomi and Cyanos.',
      },
      {
        src: '/blog/styleframe-02.webp',
        alt: 'Style frame of Singjik standing and Mutsumi crouched in a green-lit wrecked metro station with a crushed train and a pillar marked 110.',
        caption: 'Style frame 2: Singjik and Mutsumi.',
      },
    ],
  },
  {
    id: 'week-07',
    weekLabel: 'Week 7',
    date: '2026-10-16',
    title: 'Storyboard: scenes 1 to 6',
    summary: 'Scenes 1 to 6 boarded. Storyboard: 18 scenes, 33 pages.',
    tags: ['storyboard', 'scene 1'],
    body: [
      'Boarded scenes 1 to 6. Storyboard: 18 scenes, 33 pages, five panels per page on the 16:9 template.',
      'Scene 1 panels: raven, transport on the road, guards at a Do Not Enter cordon, workers moving crates, commander giving orders. Scene 6: Mutsumi, GAZER, two paradoxes, eye movement, gun and sword. Wrote action notes on each panel.',
    ],
    images: [
      {
        src: '/blog/board-01.webp',
        alt: 'Storyboard page 1 showing a raven in the sky, a military truck on the road, armed guards at a Do Not Enter cordon, workers moving crates and a commander giving orders.',
        caption: 'Storyboard page 1, scene 1.',
      },
      {
        src: '/blog/board-06.webp',
        alt: 'Storyboard page 6 showing Mutsumi noticing a hovering GAZER drone, two shadowy paradoxes appearing, a close-up of his eye, him firing and slashing with a sword.',
        caption: 'Storyboard page 6, scene 6.',
      },
    ],
  },
  {
    id: 'week-08',
    weekLabel: 'Week 8',
    date: '2026-10-23',
    title: 'Storyboard: scenes 7 to 13',
    summary: 'Scenes 7 to 13 boarded.',
    tags: ['storyboard', 'action'],
    body: [
      'Boarded scenes 7 to 13. Side A: Singjik and Mutsumi. Side B: Cyanos and Nozomi.',
      'Scene 9: Singjik fires on the move, Mutsumi rises, Singjik fires high, Mutsumi cuts low. Scene 12: Singjik smacks Mutsumi, Mutsumi pulls a grenade, Singjik kicks it toward camera. Wrote page titles and action notes.',
    ],
    images: [
      {
        src: '/blog/board-09.webp',
        alt: 'Storyboard page 9 showing Singjik firing on the move, Mutsumi rising with a sword swing, and the two fighting together in a corridor.',
        caption: 'Storyboard page 9, scene 9.',
      },
      {
        src: '/blog/board-12.webp',
        alt: 'Storyboard page 12 showing Singjik smacking Mutsumi, Mutsumi pulling a grenade, and Singjik kicking the grenade toward the camera.',
        caption: 'Storyboard page 12, scene 12.',
      },
    ],
  },
  {
    id: 'week-09',
    weekLabel: 'Week 9',
    date: '2026-10-30',
    title: 'Storyboard: scenes 14 to 18',
    summary: 'Scenes 14 to 18 boarded. Storyboard complete at 33 pages.',
    tags: ['storyboard', 'climax'],
    body: [
      "Boarded scenes 14 to 18. Scene 14: Cyanos fires at a paradox. Scene 15: Nozomi punches, sees a teammate on the balcony, throws him the shotgun. Scene 17: Nozomi's punch stopped, Cyanos fires, Mutsumi winds up a slash, the entity blocks. Scene 18: ceiling returns to normal, Mutsumi on the floor, Nozomi on her back, Singjik sits with one GAZER, Cyanos on debris.",
      'Storyboard complete: 33 pages, 18 scenes. Marked continuous camera moves and shot-reverse-shot pages in the notes.',
    ],
    images: [
      {
        src: '/blog/board-14.webp',
        alt: 'Storyboard page 14 showing Cyanos firing a rifle and a paradox taking the shot in the shoulder.',
        caption: 'Storyboard page 14, scene 14.',
      },
      {
        src: '/blog/board-15.webp',
        alt: 'Storyboard page 15 showing Nozomi punching a paradox, seeing a teammate, and throwing a shotgun to him.',
        caption: 'Storyboard page 15, scene 15.',
      },
      {
        src: '/blog/board-17.webp',
        alt: 'Storyboard page 17 showing Nozomi preparing to fight, her punch being stopped, Cyanos firing, Mutsumi wind up a slash, and the boss blocking.',
        caption: 'Storyboard page 17, scene 17.',
      },
      {
        src: '/blog/board-18.webp',
        alt: 'Storyboard page 18 showing the ceiling returning to normal, Mutsumi exhausted on the floor, Nozomi lying and smiling, Singjik sitting with one GAZER and Cyanos watching from debris.',
        caption: 'Storyboard page 18, scene 18.',
      },
    ],
  },
  {
    id: 'week-10',
    weekLabel: 'Week 10',
    date: '2026-11-06',
    title: 'Storyboard revisions',
    summary: 'Storyboard pages refined and redrawn after Week 9 review.',
    tags: ['storyboard', 'revision'],
    body: [
      'Refined storyboard pages and redrew selected boards after the week 9 review. Updated action notes.',
    ],
  },
  {
    id: 'week-11',
    weekLabel: 'Week 11',
    date: '2026-11-13',
    title: 'Animatic assembly',
    summary: 'Animatic assembled in DaVinci Resolve from the 33 boards and scratch audio.',
    tags: ['animatic', 'editing'],
    body: [
      'Felix assembled the animatic in DaVinci Resolve using the 33 board pages, scratch audio, holds and cuts.',
    ],
  },
  {
    id: 'week-12',
    weekLabel: 'Week 12',
    date: '2026-11-20',
    title: '10-second prototype',
    summary: '10-second prototype completed.',
    tags: ['prototype', 'pipeline'],
    body: [
      'Completed the 10-second feasibility prototype. Used it to test the 2D-over-3D pipeline.',
    ],
  },
  {
    id: 'week-13',
    weekLabel: 'Week 13',
    date: '2026-11-27',
    title: 'Board redo',
    summary: 'Additional storyboard boards redrawn after review.',
    tags: ['storyboard', 'revision'],
    body: [
      'Redrew additional storyboard boards after the week 9 review. Updated action notes.',
    ],
  },
  {
    id: 'week-14',
    weekLabel: 'Week 14',
    date: '2026-12-04',
    title: 'Animatic timing review',
    summary: 'Animatic timing reviewed; runtime 4:05.',
    tags: ['animatic', 'timing'],
    body: [
      'Reviewed the animatic timing. Marked holds, trims and pages needing an extra panel: before Mutsumi reacts to the smack, around the grenade kick, between attacks in the boss fight. Felix re-exported the edit.',
      'Runtime: 4:05. The animatic includes scratch audio and room tone.',
    ],
  },
  {
    id: 'week-15',
    weekLabel: 'Week 15',
    date: '2026-12-11',
    title: 'Staging and 3D environment',
    summary: 'Staging reference received; Venaport 3D blockouts in progress.',
    tags: ['staging', '3D'],
    body: [
      'Felix drew the staging and layout reference: metro interior (platform, stairs, seats, rail bed, arch corridor) and exterior (city blocks, station entrance). Used the reference to plan colour and background layers and 2D placement over the 3D camera.',
      'Venaport city and Venaport centre 3D blockouts in Blender are in progress. Layer plan: ceiling, far wall, mid-ground train, platform, foreground debris, character layers. The 3D blockout is the camera base for the 2D layers.',
    ],
    images: [
      {
        src: '/blog/staging-interior.webp',
        alt: 'Staging layout sheet drawn by Felix showing the metro interior split into levels: stairs and platform, seats, rails, arch corridor and a floor layer.',
        caption: 'Metro interior staging reference, drawn by Felix.',
      },
      {
        src: '/blog/staging-exterior.webp',
        alt: 'Staging layout sheet drawn by Felix showing the city blocks, the metro station entrance and the exterior tunnel mouth.',
        caption: 'Metro exterior staging reference, drawn by Felix.',
      },
    ],
  },
  {
    id: 'week-16',
    weekLabel: 'Week 16',
    date: '2026-12-18',
    title: 'Semester wrap',
    summary: 'Pre-production complete; 3D environment in progress.',
    tags: ['milestone', 'wrap-up'],
    body: [
      'Semester 1 pre-production complete: four character sheets, four expression sheets, two style frames, 33-page/18-scene storyboard with revisions, 4:05 animatic, 10-second prototype, colour and background plan.',
      '3D environment in progress. Next: rough animation for Act 3 climax and Act 2 rising action.',
    ],
  },
]

import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Mizunoma', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The Book lines, the minutes and the buttons. Text on it is chosen for you.', default: '#d2b48c' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see. The headline runs down the page, so keep it short.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: EMPHASIS, default: 'An hour with your eyes closed.', maxLength: 48, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'A Japanese head spa in the Arts District. One guest, one basin, and nobody talks unless you do.', maxLength: 170 },
        { type: 'text', id: 'hero.cta', label: 'Main link', help: 'Keep the word “Book”.', default: 'Book a time', maxLength: 22, required: true },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Photo',
          help: 'Taken from straight above, wide. The right half should be calm, because the headline runs over it. The moving water only plays on the photo that came with the site.',
          default: { src: '/photos/hero-1400.webp', alt: 'From above: a hand combs long wet hair through a dark stone basin while a thread of water falls into it.', width: 1400, height: 792 },
        },
      ],
    },
    {
      id: 'hour',
      label: 'The hour',
      description: 'One visit from the door to the tea. The first five moments each have a photo, in this order.',
      fields: [
        { type: 'text', id: 'hour.title', label: 'Heading', help: EMPHASIS, default: 'An hour, mostly water.', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'hour.moments',
          label: 'Moments',
          itemLabel: 'Moment',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'minute', label: 'Minute', default: '', maxLength: 4, required: true },
            { type: 'longText', id: 'text', label: 'What happens', default: '', maxLength: 180, required: true },
          ],
          default: [
            { minute: '0', text: 'Shoes off at the step. We show you the room, then we stop talking.' },
            { minute: '10', text: 'You lie back with your neck in the curve of the stone. Dry hair first: a boxwood comb, slower than you would ever do it.' },
            { minute: '20', text: 'Then the water. Warm, thin, from the hairline back, for as long as it takes to stop listening for it.' },
            { minute: '40', text: 'Fingertips in small circles at the temples, behind the ears, along the ridge where the neck begins.' },
            { minute: '55', text: 'A dry cloth, roasted tea, and a chair nobody needs back.' },
          ],
        },
        { type: 'image', id: 'hour.photo1', label: 'Photo 1', default: { src: '/photos/corridor-900.webp', alt: 'A pair of canvas shoes left in front of a pale wooden step. A dark corridor behind it, one paper lamp on the floor.', width: 900, height: 1125 } },
        { type: 'image', id: 'hour.photo2', label: 'Photo 2', default: { src: '/photos/comb-1000.webp', alt: 'A hand draws a fine-toothed boxwood comb down through long dry hair.', width: 1000, height: 667 } },
        { type: 'image', id: 'hour.photo3', label: 'Photo 3', help: 'Across the whole page. Keep the lower left dark, the words are printed there.', default: { src: '/photos/strands-1400.webp', alt: 'Very close: clear water running through wet black hair.', width: 1400, height: 792 } },
        { type: 'image', id: 'hour.photo4', label: 'Photo 4', default: { src: '/photos/temples-900.webp', alt: 'Two wet hands resting at the temples of someone lying back, a folded blue cloth over the eyes.', width: 900, height: 1200 } },
        { type: 'image', id: 'hour.photo5', label: 'Photo 5', default: { src: '/photos/tea-700.webp', alt: 'A stoneware cup of roasted tea, steaming, beside a folded blue cloth.', width: 700, height: 875 } },
      ],
    },
    {
      id: 'name',
      label: 'The name',
      description: 'What the name means. The large character is part of the design.',
      fields: [
        { type: 'text', id: 'name.title', label: 'Heading', help: EMPHASIS, default: 'The room where the water is.', maxLength: 70, required: true },
        { type: 'longText', id: 'name.text', label: 'Text', default: 'That is what Mizunoma says. Mizu is water. Ma is a room, and it is also the pause between two sounds. You write it as a gate with the sun showing through.', maxLength: 260 },
        { type: 'longText', id: 'name.more', label: 'Second text', default: 'In Japan a head spa is an ordinary thing, a long wash and massage that hair salons add to a haircut. We left out the haircut.', maxLength: 260 },
      ],
    },
    {
      id: 'services',
      label: 'Menu',
      description: 'The heading above your menu. The rituals themselves are on the Services page of the dashboard. Each board is drawn wet as far as its minutes go.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'How long can you lie still?', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'Cypress goes dark where it is wet. Each board is wet as far as its minutes go.', maxLength: 160 },
      ],
    },
    {
      id: 'scalp',
      label: 'Your scalp',
      description: 'What you do and what you do not claim. Keep it to what happens and how it feels: no hair growth, no treatment of any condition.',
      fields: [
        { type: 'text', id: 'scalp.left', label: 'Heading, left of the parting', default: 'Look first,', maxLength: 24, required: true },
        { type: 'text', id: 'scalp.right', label: 'Heading, right of the parting', default: 'then wash.', maxLength: 24, required: true },
        { type: 'longText', id: 'scalp.do', label: 'Left text', default: 'We part the hair under a good lamp and tell you in plain words what is there: dry here, oily there, last week’s dry shampoo. Then we choose one cleanser to suit it.', maxLength: 260 },
        { type: 'longText', id: 'scalp.dont', label: 'Right text', default: 'It is a wash. It will not grow hair or treat a condition, and nobody here will tell you it does. If your scalp is sore or broken, let it heal and let a doctor see it first.', maxLength: 260 },
        { type: 'image', id: 'scalp.photo', label: 'Photo', help: 'From above, the parting exactly in the middle.', default: { src: '/photos/parting-1400.webp', alt: 'From above: dark hair combed to both sides of one straight parting.', width: 1400, height: 792 } },
        { type: 'text', id: 'shelf.title', label: 'Products: heading', default: 'The whole range.', maxLength: 32, required: true },
        { type: 'longText', id: 'shelf.text', label: 'Products: text', default: 'Camellia oil, tsubaki in Japanese. Two drops on the ends if you like. It is not for sale, so nobody will mention it at the door.', maxLength: 220 },
        { type: 'image', id: 'shelf.photo', label: 'Products: photo', help: 'A shelf seen straight on, running from edge to edge at three fifths of the height. The heading stands on it.', default: { src: '/photos/shelf-1300.webp', alt: 'A long wooden shelf with one small bottle of oil on it.', width: 1300, height: 735 } },
      ],
    },
    {
      id: 'before',
      label: 'Before you come',
      description: 'The room, and the answers people ask for before they book.',
      fields: [
        { type: 'text', id: 'before.title', label: 'Heading', help: EMPHASIS, default: 'Come with dirty hair.', maxLength: 48, required: true },
        { type: 'image', id: 'before.photo', label: 'Photo of the room', help: 'Wide. Keep the wall in the upper left empty, the heading is printed there.', default: { src: '/photos/room-1400.webp', alt: 'The room: a dark bed with its head at a black stone basin, water falling from a plain steel spout, a linen blind over the window.', width: 1400, height: 792 } },
        {
          type: 'list',
          id: 'before.items',
          label: 'Good to know',
          itemLabel: 'Line',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'lead', label: 'In short', default: '', maxLength: 60, required: true },
            { type: 'longText', id: 'text', label: 'The rest', default: '', maxLength: 200, required: true },
          ],
          default: [
            { lead: 'Two days without washing is good.', text: 'We would rather start with it as it is.' },
            { lead: 'Earrings and hairpins come out.', text: 'There is a small dish for them by the basin.' },
            { lead: 'Your face stays dry.', text: 'A cloth lies over your eyes. Ask, and we leave it off.' },
            { lead: 'You go home with damp hair,', text: 'unless you ask us to dry it.' },
            { lead: 'New color, braids, extensions or a hairpiece?', text: 'Call before you book. Some can be washed and some should wait.' },
            { lead: 'Talk or don’t.', text: 'If you say nothing, so do we.' },
            { lead: 'Most people fall asleep.', text: 'We wake you with the tea.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Your turn to lie back.', maxLength: 60, required: true },
        { type: 'text', id: 'book.next', label: 'Ritual whose next free time is shown', help: 'Exactly as it is named on the Services page. Leave empty for the first one.', default: 'The Still Hour', maxLength: 60 },
        { type: 'image', id: 'book.photo', label: 'Photo', help: 'The empty basin from above, dark, calm at the lower left.', default: { src: '/photos/basin-1400.webp', alt: 'The same basin from above, empty: dark water, rings spreading from one falling thread.', width: 1400, height: 792 } },
        { type: 'image', id: 'book.aside', label: 'Photo in the booking window', help: 'Tall. Shown beside the steps on a computer.', default: { src: '/photos/thread-500.webp', alt: '', width: 500, height: 889 } },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Look for the blue curtain.', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'It is a noren, the split curtain a shop in Japan hangs in its doorway when it opens and takes in when it closes. When ours is out, push through it.', maxLength: 320 },
        { type: 'image', id: 'visit.photo', label: 'Photo of the door', default: { src: '/photos/noren-1200.webp', alt: 'A wide timber doorway in a dark brick wall at dusk, a plain blue curtain in three panels hanging in it, warm light behind.', width: 1200, height: 800 } },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Please close the door quietly.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Mizunoma · Japanese Head Spa in Los Angeles', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A quiet Japanese head spa in the Los Angeles Arts District: one guest, one basin, warm water. See the hour minute by minute, the prices, and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});

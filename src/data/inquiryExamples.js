const briefExamples = {
  'Battle Rap Poster': 'I want a dark red and black poster for our next battle. Put the main matchup front and center, with the venue and ticket prices at the bottom.',
  'Other Poster Design': 'I want a green and blue poster for our campus art fair, with playful shapes and hand-drawn lettering. Please include the date, venue, and registration QR code.',
  'Brand Identity': 'I’d like a warm, playful look for our coffee shop. Think cream and forest green, with a logo we can use on cups and as our Instagram profile photo.',
  Illustrations: 'I’d like a cyclist riding through green rice fields under a blue sky. It’s for a travel guide cover, so please leave room for the title at the top.',
  'Social Media Design': 'I’d like three bright yellow and blue Instagram posts for our cold brew launch. Please show the bottle, the price, and where people can order.',
  'Publication Design': 'I want a clean blue and white program for our two-day event. We need a cover, speaker bios, and a schedule guests can scan quickly.',
  'Other Commission': 'I’d like four soft pastel stickers based on our original characters. We plan to print them together on one sheet.',
}

const serviceExamples = {
  "Battle Rap Poster": {
    "quickBrief": "a gritty fight-card poster for our league's comeback event, with the main battle up top",
    "purpose": "we're announcing our first battle card of the year on Facebook and printing a few copies for the venue",
    "communicate": "the headliner should grab people first, but the date, venue and presale price need to be easy to spot",
    "theme": "something with the energy of a FlipTop event poster, with gritty textures and dramatic portraits",
    "composition": "put the main two emcees up top, stack the rest of the battles below, then keep the sponsors at the bottom"
  },
  "Other Poster Design": {
    "quickBrief": "a playful green and blue poster for our campus art fair",
    "purpose": "we need a poster for our campus art fair, for Instagram and the boards around school",
    "communicate": "make it feel open to everyone and mention that admission is free"
  },
  "Brand Identity": {
    "quickBrief": "a logo and a simple brand look for our new neighborhood coffee shop",
    "purpose": "we're opening a small coffee shop and need a logo for our cups, signage and IG page",
    "communicate": "we want it to feel warm and familiar, like a neighborhood spot people can come back to",
    "theme": "cream and forest green, with the feel of an old cafe sign but a little cleaner",
    "composition": "maybe a wordmark with a small icon that also works by itself on a cup"
  },
  "Illustrations": {
    "quickBrief": "a cyclist passing rice fields for the cover of a travel guide",
    "purpose": "we need a cover illustration for a small guide to cycling routes in the province",
    "communicate": "it should feel calm and outdoorsy, like an early morning ride"
  },
  "Social Media Design": {
    "quickBrief": "three Instagram graphics for our cold brew launch",
    "purpose": "we're launching a cold brew next month and need a few feed posts and a story",
    "communicate": "show the bottle, the price and where to order without cramming everything in"
  },
  "Publication Design": {
    "quickBrief": "a simple program for our two-day event with the schedule and speaker bios",
    "purpose": "we need a printed program for a two-day design conference",
    "communicate": "guests should be able to find the next session and room number quickly"
  },
  "Other Commission": {
    "quickBrief": "four pastel character stickers that we can print on one sheet",
    "purpose": "we're making a small merch run for our booth and want a sticker sheet",
    "communicate": "we want the characters to feel playful and still read well at a small size"
  }
}

export function inquiryExampleDetails(field, commission) {
  return field.id === 'quickBrief' ? briefExamples[commission] : undefined
}

const fieldExamples = {
  purpose: "we need something to announce our event on Instagram and around campus",
  communicate: "we want people to know it's free and feel like they can just drop in",
  theme: "something like a '90s gig poster with big letters and a bit of grain",
  composition: "maybe a big headline up top, then the main image and the details below",
  typeColors: "cream lettering on black, with a little deep red",
  preserve: "please keep our logo and the order of the two portraits",
  width: '1080',
  height: '1350',
  otherPlatform: 'A banner on the event’s registration page.',
  battleLeague: 'First Round League, organized by the event team',
  battleMatchups: 'Loonie vs. Mhot',
  battleTitle: 'The Main Event',
  battleVenue: 'Main Hall, 123 Sample Street, Quezon City',
  battleTickets: '₱350 presale, ₱550 walk-in',
  battleSponsors: 'https://drive.google.com/drive/folders/EXAMPLE_FOLDER_ID',
  battleNotes: "can you make the main battle the biggest and keep the sponsor logos near the bottom?",
  palette: "mostly charcoal and off-white, with a little purple",
  customStyle: "kind of a post-apocalyptic look, with rough textures and big type",
  mood: "something intense right away, like a fight-night poster",
  inspiration: "old boxing posters with big type and punchy portraits",
  peopleNames: 'Alex Reyes — Host; Sam Cruz — Guest performer',
  sponsorCount: '3',
  instructions: "please keep the small text readable on a phone and leave space for a QR code",
  considerations: "we'd like a day to review it before the announcement",
  name: 'Alex Reyes',
  email: 'alex@example.com',
  facebook: 'https://www.facebook.com/your.profile',
  instagram: '@yourusername',
  otherContact: 'Viber: +63 9XX XXX XXXX',
  message: "email works best for me, usually after 5 pm",
}

const labelExamples = {
  'Brand or organization name': 'Daybreak Coffee Co.',
  'Which brand assets do you need?': 'A primary logo, a round avatar, and a color palette.',
  'What should the illustration depict?': 'A cyclist riding past rice fields at sunrise.',
  'Where will the illustration be used?': 'On the front cover of a printed travel guide.',
  'Which platforms and graphics do you need?': 'Three Instagram feed posts and one Story graphic.',
  'What content should the graphics include?': 'Launch date, product photos, prices, and an order link.',
  'What kind of publication is it?': 'A printed program for a two-day design conference.',
  'Approximate page count and available copy or images': 'About 12 pages. We have the schedule, speaker bios, and portraits.',
  'What would you like designed?': 'A sticker sheet featuring four original characters.',
  'What files or deliverables do you need?': 'A print-ready PDF and transparent PNGs for each sticker.',
  'Event name': 'Campus Art Fair',
  'Event date': 'Saturday, August 15',
  Venue: 'Main Hall, City Arts Center',
  'Event schedule': 'Doors at 4:00 PM, program starts at 5:00 PM',
  Organizer: 'Campus Arts Society',
  'Ticket information': '₱200 advance, ₱250 at the door',
  'Important announcements': 'Bring a student ID for discounted admission.',
  'Product or service': 'A neighborhood coffee shop’s new cold brew.',
  'Promotional offer': 'Buy one cold brew and get the second at half price.',
  'Main selling point': 'Brewed fresh daily using locally sourced beans.',
  'Call to action': 'Order online by Friday.',
  'Target audience': 'College students and young professionals in the area.',
  'Game title': 'Valorant',
  'Featured characters': 'Jett and Phoenix',
  'Player or team names': 'Team North vs. Team South',
  'Preferred skins or character appearances': 'Default outfits with matching team colors.',
  'Tournament or event information': 'Campus Invitational finals, streamed Saturday at 7:00 PM.',
  'Main subject': 'A portrait of the birthday celebrant.',
  'Occasion or purpose': 'A print to display at a graduation celebration.',
  'Preferred visual treatment': 'A warm photo collage with soft lighting.',
  'Required text': 'Class of 2027',
  'Product name': 'Daybreak Cold Brew',
  'Product description': 'A bottled cold brew made with locally sourced coffee beans.',
  'Key product features': 'Unsweetened, 250 mL, and ready to drink.',
  'Promotional message': 'A smooth start to your morning.',
  'Required call to action': 'Order now through the shop’s website.',
  'Available product photographs': 'Front and side product shots on a white background.',
  Sport: 'Basketball',
  'Athlete or team names': 'North City vs. South City',
  'Featured players': 'Alex Reyes, team captain, jersey number 12.',
  'Match or tournament information': 'City League semifinal, best-of-three series.',
  'Event date and venue': 'August 15 at the City Sports Center.',
  'Team colors': 'Navy blue and gold.',
  'Available photographs and logos': 'Team portraits and both team logos as transparent PNGs.',
  'Campaign name': 'Bring Your Own Cup',
  'Campaign objective': 'Encourage customers to switch to reusable cups.',
  'Existing brand guidelines': 'Use the current logo, forest green, and the brand’s approved typeface.',
  'Key message': 'Small habits make a big difference.',
  'Describe the project in detail': 'A poster announcing a weekend zine swap, with a list of participating artists.',
  'Describe the main subject': 'A close-up of the lead performer holding a microphone.',
  'Who should appear?': 'Two performers and the event host.',
  'Names and titles to print': 'Alex Reyes — Host; Sam Cruz — Headliner',
  'Exact headline copy': 'ONE NIGHT, TWO FINALISTS',
  'Exact event information to print': 'August 15 · 7:00 PM · Main Hall',
  'Which logos must appear?': 'The league logo and the venue logo.',
  'Sponsor names': 'Daybreak Coffee Co. and City Print Studio.',
  'Exact supporting copy': 'Doors open at 5:00 PM. Limited seats available.',
  'Describe the additional graphic elements': 'A halftone background, torn-paper textures, and a QR code.',
  'Exact call to action': 'Scan to reserve your seat.',
}

export function inquiryExample(field, commission) {
  const example = field.placeholder ?? serviceExamples[commission]?.[field.id] ?? fieldExamples[field.id] ?? labelExamples[field.label] ??
    (field.type === 'links' ? 'https://example.com/references' : undefined)
  return example ? 'ex. ' + example : undefined
}

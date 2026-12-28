import { workDetails } from './workDetails'
import sketch1 from '../assets/works/cathedral-of-barcelona-digital.png'
import sketch2 from '../assets/works/floral-blooms.png'
import sketch3 from '../assets/works/the-philippine-fast-transpo.png'
import sketch4 from '../assets/works/shade-test-bumblebee.png'
import sketch5 from '../assets/works/cathedral-of-barcelona-scanned.png'
import sketch6 from '../assets/works/effects-of-socmed.png'
import sketch7 from '../assets/works/stitch-eating-betamax.png'
import sketch8 from '../assets/works/dominance-vs-proportion.png'
import sketch9 from '../assets/works/mcu-thru-lines.png'
import sketch10 from '../assets/works/types-of-symmetry.png'
import sketch11 from '../assets/works/ermitanyo-art-timeline.png'
import sketch12 from '../assets/works/end-of-an-era.png'
import art1 from '../assets/works/tara-g-pero-sino-ang-taya.png'
import art2 from '../assets/works/you-cannot-prompt-creativity.png'
import art3 from '../assets/works/ctrl-o-linus-numero-uno-4-champion-post.png'
import art4 from '../assets/works/shirt-mockup-you-cannot-prompt-creativity.png'
import art5 from '../assets/works/kuwagagohan-talay-talay-tryouts-results.png'
import art6 from '../assets/works/rapugutan-apokalipsis-2-official-poster.png'
import art7 from '../assets/works/shirt-mockup-pray-for-us-gta-6-inspired-shirt.png'
import art8 from '../assets/works/ahon-17-loonie-vs-mhot-test-poster.png'
import art9 from '../assets/works/pray-for-us-gta-6-inspired-shirt-stylescape.png'
import art10 from '../assets/works/write-off-way-3-mzhayt-vs-baltz-test-poster.png'
import art11 from '../assets/works/write-off-way-3-plazma-vs-nasha-face-off.png'
import art12 from '../assets/works/kuwagagohan-talay-talay-official-logo.png'
import art13 from '../assets/works/vistory.png'
import art14 from '../assets/works/the-graphic-resume-of-a-hyperfocus.jpg'
import art15 from '../assets/works/all-in-mlbb-cover-photo.png'
import art16 from '../assets/works/lush-visual-test.png'
import art17 from '../assets/works/ez-mil.png'
import art18 from '../assets/works/alien-rrykaye.jpg'
import art19 from '../assets/works/bwelta-balentong-11-results.png'
import art20 from '../assets/works/2-billion-worth-of-oops.jpg'
import art21 from '../assets/works/bato-bato-pick.png'
import art22 from '../assets/works/kaye.png'
import art23 from '../assets/works/mlbb-community-masters.png'
import art24 from '../assets/works/hindi-ka-ba-karmahin-niyan.png'
import art25 from '../assets/works/multimatum-negho-gy.png'
import art26 from '../assets/works/suffocation.png'
import art27 from '../assets/works/pag-corrupt.png'
import art28 from '../assets/works/the-golden-era.png'
import art29 from '../assets/works/comic-sans.png'
import art30 from '../assets/works/depression.png'
import art31 from '../assets/works/king-of-diamonds.png'
import art32 from '../assets/works/where-the-old-gods-at-gl.png'
import art33 from '../assets/works/dreams.png'
import art34 from '../assets/works/a-i-poster.jpg'
import art35 from '../assets/works/lato-lato.jpg'
import art36 from '../assets/works/welcome-to-threads.jpg'

const categoryNames = {
  B: 'Brand Identity',
  I: 'Illustration',
  P: 'Poster Design',
  S: 'Social Media',
  U: 'Publication',
}

const categories = codes => [...codes].map(code => categoryNames[code])

const gallery = [
  { title: "Tara G! Pero Sino ang Taya?", slug: 'tara-g-pero-sino-ang-taya', thumbnail: art1, categories: categories('PS'), aspectRatio: '565 / 799' },
  { title: "You Cannot Prompt Creativity", slug: 'you-cannot-prompt-creativity', thumbnail: art2, categories: categories('IP'), aspectRatio: '565 / 799' },
  { title: "Ctrl.O - 'Linus' Numero Uno 4 Champion Post", slug: 'ctrl-o-linus-numero-uno-4-champion-post', thumbnail: art3, categories: categories('SU'), aspectRatio: '2 / 1', fit: 'cover' },
  { title: "Shirt Mockup - You Cannot Prompt Creativity", slug: 'shirt-mockup-you-cannot-prompt-creativity', thumbnail: art4, categories: categories('IB'), aspectRatio: '800 / 450' },
  { title: "Kuwagagohan - Talay-Talay Tryouts Results", slug: 'kuwagagohan-talay-talay-tryouts-results', thumbnail: art5, categories: categories('PS'), aspectRatio: '638 / 800' },
  { title: "Rapugutan - Apokalipsis 2 Official Poster", slug: 'rapugutan-apokalipsis-2-official-poster', thumbnail: art6, categories: categories('IPS'), aspectRatio: '638 / 800' },
  { title: "Shirt Mockup - Pray for Us GTA 6 Inspired Shirt", slug: 'shirt-mockup-pray-for-us-gta-6-inspired-shirt', thumbnail: art7, categories: categories('IB'), aspectRatio: '800 / 450' },
  { title: "Ahon 17 - Loonie vs. Mhot Test Poster", slug: 'ahon-17-loonie-vs-mhot-test-poster', thumbnail: art8, categories: categories('PS'), aspectRatio: '638 / 800' },
  { title: "Pray for Us GTA 6 Inspired Shirt Stylescape", slug: 'pray-for-us-gta-6-inspired-shirt-stylescape', thumbnail: art9, categories: categories('IP'), aspectRatio: '600 / 800' },
  { title: "Write Off Way 3 - Mzhayt vs. Baltz Test Poster", slug: 'write-off-way-3-mzhayt-vs-baltz-test-poster', thumbnail: art10, categories: categories('PS'), aspectRatio: '638 / 800' },
  { title: "Write Off Way 3 - Plazma vs Nasha Face-Off", slug: 'write-off-way-3-plazma-vs-nasha-face-off', thumbnail: art11, categories: categories('PS'), aspectRatio: '800 / 450' },
  { title: "Kuwagagohan - Talay-Talay Official Logo", slug: 'kuwagagohan-talay-talay-official-logo', thumbnail: art12, categories: categories('PS'), aspectRatio: '800 / 800' },
  { title: "Vistory", slug: 'vistory', thumbnail: art13, categories: categories('BP'), aspectRatio: '640 / 800' },
  { title: "The 'Graphic' Resume of a Hyperfocus", slug: 'the-graphic-resume-of-a-hyperfocus', thumbnail: art14, categories: categories('I'), aspectRatio: '600 / 800' },
  { title: "All In MLBB - Cover Photo", slug: 'all-in-mlbb-cover-photo', thumbnail: art15, categories: categories('SU'), aspectRatio: '1599 / 702' },
  { title: "Lush - Visual Test", slug: 'lush-visual-test', thumbnail: art16, categories: categories('P'), aspectRatio: '799 / 466' },
  { title: "Ez Mil", slug: 'ez-mil', thumbnail: art17, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Alien Rrykaye", slug: 'alien-rrykaye', thumbnail: art18, categories: categories('IPS'), aspectRatio: '600 / 800' },
  { title: "Bwelta Balentong 11 Results", slug: 'bwelta-balentong-11-results', thumbnail: art19, categories: categories('PS'), aspectRatio: '1200 / 1600' },
  { title: "$2 Billion Worth of Oops...", slug: '2-billion-worth-of-oops', thumbnail: art20, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Bato, Bato... Pick.", slug: 'bato-bato-pick', thumbnail: art21, categories: categories('PS'), aspectRatio: '565 / 799' },
  { title: "Kaye!", slug: 'kaye', thumbnail: art22, categories: categories('PS'), aspectRatio: '1131 / 1599' },
  { title: "MLBB Community Masters", slug: 'mlbb-community-masters', thumbnail: art23, categories: categories('BU'), aspectRatio: '800 / 450' },
  { title: "Hindi Ka Ba Karmahin Niyan?", slug: 'hindi-ka-ba-karmahin-niyan', thumbnail: art24, categories: categories('PS'), aspectRatio: '565 / 799' },
  { title: "'Multimatum' Negho Gy", slug: 'multimatum-negho-gy', thumbnail: art25, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Suffocation", slug: 'suffocation', thumbnail: art26, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Pag'Corrupt'", slug: 'pag-corrupt', thumbnail: art27, categories: categories('PS'), aspectRatio: '1200 / 1600' },
  { title: "The Golden Era", slug: 'the-golden-era', thumbnail: art28, categories: categories('PS'), aspectRatio: '1200 / 1600' },
  { title: "Comic Sans", slug: 'comic-sans', thumbnail: art29, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Depression", slug: 'depression', thumbnail: art30, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "King of Diamonds", slug: 'king-of-diamonds', thumbnail: art31, categories: categories('I'), aspectRatio: '1131 / 1599' },
  { title: "Where the Old Gods At? -GL", slug: 'where-the-old-gods-at-gl', thumbnail: art32, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Dreams", slug: 'dreams', thumbnail: art33, categories: categories('P'), aspectRatio: '565 / 799' },
  { title: "A.I. Poster", slug: 'a-i-poster', thumbnail: art34, categories: categories('PS'), aspectRatio: '600 / 800' },
  { title: "Lato-Lato", slug: 'lato-lato', thumbnail: art35, categories: categories('PS'), aspectRatio: '1200 / 1600' },
  { title: "Welcome to Threads", slug: 'welcome-to-threads', thumbnail: art36, categories: categories('PS'), aspectRatio: '600 / 800' },
]



export const sketches = [
  { title: "Cathedral of Barcelona (Digital)", slug: 'cathedral-of-barcelona-digital', thumbnail: sketch1, alt: "Grayscale digital illustration of the cathedral facade", aspectRatio: '640 / 800' },
  { title: "Floral Blooms", slug: 'floral-blooms', thumbnail: sketch2, alt: "Floral Blooms artwork", aspectRatio: '640 / 800' },
  { title: "The Philippine 'Fast Transpo'", slug: 'the-philippine-fast-transpo', thumbnail: sketch3, alt: "Black-and-white caricature of a man in a woven hat", aspectRatio: '810 / 810' },
  { title: "Shade Test - Bumblebee", slug: 'shade-test-bumblebee', thumbnail: sketch4, alt: "Bumblebee shading study", aspectRatio: '1080 / 1350' },
  { title: "Cathedral of Barcelona (Scanned)", slug: 'cathedral-of-barcelona-scanned', thumbnail: sketch5, alt: "Scanned line drawing of the cathedral facade", aspectRatio: '640 / 800' },
  { title: "Effects of SocMed", slug: 'effects-of-socmed', thumbnail: sketch6, alt: "Black-and-white figure with a head marked Social Media Distortion", aspectRatio: '1069 / 1070' },
  { title: "Stitch Eating Betamax", slug: 'stitch-eating-betamax', thumbnail: sketch7, alt: "Illustration of Stitch eating Betamax", aspectRatio: '800 / 800' },
  { title: "Dominance vs. Proportion", slug: 'dominance-vs-proportion', thumbnail: sketch8, alt: "Dominance and proportion drawing study", aspectRatio: '1080 / 1350' },
  { title: "MCU Thru Lines", slug: 'mcu-thru-lines', thumbnail: sketch9, alt: "MCU Thru Lines artwork", aspectRatio: '640 / 800' },
  { title: "Types of Symmetry", slug: 'types-of-symmetry', thumbnail: sketch10, alt: "Types of Symmetry drawing study", aspectRatio: '1080 / 1351' },
  { title: "Ermitanyo - Art Timeline", slug: 'ermitanyo-art-timeline', thumbnail: sketch11, alt: "Ermitanyo art timeline", aspectRatio: '798 / 442' },
  { title: "End of an Era", slug: 'end-of-an-era', thumbnail: sketch12, alt: "End of an Era artwork", aspectRatio: '640 / 800' },
]

export const projects = gallery.map(project => ({
  ...project,
  detail: workDetails[project.slug],
}))

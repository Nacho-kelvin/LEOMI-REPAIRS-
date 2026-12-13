import { IMAGES } from '../assets/images'
import { SERVICE_DETAILS } from './serviceDetails'

// Shared "what the repair process involves" skeleton, tuned per service below.
const step = (title, text) => ({ title, text })

const BASE_SERVICES = [
  {
    slug: 'refrigerator-repair',
    path: '/services/refrigerator-repair',
    name: 'Refrigerator Repair',
    short: 'Refrigerators',
    icon: 'Refrigerator',
    contactValue: 'refrigerator',
    whatsappLabel: 'refrigerator repair',
    tagline: 'Keep your food fresh and your kitchen calm.',
    summary:
      'Not cooling, freezer icing up, strange noises or a leaking seal. We find the real fault and explain it clearly before any work begins.',
    image: IMAGES.refrigerator,
    imageAlt: 'Open built-in refrigerator with clean glass shelves and door bins',
    imagePosition: '50% 35%',
    secondaryImage: IMAGES.chestFreezer,
    secondaryAlt: 'Glass-topped chest freezer stocked with frozen goods',
    secondaryPosition: '50% 40%',
    problems: [
      'Fridge or freezer not cooling properly',
      'Freezer icing up or heavy frost build-up',
      'Constant running, clicking or unusual noises',
      'Water pooling inside or under the fridge',
      'Worn or damaged door seals',
      'Thermostat and temperature control faults',
      'Compressor and cooling system concerns',
    ],
    intro: [
      'A fridge that stops cooling puts your food and your week at risk. At Leomi we start by listening to what the appliance is doing, then inspect it properly so the repair addresses the cause, not just the symptom.',
      'We service the fridges and freezers found in homes across Nairobi and Kiambu, including fridge-freezers, double-door models and standalone freezers.',
    ],
    process: [
      step('Tell us what is happening', 'Call or WhatsApp us with the brand, the symptoms and, if you can, a short photo or video.'),
      step('We book your visit', 'We agree a convenient time and confirm that we can reach your location.'),
      step('Inspection and clear quote', 'Our technician checks the cooling system, seals, thermostat and drainage, then gives you a clear quote before any work starts.'),
      step('Repair and testing', 'Once you approve, we carry out the repair and test the appliance before we leave.'),
    ],
    tips: 'While you wait for a technician, keep the doors closed as much as possible to hold the cold in. If you notice a burning smell or water near the plug, switch the fridge off at the socket.',
    faqs: [
      {
        q: 'My fridge is running but not cold. What could be wrong?',
        a: 'Common causes include a faulty thermostat, a cooling system problem, blocked airflow or worn door seals. A proper inspection is the only way to know for sure, and we will explain what we find before you decide on any repair.',
      },
      {
        q: 'Why is my freezer covered in ice?',
        a: 'Excess frost often points to a door seal that is not closing properly, a drainage blockage or a defrost fault. We check each of these during the visit.',
      },
      {
        q: 'Should I repair or replace my fridge?',
        a: 'It depends on the fault, the age of the appliance and the cost of the repair. After the diagnosis we will give you an honest picture so you can make the right call for your budget.',
      },
      {
        q: 'Do you repair chest freezers and double-door fridges?',
        a: 'Yes, we work on a range of home fridges and freezers. Tell us the brand and model when you contact us so we can prepare properly.',
      },
    ],
    related: ['washing-machine-repair', 'air-conditioner-repair'],
    seoTitle: 'Refrigerator Repair in Nairobi & Kiambu',
    seoDescription:
      'Fridge not cooling? Leomi repairs refrigerators and freezers across Nairobi and Kiambu with a clear quote before work begins. Call 0796 844 777 or WhatsApp.',
  },
  {
    slug: 'washing-machine-repair',
    path: '/services/washing-machine-repair',
    name: 'Washing Machine Repair',
    short: 'Washing machines',
    icon: 'WashingMachine',
    contactValue: 'washing-machine',
    whatsappLabel: 'washing machine repair',
    tagline: 'Get laundry day back on track.',
    summary:
      'Won\'t spin, won\'t drain, leaking from underneath or stuck mid-cycle. Front-load and top-load machines, all major brands.',
    image: IMAGES.washingRoom,
    imageAlt: 'White front-loading washing machine in a bright, tidy laundry corner',
    imagePosition: '55% 55%',
    secondaryImage: IMAGES.laundryPair,
    secondaryAlt: 'Washing machine and tumble dryer side by side in a home laundry room',
    secondaryPosition: '50% 50%',
    problems: [
      'Machine will not spin or drain',
      'Water leaking from underneath or the door',
      'Cycle stops or gets stuck midway',
      'Loud banging, grinding or vibration',
      'Worn drum bearings',
      'Control board, display or button faults',
      'Machine will not start or fill with water',
    ],
    intro: [
      'A washing machine that leaks, stalls or shakes across the floor disrupts the whole household. We diagnose the fault, whether it is drainage, a worn bearing or a control issue, and tell you plainly what the repair involves.',
      'We work on front-load and top-load machines in homes across Nairobi and Kiambu.',
    ],
    process: [
      step('Describe the problem', 'Tell us the brand, the error message if there is one, and what the machine is doing. Photos and videos help.'),
      step('Visit scheduled', 'We agree a visit time that suits you and confirm your location.'),
      step('Diagnosis and quote', 'We inspect drainage, pump, drum, seals and controls, then quote the repair before touching anything.'),
      step('Repair and test run', 'After your approval we repair the fault and test the machine before we leave.'),
    ],
    tips: 'If the machine is leaking, switch it off at the socket and turn off the water supply to the machine until a technician has checked it.',
    faqs: [
      {
        q: 'My washing machine will not drain. Is that serious?',
        a: 'Often it is a blocked pump or drain hose, which is usually a straightforward fix once located. We inspect the drainage system first and confirm the cause before quoting.',
      },
      {
        q: 'Why is my machine so loud when it spins?',
        a: 'Loud grinding or rumbling can point to worn drum bearings, while banging may mean an unbalanced load or loose parts. We will identify which it is and explain your options.',
      },
      {
        q: 'Do you repair both front-load and top-load machines?',
        a: 'Yes. Let us know the brand and model when you contact us and we will take it from there.',
      },
      {
        q: 'Can you fix error codes on the display?',
        a: 'Error codes are a helpful clue. Send us the code and a photo of the display and we will advise on the likely cause before the visit.',
      },
    ],
    related: ['refrigerator-repair', 'microwave-repair'],
    seoTitle: 'Washing Machine Repair in Nairobi & Kiambu',
    seoDescription:
      'Washing machine not spinning, draining or leaking? Leomi repairs front-load and top-load machines across Nairobi and Kiambu. Request a technician today.',
  },
  {
    slug: 'air-conditioner-repair',
    path: '/services/air-conditioner-repair',
    name: 'Air Conditioner Repair & Maintenance',
    short: 'Air conditioners',
    icon: 'AirVent',
    contactValue: 'air-conditioner',
    whatsappLabel: 'air conditioner repair or maintenance',
    tagline: 'Cool, clean air when you need it most.',
    summary:
      'Weak cooling, water dripping indoors, or a unit that is simply overdue for a service. Split and window units repaired and maintained.',
    image: IMAGES.acOutdoor,
    imageAlt: 'Wall-mounted outdoor air conditioner units on the side of a building',
    imagePosition: '30% 40%',
    secondaryImage: IMAGES.acCondensers,
    secondaryAlt: 'Rows of air conditioning condenser fans seen from above',
    secondaryPosition: '50% 40%',
    problems: [
      'Weak cooling or the unit running without cooling',
      'Water dripping from the indoor unit',
      'Gas level and leak checks',
      'Unusual noises or smells from the unit',
      'Remote, display or sensor faults',
      'Routine servicing and deep cleaning',
      'Installation enquiries for new units',
    ],
    intro: [
      'An air conditioner that struggles to cool is usually asking for attention, whether that is a clean, a gas check or a repair. We inspect the indoor and outdoor units so the fix is based on what is actually wrong.',
      'Regular maintenance helps a unit run properly and can help you avoid breakdowns when you need it most. Ask us about servicing before the hot season.',
    ],
    process: [
      step('Share the details', 'Tell us the brand, type of unit and what you are noticing. A photo of the indoor and outdoor units helps.'),
      step('Book the visit', 'We agree a time and confirm that your area is within our coverage.'),
      step('Inspection and quote', 'We check cooling performance, drainage, filters and the outdoor unit, then give you a clear quote.'),
      step('Repair or service', 'We carry out the agreed repair or maintenance and check the unit is cooling properly before we leave.'),
    ],
    tips: 'Switch the unit off and contact us if you see water leaking near electrical parts, or notice a burning smell or repeated tripping of the breaker.',
    faqs: [
      {
        q: 'How often should an air conditioner be serviced?',
        a: 'This depends on how much the unit is used and the conditions around it, such as dust. We can advise on a sensible servicing routine for your home when you get in touch.',
      },
      {
        q: 'Why is my AC dripping water inside?',
        a: 'This is often a blocked drain line or a dirty filter or coil. We inspect the drainage and cleanliness of the unit and resolve the cause.',
      },
      {
        q: 'Do you handle both split and window units?',
        a: 'Yes, we repair and service split and window air conditioners. Please send the brand and model when you contact us.',
      },
      {
        q: 'Can you help with installing a new unit?',
        a: 'Please contact us with the unit type and your location and we will confirm what we can arrange for you.',
      },
    ],
    related: ['refrigerator-repair', 'oven-cooktop-repair'],
    seoTitle: 'Air Conditioner Repair in Nairobi & Kiambu',
    seoDescription:
      'AC not cooling or dripping? Leomi repairs and services split and window air conditioners across Nairobi and Kiambu. Book a technician today.',
  },
  {
    slug: 'microwave-repair',
    path: '/services/microwave-repair',
    name: 'Microwave Oven Repair',
    short: 'Microwaves',
    icon: 'Microwave',
    contactValue: 'microwave',
    whatsappLabel: 'microwave oven repair',
    tagline: 'Back to quick, safe, everyday cooking.',
    summary:
      'Not heating, sparking inside, a door that will not latch or a dead display. We test it safely before handing it back.',
    image: IMAGES.microwave,
    imageAlt: 'White microwave oven on a kitchen counter above a washing machine',
    imagePosition: '50% 40%',
    secondaryImage: IMAGES.heroKitchen,
    secondaryAlt: 'Modern kitchen with a built-in oven and countertop appliances',
    secondaryPosition: '30% 50%',
    problems: [
      'Microwave runs but does not heat food',
      'Sparking or arcing inside the cavity',
      'Door that will not close or latch properly',
      'Dead display or unresponsive buttons',
      'Turntable not rotating',
      'Tripping fuses or no power',
    ],
    intro: [
      'Microwaves contain high-voltage components, so faults are best handled by a technician rather than by trial and error. We test the appliance carefully and tell you whether a repair makes sense.',
      'From a door switch that has stopped working to a unit that no longer heats, we inspect the cause and explain your options.',
    ],
    process: [
      step('Tell us the symptoms', 'Let us know the brand and what it is doing. If it is sparking, stop using it.'),
      step('Visit arranged', 'We agree a time and confirm your location.'),
      step('Safe inspection and quote', 'We test the door switches, power components and controls, then quote the repair.'),
      step('Repair and safety checks', 'After your approval, we repair the fault and test that the microwave operates properly.'),
    ],
    tips: 'If your microwave sparks, smells of burning or the door is damaged, stop using it, unplug it and contact us.',
    faqs: [
      {
        q: 'My microwave turns on but the food stays cold. Can it be repaired?',
        a: 'Often yes, but it depends on which component has failed. We inspect the unit and let you know whether a repair is sensible before you commit.',
      },
      {
        q: 'Is it safe to use a microwave that sparks?',
        a: 'No. Stop using it, unplug it and have it checked. Sparking can point to a fault inside the cavity or a damaged part.',
      },
      {
        q: 'Is it worth repairing a microwave?',
        a: 'That depends on the fault and the cost. We will give you an honest assessment alongside the quote so you can decide.',
      },
    ],
    related: ['oven-cooktop-repair', 'washing-machine-repair'],
    seoTitle: 'Microwave Oven Repair in Nairobi & Kiambu',
    seoDescription:
      'Microwave not heating or sparking? Leomi inspects and repairs microwave ovens across Nairobi and Kiambu with a clear quote first. Call or WhatsApp today.',
  },
  {
    slug: 'oven-cooktop-repair',
    path: '/services/oven-cooktop-repair',
    name: 'Oven & Cooktop Repair',
    short: 'Ovens & cooktops',
    icon: 'CookingPot',
    contactValue: 'oven-cooktop',
    whatsappLabel: 'oven or cooktop repair',
    tagline: 'Dependable heat for every meal.',
    summary:
      'Uneven baking, ignition that will not catch or a faulty thermostat. Gas and electric ovens and cooktops, with safety first.',
    image: IMAGES.gasCooktop,
    imageAlt: 'Gas cooktop with stainless steel pots simmering on the burners',
    imagePosition: '50% 55%',
    secondaryImage: IMAGES.heroKitchen,
    secondaryAlt: 'Built-in oven set into green kitchen cabinetry',
    secondaryPosition: '30% 50%',
    problems: [
      'Oven not heating or heating unevenly',
      'Burner or ignition that will not light',
      'Thermostat and temperature faults',
      'Control knob, display or timer problems',
      'Door seal or hinge issues',
      'Gas safety concerns',
    ],
    intro: [
      'When the oven runs cold or a burner will not light, dinner plans fall apart. We inspect gas and electric ovens and cooktops, working carefully and explaining what we find.',
      'Safety comes first with anything that involves gas. If you suspect a leak, follow the safety note on this page before you contact us.',
    ],
    process: [
      step('Describe the fault', 'Tell us the brand, whether it is gas or electric and what is going wrong.'),
      step('Book your visit', 'We agree a time and confirm that we can cover your area.'),
      step('Inspection and quote', 'We check ignition, burners, heating elements and thermostat, then give a clear quote.'),
      step('Repair and checks', 'Once approved, we complete the repair and check the appliance works safely before we leave.'),
    ],
    tips: 'If you smell gas, do not use switches or flames. Turn off the gas at the cylinder or main valve, open windows to ventilate, leave the area and contact your gas supplier or emergency services.',
    faqs: [
      {
        q: 'My oven is not heating evenly. What causes that?',
        a: 'Uneven baking can come from a faulty thermostat, a failing heating element or a worn door seal. We test each so you know where the problem lies.',
      },
      {
        q: 'My gas burner will not light. Is that dangerous?',
        a: 'Do not keep trying to light it if you can smell gas. Turn the gas off, ventilate and contact us once it is safe. Ignition and burner faults are common and can be repaired after inspection.',
      },
      {
        q: 'Do you repair both gas and electric appliances?',
        a: 'Yes, we work on gas and electric ovens and cooktops. Mention which you have when you contact us.',
      },
      {
        q: 'Can you check the thermostat calibration?',
        a: 'Yes. If your oven is running hotter or cooler than the setting, we can inspect the thermostat and advise on the fix.',
      },
    ],
    related: ['microwave-repair', 'refrigerator-repair'],
    seoTitle: 'Oven & Cooktop Repair in Nairobi & Kiambu',
    seoDescription:
      'Oven not heating or burner not lighting? Leomi repairs gas and electric ovens and cooktops across Nairobi and Kiambu. Book a technician today.',
  },
]

// Merge the deeper per-service content (symptom guide, checks, care tips, extra FAQs) into each service.
export const SERVICES = BASE_SERVICES.map((svc) => {
  const d = SERVICE_DETAILS[svc.slug] || {}
  const { moreFaqs = [], ...rest } = d
  return { ...svc, ...rest, faqs: [...svc.faqs, ...moreFaqs] }
})

export const getService = (slug) => SERVICES.find((s) => s.slug === slug)

export const APPLIANCE_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.contactValue, label: s.name.replace(' & Maintenance', '') })),
  { value: 'other', label: 'Other appliance' },
]

// Reasons to choose Leomi. Deliberately limited to claims the business can stand behind
// (no invented certifications, guarantees, years of experience or statistics).
export const WHY_CHOOSE = [
  {
    icon: 'Wrench',
    title: 'Professional technicians',
    text: 'Seven years of repair work on the brands most common in Kenyan homes, such as LG, Samsung, Hisense, Ramtons, Von, Mika and Bosch.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Honest communication',
    text: 'We explain the fault in plain language and give you a clear price before any work begins. No surprises.',
  },
  {
    icon: 'MessageCircle',
    title: 'Convenient booking',
    text: 'Call, WhatsApp or use the form. We agree a visit time that suits you and come to your home.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Tested before we leave',
    text: 'A job is not finished until your appliance is actually working, so we test it before we pack up.',
  },
]

export const HOW_IT_WORKS = [
  {
    icon: 'MessageCircle',
    title: 'Contact Us',
    text: 'Call or WhatsApp us the appliance and what it is doing. A photo or short video helps.',
  },
  {
    icon: 'CalendarCheck',
    title: 'Book Your Repair',
    text: 'We agree a convenient time and confirm that we cover your location.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Appliance Diagnosis',
    text: 'Our technician inspects the appliance, finds the fault and gives you a clear price before any work begins.',
  },
  {
    icon: 'Wrench',
    title: 'Professional Repair',
    text: 'Where we can, we repair during the visit and test the appliance. If a part is needed, we agree next steps with you.',
  },
]

// All website text. Leave [] or '' empty to show the placeholder.
// Fixed CAD files: public/models/software.stl, pro.stl, start.stl
// (refresh the page after you add or replace a file)

export const siteContent = {
  hero: {
    title: 'HOW TO MAKE CAD',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'software', label: 'Software' },
    { id: 'pro', label: 'Become Pro' },
    { id: 'start', label: 'Start Now' },
  ],

  about: {
    title: 'WHAT IS THIS WEBSITE ABOUT?',
    paragraphs: [
      'First, let me talk about what CAD even is. CAD is computer-aided design. I mostly use it for 3D CAD, so on this website I mostly mean 3D CAD.',
      'On this website I talk about how to become pro at CAD. This is a message from someone who has used SolidWorks for more than 300 hours within half a year. Yes, that’s true. I used SolidWorks a lot this year, but it was worth it. I became pro at designing.',
      'I made some fun designs to practice for SpeedCAD. I also made some designs for robots, but I can’t reveal them here.',
      'The main goal of this website is to teach you the start of CAD and how to become a pro at it. I will take you through the basics of how to become pro at CAD, and that’s mostly it. Let’s continue with our journey.',
    ],
  },

  software: {
    title: 'WHICH SOFTWARE TO USE?',
    // Sub-heading is fixed: red SolidWorks wordmark
    paragraphs: [
      'The main thing about CAD is which software to use, and it’s a straight-up answer: don’t go with tutorials. Most of them say Onshape, but personally I prefer SolidWorks.',
      'Unless your PC is a potato PC, then you can use Onshape. But I prefer SolidWorks because of its professional looks and features. It’s better for your profile to use SolidWorks. It will be more needed in robotics and more professional things. Personally it feels easy for me to use.',
      'That’s the main point: use SolidWorks. It would be easier for you.',
    ],
    viewport: { modelUrl: 'models/software.stl' },
  },

  pro: {
    title: 'HOW TO BECOME PRO AT CAD? WHAT IS THE TRICK?',
    heading: 'PRACTICE.',
    paragraphs: [
      'The main question is: how to become pro at CAD? The one-word answer I should give: practice. Practice is the one thing to become pro at CAD.',
      'What I suggest is:',
      '1. Make random designs, but complicated ones, like robot parts or things like that, which take you time. Practice them as practice. You will gain speed and become handy with it. That would be pretty helpful to become pro at CAD, and that’s the main essence.',
      '2. Spend time making new designs out of your mind. When you think of a random design you want to make, for example a pumpkin, which includes many curves and endpoints, start with a cylinder and think how to convert this into a pumpkin. You will ask ChatGPT or see tutorials on YouTube and learn new functions while making something new. That’s the point of becoming pro at CAD: you know most of the functions and learn how to make something new. When you make this kind of project, you learn new topics and increase your speed. Continuing this way, you can become pro at CAD.',
    ],
    viewport: { modelUrl: 'models/pro.stl' },
  },

  start: {
    title: 'WHAT SHOULD I START NOW?',
    paragraphs: [
      'So now you ask: what should you do now? Simple: just start making new, random, and complicated designs.',
      'I would suggest you buy a vernier caliper and search around your home for a thing that needs a 3D model, like a holder for your plant. Measure the base of the plant, add some extra inches to that measurement for bed spacing, and then just design with those measurements.',
      'Or ask your mom for some kind of 3D model she needs. Or ask your local FRC, FTC, or robotics team for some 3D model or CAD design that they need, and help them for free. While doing this, you learn a lot. I say this as I am experienced with this.',
    ],
    viewport: { modelUrl: 'models/start.stl' },
    closingHeading: 'If you need any help just ask me at asamarth875@gmail.com.',
    closingParagraphs: ['Bahh bye. See you later!!!'],
  },

  footer: {
    note: '',
  },
}

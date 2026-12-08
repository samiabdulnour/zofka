// All site-wide text lives here. Project texts live with each project in
// src/content/projects/.

export const site = {
  name: 'Zofia',
  role: 'Typography and graphic design',

  // Used by search engines and link previews.
  description: 'Portfolio of Zofia, typographer and graphic designer.',

  // While this is false every page asks search engines not to index it.
  // Set it to true once the placeholder content is replaced.
  launched: false,

  // The statement at the top of the home page.
  intro:
    'Zofia is a typographer and graphic designer. Placeholder statement: one or two sentences on what she makes, and for whom.',

  email: 'hello@example.com',

  links: [{ label: 'Instagram', href: 'https://www.instagram.com/' }],

  about: {
    // The large statement at the top of the About page.
    statement:
      'Placeholder biography. Two or three sentences about Zofia: where she is based, what kind of work she takes on, and how she likes to work.',

    // Smaller running text below it. One string per paragraph.
    paragraphs: [
      'Placeholder paragraph. A little more background: studies, studios and people she has worked with, what she is interested in right now.',
      'Placeholder paragraph. Whether she is open to commissions and collaborations, and the best way to reach her.',
    ],

    // Short lists shown in columns under the text. Add, remove or rename freely.
    lists: [
      {
        title: 'Services',
        items: ['Type design', 'Lettering', 'Visual identity', 'Editorial design'],
      },
      {
        title: 'Selected clients',
        items: ['Client name', 'Client name', 'Client name', 'Client name'],
      },
      {
        title: 'Education',
        items: ['2020–2024 School name, programme', '2018–2020 School name, programme'],
      },
    ],
  },
};

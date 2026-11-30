export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const SITE_URL = 'https://atharteam.org';

export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'ATHAR — Advanced Technologies in Hardware, Automation, and Robotics',
    description:
      'ATHAR is a mechatronics engineering team building across industrial automation, robotics, and embedded systems. Explore our academic library, tools, and technical work.',
    ogTitle: 'ATHAR — Advanced Technologies in Hardware, Automation, and Robotics',
    ogDescription:
      'A mechatronics engineering team building across industrial automation, robotics, and embedded systems.',
  },
  'academic-library': {
    title: 'Academic Library — ATHAR',
    description:
      'Explore the ATHAR curriculum flowchart, course textbooks, lecture notes, past papers, and academic tools for mechatronics engineering students.',
    ogTitle: 'Academic Library — ATHAR',
    ogDescription:
      'Curriculum flowchart, course books, summaries, past papers and GPA tools from the ATHAR academic library.',
  },
  'technical-library': {
    title: 'Technical Library — ATHAR',
    description:
      'Technical resources and project work from the ATHAR mechatronics team.',
    ogTitle: 'Technical Library — ATHAR',
    ogDescription: 'Technical resources and project work from the ATHAR team.',
  },
  'about-us': {
    title: 'About Us — ATHAR',
    description:
      'Meet the ATHAR mechatronics engineering team, our roles, and the people behind our workshops, robotics projects, and educational content.',
    ogTitle: 'About Us — ATHAR',
    ogDescription: 'Meet the people behind the ATHAR mechatronics engineering team.',
  },
};

import { getCollection } from 'astro:content';

// Published projects in the order they appear on the home page:
// by `order`, then newest first.
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort(
    (a, b) => a.data.order - b.data.order || b.data.year - a.data.year,
  );
}

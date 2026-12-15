export const REPO_URL = 'https://github.com/sprac-ch/handbook/';

/** Contact address of the project: llms.txt, security.txt and the JSON-LD. The legal pages write it in their Markdown files. */
export const CONTACT_EMAIL = 'contact@spr4c.ch';

export const FORGEJO_REPO_URL = 'https://git.spr4c.ch/sprac-community/handbook/';

/** Forgejo page of a file of this repository on the main branch, for example `content/sparc.md`. */
export const fileUrl = (file: string) => `${FORGEJO_REPO_URL}src/branch/main/${file}`;

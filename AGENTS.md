# Portfolio Website Project Instructions

## Goal

Build a polished, responsive portfolio website using the information in `Profile.pdf`, and add a chatbot that can answer questions about the portfolio owner using only approved profile content.

## Start here

1. Inspect the repository and any existing project instructions before making changes. Preserve working code and follow the project's established framework and conventions. If there is no app yet, choose a small, well-supported stack that fits the available environment and explain the choice in the implementation summary.
2. Read and extract `Profile.pdf` before writing any biographical, education, experience, skill, project, achievement, or contact content. Treat the PDF as the source of truth. Do not invent or embellish facts. If a detail is unclear, omit it or mark it for the owner to confirm.
3. Do not read, print, copy, or expose `.env` values. It contains secrets or configuration. Reference variables by name only. Keep `.env` out of source control and ensure `.env.example`, if created, contains placeholders only.
4. Make a brief content inventory from the PDF and map relevant material into the sections below. Do not publish private or sensitive information just because it appears in the PDF. Publicly display only normal portfolio details, such as a professional name, summary, education, skills, selected work, and explicitly intended public contact links. Omit home address, identity/document numbers, private phone numbers, birth date, signatures, and other sensitive personal information. If contact details are ambiguous, use a contact form or leave the field out.

## Portfolio experience

- Create a clear landing page that introduces the owner and their primary area of work or study, based on the PDF.
- Include relevant sections such as About, Education, Experience, Skills, Projects/Achievements, and Contact. Use only sections supported by the source material; do not add empty filler sections.
- Make the layout responsive, readable, keyboard accessible, and usable with reduced motion. Use semantic HTML, visible focus states, appropriate contrast, descriptive link text, and alt text for meaningful images.
- Give the site a coherent visual identity suited to the profile. Use a restrained color palette, consistent spacing and typography, and simple purposeful transitions. Avoid generic placeholder copy, fake testimonials, fabricated project metrics, and unlicensed assets.
- Keep content easy to update. Prefer structured data or clearly organized components when appropriate; do not duplicate profile facts across unrelated files.
- Include clear navigation and useful page metadata. Do not claim services, credentials, or availability unless the PDF supports them.

## Chatbot

- Add an accessible chat interface that works on mobile and desktop, with a clear open/close control, labeled input, keyboard support, loading state, error state, and a way to reset the conversation.
- Ground answers only in approved facts from `Profile.pdf` that are also suitable for public display on the portfolio. Do not let the chatbot reveal omitted sensitive information, infer personal details, or claim facts that are not in the source. When it cannot answer, it should say so and point visitors to the portfolio's public contact option when available.
- Keep the profile knowledge source separate from secrets and clearly traceable to the PDF. Do not send the entire PDF to a third-party service unless that is required by the selected architecture and the owner has knowingly configured that service. Prefer a minimal curated public profile context.
- If using a hosted AI model, make calls from a server-side route or other secure backend. Read credentials only through named environment variables; never put secret keys in client-side code, logs, prompts, generated examples, or version control. Provide a placeholder-only `.env.example` and document required variable names. Disclose that visitor messages go to the model provider and tell visitors not to share private information.
- Add basic abuse and input handling appropriate to the chosen architecture. Do not collect or retain visitor messages unless the owner explicitly configures that behavior and it is disclosed.

## Implementation and handoff

- First inspect the existing files and package scripts. Keep changes focused on the portfolio and chatbot.
- Provide clear setup and run instructions in the project's README if one exists, or add one if needed. Document any chatbot provider, required environment variable names, and how to run without credentials.
- Do not place the PDF's full contents into public source files by default. Extract and curate only the public facts needed by the site and chatbot.
- After implementation, summarize the files changed, the main sections/content sourced from the PDF, how the chatbot works, and any facts or public contact details that need owner confirmation. State what was actually verified. Do not claim checks were run if they were not.

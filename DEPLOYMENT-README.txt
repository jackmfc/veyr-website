VEYR GROUP — WEBSITE DEPLOYMENT HANDOFF

This is the latest website created in this conversation, including the supplied VEYR branding and residential, commercial and remedial services.

FOR CLAUDE
Deploy the supplied website as a static website, preserving its design, content and behaviour. The website files are in public/. Use public/ as the publish/output directory, or upload its contents to the host's web root. No build command, package installation, framework, server, database or environment variables are required. index.html contains the HTML, CSS and JavaScript. Keep the assets/ directory beside index.html.

Ask the owner for their preferred hosting account and domain if these have not been provided. Use the hosting provider's supported static deployment workflow. Verify the page, SVG logos, navigation anchors and project-brief download after deployment. Do not invent business contact information or replace the brand artwork.

FILES
public/index.html — complete editable webpage
public/assets/ — original VEYR vector logos and favicon

LOCAL PREVIEW
From this folder, run: python3 -m http.server 8000 --directory public
Then visit http://localhost:8000

CURRENT FUNCTIONALITY AND DEPENDENCIES
- Responsive, single-page website with residential, commercial and remedial services.
- The project brief form downloads a text file in the visitor's browser. It does not send email, submit enquiries or store customer data. Contact details and a real enquiry destination still need to be provided if the owner wants online submissions.
- Three illustrative architectural photographs load from images.unsplash.com and require an internet connection. They are not included as local image files. The site labels them as illustrative rather than completed VEYR projects.
- Logos are bundled locally. No third-party fonts, JavaScript libraries or analytics are required.
- The existing ChatGPT sign-in gate belongs to Sites hosting. It is not included in this portable website. Configure access with the new host if private access is wanted.
- This export excludes Git history, credentials and Sites-specific project configuration. It is independent of Sites hosting.

CONTENT
The owner requested residential, commercial and remedial services. No insurer partnerships, 24/7 emergency response, certifications or project portfolio claims should be added without owner-provided details.

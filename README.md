# Personal Resume & Bio-data Website

Static, responsive multi-page website using HTML, CSS, JavaScript, and jQuery.

## Personal information

Edit the values at the top of `profile.js` before publishing:

- Full name: Monika N
- Professional title: Computer Science Engineering Student
- Email, phone, and location: populated from the supplied details
- College: PES Institute of Technology and Management, Shivamogga
- University: Visvesvaraya Technological University (VTU)
- Degree: B.E. Computer Science and Engineering
- Graduation year: 2028
- Career objective and LinkedIn: populated from the supplied details
- GitHub: blank; no profile URL was supplied
- Project description and role: populated; technologies remain a prompt until confirmed against the actual implementation
- Academic performance: 8.5 CGPA
- Certifications: add only completed certifications with provider and completion date
- Achievements and areas of interest: populated from the supplied details

Optional contact details stay hidden when blank. Profile links are not rendered as clickable until you provide a valid HTTPS URL. No unconfirmed certification or project repository URL is presented as fact.

## Pages

- `index.html` — minimal welcome page
- `resume.html` — full resume with print layout
- `education.html` — education table
- `skills.html` — skills by category, without ratings
- `projects.html` — Gig Finder for Indie Artists project entry
- `contact.html` — configured contact details and validated email-draft form

## PDF and contact form

**DOWNLOAD RESUME PDF** opens the browser print dialog for the formatted resume. Choose **Save as PDF** in that dialog. This static site uses the browser's built-in PDF printer; it does not bundle an individual PDF that would become stale when you edit the resume.

The contact form validates fields in the browser and opens a prefilled email draft addressed to the email configured in `assets/js/profile.js`. It does not store or send form data.

## Run and host

Open `index.html` in a browser or host the folder on any static web host. jQuery 3.7.1 is loaded from the official CDN with Subresource Integrity enabled, so jQuery-powered features require an internet connection.

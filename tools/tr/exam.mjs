// New exam-only questions (scenario and mixed look-alike questions). They are not in the course lessons.
import { q } from './helpers.mjs'

const bike = `Campus Bike-Share Trial
In September, a university introduced a bike-share trial with 60 bicycles at four stations. Students unlock a bike with a phone app. During the first term the bikes were used 9,000 times, and most trips were shorter than ten minutes. Staff reported that bikes needed repair after heavy rain. The university plans to add two stations next year and will ask students to complete an online survey about the service.`

const memoDraft = `MEMO
To: All Marketing Assistants
From: Marilyn Zito   MZ
Date: October 3
Subject: Your choices for the new printer`

export const X = [
  // ---- audience, purpose, persuasion
  q('x01', 'A report on a new hospital scanner is read by the lead radiologist, who will use it daily, and by the hospital board, which will approve the purchase. The board is the', 'secondary audience', ['primary audience', 'highly technical audience only', 'primary purpose'], 'The primary audience uses the document; those who advise or decide on the project are secondary.'),
  q('x02', 'A product leaflet is mainly meant to instruct users, but it also builds goodwill for the company. Building goodwill is the', 'secondary purpose', ['primary purpose', 'primary audience', 'implicit audience'], 'Primary purpose = main aim; secondary = what else the document does.'),
  q('x03', 'Your four-page report will be read by engineers and by non-specialist managers. According to the slides, you should', 'write for the primary readers and add a glossary, appendices or hyperlinks for the others', ['rewrite it four times at four levels', 'remove all numbers', 'write only for managers'], 'Documents over two pages: address primary readers, then support secondary readers with appendices, glossaries, hyperlinks.'),
  q('x04', 'A supervisor writes: "Submit the form by Friday or you will lose your bonus." The expected response level is', 'compliance', ['identification', 'internalization', 'resistance'], 'Pressure and a power connection lead to compliance.'),
  q('x05', 'An email says: "I would really appreciate your help with this; it would mean a lot to me." This uses the', 'relationship connection', ['power connection', 'rational connection', 'legal connection'], 'Personal appeal = relationship connection → identification.'),
  q('x06', 'A memo explains that the new schedule saves 12 percent in overtime costs and shows the data, so staff accept it because it makes sense. The response level reached is', 'internalization', ['compliance', 'identification', 'implicit persuasion'], 'Rational connection → internalization, the ideal response.'),
  // ---- organizing, instructions
  q('x07', 'A formal outline uses I., A., 1., a. Which notation is it?', 'Alphanumeric', ['Decimal', 'Storyboard', 'Chunking'], 'Roman numerals, capital letters, Arabic numbers, lowercase letters = alphanumeric.'),
  q('x08', 'A formal outline uses 1.0, 1.1, 1.1.1. Which notation is it?', 'Decimal', ['Alphanumeric', 'Storyboard', 'Informal'], 'Numbers only separated by decimal points.'),
  q('x09', 'A team sketches each page of a long manual, with the text blocks and visuals on every page. This is', 'storyboarding', ['chunking', 'paraphrasing', 'an informal outline'], 'A storyboard maps the finished document section by section and is more visual than an outline.'),
  q('x10', 'A hospital requires all staff to disinfect hands in the same way before entering a ward. The document that sets this out is best called', 'a procedure', ['instructions for beginners', 'a peer review report', 'a claim letter'], 'Procedures make sure all members of a group follow the same steps.'),
  q('x11', 'A manual for a lawn mower says: "____: Blade still turning. Switch off and wait for it to stop before removing the guard." Which hazard notice fits an immediate threat to fingers?', 'Danger', ['Note', 'Caution', 'Warning'], 'Danger = immediate hazard to life or limb.'),
  q('x12', 'A manual says: "____: The cable may overheat if you cover the charger while it is plugged in." This is a possible hazard to life or limb. Which notice fits?', 'Warning', ['Note', 'Caution', 'Danger'], 'Warning = potential hazard to life or limb.'),
  q('x13', 'A manual says: "____: Do not use cleaning spray on the screen; it may damage the display." Which notice fits?', 'Caution', ['Note', 'Warning', 'Danger'], 'Caution = prevents mistakes leading to injury or equipment damage.'),
  q('x14', 'A manual says: "____: You can also hold the button for three seconds to restart the device." Which notice fits?', 'Note', ['Caution', 'Warning', 'Danger'], 'Note = describes options or alternatives.'),
  // ---- research and reasoning
  q('x15', 'Reading industry magazines and journal articles about a topic before designing a survey is', 'secondary research', ['primary research', 'an experiment', 'an informational interview'], 'Secondary first, primary later.'),
  q('x16', 'Interviewing a data-security manager to get original information you cannot find in print is', 'primary research', ['secondary research', 'a literature review', 'peer review'], 'An informational interview is primary research.'),
  q('x17', 'An advert says: "Our cream makes skin 30 percent younger." The statistical error is', 'meaningless statistics', ['sanitized statistics', 'bogus rankings', 'biased meta-analysis'], 'Youthfulness cannot be objectively quantified.'),
  q('x18', 'A company reports "average pay is 95,000" but a few directors earn far more than everyone else, and it does not say which average it used. The error is', 'undefined averages', ['distorted percentage figures', 'misleading terminology', 'faulty causal reasoning'], 'Mean, median and mode could give very different figures.'),
  q('x19', 'A chart starts the sales graph in the year sales began to recover and hides the earlier slump. The error is', 'sanitized statistics', ['bogus rankings', 'undefined averages', 'meaningless statistics'], 'Selective omission of numbers to obscure the facts.'),
  q('x20', 'A brand is "ranked first" using a hidden formula that counts bulk rentals as sales. The error is', 'bogus rankings', ['sanitized statistics', 'distorted percentage figures', 'misleading terminology'], 'Items compared on ill-defined or hidden criteria.'),
  q('x21', 'A review quotes only the five studies that agree with the author and ignores the twelve that disagree. The error is', 'biased meta-analysis', ['faulty causal reasoning', 'undefined averages', 'meaningless statistics'], 'Selecting only studies that support the writer\'s bias.'),
  q('x22', 'Three students from one class like the cafeteria, so the writer says "all students like it". The reasoning error is', 'faulty generalization', ['faulty causal reasoning', 'sanitized statistics', 'bogus ranking'], 'Generalizing from limited evidence.'),
  // ---- summaries
  q('x23', 'A two-sentence statement on the title page says only that the report covers network security options. It is a(n)', 'descriptive abstract', ['informative abstract', 'executive abstract', 'closing summary'], 'It describes the topics without giving findings.'),
  q('x24', 'A one-page summary for the board with issue, findings, meaning and recommendations is a(n)', 'executive abstract', ['descriptive abstract', 'closing summary', 'informative abstract only'], 'Executive abstracts are for decision makers and motivate action.'),
  q('x25', 'A paragraph that begins the conclusion section of a 40-page report by reviewing its findings is a(n)', 'closing summary', ['executive abstract', 'descriptive abstract', 'informative abstract'], 'Closing = at the start of the conclusion.'),
  // ---- visuals
  q('x26', 'Which visual is best for showing each department\'s share of a budget?', 'Pie chart', ['Line graph', 'Map', 'Diagram'], 'Proportions of a whole.'),
  q('x27', 'Which visual is best for showing monthly website visits over two years?', 'Line graph', ['Pie chart', 'Table', 'Map'], 'Trends over time.'),
  q('x28', 'A report shows a table and a bar chart. Where do their titles go?', 'Table title above; figure (chart) title below', ['Both above', 'Both below', 'Table title below; figure title above'], 'Table title above the data; figure title below.'),
  q('x29', 'Choose the best overview sentence for a graph in which fish and chips fell while pizza and broast rose.', 'Overall, the consumption of fish and chips declined, whereas pizza and broast increased.', ['In 1975 fish and chips was eaten 100 times a year.', 'The graph is about fast food.', 'I think pizza is more popular.'], 'An overview states the main trends without detailed data and without personal opinion.'),
  q('x30', 'Which sentence uses the correct tense for a time period in the data?', 'Sales rose steadily until 2006 and then dropped slightly.', ['Sales rise steadily until 2006 and then dropped slightly.', 'Sales will rise steadily until 2006.', 'Sales are risen steadily until 2006.'], 'Events in a past time period use the past tense.'),
  // ---- email, memo, letters
  q('x31', 'You want your supervisor to see an email but do not want the main recipient to know. You use', 'BCC', ['CC', 'To', 'Subject'], 'BCC recipients are hidden from the others.'),
  q('x32', 'A colleague\'s complaint is emotional and complicated. The best response medium is', 'a face-to-face meeting or phone call', ['a long email', 'a text message', 'a group chat'], 'Complex, sensitive or emotionally charged issues need a richer medium than email.'),
  q('x33', 'Which sentence about workplace email is correct?', 'It is typically owned by the company and may be retrieved years later.', ['It is private once you delete it.', 'It cannot be used in a legal dispute.', 'It belongs to the sender.'], 'Assume work emails are permanent, archived, company-owned.'),
  q('x34', 'In the memo heading below, "MZ" after the sender\'s name is', 'the sender\'s initials', ['the typist\'s notation', 'the recipient\'s initials', 'a postscript'], 'A memo From line includes the sender\'s initials.', memoDraft),
  q('x35', 'You are writing to a company, you do not know the manager\'s name, but you want the Accounts Department to receive the letter. Add an', 'attention line', ['enclosure notation', 'postscript', 'typist\'s notation'], 'Attention line for an organization with a specific department or position.'),
  q('x36', 'A customer writes to a shop to ask for a refund for a faulty heater. This letter is a', 'claim letter', ['sales letter', 'inquiry letter', 'informal letter'], 'Claim letters request adjustments for defective goods.'),
  q('x37', 'A letter that tries to persuade a customer to buy new software is a', 'sales letter', ['claim letter', 'inquiry letter', 'recommendation letter'], 'Sales letters persuade customers to buy or try a product.'),
  // ---- references, reading, essays, teams
  q('x38', 'A student paraphrases an article perfectly in her own words but adds no citation. Is it plagiarism?', 'Yes, because a paraphrase still needs an in-text citation', ['No, because the words are her own', 'No, if the article is online', 'Only if the paraphrase is long'], 'Paraphrasing still requires a citation.'),
  q('x39', 'True, False or Not Given: The trial began with 60 bicycles.', 'True', ['False', 'Not Given', 'Cannot decide'], 'The text says the trial began with 60 bicycles at four stations.', bike),
  q('x40', 'True, False or Not Given: Most trips were longer than ten minutes.', 'False', ['True', 'Not Given', 'Cannot decide'], 'The text says most trips were shorter than ten minutes.', bike),
  q('x41', 'True, False or Not Given: The bikes are free for students.', 'Not Given', ['True', 'False', 'Cannot decide'], 'The text does not mention price.', bike),
  q('x42', 'Sentence completion (ONE WORD): Staff reported that bikes needed repair after heavy ____.', 'rain', ['stations', 'term', 'survey'], 'The text says bikes needed repair after heavy rain.', bike),
  q('x43', 'Which inference is best supported by the text?', 'Weather can affect the condition of the bikes', ['The trial failed', 'Students dislike the app', 'The university will end the trial'], 'Repairs after heavy rain suggest weather affects the bikes. The other options are not supported.', bike),
  q('x44', 'An essay has one paragraph on cost, one on safety and one on convenience of online classes. This is', 'horizontal organization', ['vertical organization', 'a counter-argument', 'a thesis statement'], 'One paragraph per viewpoint = horizontal.'),
  q('x45', 'Which sentence is acceptable in an exam essay?', 'It is widely agreed that online lessons save travel time.', ['I believe online lessons are better.', 'Personally, online lessons are great.', 'Online lessons are a big plus, in my opinion.'], 'Impersonal phrases only; avoid "in my opinion", "personally" and the informal "plus".'),
  q('x46', 'Two team members both rewrite the same paragraph and overwrite each other. The best prevention is', 'one shared master document with suggestions or track changes', ['separate copies emailed to all', 'no comments allowed', 'only one person may read the draft'], 'One master file and the track-changes/suggestions feature prevent conflicting edits.'),
]

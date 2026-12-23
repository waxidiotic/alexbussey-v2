/**
 * Wraps each top-level `## Heading` in a project case study, together with the
 * content that follows it, in the site's "section" pattern: a left-rail label
 * and a prose column. Only touches files under src/content/projects/.
 */
const h = (tagName, className, children, extra = {}) => ({
	type: 'element',
	tagName,
	properties: { className: className.split(' '), ...extra },
	children,
});

export default function rehypeCaseStudySections() {
	return (tree, file) => {
		if (
			!String(file.path ?? '')
				.replace(/\\/g, '/')
				.includes('/content/projects/')
		)
			return;

		const out = [];
		let body = null;
		for (const node of tree.children) {
			if (node.type === 'element' && node.tagName === 'h2') {
				const section = h('section', 'sec', [h('div', 'sec-label', [node]), (body = h('div', 'sec-body prose', []))]);
				out.push(section);
			} else if (body) {
				body.children.push(node);
			} else {
				out.push(node);
			}
		}
		tree.children = out;
	};
}

import AxeBuilder from '@axe-core/playwright';

export async function axeViolations(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  return violations.map(({ id, impact, nodes }) => ({
    id, impact, targets: nodes.map(node => node.target)
  }));
}

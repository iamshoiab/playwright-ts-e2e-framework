import { expect } from '@playwright/test';
import { FooterPage, type SocialNetwork } from '../pages/FooterPage';

export class FooterHelper {
  constructor(private readonly footerPage: FooterPage) {}

  async expectSocialLinkContains(network: SocialNetwork, expectedSubstring: string): Promise<void> {
    const href = await this.footerPage.getSocialLinkHref(network);
    expect(href).toContain(expectedSubstring);
  }
}

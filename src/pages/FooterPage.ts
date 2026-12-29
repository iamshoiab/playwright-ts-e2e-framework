import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type SocialNetwork = 'twitter' | 'facebook' | 'linkedin';

export class FooterPage extends BasePage {
  readonly twitterLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedinLink: Locator;

  constructor(page: Page) {
    super(page);
    const footer = page.getByRole('contentinfo');
    this.twitterLink = footer.getByRole('link', { name: 'X' });
    this.facebookLink = footer.getByRole('link', { name: 'Facebook' });
    this.linkedinLink = footer.getByRole('link', { name: 'LinkedIn' });
  }

  async getSocialLinkHref(network: SocialNetwork): Promise<string | null> {
    const map: Record<SocialNetwork, Locator> = {
      twitter: this.twitterLink,
      facebook: this.facebookLink,
      linkedin: this.linkedinLink,
    };
    return map[network].getAttribute('href');
  }
}

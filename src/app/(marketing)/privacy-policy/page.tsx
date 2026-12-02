import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import { FadeIn } from '@/components/ui/fade-in';
import styles from './privacy-policy.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Bluee Leads Marketing Limited Privacy Policy — how we collect, use and protect your personal data in accordance with UK GDPR.',
};

const policyContent = fs.readFileSync(
  path.join(
    process.cwd(),
    'src',
    'features',
    'legal',
    'content',
    'privacy-policy.md',
  ),
  'utf8',
);

const formattedPolicy = policyContent
  .replace(/^\*\*Last updated: ([^\n]+)$/m, '**Last updated: $1**')
  .replace(/^\*\*$/m, '')
  .replace(
    /^([^\n]+)\r?\n\r?\n([=~—-])\2{2,}\s*$/gm,
    (_match, heading: string, marker: string) =>
      `${marker === '~' ? '###' : '##'} ${heading.trim()}`,
  )
  .replace(/^[=~—-]{3,}\s*$/gm, '');

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby='privacy-policy-title'>
        <div className={styles.heroPattern} aria-hidden='true' />
        <div className={styles.heroContent}>
          <FadeIn>
            <h1 id='privacy-policy-title'>Privacy Policy</h1>
          </FadeIn>
        </div>
      </section>

      <section className={styles.content}>
        <article className={styles.article} aria-label='Privacy Policy'>
          <ReactMarkdown>{formattedPolicy}</ReactMarkdown>
        </article>
      </section>
    </div>
  );
}

import { Button } from './button';
import { Placeholder } from './icons';
import type { ButtonAppearance, ButtonSize } from './button';

const appearances: ButtonAppearance[] = [
  'primary',
  'accent',
  'secondary',
  'tertiary',
  'danger',
];

const sizes: ButtonSize[] = ['small', 'base', 'large', 'extraLarge'];

export function ButtonReviewDemo() {
  return (
    <div data-tdr-color-mode="light" data-tdr-brand="lead">
      <h1>Button — review</h1>

      <section>
        <h2>Appearances (base)</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {appearances.map((appearance) => (
            <Button
              key={appearance}
              appearance={appearance}
              start={<Placeholder />}
              end={<Placeholder />}
            >
              Button
            </Button>
          ))}
        </div>
      </section>

      <section>
        <h2>Sizes (primary)</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          {sizes.map((size) => (
            <Button
              key={size}
              size={size}
              start={<Placeholder />}
              end={<Placeholder />}
            >
              Button
            </Button>
          ))}
        </div>
      </section>

      <section>
        <h2>States</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Button start={<Placeholder />} end={<Placeholder />}>
            Enabled
          </Button>
          <Button loading start={<Placeholder />} end={<Placeholder />}>
            Loading
          </Button>
          <Button disabled start={<Placeholder />} end={<Placeholder />}>
            Disabled
          </Button>
          <Button appearance="secondary">Label only</Button>
          <Button appearance="tertiary" start={<Placeholder />}>
            Start only
          </Button>
          <Button appearance="danger" end={<Placeholder />}>
            End only
          </Button>
        </div>
      </section>
    </div>
  );
}

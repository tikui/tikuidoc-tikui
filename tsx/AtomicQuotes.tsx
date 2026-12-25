import type { ComponentChildren } from 'preact';

interface AtomicQuoteProps {
  anchor: string;
  children: ComponentChildren;
}

const AtomicQuote = ({ anchor, children }: AtomicQuoteProps) => (
  <figure class="tikui-quote">
    <blockquote
      class="tikui-quote--text"
      cite={`http://bradfrost.com/blog/post/atomic-web-design/#${anchor}`}
    >
      {children}
    </blockquote>
    <figcaption class="tikui-quote--author">
      <cite>Atomic Design</cite> by Brad Frost
    </figcaption>
  </figure>
);

export const AtomQuote = () => (
  <AtomicQuote anchor="atoms">
    <p>
      Atoms are the basic building blocks of matter. Applied to web interfaces, atoms are our HTML
      tags, such as a form label, an input or a button.
    </p>
    <p>
      Atoms can also include more abstract elements like color palettes, fonts and even more
      invisible aspects of an interface like animations.
    </p>
  </AtomicQuote>
);

export const MoleculeQuote = () => (
  <AtomicQuote anchor="molecules">
    <p>
      Molecules are groups of atoms bonded together and are the smallest fundamental units of a
      compound. These molecules take on their own properties and serve as the backbone of our design
      systems.
    </p>
    <p>
      For example, a form label, input or button aren’t too useful by themselves, but combine them
      together as a form and now they can actually do something together.
    </p>
  </AtomicQuote>
);

export const OrganismQuote = () => (
  <AtomicQuote anchor="organisms">
    <p>
      Organisms are groups of molecules joined together to form a relatively complex, distinct
      section of an interface.
    </p>
    <p>
      Building up from molecules to organisms encourages creating standalone, portable, reusable
      components.
    </p>
  </AtomicQuote>
);

export const TemplateQuote = () => (
  <AtomicQuote anchor="templates">
    <p>
      Templates consist mostly of groups of organisms stitched together to form pages. It’s here
      where we start to see the design coming together and start seeing things like layout in
      action.
    </p>
  </AtomicQuote>
);

import { describe, expect, it } from 'vitest';

import Product from '.';
import { render, screen } from '@tests/utils';

describe('<Product />', () => {
  it('renders correctly', () => {
    render(
      <Product
        category=""
        description=""
        title="Meu Produto"
        id={0}
        image=""
        price={50}
        //  onDelete={}
      />
    );
    expect(screen.getByText(/Meu Produto/i)).toBeInTheDocument();
  });
});
